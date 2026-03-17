import { redirect } from "next/navigation";

import { hasCapability } from "@/lib/capabilities";
import { verifyPassword } from "@/lib/password";
import { createSession, getSession } from "@/lib/session";
import type { User } from "@/lib/types";
import { updateDatabase, readDatabase } from "@/server/store/file-store";
import { appendAuditEvent } from "@/server/services/audit-service";

export async function authenticate(email: string, password: string): Promise<User | null> {
  const state = await readDatabase();
  const user = state.users.find((entry) => entry.email.toLowerCase() === email.toLowerCase());

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }

  await createSession({ userId: user.id, role: user.role });

  await updateDatabase(async (draft) => {
    appendAuditEvent(draft, {
      action: "session.login",
      actorType: "user",
      actorId: user.id,
      actorName: user.name,
      subjectType: "session",
      subjectId: user.id,
      detail: "Signed into the dashboard."
    });

    return { state: draft, result: null };
  });

  return user;
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const state = await readDatabase();
  return state.users.find((user) => user.id === session.userId) || null;
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireCapability(capability: string): Promise<User> {
  const user = await requireUser();

  if (!hasCapability(user.role, capability)) {
    redirect("/dashboard");
  }

  return user;
}
