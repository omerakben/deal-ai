import Link from "next/link";

import { getWorkspaceData } from "@/server/services/lead-service";
import { widgetLeadAction } from "@/server/actions";

export default async function WidgetPage({
  searchParams
}: {
  searchParams: Promise<{ created?: string; error?: string }>;
}) {
  const params = await searchParams;
  const state = await getWorkspaceData();

  return (
    <main className="widget-shell">
      <section className="widget-card">
        <p className="eyebrow">Widget Preview</p>
        <h1>Embeddable capture surface for after-hours leads</h1>
        <p>
          This is the MVP chat-widget stand-in. It captures intent and creates a lead in the main
          workspace without needing external messaging providers.
        </p>

        {params.created === "1" ? (
          <div className="notice">Lead captured. Open the dashboard to see the new record and audit trail.</div>
        ) : null}
        {params.error === "missing" ? (
          <div className="notice error-notice">Name, phone, and a question are required.</div>
        ) : null}

        <form action={widgetLeadAction}>
          <div className="split-row">
            <label>
              Name
              <input name="name" placeholder="James Carter" required />
            </label>
            <label>
              Phone
              <input name="phone" placeholder="(919) 555-0164" required />
            </label>
          </div>
          <label>
            Email
            <input name="email" type="email" placeholder="james@example.com" />
          </label>
          <label>
            What are you looking for?
            <textarea
              name="question"
              placeholder="I’m looking for a midsize SUV under $25k and could come by this weekend."
              required
            />
          </label>
          <label className="checkbox-row">
            <input name="smsOptIn" type="checkbox" />
            <span>{state.organization.preferredContactDisclosure}</span>
          </label>
          <div className="inline-actions">
            <button className="button" type="submit">
              Capture lead
            </button>
            <Link href="/login" className="link-text">
              Go to workspace
            </Link>
          </div>
        </form>
      </section>

      <section className="widget-card">
        <p className="eyebrow">Embed Surface</p>
        <h2>Script loader and API endpoint</h2>
        <p>
          Use this script on any site to mount a lightweight lead-capture form that posts into the same
          file-backed demo store through <code>/api/widget/lead</code>.
        </p>
        <pre style={{ overflowX: "auto" }}>
          <code>{`<div data-deal-ai-widget data-title="Chat with our team"></div>
<script
  src="http://localhost:3000/widget/loader.js"
  data-selector="[data-deal-ai-widget]"
></script>`}</code>
        </pre>
        <p>
          The loader accepts optional <code>data-endpoint</code>, <code>data-button</code>, and{" "}
          <code>data-disclosure</code> attributes. It sends JSON to <code>POST /api/widget/lead</code>.
        </p>
      </section>
    </main>
  );
}
