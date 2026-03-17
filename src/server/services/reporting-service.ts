import type { LeadStatus, LeadView } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

interface ResponseWatchItem {
  id: string;
  name: string;
  assigneeName: string;
  status: LeadStatus;
  summary: string;
  dueAtMs: number;
  dueLabel: string;
  handoffRisk: boolean;
  aiPaused: boolean;
}

interface AssigneeWorkloadItem {
  assigneeId: string;
  assigneeName: string;
  openLeads: number;
  hotLeads: number;
  criticalNow: number;
  appointments: number;
}

interface ConsentGapItem {
  id: string;
  name: string;
  assigneeName: string;
  lastChannel: string;
  source: string;
}

function earliestOpenTaskAt(leadView: LeadView): number {
  const dueAt = leadView.tasks
    .filter((task) => task.status === "open")
    .map((task) => new Date(task.dueAt).getTime())
    .filter((value) => Number.isFinite(value));

  if (dueAt.length === 0) {
    return Number.POSITIVE_INFINITY;
  }

  return Math.min(...dueAt);
}

function getOperationalDueAtMs(leadView: LeadView): number {
  return Math.min(new Date(leadView.lead.nextActionAt).getTime(), earliestOpenTaskAt(leadView));
}

function isClosedStatus(status: LeadStatus): boolean {
  return status === "closed_won" || status === "closed_lost";
}

function hasHandoffRisk(leadView: LeadView): boolean {
  return (
    leadView.tasks.some((task) => task.type === "handoff" && task.status === "open") ||
    leadView.lead.tags.includes("overdue")
  );
}

function isAiPaused(leadView: LeadView, nowMs: number): boolean {
  return leadView.lead.aiPausedUntil ? new Date(leadView.lead.aiPausedUntil).getTime() > nowMs : false;
}

function getUrgencyBucket(leadView: LeadView, nowMs: number): "critical" | "due_soon" | "upcoming" {
  const deltaMs = getOperationalDueAtMs(leadView) - nowMs;

  if (deltaMs <= 0) {
    return "critical";
  }

  if (deltaMs <= 1000 * 60 * 60 * 2) {
    return "due_soon";
  }

  return "upcoming";
}

function formatDueLabel(dueAtMs: number, nowMs: number): string {
  if (!Number.isFinite(dueAtMs)) {
    return "No active due time";
  }

  const deltaMinutes = Math.round((dueAtMs - nowMs) / 60000);

  if (deltaMinutes <= 0) {
    if (deltaMinutes === 0) {
      return "Due now";
    }

    const overdueMinutes = Math.abs(deltaMinutes);
    return overdueMinutes < 60
      ? `${overdueMinutes}m overdue`
      : `${Math.round(overdueMinutes / 60)}h overdue`;
  }

  return deltaMinutes < 60 ? `Due in ${deltaMinutes}m` : `Due in ${Math.round(deltaMinutes / 60)}h`;
}

export function buildLeadHealthItems(leadViews: LeadView[], nowMs = Date.now()) {
  return leadViews
    .filter((leadView) => !isClosedStatus(leadView.lead.status))
    .sort((a, b) => getOperationalDueAtMs(a) - getOperationalDueAtMs(b))
    .slice(0, 5)
    .map((leadView) => ({
      id: leadView.lead.id,
      name: leadView.lead.name,
      status: leadView.lead.status,
      summary: leadView.lead.intentSummary,
      nextActionLabel:
        getUrgencyBucket(leadView, nowMs) === "critical"
          ? `Overdue since ${formatDateTime(leadView.lead.nextActionAt)}`
          : `Next action ${formatDateTime(leadView.lead.nextActionAt)}`,
      handoffRisk: hasHandoffRisk(leadView)
    }));
}

export function buildResponseWatchItems(leadViews: LeadView[], nowMs = Date.now()): ResponseWatchItem[] {
  return leadViews
    .filter((leadView) => !isClosedStatus(leadView.lead.status))
    .map((leadView) => {
      const dueAtMs = getOperationalDueAtMs(leadView);

      return {
        id: leadView.lead.id,
        name: leadView.lead.name,
        assigneeName: leadView.assignee.name,
        status: leadView.lead.status,
        summary: leadView.lead.intentSummary,
        dueAtMs,
        dueLabel: formatDueLabel(dueAtMs, nowMs),
        handoffRisk: hasHandoffRisk(leadView),
        aiPaused: isAiPaused(leadView, nowMs)
      };
    })
    .sort((a, b) => a.dueAtMs - b.dueAtMs || Number(b.handoffRisk) - Number(a.handoffRisk) || a.name.localeCompare(b.name))
    .slice(0, 6);
}

export function buildAssigneeWorkloadItems(
  leadViews: LeadView[],
  nowMs = Date.now()
): AssigneeWorkloadItem[] {
  const byAssignee = new Map<string, AssigneeWorkloadItem>();

  for (const leadView of leadViews) {
    if (isClosedStatus(leadView.lead.status)) {
      continue;
    }

    const existing = byAssignee.get(leadView.assignee.id) || {
      assigneeId: leadView.assignee.id,
      assigneeName: leadView.assignee.name,
      openLeads: 0,
      hotLeads: 0,
      criticalNow: 0,
      appointments: 0
    };

    existing.openLeads += 1;

    if (leadView.lead.status === "hot") {
      existing.hotLeads += 1;
    }

    if (getUrgencyBucket(leadView, nowMs) === "critical") {
      existing.criticalNow += 1;
    }

    if (leadView.lead.status === "appointment_set") {
      existing.appointments += 1;
    }

    byAssignee.set(leadView.assignee.id, existing);
  }

  return [...byAssignee.values()].sort(
    (a, b) => b.criticalNow - a.criticalNow || b.openLeads - a.openLeads || a.assigneeName.localeCompare(b.assigneeName)
  );
}

export function buildConsentGapItems(leadViews: LeadView[]): ConsentGapItem[] {
  return leadViews
    .filter((leadView) => !isClosedStatus(leadView.lead.status) && !leadView.lead.consent.smsOptIn)
    .sort((a, b) => new Date(b.lead.updatedAt).getTime() - new Date(a.lead.updatedAt).getTime())
    .slice(0, 5)
    .map((leadView) => ({
      id: leadView.lead.id,
      name: leadView.lead.name,
      assigneeName: leadView.assignee.name,
      lastChannel: leadView.lead.lastChannel,
      source: leadView.lead.source
    }));
}
