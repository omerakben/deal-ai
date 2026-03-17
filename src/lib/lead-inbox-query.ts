import type { LeadSource, LeadStatus, LeadView, MessageChannel } from "@/lib/types";

type SearchParamInput = Record<string, string | string[] | undefined>;

export type LeadInboxUrgency = "all" | "critical" | "due_soon" | "upcoming";
export type LeadInboxAiState = "all" | "active" | "paused";
export type LeadInboxSort =
  | "next_action_asc"
  | "next_action_desc"
  | "updated_desc"
  | "updated_asc"
  | "name_asc"
  | "name_desc";

export interface LeadInboxQuery {
  q: string;
  status: LeadStatus | "all";
  source: LeadSource | "all";
  channel: MessageChannel | "all";
  assigneeId: string | "all";
  ai: LeadInboxAiState;
  urgency: LeadInboxUrgency;
  sort: LeadInboxSort;
}

export interface LeadInboxQueueSnapshot {
  total: number;
  critical: number;
  dueSoon: number;
  upcoming: number;
  aiPaused: number;
  openTaskLeads: number;
}

const leadStatuses: LeadStatus[] = [
  "new",
  "engaged",
  "hot",
  "awaiting_customer",
  "appointment_set",
  "nurture",
  "closed_won",
  "closed_lost"
];
const leadSources: LeadSource[] = ["web_chat", "website_form", "sms", "email", "marketplace"];
const messageChannels: MessageChannel[] = ["web_chat", "sms", "email", "note", "system"];
const aiStates: LeadInboxAiState[] = ["all", "active", "paused"];
const urgencyLevels: LeadInboxUrgency[] = ["all", "critical", "due_soon", "upcoming"];
const sortOptions: LeadInboxSort[] = [
  "next_action_asc",
  "next_action_desc",
  "updated_desc",
  "updated_asc",
  "name_asc",
  "name_desc"
];

export const LEAD_INBOX_STATUS_OPTIONS = ["all", ...leadStatuses] as const;
export const LEAD_INBOX_SOURCE_OPTIONS = ["all", ...leadSources] as const;
export const LEAD_INBOX_CHANNEL_OPTIONS = ["all", ...messageChannels] as const;
export const LEAD_INBOX_AI_OPTIONS = aiStates;
export const LEAD_INBOX_URGENCY_OPTIONS = urgencyLevels;
export const LEAD_INBOX_SORT_OPTIONS = sortOptions;

function readParam(input: SearchParamInput, key: string): string {
  const value = input[key];

  if (Array.isArray(value)) {
    return value[0] || "";
  }

  return value || "";
}

function parseEnum<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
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

function timingReference(leadView: LeadView): number {
  return Math.min(new Date(leadView.lead.nextActionAt).getTime(), earliestOpenTaskAt(leadView));
}

export function getLeadUrgencyDueAtMs(leadView: LeadView): number {
  return timingReference(leadView);
}

export function isLeadAiPaused(leadView: LeadView, nowMs: number): boolean {
  const pausedUntil = leadView.lead.aiPausedUntil;

  if (!pausedUntil) {
    return false;
  }

  return new Date(pausedUntil).getTime() > nowMs;
}

export function getLeadUrgencyBucket(
  leadView: LeadView,
  nowMs: number
): Exclude<LeadInboxUrgency, "all"> {
  const deltaMs = timingReference(leadView) - nowMs;

  if (deltaMs <= 0) {
    return "critical";
  }

  if (deltaMs <= 1000 * 60 * 60 * 2) {
    return "due_soon";
  }

  return "upcoming";
}

