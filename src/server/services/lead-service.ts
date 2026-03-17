import { hasCapability } from "@/lib/capabilities";
import type { AppDatabase, Lead, LeadStatus, LeadView, User } from "@/lib/types";
import { readDatabase, updateDatabase } from "@/server/store/file-store";
import { appendAuditEvent } from "@/server/services/audit-service";

export async function getWorkspaceData() {
  return readDatabase();
}

function getVisibleLeads(state: AppDatabase, user: User): Lead[] {
  return user.role === "rep" ? state.leads.filter((lead) => lead.assignedUserId === user.id) : state.leads;
}

function requireLeadAccess(state: AppDatabase, leadId: string, user: User): Lead {
  const lead = state.leads.find((entry) => entry.id === leadId);

  if (!lead) {
    throw new Error("Lead not found.");
  }

  if (user.role === "rep" && lead.assignedUserId !== user.id) {
    throw new Error("Forbidden.");
  }

  return lead;
}

function buildAiPauseUntil(hours: number) {
  return new Date(Date.now() + 1000 * 60 * 60 * hours).toISOString();
}

export function scopeWorkspaceDataForUser(state: AppDatabase, user: User): AppDatabase {
  const visibleLeads = getVisibleLeads(state, user);

  if (user.role !== "rep") {
    return state;
  }

  const visibleLeadIds = new Set(visibleLeads.map((lead) => lead.id));
  const visibleMessageIds = new Set(
    state.conversations
      .filter((conversation) => visibleLeadIds.has(conversation.leadId))
      .flatMap((conversation) => conversation.messages.map((message) => message.id))
  );
  const visibleTaskIds = new Set(
    state.tasks.filter((task) => visibleLeadIds.has(task.leadId)).map((task) => task.id)
  );

  return {
    ...state,
    leads: visibleLeads,
    conversations: state.conversations.filter((conversation) => visibleLeadIds.has(conversation.leadId)),
    tasks: state.tasks.filter((task) => visibleLeadIds.has(task.leadId)),
    auditEvents: state.auditEvents.filter((event) => {
      if (event.subjectType === "lead") {
        return visibleLeadIds.has(event.subjectId);
      }

      if (event.subjectType === "message") {
        return visibleMessageIds.has(event.subjectId);
      }

      if (event.subjectType === "task") {
        return visibleTaskIds.has(event.subjectId);
      }

      if (event.subjectType === "session" || event.subjectType === "user") {
        return event.actorId === user.id || event.subjectId === user.id;
      }

      return false;
    })
  };
}

export async function getVisibleWorkspaceData(user: User) {
  return scopeWorkspaceDataForUser(await readDatabase(), user);
}

export async function listLeadViews(user: User): Promise<LeadView[]> {
  const state = await getVisibleWorkspaceData(user);
  const visibleLeads = state.leads;

  return visibleLeads
    .map((lead) => {
      const assignee = state.users.find((entry) => entry.id === lead.assignedUserId);
      const conversation = state.conversations.find((entry) => entry.leadId === lead.id);

      if (!assignee || !conversation) {
        return null;
      }

      return {
        lead,
        assignee,
        vehicle: state.vehicles.find((vehicle) => vehicle.id === lead.vehicleId) || null,
        conversation,
        tasks: state.tasks.filter((task) => task.leadId === lead.id)
      };
    })
    .filter((value): value is LeadView => Boolean(value))
    .sort((a, b) => new Date(b.lead.updatedAt).getTime() - new Date(a.lead.updatedAt).getTime());
}

export async function getLeadView(leadId: string, user: User): Promise<LeadView | null> {
  const leadViews = await listLeadViews(user);
  return leadViews.find((entry) => entry.lead.id === leadId) || null;
}

