export type UserRole = "owner" | "manager" | "rep";
export type LeadStatus =
  | "new"
  | "engaged"
  | "hot"
  | "awaiting_customer"
  | "appointment_set"
  | "nurture"
  | "closed_won"
  | "closed_lost";
export type LeadSource = "web_chat" | "website_form" | "sms" | "email" | "marketplace";
export type MessageChannel = "web_chat" | "sms" | "email" | "note" | "system";
export type MessageAuthorType = "customer" | "user" | "ai" | "system";
export type TaskStatus = "open" | "done";
export type TaskType = "follow_up" | "appointment" | "handoff" | "compliance";
export type AuditActorType = "user" | "ai" | "system";
export type RiskLevel = "low" | "medium" | "high";

export interface Organization {
  id: string;
  name: string;
  city: string;
  state: string;
  timezone: string;
  website: string;
  phone: string;
  setupCompleted: boolean;
  preferredContactDisclosure: string;
  businessHours: string[];
  dailyDigestRecipients: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  title: string;
  initials: string;
  passwordHash: string;
  phone: string;
}

export interface Vehicle {
  id: string;
  stockNumber: string;
  vin: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  bodyStyle: string;
  price: number;
  mileage: number;
  status: "available" | "hold" | "sold";
  color: string;
}

export interface ConsentRecord {
  smsOptIn: boolean;
  smsOptInAt: string | null;
  source: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  assignedUserId: string;
  vehicleId: string | null;
  createdAt: string;
  updatedAt: string;
  lastInboundAt: string;
  nextActionAt: string;
  tags: string[];
  intentSummary: string;
  lastChannel: MessageChannel;
  aiPausedUntil: string | null;
  consent: ConsentRecord;
}

export interface Message {
  id: string;
  conversationId: string;
  channel: MessageChannel;
  authorType: MessageAuthorType;
  authorName: string;
  body: string;
  createdAt: string;
  deliveredAt: string | null;
  metadata?: Record<string, string>;
}

export interface Conversation {
  id: string;
  leadId: string;
  summary: string;
  messages: Message[];
}

export interface Task {
  id: string;
  leadId: string;
  title: string;
  type: TaskType;
  status: TaskStatus;
  dueAt: string;
  ownerUserId: string;
}

export interface AuditEvent {
  id: string;
  action: string;
  actorType: AuditActorType;
  actorId: string;
  actorName: string;
  subjectType: "organization" | "lead" | "message" | "task" | "user" | "session";
  subjectId: string;
  detail: string;
  createdAt: string;
}

export interface AppDatabase {
  organization: Organization;
  users: User[];
  vehicles: Vehicle[];
  leads: Lead[];
  conversations: Conversation[];
  tasks: Task[];
  auditEvents: AuditEvent[];
}

export interface SessionPayload {
  userId: string;
  role: UserRole;
  exp: number;
}

export interface LeadView {
  lead: Lead;
  assignee: User;
  vehicle: Vehicle | null;
  conversation: Conversation;
  tasks: Task[];
}

export interface DashboardMetrics {
  totalOpenLeads: number;
  hotLeads: number;
  overdueTasks: number;
  appointments: number;
  avgFirstResponseMinutes: number;
  handoffRiskCount: number;
}

export interface CopilotSuggestion {
  summary: string;
  nextBestAction: string;
  draftReply: string;
  riskLevel: RiskLevel;
  requiresApproval: boolean;
  rationale: string;
}