export function parseLeadInboxQuery(searchParams: SearchParamInput): LeadInboxQuery {
  const q = readParam(searchParams, "q").trim();
  const status = parseEnum(readParam(searchParams, "status"), LEAD_INBOX_STATUS_OPTIONS, "all");
  const source = parseEnum(readParam(searchParams, "source"), LEAD_INBOX_SOURCE_OPTIONS, "all");
  const channel = parseEnum(readParam(searchParams, "channel"), LEAD_INBOX_CHANNEL_OPTIONS, "all");
  const ai = parseEnum(readParam(searchParams, "ai"), LEAD_INBOX_AI_OPTIONS, "all");
  const urgency = parseEnum(readParam(searchParams, "urgency"), LEAD_INBOX_URGENCY_OPTIONS, "all");
  const sort = parseEnum(readParam(searchParams, "sort"), LEAD_INBOX_SORT_OPTIONS, "next_action_asc");
  const assigneeId = readParam(searchParams, "assigneeId").trim() || "all";

  return { q, status, source, channel, assigneeId, ai, urgency, sort };
}

function queryMatches(leadView: LeadView, query: string): boolean {
  if (!query) {
    return true;
  }

  const haystack = [
    leadView.lead.name,
    leadView.lead.email,
    leadView.lead.phone,
    leadView.lead.intentSummary,
    leadView.assignee.name,
    leadView.lead.tags.join(" "),
    leadView.vehicle ? `${leadView.vehicle.year} ${leadView.vehicle.make} ${leadView.vehicle.model}` : ""
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(normalizeText(query));
}

export function buildLeadInboxQueueSnapshot(
  leadViews: LeadView[],
  nowMs: number
): LeadInboxQueueSnapshot {
  let critical = 0;
  let dueSoon = 0;
  let upcoming = 0;
  let aiPaused = 0;
  let openTaskLeads = 0;

  for (const leadView of leadViews) {
    const urgency = getLeadUrgencyBucket(leadView, nowMs);

    if (urgency === "critical") {
      critical += 1;
    } else if (urgency === "due_soon") {
      dueSoon += 1;
    } else {
      upcoming += 1;
    }

    if (isLeadAiPaused(leadView, nowMs)) {
      aiPaused += 1;
    }

    if (leadView.tasks.some((task) => task.status === "open")) {
      openTaskLeads += 1;
    }
  }

  return {
    total: leadViews.length,
    critical,
    dueSoon,
    upcoming,
    aiPaused,
    openTaskLeads
  };
}

function applySort(leadViews: LeadView[], sort: LeadInboxSort): LeadView[] {
  const sorted = [...leadViews];

  sorted.sort((a, b) => {
    if (sort === "name_asc") {
      return a.lead.name.localeCompare(b.lead.name);
    }

    if (sort === "name_desc") {
      return b.lead.name.localeCompare(a.lead.name);
    }

    if (sort === "updated_asc") {
      return new Date(a.lead.updatedAt).getTime() - new Date(b.lead.updatedAt).getTime();
    }

    if (sort === "updated_desc") {
      return new Date(b.lead.updatedAt).getTime() - new Date(a.lead.updatedAt).getTime();
    }

    if (sort === "next_action_desc") {
      return timingReference(b) - timingReference(a);
    }

    return timingReference(a) - timingReference(b);
  });

  return sorted;
}

export function filterLeadInbox(
  leadViews: LeadView[],
  query: LeadInboxQuery,
  nowMs: number
): LeadView[] {
  const filtered = leadViews.filter((leadView) => {
    if (!queryMatches(leadView, query.q)) {
      return false;
    }

    if (query.status !== "all" && leadView.lead.status !== query.status) {
      return false;
    }

    if (query.source !== "all" && leadView.lead.source !== query.source) {
      return false;
    }

    if (query.channel !== "all" && leadView.lead.lastChannel !== query.channel) {
      return false;
    }

    if (query.assigneeId !== "all" && leadView.assignee.id !== query.assigneeId) {
      return false;
    }

    if (query.ai !== "all") {
      const paused = isLeadAiPaused(leadView, nowMs);

      if (query.ai === "paused" && !paused) {
        return false;
      }

      if (query.ai === "active" && paused) {
        return false;
      }
    }

    if (query.urgency !== "all" && getLeadUrgencyBucket(leadView, nowMs) !== query.urgency) {
      return false;
    }

    return true;
  });

  return applySort(filtered, query.sort);
}
