# Inventory and Fulfilment Analytics

End-to-end analysis of a supply chain operation, covering the full flow from supplier to customer return, using SQL (PostgreSQL), Power BI and an n8n automation, with a live project website.

**Live website:** https://inventory-fulfilment-analytics-webs-flame.vercel.app/

**Period:** 01-Oct-2026 to 30-Nov-2026

**Flow:** Supplier > PO > ASN > GRN > Putaway > Replenishment > Order > Pick > QC > Dispatch > Delivery > Returns

## Tools
- PostgreSQL (Supabase and pgAdmin) for data import and business-metric queries
- Power BI (Power Query, DAX, data modeling) for the model and 3-page dashboard
- n8n, Google Gemini API and Gmail for the reorder automation
- Google Antigravity and Vercel for the project website

## Dataset
Warehouse dataset with 9 tables (CSV files in `data/`):
`products`, `suppliers`, `locations`, `purchase_orders`, `goods_receipts`,
`inventory_snapshot`, `customer_orders`, `fulfilment`, `returns`

## Folder Structure

```
inventory-fulfilment-analytics/
├── data/         Source CSV files
├── SQL/          inventory_fulfilment_business_metrics.sql, reorder_trigger.sql
├── automation/   n8n workflow (JSON) and screenshots
├── Power BI/     Power BI file (.pbix) and dashboard screenshots
└── README.md
```

## Business Metrics Covered (SQL)
1. **Inbound & Supplier Performance:** fill rate, on-time delivery %, damage rate, dock-to-stock days, open POs
2. **Inventory Health & Warehouse Utilization:** stock status vs reorder point, inventory valuation, bin capacity utilization, pick-face replenishment
3. **Outbound & Fulfilment Efficiency:** OTIF %, backorders, order-to-delivery and pick-to-dispatch days, picker QC fail rate
4. **Reverse Logistics:** returns by reason, revenue impact, scrap cost loss

## Key Findings
- **Suppliers:** on-time delivery is only 50% for TechSource, Bright Components and Prime Peripherals. Prime Peripherals also has the highest damage rate (9.88%) and lowest fill rate (89%).
- **Inventory:** no stockouts, but 3 SKUs are at or below reorder point (Keyboard, USB Hub, Webcam HD). Bulk racks are mostly empty, but the stock for these SKUs is low there too.
- **Outbound:** DTDC has the weakest OTIF (39.6%) and slowest delivery (3.6 days) against BlueDart (75%) and Delhivery (72%). 12 orders are backordered. Picker P04 has a 24.4% QC fail rate and 10 of the 14 total failures.
- **Returns:** late delivery is the top return reason (9 of 22 returns, about Rs 1.31 lakh revenue impact). Scrap loss is Rs 46,100 at cost, mostly from defective items.

## Power BI Dashboard

A 3-page interactive dashboard built on the star-schema model below. All pages share one custom **Soft Indigo** theme (JSON), a sidebar navigator and 3 synced slicers, and each page ends with a key takeaway box.

### Page 1: Executive Summary
Headline view of the whole operation.
- 5 KPI cards: OTIF %, Supplier Fill Rate, Return Rate, Scrap Cost Loss, SKUs Below Reorder Point
- 4 headline visuals across inbound, inventory, outbound and returns
- Key takeaway box

![Executive Summary](Power%20BI/Executive%20Summary.png)

### Page 2: Supply & Inventory
Combines inbound and supplier performance with inventory health.
- 5 KPI cards
- Supplier scorecard
- Received vs damaged chart
- Bin utilization chart
- Pick faces below minimum chart
- Reorder recommendation table (SKU, supplier, suggested order qty)
- Key takeaway box

![Supply and Inventory](Power%20BI/Supply%20%26%20Inventory.png)

### Page 3: Fulfilment & Returns
Combines outbound efficiency with reverse logistics.
- 5 KPI cards
- Carrier performance column chart
- Returns by reason donut
- Weekly trend (area line)
- QC fails by picker
- Action plan table
- Key takeaway box

![Fulfilment and Returns](Power%20BI/Fulfilment%20%26%20Returns.png)

### Data preparation (Power Query)
- Merged `customer_orders` and `fulfilment` into one table, `order_fulfilment`
- Added `sku` and `supplier_id` from `purchase_orders` into `goods_receipts`
- Added promised and delivery dates from `order_fulfilment` into `returns`
- Removed column prefixes on the merged tables and fixed null delivery dates in `returns`
- Supabase stays the raw source; all merges and dimension tables are built in Power BI only

### Data model
- Star schema with 4 dimension tables created in DAX: `dim_date`, `dim_customer`, `dim_carrier`, `dim_picker`
- Date relationships from `dim_date` to the date columns of the fact tables
- Separate model layouts for All tables, Inbound, Inventory, Outbound and Returns

![Data Model](Power%20BI/Data%20Model.png)

