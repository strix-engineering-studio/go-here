import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const VISITOR_TOKEN_COOKIE = "gohere_visitor_token";

const VISITOR_TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 180;

function getVisitorSecret() {
  return process.env.GOHERE_VISITOR_SECRET ?? process.env.ADMIN_SESSION_SECRET ?? "gohere-visitor-dev-secret";
}

function signToken(token: string) {
  return createHmac("sha256", getVisitorSecret()).update(token).digest("hex");
}

export function createVisitorToken() {
  return `v_${randomBytes(32).toString("hex")}`;
}

export function verifyVisitorToken(token?: string) {
  if (!token) return null;
  const [raw, signature] = token.split(".");
  if (!raw || !signature) return null;
  const expected = signToken(raw);
  const provided = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  if (provided.length !== expectedBuffer.length || !timingSafeEqual(provided, expectedBuffer)) return null;
  return raw;
}

export function issueVisitorToken() {
  const raw = createVisitorToken();
  return `${raw}.${signToken(raw)}`;
}

export async function getVisitorToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get(VISITOR_TOKEN_COOKIE)?.value;
  return verifyVisitorToken(token)
}

export async function setVisitorToken(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(VISITOR_TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: VISITOR_TOKEN_TTL_MS / 1000,
  });
}

export async function clearVisitorToken() {
  const cookieStore = await cookies();
  cookieStore.set(VISITOR_TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
