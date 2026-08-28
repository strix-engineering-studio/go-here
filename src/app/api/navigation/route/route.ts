import { NextResponse } from "next/server";
import { z } from "zod";

import { aStarRoute, demoGraph } from "@/lib/navigation";

const routeSchema = z.object({
  buildingId: z.string().min(1),
  startNodeId: z.string().min(1),
  destinationNodeId: z.string().min(1),
  preferences: z
    .object({
      accessible: z.boolean().optional(),
      avoidStairs: z.boolean().optional(),
      preferElevator: z.boolean().optional(),
    })
    .optional()
    .default({}),
});

export async function POST(request: Request) {
  try {
    const body = routeSchema.parse(await request.json());
    const route = aStarRoute(demoGraph, body.startNodeId, body.destinationNodeId, body.preferences ?? {});

    if (!route) {
      return NextResponse.json({ error: "No valid route found for the selected destinations." }, { status: 404 });
    }

    return NextResponse.json({
      route: route.nodes,
      distance: route.distance,
      estimatedTime: route.estimatedTime,
      floors: route.floors,
      instructions: route.instructions,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Invalid route request.",
      },
      { status: 400 },
    );
  }
}
