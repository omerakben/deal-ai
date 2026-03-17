# Handoff

## What changed

- Continued the partial kickoff into a working Next.js MVP with verified local flows
- Tightened permissions so reps only see their assigned leads and cannot access owner settings
- Added task completion and server-side authorization checks for lead actions
- Added explicit human takeover controls by pausing AI after manual replies and exposing pause/resume on each lead
- Added explicit SMS consent capture in the widget and blocked SMS follow-up when consent is missing
- Added a production-style widget ingestion API (`POST /api/widget/lead`) with request validation and CORS handling
- Added an embeddable widget loader script (`/widget/loader.js`) that posts lead captures to the API
- Hardened lead service rules with broader Vitest coverage for permissions, consent gates, AI pause, and task workflow behavior
- Added CI workflow automation so lint, typecheck, tests, and build run on push and pull request
- Added tests, a production-shaped SQL migration, a real README, and updated contributor instructions

## What works now

- Sign in with seeded demo users
- Complete or update dealership setup
- View the dashboard, lead list, lead details, reports, and widget preview
- Create leads from the widget preview
- Create leads through the public widget API and loader script embed surface
- Reassign leads as owner or manager
- Update lead status
- Save email, SMS, or note entries on a lead
- Complete open follow-up or handoff tasks
- Pause or resume AI assistance per lead, with human replies automatically pausing AI for 12 hours
- View audit activity and role-scoped reporting

## What is partial

- AI uses bounded local heuristics rather than a live provider by default
- SMS and email are modeled in the workflow, but no third-party messages are sent in demo mode
- Widget loader is intentionally minimal and not packaged as a versioned CDN bundle yet
- Persistence is file-backed for local usability; production should use Postgres

## Credentials or setup still required

- `OPENAI_API_KEY` and `OPENAI_MODEL` for a live AI provider
- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_PHONE_NUMBER` for SMS delivery
- `RESEND_API_KEY` for transactional email
- `DATABASE_URL` when swapping from the demo store to Postgres

## How to run locally

1. Run `npm install`.
2. Optionally copy `.env.example` to `.env.local`.
3. Run `npm run dev`.
4. Sign in with one of the seeded demo accounts from the landing page.

## How to test

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`

All four commands pass locally in the current repository state.

## Recommended next priorities

1. Replace the file store with Postgres and real migrations.
2. Add provider adapters for Twilio and Resend with delivery and opt-out handling.
3. Package the widget loader as a versioned production artifact (CDN + release strategy).
4. Add richer task automation and manager alerting around stalled handoffs.
5. Add release promotion gates and environment-specific deployment checks beyond CI verification.
