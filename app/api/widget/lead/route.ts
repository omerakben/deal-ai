import { NextResponse } from "next/server";

import { mapFormDataToRecord, parseWidgetLeadPayload } from "./payload";
import { createWidgetLead } from "@/server/services/lead-service";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

async function parseRequestBody(request: Request): Promise<unknown> {
  const contentType = request.headers.get("content-type")?.toLowerCase() || "";

  if (contentType.includes("application/json")) {
    return request.json();
  }

  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    const formData = await request.formData();
    return mapFormDataToRecord(formData);
  }

  throw new Error("Unsupported content type.");
}

function jsonResponse(body: unknown, status: number) {
  return NextResponse.json(body, {
    status,
    headers: CORS_HEADERS
  });
}

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await parseRequestBody(request);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid or unsupported request body." }, 400);
  }

  const parsed = parseWidgetLeadPayload(body);

  if (!parsed.ok) {
    return jsonResponse({ ok: false, error: parsed.error }, 400);
  }

  try {
    const leadId = await createWidgetLead(parsed.value);
    return jsonResponse({ ok: true, leadId }, 201);
  } catch {
    return jsonResponse({ ok: false, error: "Unable to capture lead." }, 500);
  }
}
