# n8n Automation Guide: ROP Replenishment Trigger

Automates the daily reorder check for the Inventory and Fulfilment Analytics project. Every morning, n8n reads the SKUs that have hit their reorder point, drafts a purchase order email with Gemini, sends it by Gmail, and logs the alert so the same SKU is not alerted twice in one day.

## 1. Use case

**Problem:** Stock-outs happen when someone has to notice, by hand, that a SKU has fallen to its reorder point (ROP).
**Solution:** A scheduled workflow that checks stock against ROP every day at 9 AM, writes a supplier-ready PO email for each SKU that needs replenishing, and records what was sent.

## 2. Architecture

```
Daily 9AM Stock Check -> Get Reorder SKUs -> Draft PO Email -> Send Alert Email -> Log Alert
   (Schedule)            (Postgres)           (Gemini)          (Gmail)            (Postgres)
```

| Layer | Tool |
|---|---|
| Database | PostgreSQL on Supabase |
| Orchestration | n8n |
| Email drafting | Google Gemini node (`models/gemini-3-flash-preview`) |
| Email sending | Gmail (OAuth2) |

## 3. Prerequisites

1. The 9 project tables loaded in Supabase (see the SQL setup section).
2. The view `v_reorder_to_alert` and the table `reorder_alert_log` created in Supabase (`reorder_trigger.sql`).
3. An n8n account (cloud or self-hosted).
4. A Gmail account for sending.
5. Gemini access. This workflow uses n8n's managed AI gateway credits, so no separate API key is stored in the workflow.

## 4. Database objects

### 4.1 View: `v_reorder_to_alert`
Returns one row per SKU that needs reordering. The full definition is in `reorder_trigger.sql`. The workflow relies on these columns:

| Column | Used for |
|---|---|
| `sku` | Subject line, log entry |
| `urgency` | `REORDER`, `CRITICAL` or `STOCKOUT`; subject line, email tone, log entry |
| `suggested_order_qty` | Quantity in the PO email, log entry |
| `supplier_name` | Greeting in the email |
| `product_name` | Product line in the email |
| `days_of_cover` | Urgency line in the email |
| `lead_time_days` | Required-by date (today plus lead time) |

### 4.2 Table: `reorder_alert_log`
Stores what was alerted.

| Column | Notes |
|---|---|
| `sku` | SKU alerted |
| `urgency` | Urgency at the time of the alert |
| `qty_suggested` | Quantity suggested |
| `alert_date` | Date of the alert |

A unique constraint on `(sku, alert_date)` combined with `ON CONFLICT DO NOTHING` keeps the log to one row per SKU per day.

## 5. Setup steps

1. **Import the workflow.** In n8n: Workflows, then the menu (three dots), then **Import from file**, and choose `workflow.json`.
2. **Connect Postgres.** Open **Get Reorder SKUs** and **Log Alert**. Create a Postgres credential using the Supabase connection details (host, database, user, password, port, SSL on) and select it in both nodes.
3. **Connect Gmail.** Open **Send Alert Email**, create a Gmail OAuth2 credential, sign in, and allow access.
4. **Check Gemini.** Open **Draft PO Email** and confirm the Google Gemini credential or AI gateway is selected.
5. **Set the recipient.** In **Send Alert Email**, replace `your-email@example.com` in the To field with your address. In a real setup this would be the supplier's email.
6. **Set the timezone.** Workflow Settings, then Timezone, then `Asia/Kolkata`, so 9 AM means 9 AM IST.
7. **Test.** Click **Execute workflow** and check the email in Gmail and the new row in `reorder_alert_log`.
8. **Publish.** Switch the workflow to **Active** so the schedule runs.

## 6. Node-by-node walkthrough

### Node 1: Daily 9AM Stock Check (Schedule Trigger)
- Fires once a day at hour 9.
- No input; starts the workflow.

### Node 2: Get Reorder SKUs (Postgres)
- Operation: Execute Query.
- Query:
  ```sql
  SELECT * FROM v_reorder_to_alert;
  ```
- Output: one item per SKU at or below its reorder point.

### Node 3: Draft PO Email (Google Gemini)
- Model: `models/gemini-3-flash-preview`.
- Runs once per SKU item.
- The prompt tells Gemini to write only the email body, using only the data passed in:
  - Greeting with the supplier name
  - Product name, SKU and `suggested_order_qty`
  - Required-by date (today plus `lead_time_days`)
  - One urgency line based on `days_of_cover` and `urgency` (`REORDER` is standard priority, `CRITICAL` is please prioritise, `STOCKOUT` is urgent)
  - A request to confirm the order and expected dispatch date
- Guardrails in the prompt: no invented prices, terms or names; no subject line; end with "Thank you."; no signature (it is added in the next node).
- Input to the prompt: `JSON.stringify($json)`, the SKU row.

### Node 4: Send Alert Email (Gmail)
- Subject: `PO Request: <sku> (<urgency>)`
- Body: the Gemini draft, followed by a fixed signature (name, role, warehouse).
- Attribution line turned off.

### Node 5: Log Alert (Postgres)
- Inserts `sku`, `urgency` and `qty_suggested` into `reorder_alert_log`.
- `ON CONFLICT (sku, alert_date) DO NOTHING` prevents duplicate rows if the workflow is run more than once in a day.

## 7. Sample output

**Subject:** `PO Request: SKU1006 (CRITICAL)`

The email contains the greeting, product, SKU and quantity, the required-by date, a priority line, a confirmation request, and the signature. See the `n8n-gmail-alert.png` screenshot.

## 8. Design decisions

- **Why a SQL view:** the ROP logic lives in the database, so the same rule can feed Power BI and n8n.
- **Why Gemini only for the body:** subject, signature and logging are deterministic, so only the wording is left to the model.
- **Why a unique log constraint:** makes the workflow safe to re-run.
- **Why no keys in the file:** credentials are kept inside n8n and the exported JSON contains none.

## 9. Possible improvements

- Send to the real supplier email from the `suppliers` table.
- Add a Slack or WhatsApp notification for `STOCKOUT` items.
- Add an error-handling branch that emails when a node fails.
- Skip SKUs that already have an open PO.

## 10. Files in this project

| File | Purpose |
|---|---|
| `workflow.json` | Importable n8n workflow |
| `reorder_trigger.sql` | View and log table definitions |
| `n8n-workflow-canvas.png` | Workflow screenshot |
| `n8n-gmail-alert.png` | Sample PO email |