### Measures (DAX)
Reusable measures for OTIF %, Supplier Fill Rate, Return Rate, Scrap Cost Loss, SKUs Below Reorder Point, damage rate, bin utilization and QC fail rate, validated against the SQL results (for example OTIF cards checked against the SQL OTIF output).

## Project Website

The full project is presented as a website: **https://inventory-fulfilment-analytics-webs-flame.vercel.app/**

It covers:
- Project overview and summary
- SQL business-metric questions, queries, key takeaways and actions
- Data modeling
- DAX measures
- Dashboard images (all 3 pages)
- n8n automation setup and workflow

Built in Google Antigravity and deployed on Vercel.

## Automation: ROP Replenishment Trigger (SQL + n8n + LLM)
Automatically detects SKUs whose inventory position has fallen to or below their reorder point (ROP), drafts a purchase-order email with an LLM, sends the alert, and logs it so the same SKU is not alerted twice.

![Workflow](Automation/Workflow.png)

### Business problem
A fixed `reorder_point` ignores real demand and supplier lead time, and it ignores stock already on order. This automation uses a **dynamic ROP** and an **inventory position** (on-hand + open PO qty), so reorders fire before a stockout without ordering SKUs that already have stock on the way.

### How it works

| Step | Node | What it does |
|---|---|---|
| 1 | Daily 9AM Stock Check | n8n Schedule Trigger, runs daily at 09:00 (Asia/Kolkata) |
| 2 | Get Reorder SKUs | Postgres (Supabase) query on `v_reorder_to_alert` |
| 3 | Draft PO Email | Gemini writes the PO email body from the SKU row |
| 4 | Send Alert Email | Gmail sends the email with a fixed sign-off (role and warehouse name) |
| 5 | Log Alert | Inserts into `reorder_alert_log` so the SKU is not re-alerted for 3 days |

If no SKU breaches its ROP, the query returns 0 rows and the workflow stops quietly.

### Logic (SQL)
All logic lives in `SQL/reorder_trigger.sql`.
- **Demand:** average and standard deviation of daily demand over the last 30 days, with zero-demand days included (`v_demand_stats`).
- **Open PO qty:** purchase orders with no goods receipt yet (`v_open_po`).
- **Safety stock** = 1.65 x std dev of daily demand x sqrt(lead time days) (about 95% service level).
- **Dynamic ROP** = average daily demand x lead time days + safety stock.
- **Inventory position** = on-hand (latest snapshot) + open PO qty.
- **Trigger:** inventory position <= max(dynamic ROP, static ROP) (`v_reorder_trigger`).
- **Urgency:** STOCKOUT (on-hand = 0), CRITICAL (position <= half the ROP), otherwise REORDER.
- **Suggested order qty:** the SKU's `reorder_qty`.
- **De-duplication:** `v_reorder_to_alert` hides SKUs already logged in the last 3 days.

### Result on the 30-Nov-2026 snapshot
Only **SKU1006 (Webcam HD, Prime Peripherals)** was flagged: position 12 against a dynamic ROP of 14, with 11.2 days of cover. The workflow drafted and sent a PO email for 30 units with a required-by date of lead time (6 days) from today.

The static check above lists 3 SKUs at or below reorder point, but Keyboard (PO-2022) and USB Hub (PO-2023) already have open POs, so their inventory position is above the ROP and no duplicate order is raised.

![PO email](Automation/PO_Email.png)

### Setup
1. Run `SQL/reorder_trigger.sql` in the Supabase SQL Editor (tables must exist as `products`, `suppliers`, `inventory_snapshot`, `purchase_orders`, `goods_receipts`, `customer_orders`).
2. In n8n, import `automation/rop_replenishment_trigger.json`.
3. Re-create the credentials: Postgres (Supabase session pooler, port 5432, SSL), Google Gemini API key (or n8n gateway credits), Gmail OAuth.
4. Set the Gmail "To" address, the sign-off text, and the workflow timezone.
5. Test by clearing the log (`DELETE FROM reorder_alert_log;`) and clicking Execute workflow.

### Assumptions and limitations
- An "open PO" is a PO with no goods receipt; short receipts (for example PO-2017, 31 of 41) count as closed.
- Demand uses a 30-day window and a 95% service level (z = 1.65); both are easy to tune in the SQL.
- The dataset has no supplier email column, so alerts go to an internal inbox. Adding the column would allow sending directly to suppliers.
- The email is sent automatically in this demo; in production a draft-and-approve step is safer.

## How to Run
1. Import the CSV files from `data/` into PostgreSQL.
2. Run `SQL/inventory_fulfilment_business_metrics.sql` in pgAdmin or Supabase.
3. Open the `.pbix` file in `Power BI/` with Power BI Desktop (or view the dashboard images and the live website).
4. For the automation, follow the Setup steps in the automation section above.
