/*
 Reorder Automation (ROP Replenishment Trigger)
Detect SKUs whose Inventory Position (on-hand + open PO qty) has fallen to or below the
Dynamic Reorder Point, so the n8n workflow can draft and send a PO email:
*/

-- Step 1: Demand per SKU over the last 30 days (zero-demand days included).

Create view demand_stats as
With as_of as (Select Max(snapshot_date) as d From inventory_snapshot),
days as (
	Select g::date as day
	From as_of, Generate_series(as_of.d - 29, as_of.d, interval '1 day') as g
),
sku_days as (
	Select p.sku, d.day
	From products as p
	Cross Join days as d
),
daily as (
	Select sd.sku, sd.day, Coalesce(Sum(o.qty_ordered),0) as qty
	From sku_days as sd
	Left Join customer_orders as o
	On sd.sku = o.sku And sd.day = o.order_date
	Group by sd.sku, sd.day
)
Select sku,
Round(Avg(qty),3) as avg_daily_demand,
Round(Coalesce(Stddev_samp(qty),0),3) as sd_daily_demand
From daily
Group by sku ;

Select *
From demand_stats ;

-- Step 2: Open POs = purchase orders with no goods receipt yet.

Create view open_po as
Select po.sku,
Sum(po.qty_ordered) as open_po_qty,
String_agg(po.po_id, ', ') as open_po_ids
From purchase_orders as po
Left Join goods_receipts as grn
On po.po_id = grn.po_id
Where grn.po_id is null
Group by po.sku ;

Select *
From open_po ;

-- Step 3: Dynamic ROP, inventory position and suggested order qty per SKU.
-- Safety stock = 1.65 * std dev of daily demand * Sqrt(lead time)  (about 95% service level)
-- Dynamic ROP = avg daily demand * lead time + safety stock
-- Inventory position = on hand + open PO qty

Create view reorder_status as
Select p.sku, p.product_name, p.supplier_id, s.supplier_name, s.lead_time_days,
oh.on_hand,
Coalesce(op.open_po_qty,0) as open_po_qty,
oh.on_hand + Coalesce(op.open_po_qty,0) as inventory_position,
d.avg_daily_demand,
Ceil(1.65 * d.sd_daily_demand * Sqrt(s.lead_time_days)) as safety_stock,
Ceil(d.avg_daily_demand * s.lead_time_days
+ 1.65 * d.sd_daily_demand * Sqrt(s.lead_time_days)) as dynamic_rop,
p.reorder_point as static_rop,
p.reorder_qty as suggested_order_qty,
Round(oh.on_hand / Nullif(d.avg_daily_demand,0),1) as days_of_cover
From products as p
Join suppliers as s
On p.supplier_id = s.supplier_id
Join (	Select sku,
		Sum(qty_on_hand) as on_hand
		From inventory_snapshot
		Where snapshot_date = (Select Max(snapshot_date) From inventory_snapshot)
		Group by sku) as oh
On p.sku = oh.sku
Join demand_stats as d
On p.sku = d.sku
Left Join open_po as op
On p.sku = op.sku ;

Select *
From reorder_status
Order by days_of_cover ;

-- Step 4: SKUs that need action, with urgency.

Create view reorder_trigger as
Select *,
Case When on_hand = 0 Then 'STOCKOUT'
When inventory_position <= dynamic_rop / 2 Then 'CRITICAL'
Else 'REORDER'
End as urgency
From reorder_status
Where inventory_position <= Greatest(dynamic_rop, static_rop) ;

Select *
From reorder_trigger ;

-- Step 5: Alert log, so the same SKU is not alerted every day.

Create table if not exists reorder_alert_log (
alert_id Serial primary key,
sku Text not null,
alert_date Date not null default Current_date,
urgency Text,
qty_suggested Int,
Unique (sku, alert_date)
);

-- Step 6: Query used by n8n - triggered SKUs not alerted in the last 3 days.

Create view reorder_to_alert as
Select t.*
From reorder_trigger as t
Where not exists (	Select 1
					From reorder_alert_log as l
					Where l.sku = t.sku
					And l.alert_date > Current_date - 3) ;

Select *
From reorder_to_alert ;
