/* =====================================================================
   INVENTORY AND FULFILMENT ANALYSIS: BUSINESS METRICS
   ---------------------------------------------------------------------
   Database : PostgreSQL (Supabase / pgAdmin)
   Dataset  : products, suppliers, locations, purchase_orders,
              goods_receipts, inventory_snapshot, customer_orders,
              fulfilment, returns
   Period   : 01-Oct-2026 to 30-Nov-2026
   Flow     : Supplier > PO > ASN > GRN > Putaway > Replenishment >
              Order > Pick > QC > Dispatch > Delivery > Returns

   CONTENTS
     1. Inbound & Supplier Performance
     2. Inventory Health & Warehouse Utilization
     3. Outbound & Fulfilment Efficiency
     4. Reverse Logistics (Returns & Scrap Impact)
   ===================================================================== */


/* =====================================================================
   1. INBOUND & SUPPLIER PERFORMANCE
   ---------------------------------------------------------------------
   Metrics covered:
     Supplier Fill Rate, On-Time Delivery %, Damage Rate,
     Avg Dock-to-Stock Days, Open POs
   ===================================================================== */

Create view supplier_scorecard as 
Select s.supplier_id, s.supplier_name,
Count(Distinct po.po_id) as total_pos,
Count(grn.grn_id) as total_grns,
Count(po.po_id) Filter(Where grn.grn_id is null) as open_pos,
Round(Sum(grn.qty_damaged) * 100.0 / Nullif(Sum(grn.qty_received),0),2) as damage_rate_pct,
Round(Sum(grn.qty_received) * 100.0 / Nullif(Sum(Case When grn.grn_id is not null Then po.qty_ordered End),0),2 ) as fill_rate_pct,
Round(Avg(grn.putaway_date - grn.received_date ),2) as avg_dock_to_stock_days,
Round(Sum(Case When grn.received_date <= po.expected_date
Then 1 Else 0
End) * 100.0 / Nullif(Count(grn.grn_id),0),2) as on_time_delivery_pct
From suppliers as s
Left Join purchase_orders as po
On s.supplier_id = po.supplier_id
Left Join goods_receipts as grn
On po.po_id = grn.po_id
Group by s.supplier_id, s.supplier_name ;

Select *
From supplier_scorecard ;

/* KEY TAKEAWAYS
   1. Delivery reliability and quality are the main supplier problems.
      On-time delivery is only 50% for TechSource, Bright Components and
      Prime Peripherals; Kovai Electronics (80%) and Metro Accessories
      (75%) are the best. Prime Peripherals also has the worst quality:
      9.88% damage rate (others 3.8% to 5.9%) and the lowest fill rate
      (89%).
   2. Quantity and receiving are not the issue. Received POs are filled
      almost fully (Prime Peripherals excepted) and dock-to-stock is under
      2 days for every supplier (0.2 to 1.5 days), so delays are at the
      supplier end, not inside our dock. Open POs: Bright Components has 2
      and Kovai Electronics has 1 pending.

   ACTION: Chase the 3 open POs, put Prime Peripherals on a quality
   improvement plan, and review delivery commitments with the 50%
   on-time suppliers. */


/* =====================================================================
   2. INVENTORY HEALTH & WAREHOUSE UTILIZATION
   ---------------------------------------------------------------------
   Metrics covered:
     Stock Status vs Reorder Point, Inventory Valuation,
     Bin Capacity Utilization %, Pick-Face Replenishment Flag
   ===================================================================== */

-- SKU stock health & reorder alerts

Create View inventory_health as
Select p.sku, p.product_name, p.category,
Coalesce(st.total_on_hand,0) as total_on_hand,
p.reorder_point, p.reorder_qty,
Coalesce(st.total_on_hand,0) * p.unit_cost  as inventory_value_cost,
Case When Coalesce(st.total_on_hand,0) = 0 Then 'Stockout'
When Coalesce(st.total_on_hand,0) <= p.reorder_point Then 'Reorder Required'
Else 'Healthy'
End as stock_status
From products as p
Left Join (	Select sku,
			Sum(qty_on_hand) as total_on_hand
			From inventory_snapshot
			Group by sku) as st
On p.sku = st.sku ;

Select * 
From inventory_health ;

-- Warehouse bin utilization & pick-face replenishment.

Select l.location_id, l.zone, l.location_type,
i.sku, i.qty_on_hand, l.max_capacity_units, l.min_level_units,
Round((i.qty_on_hand * 100.0 / l.max_capacity_units),2) as capacity_utilization_pct,
Case When l.location_type = 'Pick' 
And i.qty_on_hand <= l.min_level_units
Then 'Replenish from Bulk'
Else 'OK'
End as replenishment_flag
From inventory_snapshot as i
Left Join locations as l
on i.location_id = l.location_id ;

/* KEY TAKEAWAYS
   1. No stockouts, but 3 SKUs need reordering now: Keyboard (14 vs reorder
      point 20), USB Hub (25 vs 35) and Webcam HD (12 = reorder point).
      The Laptop holds the highest stock value at Rs 5.46 lakh, far above
      any other SKU (next is the Docking Station at Rs 1.43 lakh).
   2. Bulk racks are mostly empty (6% to 34% full) while the pick faces for
      Keyboard, Webcam and USB Hub are at just 20% and flagged for
      replenishment. But bulk stock for these SKUs is also low (9, 9 and 19
      units), so moving stock from bulk will not solve it; new stock is
      needed. Pick faces for Docking Station (90%) and Laptop (80%) are
      nearly full, so there is no space risk there.

   ACTION: Place or expedite POs for the 3 reorder SKUs (reorder qty:
   Keyboard 50, USB Hub 60, Webcam HD 30), check them against the open POs
   from block 1, then replenish the pick faces once stock lands. */


