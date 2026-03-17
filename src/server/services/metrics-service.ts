import { minutesBetween } from "@/lib/utils";
import type { Conversation, DashboardMetrics, Lead, Task } from "@/lib/types";

export function computeAverageFirstResponseMinutes(leads: Lead[], conversations: Conversation[]): number {
  const responseTimes = leads
    .map((lead) => {
      const conversation = conversations.find((entry) => entry.leadId === lead.id);

      if (!conversation) {
        return null;
      }

      const firstCustomer = conversation.messages.find((message) => message.authorType === "customer");
      const firstReply = conversation.messages.find(
        (message) =>
          (message.authorType === "user" || message.authorType === "ai") &&
          firstCustomer &&
          new Date(message.createdAt).getTime() >= new Date(firstCustomer.createdAt).getTime()
      );

      if (!firstCustomer || !firstReply) {
        return null;
      }

      return minutesBetween(firstCustomer.createdAt, firstReply.createdAt);
    })
    .filter((value): value is number => value !== null);

  if (responseTimes.length === 0) {
    return 0;
  }

  return Math.round(responseTimes.reduce((sum, value) => sum + value, 0) / responseTimes.length);
}

export function computeDashboardMetrics(leads: Lead[], tasks: Task[], conversations: Conversation[]): DashboardMetrics {
  const openLeads = leads.filter((lead) => !lead.status.startsWith("closed"));

  return {
    totalOpenLeads: openLeads.length,
    hotLeads: leads.filter((lead) => lead.status === "hot").length,
    overdueTasks: tasks.filter(
      (task) => task.status === "open" && new Date(task.dueAt).getTime() < Date.now()
    ).length,
    appointments: leads.filter((lead) => lead.status === "appointment_set").length,
    avgFirstResponseMinutes: computeAverageFirstResponseMinutes(leads, conversations),
    handoffRiskCount: leads.filter(
      (lead) =>
        lead.status === "hot" &&
        new Date(lead.nextActionAt).getTime() < Date.now() + 1000 * 60 * 90
    ).length
  };
}
