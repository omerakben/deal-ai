# MVP Scope

## Implemented Today
- Seeded auth for owner/manager/rep that routes into the workspace.
- Dealership setup flow that captures organization info, disclosures, and business hours.
- Dashboard, reports, lead workspace, and lead detail pages wired to the file-backed repository.
- Conversation timeline, AI copilot suggestion, task completion, AI pause/resume control, assignments, consent, and audit logs on every lead detail.
- Role-scoped visibility so reps only see their assigned leads while owner/manager users can manage the broader workspace.
- Widget preview that creates new leads, conversations, audit events, and explicit SMS consent records without third-party providers.
- Widget ingestion API (`POST /api/widget/lead`) and embeddable loader script (`/widget/loader.js`) that can submit leads from external pages.

## Partial or Placeholder
- AI provider adapter is defined, but the default `buildCopilotSuggestion` uses deterministic heuristics instead of an LLM.
- Messaging adapters for Twilio/Resend exist conceptually; no outbound SMS/email is sent in demo mode.
- Loader script is intentionally minimal and not yet packaged/versioned as a production CDN artifact.

## Deferred by Design
- Live Twilio/A2P SMS delivery, Resend email, and real OpenAI credentials.
- Deep DMS sync, ADF ingestion, and inventory real-time hooks.
- Billing, advanced campaigns, social messaging channels, and native mobile applications.
- Long-running automation (reminders, scheduled drips) beyond the session velocity.

## Acceptance Criteria
A user can sign in via seeded credentials, finish setup, open the dashboard, work a lead (timeline + actions), add a conversation entry, and observe audit/history evidence that every handoff is tracked.
