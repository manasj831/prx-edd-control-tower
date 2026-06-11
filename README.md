# PRx EDD Control Tower

A starter Next.js web app for a visually pleasing delivery-date / warehouse allocation debugger.

It is designed for this MVP flow:

```text
ClickHouse export / manual query
        ↓
Google Sheet or CSV cache
        ↓
Next.js dashboard
        ↓
Business users search order_id and investigate EDD + warehouse logic
```

## What is included

- Overview control tower
- Order ID debugger
- EDD calculation waterfall
- Warehouse candidate cards
- Status timeline
- Issue flags
- Sample CSV data
- Optional Google Sheet CSV URLs via environment variables

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Using Google Sheets as the data layer

Create one Google Sheet with these tabs:

- `orders_summary`
- `warehouse_candidates`
- `edd_steps`
- `status_timeline`
- `issue_flags`
- `refresh_log`

The required columns are visible in `public/sample-data/*.csv`.

Publish the sheet/tab as CSV or use URLs like:

```text
https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=orders_summary
```

Then create `.env.local`:

```bash
ORDERS_SUMMARY_CSV_URL="https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=orders_summary"
WAREHOUSE_CANDIDATES_CSV_URL="https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=warehouse_candidates"
EDD_STEPS_CSV_URL="https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=edd_steps"
STATUS_TIMELINE_CSV_URL="https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=status_timeline"
ISSUE_FLAGS_CSV_URL="https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=issue_flags"
REFRESH_LOG_CSV_URL="https://docs.google.com/spreadsheets/d/<SHEET_ID>/gviz/tq?tqx=out:csv&sheet=refresh_log"
```

Restart the dev server.

## Vercel deployment

1. Push this folder to GitHub.
2. Import repo in Vercel.
3. Add the same environment variables in Vercel project settings.
4. Deploy.

## Suggested ClickHouse export tabs

### `orders_summary`
One row per order. This powers the overview and order cards.

### `warehouse_candidates`
One row per order × candidate warehouse. This powers the card-style warehouse debugger.

### `edd_steps`
One row per order × calculation step. This powers the waterfall.

### `status_timeline`
One row per order × status event. This powers the timeline.

### `issue_flags`
One row per order × issue. This powers the business-readable diagnosis.

