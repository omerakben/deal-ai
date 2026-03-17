import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AppDatabase, User } from "../../lib/types";

type LeadServiceModule = typeof import("./lead-service");

const currentTime = "2026-03-16T12:00:00.000Z";

const ownerUser: User = {
  id: "user_owner",
  name: "Danny Flores",
  email: "owner@example.com",
  role: "owner",
  title: "Dealer Owner",
  initials: "DF",
  passwordHash: "hash",
  phone: "(919) 555-0101"
};

const managerUser: User = {
  id: "user_manager",
  name: "Maria Brooks",
  email: "manager@example.com",
  role: "manager",
  title: "Sales Manager",
  initials: "MB",
  passwordHash: "hash",
  phone: "(919) 555-0102"
};

const repUser: User = {
  id: "user_rep",
  name: "Marcus Lee",
  email: "rep@example.com",
  role: "rep",
  title: "Sales Rep",
  initials: "ML",
  passwordHash: "hash",
  phone: "(919) 555-0103"
};

const repTwoUser: User = {
  id: "user_rep_two",
  name: "Avery Chen",
  email: "rep-two@example.com",
  role: "rep",
  title: "Sales Rep",
  initials: "AC",
  passwordHash: "hash",
  phone: "(919) 555-0104"
};

let mockState: AppDatabase;
let leadService: LeadServiceModule;

