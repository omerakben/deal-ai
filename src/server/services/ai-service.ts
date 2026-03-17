import type { CopilotSuggestion, LeadView, RiskLevel } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const highRiskTerms = ["out-the-door", "out the door", "apr", "credit", "lawsuit", "complaint"];
const mediumRiskTerms = ["price", "discount", "trade", "payment", "finance"];

export function assessRiskLevel(text: string): RiskLevel {
  const lower = text.toLowerCase();

  if (highRiskTerms.some((term) => lower.includes(term))) {
    return "high";
  }

  if (mediumRiskTerms.some((term) => lower.includes(term))) {
    return "medium";
  }

  return "low";
}

export function buildCopilotSuggestion(leadView: LeadView): CopilotSuggestion {
  const latestMessage =
    [...leadView.conversation.messages].reverse().find((message) => message.authorType === "customer") ||
    leadView.conversation.messages.at(-1);
  const vehicle = leadView.vehicle;
  const riskLevel = assessRiskLevel(latestMessage?.body || leadView.lead.intentSummary);

  const baseVehicleLine = vehicle
    ? `The ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} is listed at ${formatCurrency(vehicle.price)} and is currently marked ${vehicle.status}.`
    : "This lead does not have a linked vehicle yet.";

  if (riskLevel === "high") {
    return {
      summary: "Customer is asking for information that should be reviewed by a manager before sending.",
      nextBestAction: "Escalate to a manager and send a short acknowledgement that a team member is preparing specifics.",
      draftReply:
        "Thanks for the detail. I want to make sure we give you an accurate answer, so I’m having our manager review this now and we’ll follow up shortly.",
      riskLevel,
      requiresApproval: true,
      rationale: `${baseVehicleLine} Pricing, finance, or complaint language was detected, so human review is required.`
    };
  }

  if (riskLevel === "medium") {
    return {
      summary: "Lead is engaged and needs a fast, specific follow-up without overcommitting.",
      nextBestAction: "Confirm availability, invite the customer in, and avoid quoting final numbers without review.",
      draftReply: vehicle
        ? `Yes, the ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} is still available. I can help you line up a visit and answer the main questions now, and if you want specific numbers I can have our team tighten that up for you.`
        : "I can help with that. Let me confirm the details with the team and line up the fastest next step for you.",
      riskLevel,
      requiresApproval: false,
      rationale: `${baseVehicleLine} The language suggests pricing or trade-in interest but not a firm negotiation request yet.`
    };
  }

  return {
    summary: "Low-risk customer question that can be handled directly in the app.",
    nextBestAction: "Reply quickly and move the customer toward a call, text, or visit.",
    draftReply: vehicle
      ? `Yes, the ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} is available. If you want, I can reserve a time for you to stop by or continue by text with the assigned rep.`
      : "Thanks for reaching out. I can help you with availability and the next steps right away.",
    riskLevel,
    requiresApproval: false,
    rationale: `${baseVehicleLine} The request is informational and safe for a direct response.`
  };
}
