import { describe, expect, it } from "vitest";

import type { LeadView } from "../../lib/types";
import { assessRiskLevel, buildCopilotSuggestion } from "./ai-service";

function buildLeadView(messageBody: string): LeadView {
  return {
    lead: {
      id: "lead_1",
      name: "James Carter",
      phone: "(919) 555-0101",
      email: "james@example.com",
      status: "hot",
      source: "web_chat",
      assignedUserId: "user_rep",
      vehicleId: "veh_1",
      createdAt: "2026-03-16T10:00:00.000Z",
      updatedAt: "2026-03-16T10:00:00.000Z",
      lastInboundAt: "2026-03-16T10:00:00.000Z",
      nextActionAt: "2026-03-16T11:00:00.000Z",
      tags: [],
      intentSummary: messageBody,
      lastChannel: "web_chat",
      aiPausedUntil: null,
      consent: {
        smsOptIn: true,
        smsOptInAt: "2026-03-16T10:00:00.000Z",
        source: "widget"
      }
    },
    assignee: {
      id: "user_rep",
      name: "Marcus Lee",
      email: "rep@example.com",
      role: "rep",
      title: "Sales Rep",
      initials: "ML",
      passwordHash: "hash",
      phone: "(919) 555-0102"
    },
    vehicle: {
      id: "veh_1",
      stockNumber: "SM214",
      vin: "1HGCV1F37MA123456",
      year: 2021,
      make: "Honda",
      model: "Accord",
      trim: "Sport",
      bodyStyle: "Sedan",
      price: 23950,
      mileage: 42110,
      status: "available",
      color: "Modern Steel"
    },
    conversation: {
      id: "conv_1",
      leadId: "lead_1",
      summary: "Test conversation",
      messages: [
        {
          id: "msg_1",
          conversationId: "conv_1",
          channel: "web_chat",
          authorType: "customer",
          authorName: "James Carter",
          body: messageBody,
          createdAt: "2026-03-16T10:00:00.000Z",
          deliveredAt: "2026-03-16T10:00:00.000Z"
        }
      ]
    },
    tasks: []
  };
}

describe("ai-service", () => {
  it("classifies pricing and finance language as high risk", () => {
    expect(assessRiskLevel("What is the out-the-door price and APR?")).toBe("high");
  });

  it("builds a manager-review suggestion for high-risk requests", () => {
    const suggestion = buildCopilotSuggestion(buildLeadView("Can you give me the out-the-door number today?"));

    expect(suggestion.riskLevel).toBe("high");
    expect(suggestion.requiresApproval).toBe(true);
    expect(suggestion.nextBestAction).toContain("Escalate");
  });
});