export async function completeSetup(input: {
  name: string;
  website: string;
  phone: string;
  city: string;
  state: string;
  disclosure: string;
  user: User;
}) {
  return updateDatabase(async (state) => {
    state.organization = {
      ...state.organization,
      name: input.name,
      website: input.website,
      phone: input.phone,
      city: input.city,
      state: input.state,
      preferredContactDisclosure: input.disclosure,
      setupCompleted: true
    };

    appendAuditEvent(state, {
      action: "organization.setup_completed",
      actorType: "user",
      actorId: input.user.id,
      actorName: input.user.name,
      subjectType: "organization",
      subjectId: state.organization.id,
      detail: "Completed dealership onboarding and contact settings."
    });

    return { state, result: state.organization };
  });
}

export async function assignLead(leadId: string, assignedUserId: string, actor: User) {
  if (!hasCapability(actor.role, "lead.assign")) {
    throw new Error("Forbidden.");
  }

  return updateDatabase(async (state) => {
    const lead = state.leads.find((entry) => entry.id === leadId);
    const assignee = state.users.find((entry) => entry.id === assignedUserId);

    if (!lead || !assignee) {
      throw new Error("Unable to assign lead.");
    }

    lead.assignedUserId = assignedUserId;
    lead.updatedAt = new Date().toISOString();

    appendAuditEvent(state, {
      action: "lead.assigned",
      actorType: "user",
      actorId: actor.id,
      actorName: actor.name,
      subjectType: "lead",
      subjectId: lead.id,
      detail: `Assigned ${lead.name} to ${assignee.name}.`
    });

    return { state, result: lead };
  });
}

export async function updateLeadStatus(leadId: string, status: LeadStatus, actor: User) {
  return updateDatabase(async (state) => {
    const lead = requireLeadAccess(state, leadId, actor);

    lead.status = status;
    lead.updatedAt = new Date().toISOString();

    appendAuditEvent(state, {
      action: "lead.status_changed",
      actorType: "user",
      actorId: actor.id,
      actorName: actor.name,
      subjectType: "lead",
      subjectId: lead.id,
      detail: `Moved ${lead.name} to ${status.replaceAll("_", " ")}.`
    });

    return { state, result: lead };
  });
}

export async function addMessage(input: {
  leadId: string;
  body: string;
  channel: "sms" | "email" | "note";
  author: User;
}) {
  return updateDatabase(async (state) => {
    const lead = requireLeadAccess(state, input.leadId, input.author);
    const conversation = state.conversations.find((entry) => entry.leadId === input.leadId);

    if (!conversation) {
      throw new Error("Unable to send message.");
    }

    if (input.channel === "sms" && !lead.consent.smsOptIn) {
      throw new Error("SMS consent required.");
    }

    const messageId = `msg_${crypto.randomUUID()}`;
    const sentAt = new Date().toISOString();
    conversation.messages.push({
      id: messageId,
      conversationId: conversation.id,
      channel: input.channel,
      authorType: input.channel === "note" ? "system" : "user",
      authorName: input.channel === "note" ? `${input.author.name} note` : input.author.name,
      body: input.body,
      createdAt: sentAt,
      deliveredAt: input.channel === "note" ? null : sentAt
    });

    lead.updatedAt = sentAt;
    lead.lastChannel = input.channel;
    lead.status = input.channel === "note" ? lead.status : "engaged";
    lead.nextActionAt = new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString();

    if (input.channel !== "note") {
      lead.aiPausedUntil = buildAiPauseUntil(12);
    }

    appendAuditEvent(state, {
      action: input.channel === "note" ? "lead.note_added" : "message.sent",
      actorType: "user",
      actorId: input.author.id,
      actorName: input.author.name,
      subjectType: input.channel === "note" ? "lead" : "message",
      subjectId: input.channel === "note" ? lead.id : messageId,
      detail:
        input.channel === "note"
          ? `Added an internal note on ${lead.name}.`
          : `Sent ${input.channel.toUpperCase()} follow-up to ${lead.name}.`
    });

    if (input.channel !== "note") {
      appendAuditEvent(state, {
        action: "ai.paused",
        actorType: "user",
        actorId: input.author.id,
        actorName: input.author.name,
        subjectType: "lead",
        subjectId: lead.id,
        detail: `Paused AI on ${lead.name} for 12 hours after a human follow-up.`
      });
    }

    return { state, result: conversation };
  });
}

