import type { LeadStatus, RiskLevel } from "@/lib/types";
import { titleCase } from "@/lib/utils";

const leadStatusTone: Record<LeadStatus, string> = {
  new: "badge-slate",
  engaged: "badge-blue",
  hot: "badge-amber",
  awaiting_customer: "badge-violet",
  appointment_set: "badge-green",
  nurture: "badge-teal",
  closed_won: "badge-green",
  closed_lost: "badge-rose"
};

const riskTone: Record<RiskLevel, string> = {
  low: "badge-green",
  medium: "badge-amber",
  high: "badge-rose"
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return <span className={`badge ${leadStatusTone[status]}`}>{titleCase(status)}</span>;
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return <span className={`badge ${riskTone[risk]}`}>{titleCase(risk)} Risk</span>;
}
