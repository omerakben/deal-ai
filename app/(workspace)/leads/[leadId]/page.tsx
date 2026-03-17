import { notFound } from "next/navigation";

import { Card } from "@/components/ui/card";
import { RiskBadge, StatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import {
  addConversationEntryAction,
  assignLeadAction,
  completeTaskAction,
  toggleLeadAiPauseAction,
  updateLeadStatusAction
} from "@/server/actions";
import { requireUser } from "@/server/services/auth-service";
import { buildCopilotSuggestion } from "@/server/services/ai-service";
import { getLeadView, getWorkspaceData } from "@/server/services/lead-service";
import { hasCapability } from "@/lib/capabilities";

export default async function LeadDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ leadId: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { leadId } = await params;
  const query = await searchParams;
  const leadView = await getLeadView(leadId, user);
  const state = await getWorkspaceData();

  if (!leadView) {
    notFound();
  }

  const suggestion = buildCopilotSuggestion(leadView);
  const canAssign = hasCapability(user.role, "lead.assign");
  const defaultChannel = leadView.lead.consent.smsOptIn ? "sms" : "email";
  const aiPausedUntil = leadView.lead.aiPausedUntil;
  const aiPaused = aiPausedUntil
    ? new Date(aiPausedUntil).getTime() > Date.now()
    : false;

  return (
    <div className="panel-grid">
      <div className="span-8">
        <Card title={leadView.lead.name} eyebrow="Lead detail">
          <div className="detail-grid">
            <div className="detail-list">
              <div>
                <strong>Contact</strong>
                <p>{leadView.lead.phone}</p>
                <p>{leadView.lead.email}</p>
              </div>
              <div>
                <strong>Status</strong>
                <StatusBadge status={leadView.lead.status} />
              </div>
              <div>
                <strong>Intent</strong>
                <p>{leadView.lead.intentSummary}</p>
              </div>
            </div>
            <div className="detail-list">
              <div>
                <strong>Assigned rep</strong>
                <p>{leadView.assignee.name}</p>
              </div>
              <div>
                <strong>Next action</strong>
                <p>{formatDateTime(leadView.lead.nextActionAt)}</p>
              </div>
              <div>
                <strong>Consent</strong>
                <p>
                  {leadView.lead.consent.smsOptIn
                    ? `SMS opt-in captured via ${leadView.lead.consent.source}`
                    : "No SMS opt-in on file"}
                </p>
              </div>
            </div>
          </div>
          {leadView.vehicle ? (
            <div className="notice" style={{ marginTop: "1rem" }}>
              {leadView.vehicle.year} {leadView.vehicle.make} {leadView.vehicle.model} {leadView.vehicle.trim} ·{" "}
              {formatCurrency(leadView.vehicle.price)} · {leadView.vehicle.status}
            </div>
          ) : null}
        </Card>
      </div>

      <div className="span-4">
        <Card title="AI copilot" eyebrow="Bounded suggestion">
          {aiPaused ? (
            <div className="notice" style={{ marginBottom: "1rem" }}>
              AI is paused until {formatDateTime(aiPausedUntil ?? leadView.lead.updatedAt)}. Human replies
              keep it paused for 12 hours.
            </div>
          ) : null}
          <div className="task-list">
            <div className="task-item">
              <div className="inline-actions" style={{ justifyContent: "space-between" }}>
                <strong>{suggestion.summary}</strong>
                <RiskBadge risk={suggestion.riskLevel} />
              </div>
              <p>{suggestion.rationale}</p>
            </div>
            <div className="task-item">
              <strong>Next best action</strong>
              <p>{suggestion.nextBestAction}</p>
            </div>
            <div className="task-item">
              <strong>Draft reply</strong>
              <p>{suggestion.draftReply}</p>
            </div>
            <form action={toggleLeadAiPauseAction}>
              <input type="hidden" name="leadId" value={leadView.lead.id} />
              <button className="button-secondary" type="submit">
                {aiPaused ? "Resume AI assistance" : "Pause AI for 12 hours"}
              </button>
            </form>
          </div>
        </Card>
      </div>

      <div className="span-7">
        <Card title="Conversation timeline" eyebrow="Unified context">
          {query.saved === "1" ? <div className="notice">Conversation updated.</div> : null}
          {query.error === "empty" ? (
            <div className="notice error-notice">A message body is required.</div>
          ) : null}
          {query.error === "sms-consent" ? (
            <div className="notice error-notice">
              SMS opt-in is not on file for this lead. Use email or add an internal note instead.
            </div>
          ) : null}
          {query.error === "approval" ? (
            <div className="notice error-notice">
              High-risk pricing, finance, or complaint replies require manager or owner approval before sending.
            </div>
          ) : null}
          <div className="timeline" style={{ marginTop: "1rem" }}>
            {leadView.conversation.messages.map((message) => (
              <div key={message.id} className="timeline-item">
                <div className="timeline-meta">
                  <span>{message.authorName}</span>
                  <span>{message.channel.replace("_", " ")}</span>
                  <span>{formatDateTime(message.createdAt)}</span>
                </div>
                <div className="timeline-body">{message.body}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="span-5">
        <Card title="Actions" eyebrow="Keep the lead moving">
          {canAssign ? (
            <form action={assignLeadAction}>
              <input type="hidden" name="leadId" value={leadView.lead.id} />
              <label>
                Assign lead
                <select name="assignedUserId" defaultValue={leadView.assignee.id}>
                  {state.users.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {entry.name} · {entry.title}
                    </option>
                  ))}
                </select>
              </label>
              <button className="button-secondary" type="submit">
                Save assignment
              </button>
            </form>
          ) : null}

          <form action={updateLeadStatusAction}>
            <input type="hidden" name="leadId" value={leadView.lead.id} />
            <label>
              Update status
              <select name="status" defaultValue={leadView.lead.status}>
                {[
                  "new",
                  "engaged",
                  "hot",
                  "awaiting_customer",
                  "appointment_set",
                  "nurture",
                  "closed_won",
                  "closed_lost"
                ].map((status) => (
                  <option key={status} value={status}>
                    {status.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </label>
            <button className="button-secondary" type="submit">
              Save status
            </button>
          </form>

          <form action={addConversationEntryAction}>
            <input type="hidden" name="leadId" value={leadView.lead.id} />
            <label>
              Channel
              <select name="channel" defaultValue={defaultChannel}>
                <option value="sms" disabled={!leadView.lead.consent.smsOptIn}>
                  {leadView.lead.consent.smsOptIn ? "SMS follow-up" : "SMS follow-up (opt-in required)"}
                </option>
                <option value="email">Email follow-up</option>
                <option value="note">Internal note</option>
              </select>
            </label>
            <label>
              Message body
              <textarea name="body" defaultValue={suggestion.draftReply} />
            </label>
            <button className="button" type="submit">
              Save entry
            </button>
          </form>
        </Card>
      </div>

      <div className="span-12">
        <Card title="Open tasks" eyebrow="Handoff and follow-up control">
          <div className="task-list">
            {leadView.tasks.map((task) => (
              <div key={task.id} className="task-item">
                <strong>{task.title}</strong>
                <div className="row-meta">
                  <span>{task.type.replace("_", " ")}</span>
                  <span>{task.status}</span>
                  <span>{formatDateTime(task.dueAt)}</span>
                </div>
                {task.status === "open" &&
                (hasCapability(user.role, "task.manage_all") || task.ownerUserId === user.id) ? (
                  <form action={completeTaskAction}>
                    <input type="hidden" name="taskId" value={task.id} />
                    <input type="hidden" name="leadId" value={leadView.lead.id} />
                    <button className="button-secondary" type="submit">
                      Mark complete
                    </button>
                  </form>
                ) : null}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
