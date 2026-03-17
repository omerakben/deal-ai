import Link from "next/link";

import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  LEAD_INBOX_AI_OPTIONS,
  LEAD_INBOX_CHANNEL_OPTIONS,
  LEAD_INBOX_SORT_OPTIONS,
  LEAD_INBOX_SOURCE_OPTIONS,
  LEAD_INBOX_STATUS_OPTIONS,
  LEAD_INBOX_URGENCY_OPTIONS,
  buildLeadInboxQueueSnapshot,
  filterLeadInbox,
  getLeadUrgencyBucket,
  getLeadUrgencyDueAtMs,
  isLeadAiPaused,
  parseLeadInboxQuery,
  type LeadInboxQuery,
  type LeadInboxSort
} from "@/lib/lead-inbox-query";
import { formatDateTime, titleCase } from "@/lib/utils";
import { requireUser } from "@/server/services/auth-service";
import { listLeadViews } from "@/server/services/lead-service";

const DEFAULT_QUERY: LeadInboxQuery = {
  q: "",
  status: "all",
  source: "all",
  channel: "all",
  assigneeId: "all",
  ai: "all",
  urgency: "all",
  sort: "next_action_asc"
};

const SORT_LABELS: Record<LeadInboxSort, string> = {
  next_action_asc: "Next action (soonest first)",
  next_action_desc: "Next action (latest first)",
  updated_desc: "Last activity (newest first)",
  updated_asc: "Last activity (oldest first)",
  name_asc: "Lead name (A-Z)",
  name_desc: "Lead name (Z-A)"
};

function serializeQuery(query: LeadInboxQuery): URLSearchParams {
  const searchParams = new URLSearchParams();

  if (query.q) {
    searchParams.set("q", query.q);
  }

  if (query.status !== DEFAULT_QUERY.status) {
    searchParams.set("status", query.status);
  }

  if (query.source !== DEFAULT_QUERY.source) {
    searchParams.set("source", query.source);
  }

  if (query.channel !== DEFAULT_QUERY.channel) {
    searchParams.set("channel", query.channel);
  }

  if (query.assigneeId !== DEFAULT_QUERY.assigneeId) {
    searchParams.set("assigneeId", query.assigneeId);
  }

  if (query.ai !== DEFAULT_QUERY.ai) {
    searchParams.set("ai", query.ai);
  }

  if (query.urgency !== DEFAULT_QUERY.urgency) {
    searchParams.set("urgency", query.urgency);
  }

  if (query.sort !== DEFAULT_QUERY.sort) {
    searchParams.set("sort", query.sort);
  }

  return searchParams;
}

function buildLeadsHref(current: LeadInboxQuery, updates: Partial<LeadInboxQuery>): string {
  const merged: LeadInboxQuery = {
    ...current,
    ...updates
  };
  const queryString = serializeQuery(merged).toString();

  return queryString ? `/leads?${queryString}` : "/leads";
}

function formatDeadlineLabel(deadlineMs: number, nowMs: number): string {
  if (!Number.isFinite(deadlineMs)) {
    return "No active due time";
  }

  const deltaMinutes = Math.round((deadlineMs - nowMs) / 60000);

  if (deltaMinutes === 0) {
    return "Due now";
  }

  if (deltaMinutes < 0) {
    const overdueMinutes = Math.abs(deltaMinutes);
    return overdueMinutes < 60
      ? `${overdueMinutes}m overdue`
      : `${Math.round(overdueMinutes / 60)}h overdue`;
  }

  return deltaMinutes < 60 ? `Due in ${deltaMinutes}m` : `Due in ${Math.round(deltaMinutes / 60)}h`;
}