function buildBaseDatabase(): AppDatabase {
  return {
    organization: {
      id: "org_1",
      name: "Sunset Motors",
      city: "Raleigh",
      state: "NC",
      timezone: "America/New_York",
      website: "https://example.com",
      phone: "(919) 555-0100",
      setupCompleted: true,
      preferredContactDisclosure: "Reply STOP to opt out.",
      businessHours: ["Mon-Fri 9-6"],
      dailyDigestRecipients: ["owner@example.com"]
    },
    users: [ownerUser, managerUser, repUser, repTwoUser],
    vehicles: [],
    leads: [
      {
        id: "lead_rep",
        name: "Visible Lead",
        phone: "(919) 555-0105",
        email: "visible@example.com",
        status: "hot",
        source: "web_chat",
        assignedUserId: repUser.id,
        vehicleId: null,
        createdAt: "2026-03-16T09:00:00.000Z",
        updatedAt: "2026-03-16T11:00:00.000Z",
        lastInboundAt: "2026-03-16T10:30:00.000Z",
        nextActionAt: "2026-03-16T13:00:00.000Z",
        tags: ["after_hours"],
        intentSummary: "Asked about pricing and test drive availability.",
        lastChannel: "web_chat",
        aiPausedUntil: null,
        consent: {
          smsOptIn: true,
          smsOptInAt: "2026-03-16T09:00:00.000Z",
          source: "widget"
        }
      },
      {
        id: "lead_other",
        name: "Hidden Lead",
        phone: "(919) 555-0106",
        email: "hidden@example.com",
        status: "new",
        source: "email",
        assignedUserId: repTwoUser.id,
        vehicleId: null,
        createdAt: "2026-03-16T08:00:00.000Z",
        updatedAt: "2026-03-16T10:00:00.000Z",
        lastInboundAt: "2026-03-16T10:00:00.000Z",
        nextActionAt: "2026-03-16T12:30:00.000Z",
        tags: [],
        intentSummary: "Interested in a midsize SUV this week.",
        lastChannel: "email",
        aiPausedUntil: null,
        consent: {
          smsOptIn: false,
          smsOptInAt: null,
          source: "email"
        }
      }
    ],
    conversations: [
      {
        id: "conv_rep",
        leadId: "lead_rep",
        summary: "Visible conversation",
        messages: [
          {
            id: "msg_visible",
            conversationId: "conv_rep",
            channel: "web_chat",
            authorType: "customer",
            authorName: "Visible Lead",
            body: "Can I come by this afternoon?",
            createdAt: "2026-03-16T10:30:00.000Z",
            deliveredAt: "2026-03-16T10:30:00.000Z"
          }
        ]
      },
      {
        id: "conv_other",
        leadId: "lead_other",
        summary: "Hidden conversation",
        messages: [
          {
            id: "msg_hidden",
            conversationId: "conv_other",
            channel: "email",
            authorType: "customer",
            authorName: "Hidden Lead",
            body: "Is this still available?",
            createdAt: "2026-03-16T10:00:00.000Z",
            deliveredAt: "2026-03-16T10:00:00.000Z"
          }
        ]
      }
    ],
    tasks: [
      {
        id: "task_rep_owned",
        leadId: "lead_rep",
        title: "Follow up by text",
        type: "follow_up",
        status: "open",
        dueAt: "2026-03-16T12:45:00.000Z",
        ownerUserId: repUser.id
      },
      {
        id: "task_rep_other_owner",
        leadId: "lead_rep",
        title: "Manager review",
        type: "handoff",
        status: "open",
        dueAt: "2026-03-16T13:15:00.000Z",
        ownerUserId: repTwoUser.id
      },
      {
        id: "task_hidden_access",
        leadId: "lead_other",
        title: "Call back",
        type: "follow_up",
        status: "open",
        dueAt: "2026-03-16T13:30:00.000Z",
        ownerUserId: repUser.id
      }
    ],
    auditEvents: [
      {
        id: "audit_visible_lead",
        action: "lead.updated",
        actorType: "user",
        actorId: repUser.id,
        actorName: repUser.name,
        subjectType: "lead",
        subjectId: "lead_rep",
        detail: "Visible lead event",
        createdAt: "2026-03-16T11:05:00.000Z"
      },
      {
        id: "audit_hidden_lead",
        action: "lead.updated",
        actorType: "user",
        actorId: repTwoUser.id,
        actorName: repTwoUser.name,
        subjectType: "lead",
        subjectId: "lead_other",
        detail: "Hidden lead event",
        createdAt: "2026-03-16T11:00:00.000Z"
      },
      {
        id: "audit_visible_message",
        action: "message.sent",
        actorType: "user",
        actorId: repUser.id,
        actorName: repUser.name,
        subjectType: "message",
        subjectId: "msg_visible",
        detail: "Visible message event",
        createdAt: "2026-03-16T10:59:00.000Z"
      },
      {
        id: "audit_hidden_message",
        action: "message.sent",
        actorType: "user",
        actorId: repTwoUser.id,
        actorName: repTwoUser.name,
        subjectType: "message",
        subjectId: "msg_hidden",
        detail: "Hidden message event",
        createdAt: "2026-03-16T10:58:00.000Z"
      },
      {
        id: "audit_visible_task",
        action: "task.completed",
        actorType: "user",
        actorId: repUser.id,
        actorName: repUser.name,
        subjectType: "task",
        subjectId: "task_rep_owned",
        detail: "Visible task event",
        createdAt: "2026-03-16T10:57:00.000Z"
      },
      {
        id: "audit_hidden_task",
        action: "task.completed",
        actorType: "user",
        actorId: repTwoUser.id,
        actorName: repTwoUser.name,
        subjectType: "task",
        subjectId: "task_hidden_access",
        detail: "Hidden task event",
        createdAt: "2026-03-16T10:56:00.000Z"
      },
      {
        id: "audit_rep_session",
        action: "session.login",
        actorType: "user",
        actorId: repUser.id,
        actorName: repUser.name,
        subjectType: "session",
        subjectId: repUser.id,
        detail: "Rep logged in",
        createdAt: "2026-03-16T10:55:00.000Z"
      },
      {
        id: "audit_other_session",
        action: "session.login",
        actorType: "user",
        actorId: managerUser.id,
        actorName: managerUser.name,
        subjectType: "session",
        subjectId: managerUser.id,
        detail: "Manager logged in",
        createdAt: "2026-03-16T10:54:00.000Z"
      },
      {
        id: "audit_rep_user",
        action: "user.updated",
        actorType: "user",
        actorId: managerUser.id,
        actorName: managerUser.name,
        subjectType: "user",
        subjectId: repUser.id,
        detail: "Rep profile updated",
        createdAt: "2026-03-16T10:53:00.000Z"
      },
      {
        id: "audit_other_user",
        action: "user.updated",
        actorType: "user",
        actorId: managerUser.id,
        actorName: managerUser.name,
        subjectType: "user",
        subjectId: managerUser.id,
        detail: "Manager profile updated",
        createdAt: "2026-03-16T10:52:00.000Z"
      },
      {
        id: "audit_org",
        action: "organization.updated",
        actorType: "user",
        actorId: ownerUser.id,
        actorName: ownerUser.name,
        subjectType: "organization",
        subjectId: "org_1",
        detail: "Organization updated",
        createdAt: "2026-03-16T10:51:00.000Z"
      }
    ]
  };
}

