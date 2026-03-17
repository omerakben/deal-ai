"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { hasCapability } from "@/lib/capabilities";
import { clearSession } from "@/lib/session";
import { authenticate, requireCapability, requireUser } from "@/server/services/auth-service";
import { assessRiskLevel } from "@/server/services/ai-service";
import {
  addMessage,
  assignLead,
  completeTask,
  completeSetup,
  createWidgetLead,
  getLeadView,
  getWorkspaceData,
  toggleLeadAiPause,
  updateLeadStatus
} from "@/server/services/lead-service";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  const user = await authenticate(email, password);

  if (!user) {
    redirect("/login?error=invalid");
  }

  const state = await getWorkspaceData();
  redirect(state.organization.setupCompleted ? "/dashboard" : "/setup");
}

export async function logoutAction() {
  await clearSession();
  redirect("/");
}

export async function setupAction(formData: FormData) {
  const user = await requireUser();

  await completeSetup({
    name: String(formData.get("name") || ""),
    website: String(formData.get("website") || ""),
    phone: String(formData.get("phone") || ""),
    city: String(formData.get("city") || ""),
    state: String(formData.get("state") || ""),
    disclosure: String(formData.get("disclosure") || ""),
    user
  });

  revalidatePath("/setup");
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function assignLeadAction(formData: FormData) {
  const user = await requireCapability("lead.assign");
  const leadId = String(formData.get("leadId") || "");
  const assignedUserId = String(formData.get("assignedUserId") || "");

  await assignLead(leadId, assignedUserId, user);

  revalidatePath("/leads");
  revalidatePath(`/leads/${leadId}`);
  redirect(`/leads/${leadId}`);
}

export async function updateLeadStatusAction(formData: FormData) {
  const user = await requireCapability("lead.update_status");
  const leadId = String(formData.get("leadId") || "");
  const status = String(formData.get("status") || "");
  const leadView = await getLeadView(leadId, user);

  if (!leadView) {
    redirect("/dashboard");
  }

  await updateLeadStatus(leadId, status as never, user);

  revalidatePath("/leads");
  revalidatePath(`/leads/${leadId}`);
  redirect(`/leads/${leadId}`);
}

export async function addConversationEntryAction(formData: FormData) {
  const user = await requireUser();
  const leadId = String(formData.get("leadId") || "");
  const channel = String(formData.get("channel") || "sms");
  const body = String(formData.get("body") || "");
  const leadView = await getLeadView(leadId, user);

  if (!leadView) {
    redirect("/dashboard");
  }

  if (!body.trim()) {
    redirect(`/leads/${leadId}?error=empty`);
  }

  if (channel !== "note" && assessRiskLevel(body) === "high" && !hasCapability(user.role, "message.approve_high_risk")) {
    redirect(`/leads/${leadId}?error=approval`);
  }

  try {
    await addMessage({
      leadId,
      body: body.trim(),
      channel: channel as "sms" | "email" | "note",
      author: user
    });
  } catch (error) {
    if (error instanceof Error && error.message === "SMS consent required.") {
      redirect(`/leads/${leadId}?error=sms-consent`);
    }

    throw error;
  }

  revalidatePath("/dashboard");
  revalidatePath("/leads");
  revalidatePath(`/leads/${leadId}`);
  redirect(`/leads/${leadId}?saved=1`);
}

export async function widgetLeadAction(formData: FormData) {
  const name = String(formData.get("name") || "");
  const phone = String(formData.get("phone") || "");
  const email = String(formData.get("email") || "");
  const question = String(formData.get("question") || "");
  const smsOptIn = String(formData.get("smsOptIn") || "") === "on";

  if (!name || !phone || !question) {
    redirect("/widget?error=missing");
  }

  await createWidgetLead({ name, phone, email, question, smsOptIn });
  revalidatePath("/dashboard");
  revalidatePath("/leads");
  redirect("/widget?created=1");
}

export async function completeTaskAction(formData: FormData) {
  const user = await requireUser();
  const taskId = String(formData.get("taskId") || "");
  const leadId = String(formData.get("leadId") || "");
  const leadView = await getLeadView(leadId, user);

  if (!leadView || !leadView.tasks.some((task) => task.id === taskId)) {
    redirect("/dashboard");
  }

  await completeTask(taskId, user);

  revalidatePath("/dashboard");
  revalidatePath("/reports");
  revalidatePath(`/leads/${leadId}`);
  redirect(`/leads/${leadId}?saved=1`);
}

export async function toggleLeadAiPauseAction(formData: FormData) {
  const user = await requireUser();
  const leadId = String(formData.get("leadId") || "");
  const leadView = await getLeadView(leadId, user);

  if (!leadView) {
    redirect("/dashboard");
  }

  await toggleLeadAiPause(leadId, user);

  revalidatePath("/dashboard");
  revalidatePath("/reports");
  revalidatePath(`/leads/${leadId}`);
  redirect(`/leads/${leadId}?saved=1`);
}
