import { describe, expect, it } from "vitest";

import type { Conversation, Lead, Task } from "../../lib/types";
import { computeAverageFirstResponseMinutes, computeDashboardMetrics } from "./metrics-service";

const leads: Lead[] = [
  {
    id: "lead_hot",
    name: "James Carter",
    phone: "(919) 555-0101",
    email: "james@example.com",
    status: "hot",
    source: "web_chat",
    assignedUserId: "user_rep",
    vehicleId: null,
    createdAt: "2026-03-16T10:00:00.000Z",
    updatedAt: "2026-03-16T10:10:00.000Z",
    lastInboundAt: "2026-03-16T10:00:00.000Z",
    nextActionAt: "2026-03-16T10:45:00.000Z",
    tags: [],
    intentSummary: "Interested in a weekend test drive.",
    lastChannel: "web_chat",
    aiPausedUntil: null,
    consent: {
      smsOptIn: true,
      smsOptInAt: "2026-03-16T10:00:00.000Z",
      source: "widget"
    }
  },
  {
    id: "lead_appt",
    name: "Mia Thompson",
    phone: "(919) 555-0103",
    email: "mia@example.com",
    status: "appointment_set",
    source: "sms",
    assignedUserId: "user_manager",
    vehicleId: null,
    createdAt: "2026-03-16T09:00:00.000Z",
    updatedAt: "2026-03-16T09:20:00.000Z",
    lastInboundAt: "2026-03-16T09:00:00.000Z",
    nextActionAt: "2026-03-17T09:00:00.000Z",
    tags: [],
    intentSummary: "Confirmed tomorrow's appointment.",
    lastChannel: "sms",
    aiPausedUntil: null,
    consent: {
      smsOptIn: true,
      smsOptInAt: "2026-03-16T09:00:00.000Z",
      source: "manual"
    }
  }
];

const conversations: Conversation[] = [
  {
    id: "conv_hot",
    leadId: "lead_hot",
    summary: "Hot lead conversation",
    messages: [
      {
        id: "msg_hot_1",
        conversationId: "conv_hot",
        channel: "web_chat",
        authorType: "customer",
        authorName: "James Carter",
        body: "Is it available?",
        createdAt: "2026-03-16T10:00:00.000Z",
        deliveredAt: "2026-03-16T10:00:00.000Z"
      },
      {
        id: "msg_hot_2",
        conversationId: "conv_hot",
        channel: "web_chat",
        authorType: "ai",
        authorName: "Deal AI Assistant",
        body: "Yes, it is available.",
        createdAt: "2026-03-16T10:05:00.000Z",
        deliveredAt: "2026-03-16T10:05:00.000Z"
      }
    ]
  },
  {
    id: "conv_appt",
    leadId: "lead_appt",
    summary: "Appointment conversation",
    messages: [
      {
        id: "msg_appt_1",
        conversationId: "conv_appt",
        channel: "sms",
        authorType: "customer",
        authorName: "Mia Thompson",
        body: "Tomorrow at 11 works.",
        createdAt: "2026-03-16T09:00:00.000Z",
        deliveredAt: "2026-03-16T09:00:00.000Z"
      },
      {
        id: "msg_appt_2",
        conversationId: "conv_appt",
        channel: "sms",
        authorType: "user",
        authorName: "Maria Brooks",
        body: "Perfect. We'll be ready.",
        createdAt: "2026-03-16T09:10:00.000Z",
        deliveredAt: "2026-03-16T09:10:00.000Z"
      }
    ]
  }
];

const tasks: Task[] = [
  {
    id: "task_1",
    leadId: "lead_hot",
    title: "Manager review",
    type: "handoff",
    status: "open",
    dueAt: "2026-03-16T09:55:00.000Z",
    ownerUserId: "user_manager"
  }
];

describe("metrics-service", () => {
  it("computes the average first response time", () => {
    expect(computeAverageFirstResponseMinutes(leads, conversations)).toBe(8);
  });

  it("computes headline dashboard metrics", () => {
    const metrics = computeDashboardMetrics(leads, tasks, conversations);

    expect(metrics.totalOpenLeads).toBe(2);
    expect(metrics.hotLeads).toBe(1);
    expect(metrics.overdueTasks).toBe(1);
    expect(metrics.appointments).toBe(1);
    expect(metrics.handoffRiskCount).toBe(1);
  });
});