export default async function LeadsPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const leadViews = await listLeadViews(user);
  const inboxQuery = parseLeadInboxQuery(await searchParams);
  const nowMs = Date.now();
  const filteredLeadViews = filterLeadInbox(leadViews, inboxQuery, nowMs);
  const queueSnapshot = buildLeadInboxQueueSnapshot(leadViews, nowMs);
  const assignees = [...new Map(leadViews.map((leadView) => [leadView.assignee.id, leadView.assignee])).values()].sort(
    (a, b) => a.name.localeCompare(b.name)
  );
  const hasActiveFilters =
    inboxQuery.q.length > 0 ||
    inboxQuery.status !== DEFAULT_QUERY.status ||
    inboxQuery.source !== DEFAULT_QUERY.source ||
    inboxQuery.channel !== DEFAULT_QUERY.channel ||
    inboxQuery.assigneeId !== DEFAULT_QUERY.assigneeId ||
    inboxQuery.ai !== DEFAULT_QUERY.ai ||
    inboxQuery.urgency !== DEFAULT_QUERY.urgency ||
    inboxQuery.sort !== DEFAULT_QUERY.sort;

  return (
    <div className="panel-grid">
      <div className="span-12">
        <Card title="Lead workspace" eyebrow="Operating inbox">
          <form method="get" className="inbox-filters">
            <div className="inbox-filter-grid">
              <label>
                Search
                <input
                  name="q"
                  defaultValue={inboxQuery.q}
                  placeholder="Lead, intent, phone, vehicle, or rep"
                />
              </label>
              <label>
                Status
                <select name="status" defaultValue={inboxQuery.status}>
                  {LEAD_INBOX_STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status === "all" ? "All statuses" : titleCase(status)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Source
                <select name="source" defaultValue={inboxQuery.source}>
                  {LEAD_INBOX_SOURCE_OPTIONS.map((source) => (
                    <option key={source} value={source}>
                      {source === "all" ? "All sources" : titleCase(source)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Last channel
                <select name="channel" defaultValue={inboxQuery.channel}>
                  {LEAD_INBOX_CHANNEL_OPTIONS.map((channel) => (
                    <option key={channel} value={channel}>
                      {channel === "all" ? "All channels" : titleCase(channel)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Assignee
                <select name="assigneeId" defaultValue={inboxQuery.assigneeId}>
                  <option value="all">All assignees</option>
                  {assignees.map((assignee) => (
                    <option key={assignee.id} value={assignee.id}>
                      {assignee.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                AI state
                <select name="ai" defaultValue={inboxQuery.ai}>
                  {LEAD_INBOX_AI_OPTIONS.map((aiState) => (
                    <option key={aiState} value={aiState}>
                      {aiState === "all" ? "All AI states" : titleCase(aiState)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Urgency
                <select name="urgency" defaultValue={inboxQuery.urgency}>
                  {LEAD_INBOX_URGENCY_OPTIONS.map((urgency) => (
                    <option key={urgency} value={urgency}>
                      {urgency === "all" ? "All urgency levels" : titleCase(urgency)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Sort
                <select name="sort" defaultValue={inboxQuery.sort}>
                  {LEAD_INBOX_SORT_OPTIONS.map((sort) => (
                    <option key={sort} value={sort}>
                      {SORT_LABELS[sort]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="inline-actions inbox-filter-actions">
              <button className="button" type="submit">
                Apply filters
              </button>
              <Link href="/leads" className="button-secondary">
                Reset
              </Link>
              <span className="muted">
                Showing {filteredLeadViews.length} of {leadViews.length} visible leads
              </span>
            </div>
          </form>

          <div className="inbox-queue-grid">
            <a
              href={buildLeadsHref(inboxQuery, { urgency: "critical" })}
              className={`inbox-queue-item ${inboxQuery.urgency === "critical" ? "inbox-queue-item-active" : ""}`}
            >
              <span className="eyebrow">Critical now</span>
              <strong>{queueSnapshot.critical}</strong>
              <p>Overdue lead action or open task.</p>
            </a>
            <a
              href={buildLeadsHref(inboxQuery, { urgency: "due_soon" })}
              className={`inbox-queue-item ${inboxQuery.urgency === "due_soon" ? "inbox-queue-item-active" : ""}`}
            >
              <span className="eyebrow">Due in 2h</span>
              <strong>{queueSnapshot.dueSoon}</strong>
              <p>Needs a near-term follow-up.</p>
            </a>
            <a
              href={buildLeadsHref(inboxQuery, { ai: "paused" })}
              className={`inbox-queue-item ${inboxQuery.ai === "paused" ? "inbox-queue-item-active" : ""}`}
            >
              <span className="eyebrow">AI paused</span>
              <strong>{queueSnapshot.aiPaused}</strong>
              <p>Human ownership is currently active.</p>
            </a>
            <div className="inbox-queue-item">
              <span className="eyebrow">Open tasks</span>
              <strong>{queueSnapshot.openTaskLeads}</strong>
              <p>Leads with unresolved tasks attached.</p>
            </div>
          </div>

          <div className="inbox-summary-row">
            {hasActiveFilters ? (
              <span className="muted">
                Filter set active. Sorted by {SORT_LABELS[inboxQuery.sort]}.
              </span>
            ) : (
              <span className="muted">Default queue view sorted by nearest action due time.</span>
            )}
            <a href={buildLeadsHref(inboxQuery, { urgency: "all", ai: "all" })} className="link-text">
              Clear queue shortcuts
            </a>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th>Last channel</th>
                  <th>AI</th>
                  <th>Urgency</th>
                  <th>Next action</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeadViews.map((leadView) => {
                  const aiPaused = isLeadAiPaused(leadView, nowMs);
                  const urgency = getLeadUrgencyBucket(leadView, nowMs);
                  const urgencyClass =
                    urgency === "critical" ? "badge-rose" : urgency === "due_soon" ? "badge-amber" : "badge-blue";
                  const urgencyDueAtMs = getLeadUrgencyDueAtMs(leadView);

                  return (
                    <tr key={leadView.lead.id}>
                      <td>
                        <Link href={`/leads/${leadView.lead.id}`} className="link-text">
                          {leadView.lead.name}
                        </Link>
                        <p>{leadView.lead.intentSummary}</p>
                      </td>
                      <td>{titleCase(leadView.lead.source)}</td>
                      <td>
                        <StatusBadge status={leadView.lead.status} />
                      </td>
                      <td>{leadView.assignee.name}</td>
                      <td>{titleCase(leadView.lead.lastChannel)}</td>
                      <td>{aiPaused ? "Paused" : "Active"}</td>
                      <td>
                        <span className={`badge ${urgencyClass}`}>{titleCase(urgency)}</span>
                        <p>{formatDeadlineLabel(urgencyDueAtMs, nowMs)}</p>
                      </td>
                      <td>{formatDateTime(leadView.lead.nextActionAt)}</td>
                    </tr>
                  );
                })}
                {filteredLeadViews.length === 0 ? (
                  <tr>
                    <td colSpan={8}>
                      <div className="notice">No leads match the current filters. Reset or broaden the query.</div>
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
