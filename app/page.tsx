import Link from "next/link";

export default function HomePage() {
  return (
    <main className="landing">
      <section className="landing-hero">
        <div className="hero-card">
          <p className="eyebrow">Unified Product Direction</p>
          <h1>Deal AI turns missed dealership leads into a managed daily workflow.</h1>
          <p>
            This MVP combines the repo research into one clear product: an inbox-first engagement layer
            for small independent dealerships. It captures leads, keeps conversation context in one
            place, flags handoff risk, and gives managers audit-ready visibility.
          </p>
          <div className="button-row">
            <Link href="/login" className="button">
              Open dashboard
            </Link>
            <Link href="/widget" className="button-secondary">
              Preview chat widget
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <p className="eyebrow">Demo access</p>
          <div className="stack-list">
            <div>
              <strong>Owner</strong>
              <p>`owner@sunsetmotors.test` / `demo1234`</p>
            </div>
            <div>
              <strong>Manager</strong>
              <p>`manager@sunsetmotors.test` / `demo1234`</p>
            </div>
            <div>
              <strong>Rep</strong>
              <p>`rep@sunsetmotors.test` / `demo1234`</p>
            </div>
          </div>
        </div>
      </section>

      <section className="panel-grid" style={{ marginTop: "1.5rem" }}>
        <div className="card span-4">
          <p className="eyebrow">Wedge</p>
          <h2>Speed + memory + handoff proof</h2>
          <p>
            The app is intentionally not a DMS. It focuses on response speed, unified conversations,
            and manager confidence that leads are not disappearing into personal phones or dead inboxes.
          </p>
        </div>
        <div className="card span-4">
          <p className="eyebrow">MVP</p>
          <h2>Built around complete flows</h2>
          <p>
            Setup, dashboard, lead detail, AI-assisted reply drafting, reporting, widget capture, and
            audit logging are all connected through the same domain model.
          </p>
        </div>
        <div className="card span-4">
          <p className="eyebrow">Reality</p>
          <h2>Demo-friendly, production-shaped</h2>
          <p>
            Local mode runs on a file-backed repository so the product works without credentials. The
            docs and migrations describe the Postgres shape for a production deployment.
          </p>
        </div>
      </section>
    </main>
  );
}
