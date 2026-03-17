import Link from "next/link";

export default function NotFound() {
  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Not Found</p>
        <h1>The page or lead record was not found.</h1>
        <p>Return to the workspace and continue from the dashboard.</p>
        <div className="button-row">
          <Link href="/dashboard" className="button">
            Back to dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
