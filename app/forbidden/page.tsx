import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Access limited</p>
        <h1>This workspace area is restricted by role.</h1>
        <p>
          The MVP keeps owner, manager, and rep permissions explicit so demo data does not imply that
          every user can reassign leads or manage dealership settings.
        </p>
        <div className="inline-actions">
          <Link href="/dashboard" className="button">
            Return to dashboard
          </Link>
          <Link href="/login" className="link-text">
            Switch account
          </Link>
        </div>
      </section>
    </main>
  );
}
