# Architecture

## Current Runtime
- Next.js App Router with server actions powering login, setup, lead assignment, status updates, and conversation entry creation.
- Workspace layout enforces setup completion and renders the sidebar, top bar, and routed workspace pages that all rely on `requireUser`.
- File-backed repository (`src/server/store/file-store.ts`) serializes `AppDatabase` state under `.data/deal-ai-demo.json` with a write queue per request.
- Services for leads, metrics, reporting, AI, audit, and auth live under `src/server/services/*` and wrap the repository updates with audit logging.
- Role-based visibility is enforced in both the UI and server actions so reps stay scoped to their assigned records.
- UI primitives (`src/components/ui/`), dashboard stat cards, and the Sidebar keep the experience consistent across dashboard, leads, reports, settings, and widget flows.

## Data Model
- Organization: metadata, preferred contact disclosure, business hours, setup flag, digest recipients.
- User: seeded owner/manager/rep with role, title, initials, hashed password, phone, and email.
- Vehicle: inventory items with VIN, stock number, year/make/model, trim, price, mileage, status, and color.
- Lead: contact info, intent summary/tags, channel, status, assignment, consent record, SLA timestamps (`nextActionAt`), AI pause state, associated vehicle, and auditable `lastChannel`.
- Conversation/Message: channel, author type, body, delivered timestamp, and optional metadata/summary entries.
- Task: follow-up, appointment, handoff, or compliance reminders with due dates and owning user.
- AuditEvent: action name, actor reference, subject type, detail text, and timestamp for compliance proof.

## Services & Flows
- `lead-service` builds workspace snapshots, enforces scoped visibility, updates statuses, posts messages/notes, pauses or resumes AI on a lead, completes tasks, and seeds widget leads while recording audits.
- `ai-service` implements deterministic risk detection (high/medium/low) and returns `CopilotSuggestion` objects with the same contract future LLMs must honor.
- `metrics-service` and `reporting-service` compute first-response minutes, overdue tasks, and lead health so the dashboard and reports match the executive story.
- `audit-service` exposes `appendAuditEvent`, ensuring every manual change (login, setup, assignment, message) is captured.
- Auth/session helpers (`lib/session.ts`, `auth-service`) create cookies, guard routes, check capabilities, and write login audit events.
- Widget capture operation (`widgetLeadAction`) captures consent, creates a fresh lead/conversation, and writes a proof-of-capture audit record.

## Production Shape
- Target stack: Next.js (App Router) UI, Postgres source-of-truth, job queue (Upstash/Redis or Inngest) for background work, and provider adapters for Twilio, Resend, and OpenAI.
- Migration plan: introduce `database/migrations/001_initial.sql` (schema already described in the repo) and swap the file store to a Postgres repository that enforces transactional updates, indexes, and possible row-level security.
- Observability: maintain audit logs and heartbeat metrics; extend logging to structured telemetry when the Postgres adapter ships.
- AI/messaging adapters: maintain the current structured interfaces so future providers simply plug into the service contracts without rewriting UI flows.

## Verification
- `npm run lint` checks ESLint rules outside the Next.js build.
- `npm run typecheck` performs the authoritative TypeScript verification pass.
- `npm run test` covers AI risk detection and dashboard metrics logic with Vitest.
- `npm run build` produces the production bundle and skips internal lint/type phases because the standalone checks above are more reliable in this environment.
