# Smokeshow Middleware MVP

Tiny Express service that gives your CustomGPT a secure HTTPS base URL for Actions.
This repo ships with **stub endpoints** so you can wire up the GPT **today**. Replace stubs with real HubSpot/Outlook calls later.

## Quick Start (Local)
```bash
npm install
export SMOKESHOW_API_KEY=dev-secret
node server.js
# open http://localhost:3000/ with header Authorization: Bearer dev-secret
```

## Deploy Free on Railway
1. Create a new GitHub repo with these files.
2. In Railway: **New Project → GitHub Repo** → choose the repo.
3. After deploy, set Variables:
   - `SMOKESHOW_API_KEY` = your secret used by CustomGPT
   - (optional now) `HUBSPOT_TOKEN`, `OUTLOOK_TOKEN`
4. Railway will give you a URL like `https://smokeshow.up.railway.app`.
5. Put that URL in your CustomGPT **OpenAPI servers.url** and import actions.

## Security
All routes require the header: `Authorization: Bearer <SMOKESHOW_API_KEY>`

## Endpoints
- `GET /` health
- `PATCH /deals/:dealId/properties` (stub)
- `POST /deals/:dealId/expenses/approve` (stub sum by category)
- `GET /deals/:dealId/expenses/summary` (stub)
- `POST /deals/:dealId/consumption/update`
- `POST /itineraries/generate` → returns `{ pdf_url }`
- `POST /invoices/deposit/generate` → returns `{ pdf_url, invoiceNumber }`
- `POST /invoices/final/generate` → returns `{ pdf_url, invoiceNumber }`
- `PATCH /invoices/:invoiceId/status`
- `POST /reports/monthly/generate`
- `POST /reports/quarterly/generate`
- `POST /benchmarks/get` / `upsert`
- `POST /nudges/log`
- `POST /files/attach`
- `POST /outlook/draft-email`

Replace these stubs with real integrations as you progress.
