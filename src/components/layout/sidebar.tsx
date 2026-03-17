import type { Route } from "next";
import Link from "next/link";

import { hasCapability } from "@/lib/capabilities";
import type { UserRole } from "@/lib/types";

export function Sidebar({ role }: { role: UserRole }) {
  const links: { href: Route; label: string }[] = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/leads", label: "Leads" },
    { href: "/widget", label: "Widget Preview" }
  ];

  if (hasCapability(role, "report.view")) {
    links.push({ href: "/reports", label: "Reports" });
  }

  if (hasCapability(role, "settings.manage")) {
    links.push({ href: "/settings", label: "Settings" });
  }

  return (
    <aside className="sidebar">
      <div>
        <p className="sidebar-brand">Deal AI</p>
        <p className="sidebar-copy">Inbox-first engagement for dealerships under pressure.</p>
      </div>
      <nav className="sidebar-nav">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="nav-link">
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
