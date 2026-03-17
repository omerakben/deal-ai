import Link from "next/link";

import { loginAction } from "@/server/actions";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Sign In</p>
        <h1>Access the dealership workspace</h1>
        <p>
          Use one of the seeded demo accounts to test the owner, manager, or rep experience.
        </p>

        {params.error === "invalid" ? (
          <div className="notice error-notice">The email or password did not match a seeded user.</div>
        ) : null}

        <form action={loginAction}>
          <div className="split-row">
            <label>
              Email
              <input name="email" type="email" placeholder="owner@sunsetmotors.test" required />
            </label>
            <label>
              Password
              <input name="password" type="password" placeholder="demo1234" required />
            </label>
          </div>
          <div className="inline-actions">
            <button type="submit" className="button">
              Sign in
            </button>
            <Link href="/" className="link-text">
              Back to overview
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
