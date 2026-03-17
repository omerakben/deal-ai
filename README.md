# Deal AI

Deal AI is an inbox-first, AI-assisted lead engagement workspace for small independent car dealerships. This repository includes both the product synthesis docs and a working Next.js MVP that runs locally without third-party credentials.

## What works now

- Seeded login for owner, manager, and rep demo users
- First-run dealership setup flow
- Dashboard with lead health, inventory signal, and audit pulse
- Lead workspace with role-scoped visibility
- Lead detail timeline with AI draft guidance, assignment, status updates, task completion, and AI pause/resume controls
- Widget preview plus a `POST /api/widget/lead` ingestion endpoint
- Embeddable loader script at `/widget/loader.js` for external site capture
- Reporting and audit views
- File-backed demo persistence so the app is usable without a database

## What remains

- Replace the file-backed demo store with Postgres while keeping the current service boundaries intact
- Wire real OpenAI, Twilio, and Resend providers with deterministic local fallbacks
- Package the widget loader as a versioned production asset instead of a minimal in-app route
- Expand route and server-action coverage beyond the current service and API tests
- Add deployment promotion and environment checks beyond the current CI verification

## Widget ingestion surface

- API endpoint: `POST /api/widget/lead`
- Script loader: `GET /widget/loader.js`

Example embed:

```html
<div data-deal-ai-widget data-title="Chat with our team"></div>
<script
  src="http://localhost:3000/widget/loader.js"
  data-selector="[data-deal-ai-widget]"
></script>
```

The loader posts JSON to `/api/widget/lead`. You can override the API target with
`data-endpoint="https://your-deal-ai-host/api/widget/lead"`.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` if you want to override defaults.
3. Start the app with `npm run dev`.
4. Open `http://localhost:3000`.

Demo accounts:

- `owner@sunsetmotors.test` / `demo1234`
- `manager@sunsetmotors.test` / `demo1234`
- `rep@sunsetmotors.test` / `demo1234`

## Verification

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`

`npm run build` skips Next.js's internal lint and type phases because standalone `eslint` and `tsc` are the reliable verification path in this environment. Use the explicit commands above in CI.

## Architecture

- Frontend: Next.js App Router, React 19, TypeScript
- Persistence: file-backed demo store in `/.data` with a production-shaped SQL migration in [`database/migrations/001_initial.sql`](/home/ozzy-pc/Projects/deal-ai/database/migrations/001_initial.sql)
- Auth: seeded users plus signed cookie sessions
- Services: modular lead, auth, reporting, audit, and AI copilot services under [`src/server/services`](/home/ozzy-pc/Projects/deal-ai/src/server/services)

## Key docs

- [`docs/UNIFIED_PRODUCT_BRIEF.md`](/home/ozzy-pc/Projects/deal-ai/docs/UNIFIED_PRODUCT_BRIEF.md)
- [`docs/ASSUMPTIONS_AND_DECISIONS.md`](/home/ozzy-pc/Projects/deal-ai/docs/ASSUMPTIONS_AND_DECISIONS.md)
- [`docs/MVP_SCOPE.md`](/home/ozzy-pc/Projects/deal-ai/docs/MVP_SCOPE.md)
- [`docs/ARCHITECTURE.md`](/home/ozzy-pc/Projects/deal-ai/docs/ARCHITECTURE.md)
- [`docs/IMPLEMENTATION_PLAN.md`](/home/ozzy-pc/Projects/deal-ai/docs/IMPLEMENTATION_PLAN.md)
- [`docs/HANDOFF.md`](/home/ozzy-pc/Projects/deal-ai/docs/HANDOFF.md)
