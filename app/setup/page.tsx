import { requireUser } from "@/server/services/auth-service";
import { getWorkspaceData } from "@/server/services/lead-service";
import { setupAction } from "@/server/actions";

export default async function SetupPage() {
  const user = await requireUser();
  const state = await getWorkspaceData();
  const org = state.organization;

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Onboarding</p>
        <h1>{org.setupCompleted ? "Update dealership settings" : "Complete the first-run setup"}</h1>
        <p>
          This keeps the MVP honest about onboarding. Dealers need a clear starting point before leads,
          numbers, and consent language become trustworthy.
        </p>
        <div className="notice">Signed in as {user.name}. Default business hours and digest recipients are already seeded.</div>
        <form action={setupAction}>
          <div className="split-row">
            <label>
              Dealership name
              <input name="name" defaultValue={org.name} required />
            </label>
            <label>
              Website
              <input name="website" defaultValue={org.website} required />
            </label>
          </div>
          <div className="split-row">
            <label>
              Phone
              <input name="phone" defaultValue={org.phone} required />
            </label>
            <label>
              City, State
              <input name="city" defaultValue={org.city} required />
            </label>
          </div>
          <label>
            State
            <input name="state" defaultValue={org.state} required />
          </label>
          <label>
            SMS disclosure
            <textarea name="disclosure" defaultValue={org.preferredContactDisclosure} required />
          </label>
          <button type="submit" className="button">
            Save and enter workspace
          </button>
        </form>
      </section>
    </main>
  );
}
