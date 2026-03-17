import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

import { appConfig } from "@/lib/config";
import type { SessionPayload } from "@/lib/types";

function sign(value: string): string {
  return createHmac("sha256", appConfig.sessionSecret).update(value).digest("base64url");
}

function serialize(payload: SessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${encoded}.${sign(encoded)}`;
}

function deserialize(rawValue: string): SessionPayload | null {
  const [encoded, signature] = rawValue.split(".");

  if (!encoded || !signature) {
    return null;
  }

  const expected = sign(encoded);
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (signatureBuffer.length !== expectedBuffer.length) {
    return null;
  }

  if (!timingSafeEqual(signatureBuffer, expectedBuffer)) {
    return null;
  }

  const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString()) as SessionPayload;

  if (parsed.exp < Date.now()) {
    return null;
  }

  return parsed;
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(appConfig.sessionCookieName)?.value;
  return raw ? deserialize(raw) : null;
}

export async function createSession(payload: Omit<SessionPayload, "exp">): Promise<void> {
  const cookieStore = await cookies();
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7
  };

  cookieStore.set(appConfig.sessionCookieName, serialize(fullPayload), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(appConfig.sessionCookieName);
}
