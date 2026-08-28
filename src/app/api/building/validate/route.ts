import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { validateBuildingData } from "@/lib/building-data";

export async function GET() {
  await requireAdminSession();
  return NextResponse.json(validateBuildingData());
}
