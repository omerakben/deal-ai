import type { UserRole } from "@/lib/types";

const roleCapabilities: Record<UserRole, string[]> = {
  owner: [
    "dashboard.view",
    "lead.view_all",
    "lead.assign",
    "lead.update_status",
    "task.manage_all",
    "message.send",
    "message.approve_high_risk",
    "audit.view",
    "report.view",
    "settings.manage"
  ],
  manager: [
    "dashboard.view",
    "lead.view_all",
    "lead.assign",
    "lead.update_status",
    "task.manage_all",
    "message.send",
    "message.approve_high_risk",
    "audit.view",
    "report.view"
  ],
  rep: ["dashboard.view", "lead.view_assigned", "lead.update_status", "message.send", "report.view_self"]
};

export function hasCapability(role: UserRole, capability: string): boolean {
  return roleCapabilities[role].includes(capability);
}
