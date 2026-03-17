# Unified Product Brief

## Product Snapshot
Deal AI is an inbox-first lead engagement layer that runs beside a dealership's existing stack. It captures every website and widget lead, keeps chat/SMS/email/notes on a single timeline, recommends bounded AI replies, and logs assignments, consent, and follow-up activity so owners can prove a handoff happened.

## Target Users
- Owner-operators accountable for conversion, compliance, and quick visibility.
- Sales managers who need a prioritized view of overdue follow-ups and handoff risk.
- Sales reps who want a single workflow for chat, SMS, and email without extra admin work.

## Core Problems Addressed
- **Missed leads and slow response:** After-hours inboxes send shoppers elsewhere. Demo AI replies handle basic questions 24/7 and raise human notifications for hot leads.
- **Fragmented conversations:** Personal phones, email, and CRM tabs create repeated questions. Deal AI unifies every channel in the lead timeline.
- **Handoff opacity:** Managers cannot prove which rep actually reached out. Audit events, tasks, and metrics expose actions as proof.
- **Compliance exposure:** SMS consent is tracked per lead, and every message is logged to support TCPA/CTIA expectations.

## MVP Wedge
Speed-to-lead, omnichannel memory, and handoff auditability form the wedge that makes this a defensible, sellable product even while accounting and desking remain in the DMS.

## What Works Today
- Setup flow seeds organization info, business hours, and disclosures.
- Dashboard, reports, and lead workspace surfaces run on Next.js with server actions that read/write the file-backed repository.
- Lead detail shows conversation timeline, AI copilot suggestion, assignments, statuses, tasks, and consent.
- Widget preview captures leads that immediately appear in the workspace and create audit records.
- Metrics, reporting, and audit table highlight first-response time, overdue tasks, and handoff risk items.

## Partial or Deferred
- External integrations (Twilio SMS, Resend email, real OpenAI model, inventory sync) are represented conceptually but not wired to live providers.
- Advanced campaigns, social messaging, and mobile apps remain intentionally deferred.

## Operating Premise
Existing dealer systems stay as the source of truth for inventory/deal accounting. Deal AI is the responsive layer that proves who took which action and surfaces the next best step.