export async function toggleLeadAiPause(leadId: string, actor: User) {
  return updateDatabase(async (state) => {
    const lead = requireLeadAccess(state, leadId, actor);
    const aiPausedUntil = lead.aiPausedUntil;
    const isCurrentlyPaused = aiPausedUntil
      ? new Date(aiPausedUntil).getTime() > Date.now()
      : false;

    lead.aiPausedUntil = isCurrentlyPaused ? null : buildAiPauseUntil(12);
    lead.updatedAt = new Date().toISOString();

    appendAuditEvent(state, {
      action: isCurrentlyPaused ? "ai.resumed" : "ai.paused",
      actorType: "user",
      actorId: actor.id,
      actorName: actor.name,
      subjectType: "lead",
      subjectId: lead.id,
      detail: isCurrentlyPaused
        ? `Resumed AI assistance on ${lead.name}.`
        : `Paused AI assistance on ${lead.name} for 12 hours.`
    });

    return { state, result: lead };
  });
}

export async function createWidgetLead(input: {
  name: string;
  phone: string;
  email: string;
  question: string;
  smsOptIn: boolean;
}) {
  return updateDatabase(async (state) => {
    const leadId = `lead_${crypto.randomUUID()}`;
    const conversationId = `conv_${crypto.randomUUID()}`;
    const createdAt = new Date().toISOString();
    const rep = state.users.find((user) => user.role === "rep") || state.users[0];

    if (!rep) {
      throw new Error("Unable to capture lead.");
    }

    state.leads.unshift({
      id: leadId,
      name: input.name,
      phone: input.phone,
      email: input.email,
      status: "new",
      source: "web_chat",
      assignedUserId: rep.id,
      vehicleId: null,
      createdAt,
      updatedAt: createdAt,
      lastInboundAt: createdAt,
      nextActionAt: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
      tags: input.smsOptIn ? ["widget", "sms_opt_in"] : ["widget"],
      intentSummary: input.question,
      lastChannel: "web_chat",
      aiPausedUntil: null,
      consent: {
        smsOptIn: input.smsOptIn,
        smsOptInAt: input.smsOptIn ? createdAt : null,
        source: input.smsOptIn ? "widget" : "widget_declined"
      }
    });

    state.conversations.unshift({
      id: conversationId,
      leadId,
      summary: "Lead captured from the widget preview.",
      messages: [
        {
          id: `msg_${crypto.randomUUID()}`,
          conversationId,
          channel: "web_chat",
          authorType: "customer",
          authorName: input.name,
          body: input.question,
          createdAt,
          deliveredAt: createdAt
        }
      ]
    });

    appendAuditEvent(state, {
      action: "lead.captured",
      actorType: "ai",
      actorId: "system_widget",
      actorName: "Widget Capture",
      subjectType: "lead",
      subjectId: leadId,
      detail: `Captured new widget lead from ${input.name}${input.smsOptIn ? " with SMS consent." : " without SMS consent."}`
    });

    return { state, result: leadId };
  });
}

export async function completeTask(taskId: string, actor: User) {
  return updateDatabase(async (state) => {
    const task = state.tasks.find((entry) => entry.id === taskId);

    if (!task) {
      throw new Error("Unable to complete task.");
    }

    requireLeadAccess(state, task.leadId, actor);

    if (!hasCapability(actor.role, "task.manage_all") && task.ownerUserId !== actor.id) {
      throw new Error("Forbidden.");
    }

    task.status = "done";

    appendAuditEvent(state, {
      action: "task.completed",
      actorType: "user",
      actorId: actor.id,
      actorName: actor.name,
      subjectType: "task",
      subjectId: task.id,
      detail: `Completed task "${task.title}".`
    });

    return { state, result: task };
  });
}
