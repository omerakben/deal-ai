import { afterEach, describe, expect, it, vi } from "vitest";

const { createWidgetLeadMock } = vi.hoisted(() => ({
  createWidgetLeadMock: vi.fn()
}));

vi.mock("@/server/services/lead-service", () => ({
  createWidgetLead: createWidgetLeadMock
}));

import { parseWidgetLeadPayload } from "./payload";
import { OPTIONS, POST } from "./route";

afterEach(() => {
  createWidgetLeadMock.mockReset();
});

describe("parseWidgetLeadPayload", () => {
  it("normalizes a valid payload", () => {
    const parsed = parseWidgetLeadPayload({
      name: "  James Carter  ",
      phone: " (919) 555-0164 ",
      email: " james@example.com ",
      question: " Is the Accord still available? ",
      smsOptIn: "on"
    });

    expect(parsed).toEqual({
      ok: true,
      value: {
        name: "James Carter",
        phone: "(919) 555-0164",
        email: "james@example.com",
        question: "Is the Accord still available?",
        smsOptIn: true
      }
    });
  });

  it("rejects missing required values", () => {
    const parsed = parseWidgetLeadPayload({
      name: "",
      phone: "",
      question: ""
    });

    expect(parsed).toEqual({
      ok: false,
      error: "Name, phone, and question are required."
    });
  });
});

describe("widget API route", () => {
  it("handles CORS preflight", () => {
    const response = OPTIONS();

    expect(response.status).toBe(204);
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(response.headers.get("access-control-allow-methods")).toContain("POST");
  });

  it("creates a lead from JSON payload", async () => {
    createWidgetLeadMock.mockResolvedValue("lead_abc123");

    const request = new Request("http://localhost:3000/api/widget/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: "James Carter",
        phone: "(919) 555-0164",
        email: "james@example.com",
        question: "Can I schedule a visit this weekend?",
        smsOptIn: true
      })
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(body).toEqual({
      ok: true,
      leadId: "lead_abc123"
    });
    expect(createWidgetLeadMock).toHaveBeenCalledWith({
      name: "James Carter",
      phone: "(919) 555-0164",
      email: "james@example.com",
      question: "Can I schedule a visit this weekend?",
      smsOptIn: true
    });
  });

  it("returns 400 for invalid required fields", async () => {
    const request = new Request("http://localhost:3000/api/widget/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: "",
        phone: "",
        question: ""
      })
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body).toEqual({
      ok: false,
      error: "Name, phone, and question are required."
    });
    expect(createWidgetLeadMock).not.toHaveBeenCalled();
  });

  it("accepts form payloads", async () => {
    createWidgetLeadMock.mockResolvedValue("lead_form_1");

    const form = new URLSearchParams();
    form.set("name", "Mia Thompson");
    form.set("phone", "(919) 555-0188");
    form.set("email", "mia@example.com");
    form.set("question", "Do you have SUVs under $25k?");
    form.set("smsOptIn", "on");

    const request = new Request("http://localhost:3000/api/widget/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: form
    });

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(201);
    expect(body).toEqual({
      ok: true,
      leadId: "lead_form_1"
    });
    expect(createWidgetLeadMock).toHaveBeenCalledWith({
      name: "Mia Thompson",
      phone: "(919) 555-0188",
      email: "mia@example.com",
      question: "Do you have SUVs under $25k?",
      smsOptIn: true
    });
  });
});
