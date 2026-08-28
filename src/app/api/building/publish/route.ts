import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin-auth";
import { buildingConfig, validateBuildingData } from "@/lib/building-data";

export async function POST() {
  await requireAdminSession();
  const validation = validateBuildingData();

  if (!validation.valid) {
    return NextResponse.json({ ok: false, validation }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: `${buildingConfig.name} has been published`,
    version: buildingConfig.version,
  });
}
