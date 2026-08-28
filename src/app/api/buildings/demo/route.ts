import { NextResponse } from "next/server";

import { demoBeacons, demoBuilding, demoDestinations, demoFloors, demoGraph, demoNodes, demoQrCodes } from "@/lib/navigation";

export async function GET() {
  return NextResponse.json({
    building: demoBuilding,
    floors: demoFloors,
    nodes: demoNodes,
    edges: [...demoGraph.edges.values()].flat(),
    destinations: demoDestinations,
    qrCodes: demoQrCodes,
    beacons: demoBeacons,
  });
}
