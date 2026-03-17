export interface WidgetLeadPayload {
  name: string;
  phone: string;
  email: string;
  question: string;
  smsOptIn: boolean;
}

function toTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function toBoolean(value: unknown): boolean {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value !== "string") {
    return false;
  }

  const normalized = value.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "on" || normalized === "yes";
}

export function mapFormDataToRecord(formData: FormData): Record<string, unknown> {
  const entries: Array<[string, unknown]> = [];

  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      entries.push([key, value]);
    }
  }

  return Object.fromEntries(entries);
}

export function parseWidgetLeadPayload(payload: unknown):
  | { ok: true; value: WidgetLeadPayload }
  | { ok: false; error: string } {
  if (!payload || typeof payload !== "object") {
    return { ok: false, error: "Invalid payload." };
  }

  const input = payload as Record<string, unknown>;
  const value: WidgetLeadPayload = {
    name: toTrimmedString(input.name),
    phone: toTrimmedString(input.phone),
    email: toTrimmedString(input.email),
    question: toTrimmedString(input.question),
    smsOptIn: toBoolean(input.smsOptIn)
  };

  if (!value.name || !value.phone || !value.question) {
    return { ok: false, error: "Name, phone, and question are required." };
  }

  return { ok: true, value };
}
