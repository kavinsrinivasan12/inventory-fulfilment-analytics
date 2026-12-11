# Inventory and Fulfilment Analytics

End-to-end analysis of a supply chain operations, covering the full flow from
supplier to customer return, using SQL (PostgreSQL) and Power BI.

**Period:** 01-Oct-2026 to 30-Nov-2026

**Flow:** Supplier > PO > ASN > GRN > Putaway > Replenishment > Order >
Pick > QC > Dispatch > Delivery > Returns

## Tools
- PostgreSQL (Supabase and pgAdmin) for data import and business-metric queries
- Power BI (Power Query, DAX, data modeling) for the model and dashboard

## Dataset
Dummy warehouse dataset with 9 tables (CSV files in `data/`):
`products`, `suppliers`, `locations`, `purchase_orders`, `goods_receipts`,
`inventory_snapshot`, `customer_orders`, `fulfilment`, `returns`

## Folder Structure

```
inventory-fulfilment-analytics/
├── data/       Source CSV files
├── sql/        inventory_fulfilment_business_metrics.sql
├── powerbi/    Power BI model and dashboard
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

## Power BI (in progress)
Data model built with a star schema (`dim_date`, `dim_customer`,
`dim_carrier`, `dim_picker`) and separate layouts for Inbound, Inventory,
Outbound and Returns. Measures and dashboard to follow.

## How to Run
1. Import the CSV files from `data/` into PostgreSQL.
2. Run `sql/inventory_fulfilment_business_metrics.sql` in pgAdmin or Supabase.
