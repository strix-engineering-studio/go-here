import { NextResponse } from "next/server";
import { verifyOwnerEmailToken } from "@/lib/admin-auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";

  if (!token) {
    return NextResponse.json({ ok: false, message: "Verification token is missing." }, { status: 400 });
  }

  const result = verifyOwnerEmailToken(token);
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: result.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: "Email verified successfully." });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const token = typeof payload?.token === "string" ? payload.token.trim() : "";

  if (!token) {
    return NextResponse.json({ ok: false, message: "Verification token is missing." }, { status: 400 });
  }

  const result = verifyOwnerEmailToken(token);
  if (!result.ok) {
    return NextResponse.json({ ok: false, message: result.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: "Email verified successfully." });
}
