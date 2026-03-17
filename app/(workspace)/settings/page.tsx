import { Card } from "@/components/ui/card";
import { requireCapability } from "@/server/services/auth-service";
import { getWorkspaceData } from "@/server/services/lead-service";

export default async function SettingsPage() {
  await requireCapability("settings.manage");
  const state = await getWorkspaceData();

  return (
    <div className="panel-grid">
      <div className="span-6">
        <Card title="Organization" eyebrow="Operational profile">
          <div className="detail-list">
            <div>
              <strong>Name</strong>
              <p>{state.organization.name}</p>
            </div>
            <div>
              <strong>Website</strong>
              <p>{state.organization.website}</p>
            </div>
            <div>
              <strong>Disclosure</strong>
              <p>{state.organization.preferredContactDisclosure}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="span-6">
        <Card title="Channel readiness" eyebrow="Credentials still required">
          <div className="task-list">
            <div className="task-item">
              <strong>SMS</strong>
              <p>Provider adapter designed. Real Twilio credentials and 10DLC setup are still required.</p>
            </div>
            <div className="task-item">
              <strong>Email</strong>
              <p>Provider adapter designed. Real Resend or similar credentials are still required.</p>
            </div>
            <div className="task-item">
              <strong>AI provider</strong>
              <p>Local bounded copilot works now. External model hookup remains optional.</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="span-12">
        <Card title="Team and roles" eyebrow="Clear role boundaries">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Title</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {state.users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.role}</td>
                    <td>{user.title}</td>
                    <td>{user.email}</td>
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
