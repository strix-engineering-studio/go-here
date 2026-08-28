import { NextResponse } from "next/server";
import { requestOwnerPasswordReset } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const email = typeof payload?.email === "string" ? payload.email.trim().toLowerCase() : "";

  if (!email) {
    return NextResponse.json({ ok: false, message: "Email is required." }, { status: 400 });
  }

  const result = requestOwnerPasswordReset(email);
  return NextResponse.json({
    ok: true,
    message: result.message ?? "If that email is registered, a reset link will be sent.",
    resetUrl: result.resetUrl,
  });
}
