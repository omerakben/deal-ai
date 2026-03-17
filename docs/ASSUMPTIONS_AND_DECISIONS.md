# Assumptions and Decisions

## Decisions
### Product category
Ship an AI-assisted engagement layer that sits beside existing DMS tools; do not attempt to replatform deal accounting or F&I workflows.

### Target customers
Lean independent US dealerships (2–15 staff) with 30–150 vehicles on the lot, because their lead response deficits are immediate and their stack allows a lightweight web app to be the primary engagement surface.

### Core workflow
Build around a dashboard → workspace → lead detail flow that surfaces timeline context, assignments, AI suggestions, and audit events in one session.

### AI scope
Bounded AI copilot that drafts replies, flags risk (pricing/finance), and defers high-risk messaging to a human rather than trying to autonomously close deals.

### Persistence
Start with a file-backed demo store for zero-credential onboarding; document the equivalent Postgres schema and migrations so production can later swap in real storage and background jobs.

### Auth
Seed owner/manager/rep accounts and guard access via cookie-based sessions, providing just enough role separation to test dashboard, lead, and audit surfaces.

## Assumptions
- Demo mode will always run locally with seeded data until credentials are provided.
- Future production deployments will need environment variables for Twilio, Resend, OpenAI, and Postgres.
- Owners will accept the product as a compliance/lead-response shield before the integrations are complete.
- Roadmap tradeoffs (e.g., delaying social channels) are acceptable if the inbox-first flow stays polished.

## Contradictions resolved
- Replace CRM vs. engagement layer conflict: the product targets engagement first, CRM-like behavior naturally follows once leads and history exist.
- Supabase/pgvector ambition vs. simple MVP: the code documents the Postgres shape, but day-one releases use the file repository until hosted infrastructure is ready.
- Fully autonomous AI vs. copilot: choose an assistive model with explicit risk gating and human approval.