function getLead(leadId: string) {
  const lead = mockState.leads.find((entry) => entry.id === leadId);

  if (!lead) {
    throw new Error(`Missing lead ${leadId}`);
  }

  return lead;
}

function getTask(taskId: string) {
  const task = mockState.tasks.find((entry) => entry.id === taskId);

  if (!task) {
    throw new Error(`Missing task ${taskId}`);
  }

  return task;
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(currentTime));
  mockState = buildBaseDatabase();

  vi.resetModules();
  vi.doMock("@/server/store/file-store", () => ({
    readDatabase: async () => structuredClone(mockState),
    updateDatabase: async <T>(
      updater:
        | ((state: AppDatabase) => Promise<{ state: AppDatabase; result: T }>)
        | ((state: AppDatabase) => { state: AppDatabase; result: T })
    ): Promise<T> => {
      const { state, result } = await updater(structuredClone(mockState));
      mockState = state;
      return result;
    }
  }));

  leadService = await import("./lead-service");
});

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("lead-service", () => {
  it("scopes workspace data to rep-assigned leads and related audit events", () => {
    const scoped = leadService.scopeWorkspaceDataForUser(mockState, repUser);

    expect(scoped.leads.map((lead) => lead.id)).toEqual(["lead_rep"]);
    expect(scoped.conversations.map((entry) => entry.id)).toEqual(["conv_rep"]);
    expect(scoped.tasks.map((task) => task.id)).toEqual(["task_rep_owned", "task_rep_other_owner"]);
    expect(scoped.auditEvents.map((event) => event.id).sort()).toEqual(
      ["audit_rep_session", "audit_rep_user", "audit_visible_lead", "audit_visible_message", "audit_visible_task"].sort()
    );
  });

  it("returns full data without copying for owner and manager roles", () => {
    const ownerScoped = leadService.scopeWorkspaceDataForUser(mockState, ownerUser);
    const managerScoped = leadService.scopeWorkspaceDataForUser(mockState, managerUser);

    expect(ownerScoped).toBe(mockState);
    expect(managerScoped).toBe(mockState);
  });

  it("lists lead views sorted by most recent updates and drops incomplete lead joins", async () => {
    mockState.leads.push({
      ...getLead("lead_rep"),
      id: "lead_missing_conversation",
      name: "No Conversation",
      updatedAt: "2026-03-16T15:00:00.000Z"
    });

    const leadViews = await leadService.listLeadViews(ownerUser);

    expect(leadViews.map((entry) => entry.lead.id)).toEqual(["lead_rep", "lead_other"]);
  });

  it("blocks lead assignment for reps without assign capability", async () => {
    await expect(leadService.assignLead("lead_other", repUser.id, repUser)).rejects.toThrow("Forbidden.");
    expect(getLead("lead_other").assignedUserId).toBe(repTwoUser.id);
  });

  it("reassigns leads and records an assignment audit for managers", async () => {
    await leadService.assignLead("lead_other", repUser.id, managerUser);

    expect(getLead("lead_other").assignedUserId).toBe(repUser.id);
    expect(mockState.auditEvents[0]?.action).toBe("lead.assigned");
  });

  it("prevents reps from changing status on leads they do not own", async () => {
    await expect(leadService.updateLeadStatus("lead_other", "engaged", repUser)).rejects.toThrow("Forbidden.");
  });

  it("requires SMS consent before sending SMS follow-up", async () => {
    const initialMessageCount = mockState.conversations.find((entry) => entry.leadId === "lead_other")?.messages.length ?? 0;

    await expect(
      leadService.addMessage({
        leadId: "lead_other",
        body: "Quick SMS follow-up.",
        channel: "sms",
        author: managerUser
      })
    ).rejects.toThrow("SMS consent required.");

    const finalMessageCount = mockState.conversations.find((entry) => entry.leadId === "lead_other")?.messages.length ?? 0;
    expect(finalMessageCount).toBe(initialMessageCount);
  });

  it("pauses AI and records follow-up audits when a human sends email or SMS", async () => {
    const conversation = await leadService.addMessage({
      leadId: "lead_rep",
      body: "Still available if you want to stop by this afternoon.",
      channel: "email",
      author: repUser
    });
    const latestMessage = conversation.messages.at(-1);

    expect(latestMessage?.authorType).toBe("user");
    expect(latestMessage?.channel).toBe("email");
    expect(latestMessage?.deliveredAt).toBe(currentTime);

    const lead = getLead("lead_rep");
    expect(lead.status).toBe("engaged");
    expect(lead.lastChannel).toBe("email");
    expect(lead.aiPausedUntil).toBe("2026-03-17T00:00:00.000Z");
    expect(lead.nextActionAt).toBe("2026-03-17T12:00:00.000Z");
    expect(mockState.auditEvents[0]?.action).toBe("ai.paused");
    expect(mockState.auditEvents[1]?.action).toBe("message.sent");
  });

  it("adds internal notes without pausing AI or forcing engaged status", async () => {
    await leadService.addMessage({
      leadId: "lead_rep",
      body: "Customer asked for a manager callback tomorrow morning.",
      channel: "note",
      author: repUser
    });

    const lead = getLead("lead_rep");
    const conversation = mockState.conversations.find((entry) => entry.leadId === "lead_rep");
    const latestMessage = conversation?.messages.at(-1);

    expect(lead.status).toBe("hot");
    expect(lead.lastChannel).toBe("note");
    expect(lead.aiPausedUntil).toBeNull();
    expect(latestMessage?.authorType).toBe("system");
    expect(latestMessage?.deliveredAt).toBeNull();
    expect(mockState.auditEvents[0]?.action).toBe("lead.note_added");
  });

  it("toggles lead AI pause on and off with matching audit actions", async () => {
    await leadService.toggleLeadAiPause("lead_rep", repUser);
    expect(getLead("lead_rep").aiPausedUntil).toBe("2026-03-17T00:00:00.000Z");
    expect(mockState.auditEvents[0]?.action).toBe("ai.paused");

    await leadService.toggleLeadAiPause("lead_rep", repUser);
    expect(getLead("lead_rep").aiPausedUntil).toBeNull();
    expect(mockState.auditEvents[0]?.action).toBe("ai.resumed");
  });

  it("blocks reps from completing tasks they do not own", async () => {
    await expect(leadService.completeTask("task_rep_other_owner", repUser)).rejects.toThrow("Forbidden.");
    expect(getTask("task_rep_other_owner").status).toBe("open");
  });

  it("blocks reps from completing tasks on leads they cannot access", async () => {
    await expect(leadService.completeTask("task_hidden_access", repUser)).rejects.toThrow("Forbidden.");
    expect(getTask("task_hidden_access").status).toBe("open");
  });

  it("allows manager-level completion across ownership and writes an audit event", async () => {
    await leadService.completeTask("task_rep_other_owner", managerUser);

    expect(getTask("task_rep_other_owner").status).toBe("done");
    expect(mockState.auditEvents[0]?.action).toBe("task.completed");
  });

  it("creates widget leads with consent metadata and conversation seed", async () => {
    const leadId = await leadService.createWidgetLead({
      name: "Jamie Rivera",
      phone: "(919) 555-0199",
      email: "jamie@example.com",
      question: "I want to compare SUVs under $25k.",
      smsOptIn: true
    });

    const lead = getLead(leadId);
    const conversation = mockState.conversations.find((entry) => entry.leadId === leadId);

    expect(lead.assignedUserId).toBe(repUser.id);
    expect(lead.tags).toEqual(["widget", "sms_opt_in"]);
    expect(lead.consent.smsOptIn).toBe(true);
    expect(lead.consent.source).toBe("widget");
    expect(conversation?.messages).toHaveLength(1);
    expect(conversation?.messages[0]?.body).toBe("I want to compare SUVs under $25k.");
    expect(mockState.auditEvents[0]?.action).toBe("lead.captured");
  });

  it("creates widget leads without SMS tag when opt-in is declined", async () => {
    const leadId = await leadService.createWidgetLead({
      name: "Dana Cole",
      phone: "(919) 555-0200",
      email: "dana@example.com",
      question: "Can I schedule a test drive?",
      smsOptIn: false
    });

    const lead = getLead(leadId);
    expect(lead.tags).toEqual(["widget"]);
    expect(lead.consent.smsOptIn).toBe(false);
    expect(lead.consent.source).toBe("widget_declined");
  });

  it("fails widget capture when there are no users available for assignment", async () => {
    mockState.users = [];

    await expect(
      leadService.createWidgetLead({
        name: "No Team",
        phone: "(919) 555-0201",
        email: "noteam@example.com",
        question: "Anyone available?",
        smsOptIn: true
      })
    ).rejects.toThrow("Unable to capture lead.");
  });
});
