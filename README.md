# IPO Signal Desk

A clear, evidence-led view of every active Indian IPO.

Clickable prototype of an IPO research dashboard: open, upcoming and recently listed issues, price bands, unofficial grey market premium (GMP), subscription by category, fundamentals, evidence-linked research notes, a configurable review framework, watchlist alerts, a daily WhatsApp briefing preview and a data-health console.

> Opens in **Live** mode (real IPOs, snapshot in `live.js`, see `docs/LIVE_DATA.md`); **Demo** mode uses fictional companies. Nothing here is investment advice. GMP is unofficial and often wrong.

## Run it

No build step. Serve the folder with any static server:

```bash
npx serve .
```

Then open the printed URL. (Opening `index.html` directly works too, except the Blueprint tab, which fetches `docs/PRODUCT_BLUEPRINT.md`.)

## What's inside

| Path | What |
|---|---|
| `index.html` | Shell, styles, navigation |
| `app.js` | Views, provenance drawer, review framework engine, briefing builder, router |
| `data.js` | Sample dataset with a source, timestamp and status on every value |
| `docs/PRODUCT_BLUEPRINT.md` | Requirements, journeys, IA, data model, integrations, compliance, phased plan |
| `db/schema.sql` | Reference PostgreSQL schema for the pilot |

## Quality checks

The owner's data rules (always a GMP, consensus of 3+ trackers, new IPOs added the same day) are listed in [docs/OWNER_RULES.md](docs/OWNER_RULES.md) and enforced by `node tools/validate.js`; `node tests/rules.js` proves each check bites.

```bash
node tools/validate.js   # data rules: dates, sources, GMP freshness, consistency, no private topics
node tests/e2e.js        # every page, live + demo, phone + desktop (needs Playwright)
node tools/freshness.js  # did the last scheduled refresh land?
```

GitHub runs the first two on every push and checks freshness at 9:15 AM / 9:15 PM IST. How a refresh works: [docs/REFRESH_RUNBOOK.md](docs/REFRESH_RUNBOOK.md); data rules and failover: [docs/LIVE_DATA.md](docs/LIVE_DATA.md).

## Try this

- Click any underlined number to see its source, retrieval time, status and raw record.
- Open any IPO and scroll to **Allotment odds lab**: pick lots (1, max retail, min small HNI, min big HNI), add family PANs and drag the subscription slider to see your chance of getting shares.
- Switch **Viewing as** to *Analyst*, edit the review framework, then switch to *Product owner* and publish it. Outcomes then appear for investors, and every change is in the audit trail.
- Open **Data health** as an analyst and resolve the Kaveri Agro GMP conflict.
- Change briefing settings and watch the WhatsApp preview update.
