import Link from "next/link";

import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatDateTime, titleCase } from "@/lib/utils";
import { requireUser } from "@/server/services/auth-service";
import { getVisibleWorkspaceData, listLeadViews } from "@/server/services/lead-service";
import { computeDashboardMetrics } from "@/server/services/metrics-service";
import {
  buildAssigneeWorkloadItems,
  buildConsentGapItems,
  buildLeadHealthItems,
  buildResponseWatchItems
} from "@/server/services/reporting-service";

export default async function DashboardPage() {
  const user = await requireUser();
  const state = await getVisibleWorkspaceData(user);
  const leadViews = await listLeadViews(user);
  const metrics = computeDashboardMetrics(state.leads, state.tasks, state.conversations);
  const nowMs = Date.now();
  const healthItems = buildLeadHealthItems(leadViews, nowMs);
  const responseWatchItems = buildResponseWatchItems(leadViews, nowMs);
  const assigneeWorkloadItems = buildAssigneeWorkloadItems(leadViews, nowMs);
  const consentGapItems = buildConsentGapItems(leadViews);

  return (
    <div className="panel-grid">
      <div className="span-12 metric-grid">
        <StatCard label="Open leads" value={metrics.totalOpenLeads} hint="Current active pipeline" />
        <StatCard label="Hot leads" value={metrics.hotLeads} hint="Immediate handoff pressure" />
        <StatCard label="Overdue tasks" value={metrics.overdueTasks} hint="Needs same-day cleanup" />
        <StatCard
          label="Avg first response"
          value={`${metrics.avgFirstResponseMinutes} min`}
          hint="Measured from first inbound to first reply"
        />
      </div>

      <div className="span-7">
        <Card title="Today board" eyebrow="Priority view">
          <div className="health-list">
            {healthItems.map((item) => (
              <div key={item.id} className="health-item">
                <div className="inline-actions" style={{ justifyContent: "space-between" }}>
                  <Link href={`/leads/${item.id}`} className="link-text">
                    {item.name}
                  </Link>
                  <StatusBadge status={item.status} />
                </div>
                <p>{item.summary}</p>
                <div className="row-meta">
                  <span>{item.nextActionLabel}</span>
                  <span>{item.handoffRisk ? "Handoff review required" : "On track"}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="span-5">
        <Card title="Inventory signal" eyebrow="Available now">
          <div className="task-list">
            {state.vehicles.map((vehicle) => (
              <div key={vehicle.id} className="task-item">
                <strong>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </strong>
                <div className="row-meta">
                  <span>{vehicle.stockNumber}</span>
                  <span>{formatCurrency(vehicle.price)}</span>
                  <span>{vehicle.status}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="span-7">
        <Card
          title="Response watch"
          eyebrow="Nearest deadlines"
          action={
            <Link href="/leads" className="link-text">
              Open lead workspace
            </Link>
          }
        >
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Lead</th>
                  <th>Assigned</th>
                  <th>Status</th>
                  <th>Action clock</th>
                </tr>
              </thead>
              <tbody>
                {responseWatchItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <Link href={`/leads/${item.id}`} className="link-text">
                        {item.name}
                      </Link>
                      <p>{item.summary}</p>
                    </td>
                    <td>{item.assigneeName}</td>
                    <td><StatusBadge status={item.status} /></td>
                    <td>
                      {item.dueLabel}
                      <p>
                        {item.handoffRisk ? "Manager review pressure" : item.aiPaused ? "Human follow-up active" : "On track"}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="span-5">
        <Card title="Team load" eyebrow="Assignment pressure">
          <div className="task-list">
            {assigneeWorkloadItems.map((item) => (
              <div key={item.assigneeId} className="task-item">
                <strong>{item.assigneeName}</strong>
                <div className="row-meta">
                  <span>{item.openLeads} open</span>
                  <span>{item.hotLeads} hot</span>
                  <span>{item.criticalNow} critical</span>
                  <span>{item.appointments} appointments</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="span-7">
        <Card title="Audit pulse" eyebrow="What the system can prove">
          <div className="audit-list">
            {state.auditEvents.slice(0, 6).map((event) => (
              <div key={event.id} className="audit-item">
                <strong>{event.detail}</strong>
                <div className="row-meta">
                  <span>{event.action}</span>
                  <span>{event.actorName}</span>
                  <span>{formatDateTime(event.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="span-5">
        <Card title="Consent gaps" eyebrow="Outbound risk">
          <div className="task-list">
            {consentGapItems.length === 0 ? (
              <div className="task-item">
                <strong>No active consent gaps</strong>
                <p>Every visible open lead currently has SMS opt-in on file.</p>
              </div>
            ) : (
              consentGapItems.map((item) => (
                <div key={item.id} className="task-item">
                  <Link href={`/leads/${item.id}`} className="link-text">
                    {item.name}
                  </Link>
                  <div className="row-meta">
                    <span>{item.assigneeName}</span>
                    <span>{titleCase(item.lastChannel)}</span>
                    <span>{titleCase(item.source)}</span>
                  </div>
                  <p>SMS is blocked until opt-in is captured or the rep switches channels.</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
