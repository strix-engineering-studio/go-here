import { NextResponse } from "next/server";
import { resetOwnerPassword } from "@/lib/admin-auth";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const token = typeof payload?.token === "string" ? payload.token.trim() : "";
  const newPassword = typeof payload?.password === "string" ? payload.password : "";
  const confirmPassword = typeof payload?.confirmPassword === "string" ? payload.confirmPassword : "";

  if (!token) {
    return NextResponse.json({ ok: false, message: "Reset token is missing." }, { status: 400 });
  }

  if (!newPassword || !confirmPassword) {
    return NextResponse.json({ ok: false, message: "Password and confirmation are required." }, { status: 400 });
  }

  if (newPassword.length < 8) {
    return NextResponse.json({ ok: false, message: "Password must be at least 8 characters long." }, { status: 400 });
  }

  if (newPassword !== confirmPassword) {
    return NextResponse.json({ ok: false, message: "Passwords do not match." }, { status: 400 });
  }

  const result = resetOwnerPassword(token, newPassword);
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: result.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: result.message });
}
