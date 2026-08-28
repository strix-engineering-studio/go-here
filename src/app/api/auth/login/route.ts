import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  OWNER_SESSION_COOKIE,
  createAdminSessionToken,
  createOwnerSessionToken,
  isValidAdminCredentials,
  isValidOwnerCredentials,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const email = typeof payload?.email === "string" ? payload.email.trim().toLowerCase() : "";
  const password = typeof payload?.password === "string" ? payload.password : "";

  if (!email || !password) {
    return NextResponse.json({ ok: false, message: "Email and password are required." }, { status: 400 });
  }

  const response = NextResponse.json({ ok: true, message: "Signed in successfully." });

  if (isValidOwnerCredentials(email, password)) {
    response.cookies.set(OWNER_SESSION_COOKIE, createOwnerSessionToken(email), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  }

  if (isValidAdminCredentials(email, password)) {
    response.cookies.set(ADMIN_SESSION_COOKIE, createAdminSessionToken(email), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  }

  return NextResponse.json({ ok: false, message: "Invalid email or password." }, { status: 401 });
}
