import type { NavigationEdge, NavigationNode } from "./types";

export function generateInstructions(nodes: NavigationNode[], edges: NavigationEdge[]) {
  if (nodes.length < 2) {
    return ["You are already at your destination."];
  }

  const instructions: string[] = [];

  for (let index = 0; index < nodes.length - 1; index += 1) {
    const current = nodes[index];
    const next = nodes[index + 1];
    const edge = edges.find((candidate) => candidate.fromNodeId === current.id && candidate.toNodeId === next.id);

    if (!edge) {
      instructions.push(`Continue to ${next.label ?? next.id}.`);
      continue;
    }

    if (edge.type === "STAIR") {
      instructions.push("Take the staircase to the next level.");
      continue;
    }

    if (edge.type === "ELEVATOR") {
      instructions.push("Take the elevator to the next floor.");
      continue;
    }

    if (edge.type === "RAMP") {
      instructions.push("Use the ramp to continue.");
      continue;
    }

    instructions.push(`Walk toward ${next.label ?? "the next waypoint"}.`);
  }

  return instructions;
}