/* =====================================================================
   3. OUTBOUND & FULFILMENT EFFICIENCY
   ---------------------------------------------------------------------
   Metrics covered:
     OTIF %, Backordered Orders, Order-to-Delivery Days,
     Pick-to-Dispatch Days, Picker QC Fail Rate
   ===================================================================== */

-- Picker productivity & QC failure rate.

Select picker_id,
Count(order_id) as orders_picked,
Sum(picked_qty) as total_units_picked,
Sum(Case When qc_status = 'Fail'
Then 1 Else 0 End ) as qc_failures,
Round(Sum(Case When qc_status = 'Fail'
Then 1 Else 0 End ) * 100.0 / Count(order_id) ,2) as qc_fail_rate_pct
From fulfilment
Where picker_id is not null
Group by picker_id 
Order by qc_fail_rate_pct Desc;

-- Overall outbound KPIs by carrier.

Select Coalesce(f.carrier, 'Unassigned(backorder)') as Carrier,
Count(c.order_id) as total_orders,
Sum(Case When f.order_status = 'Delivered' Then 1 Else 0 End) as delivery_orders,
Sum(Case When f.order_status = 'Backordered' Then 1 Else 0 End) as backordered_orders,
Round(Sum(Case When f.order_status = 'Delivered' And f.delivery_date <= c.promised_date
And f.picked_qty = c.qty_ordered Then 1 Else 0 End ) * 100.0 /
Nullif(Sum(Case When f.order_status = 'Delivered' Then 1 Else 0 End),0),2) as otif_pct,
Round(Avg(f.delivery_date - c.order_date),2) as avg_order_to_delivery_days,
Round(Avg(f.dispatch_date - f.pick_date),2) as avg_pick_to_dispatch_days
From customer_orders as c
Left Join fulfilment as f
On c.order_id =f.order_id
Group by Coalesce(f.carrier, 'Unassigned(backorder)');

/* KEY TAKEAWAYS
   1. Carrier performance varies widely. DTDC is the weakest: OTIF 39.6%
      and the slowest delivery (3.6 days vs 2.6 to 2.9 for the others),
      while BlueDart (75%) and Delhivery (72%) are the best. Pick-to-
      dispatch is under half a day for every carrier, so most of the
      order-to-delivery time is after dispatch, not in the warehouse.
      12 orders are backordered with no carrier assigned.
   2. QC failures are concentrated in one picker: P04 has a 24.4% fail
      rate and 10 of the 14 total QC failures. The other pickers are
      between 0% and 4.9%.

   ACTION: Review the DTDC contract or shift volume to BlueDart/Delhivery,
   retrain or audit picker P04, and investigate the cause of the 12
   backordered orders. */


/* =====================================================================
   4. REVERSE LOGISTICS (RETURNS & SCRAP IMPACT)
   ---------------------------------------------------------------------
   Metrics covered:
     Return Count and Units by Reason, Revenue Impact, Scrap Cost Loss
   ===================================================================== */

-- Returns by reason & disposition, revenue impact and scrap loss (UNCHANGED)

Select r.return_reason, r.disposition,
Count(r.return_id) as return_count,
Sum(r.qty_returned) as units_returned,
Sum(r.qty_returned * p.unit_price) as revenue_impact,
Sum(Case When r.disposition = 'Scrapped'
Then r.qty_returned * p.unit_cost
Else 0
End) as scrap_cost_loss
From returns as r
Left Join products as p
On r.sku = p.sku
Group by r.return_reason, r.disposition 
Order by revenue_impact Desc;

/* KEY TAKEAWAYS
   1. Late delivery is the top return reason: 9 of the 22 returns (41%)
      and the highest revenue impact at about Rs 1.31 lakh, consistent
      with the low carrier OTIF in block 3. Changed mind has only 4
      returns but 8 units and about Rs 1.22 lakh of revenue impact, so
      it is high value. Wrong item (5 returns) is small in value but a
      pure process error.
   2. Scrap loss is Rs 46,100 at cost (8 units): Defective items
      Rs 43,600 (3 units) and Damaged in transit Rs 2,500 (5 units).
      18 of the 22 returns were restocked, so most returns do not become
      a write-off.

   ACTION: Fix delivery performance first, raise defect claims with
   suppliers for the defective units, and tighten pick accuracy checks. */


/* =====================================================================
   OVERALL SUMMARY FOR MANAGEMENT.
   - Inbound  : suppliers are late (50% on time for 3 of 5); Prime
                Peripherals also has quality issues.
   - Inventory: 3 SKUs at or below reorder point; the Laptop holds the
                highest stock value.
   - Outbound : DTDC OTIF is 39.6% vs 75% for BlueDart; 12 orders are
                backordered; picker P04 causes most QC failures.
   - Returns  : late delivery is the top return reason; scrap loss is
                Rs 46,100, mostly from defective items.
   ===================================================================== */
