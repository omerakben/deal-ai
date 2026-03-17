import { redirect } from "next/navigation";

import { Sidebar } from "@/components/layout/sidebar";
import { logoutAction } from "@/server/actions";
import { requireUser } from "@/server/services/auth-service";
import { getWorkspaceData } from "@/server/services/lead-service";

export default async function WorkspaceLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const state = await getWorkspaceData();

  if (!state.organization.setupCompleted) {
    redirect("/setup");
  }

  return (
    <div className="workspace-shell">
      <Sidebar role={user.role} />
      <div className="workspace-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">{state.organization.name}</p>
            <h1>{user.title} workspace</h1>
          </div>
          <form action={logoutAction}>
            <button className="button-secondary" type="submit">
              Sign out
            </button>
          </form>
        </header>
        {children}
      </div>
    </div>
  );
}
