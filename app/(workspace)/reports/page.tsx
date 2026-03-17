import { Card } from "@/components/ui/card";
import { requireCapability } from "@/server/services/auth-service";
import { getVisibleWorkspaceData, listLeadViews } from "@/server/services/lead-service";
import { computeDashboardMetrics } from "@/server/services/metrics-service";
import { formatDate } from "@/lib/utils";

export default async function ReportsPage() {
  const user = await requireCapability("report.view");
  const state = await getVisibleWorkspaceData(user);
  const leadViews = await listLeadViews(user);
  const metrics = computeDashboardMetrics(state.leads, state.tasks, state.conversations);

  const statusCounts = leadViews.reduce<Record<string, number>>((accumulator, leadView) => {
    accumulator[leadView.lead.status] = (accumulator[leadView.lead.status] || 0) + 1;
    return accumulator;
  }, {});

  return (
    <div className="panel-grid">
      <div className="span-6">
        <Card title="Operating metrics" eyebrow="Manager view">
          <div className="task-list">
            <div className="task-item">
              <strong>{metrics.avgFirstResponseMinutes} minutes average first response</strong>
              <p>Use this to prove after-hours coverage and compare against manual lead handling.</p>
            </div>
            <div className="task-item">
              <strong>{metrics.handoffRiskCount} leads near handoff failure</strong>
              <p>Hot leads with near-term action pressure or unresolved manager review.</p>
            </div>
            <div className="task-item">
              <strong>{metrics.overdueTasks} overdue tasks</strong>
              <p>These represent real revenue risk, not vanity activity.</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="span-6">
        <Card title="Pipeline mix" eyebrow="Status counts">
          <div className="task-list">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="task-item">
                <strong>{status.replaceAll("_", " ")}</strong>
                <p>{count} leads</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="span-12">
        <Card title="Audit export preview" eyebrow="Compliance-ready history">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Action</th>
                  <th>Actor</th>
                  <th>Detail</th>
                </tr>
              </thead>
              <tbody>
                {state.auditEvents.map((event) => (
                  <tr key={event.id}>
                    <td>{formatDate(event.createdAt)}</td>
                    <td>{event.action}</td>
                    <td>{event.actorName}</td>
                    <td>{event.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
