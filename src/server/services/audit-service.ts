import type { AppDatabase, AuditActorType } from "@/lib/types";

export function appendAuditEvent(
  state: AppDatabase,
  input: {
    action: string;
    actorType: AuditActorType;
    actorId: string;
    actorName: string;
    subjectType: "organization" | "lead" | "message" | "task" | "user" | "session";
    subjectId: string;
    detail: string;
  }
): AppDatabase {
  state.auditEvents.unshift({
    id: `audit_${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    ...input
  });

  return state;
}
