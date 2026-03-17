# Implementation Plan

## Phase 1 (Complete)
- Consolidate idea files into the unified brief, assumptions, MVP scope, and architecture docs now captured under `docs/`.
- Define the production migration surface and data model, even while the repo remains file-backed.
- Agree on the priority wedge (speed, memory, handoff proof) and keep deferred work listed explicitly.

## Phase 2 (Complete)
- Scaffold Next.js App Router, layouts, auth, and the `.data` repository with seeded organizations, users, vehicles, leads, conversations, tasks, and audits.
- Wire dashboard, leads, reports, settings, and widget preview routes to the services and protect them with `requireUser`.
- Implement AI copilot, metrics, reporting, and audit logging services plus the widget capture action.

## Phase 3 (Complete)
- Documentation, README, handoff notes, and architecture summaries now align with the implemented MVP.
- Lint, typecheck, tests, and build now execute successfully in the repository.
- Role-scoped permissions, task completion, and widget consent capture close the most obvious MVP gaps.
- CI now runs lint, typecheck, tests, and build on every push and pull request.
- Lead service tests now cover core permission and workflow rules for assignment, consent, AI pause, task completion, and widget capture.

## Next Steps
1. Replace the file-backed repository with a Postgres-backed store + migrations, keeping audit log insertions and services the same.
2. Introduce real provider adapters for Twilio, Resend, and an OpenAI model, keeping default behavior deterministic when credentials are absent.
3. Expand automated tests further to cover server actions and route-level behavior.
4. Add deployment environments and release gating beyond CI (preview/prod promotion checks).
