import type { NavigationGraph } from "./graph";
import type { MapMatchResult } from "./types";

export function mapMatchPoint(
  graph: NavigationGraph,
  x: number,
  y: number,
  floorId?: string,
): MapMatchResult {
  const candidates = [...graph.nodes.values()].filter((node) => {
    if (floorId && node.floorId !== floorId) {
      return false;
    }
    return node.x !== undefined && node.y !== undefined;
  });

  if (candidates.length === 0) {
    return { nodeId: null, confidence: 0, reason: "No navigable nodes available." };
  }

  let nearestNode = candidates[0];
  let shortestDistance = Number.POSITIVE_INFINITY;

  for (const candidate of candidates) {
    const candidateDistance = Math.hypot(candidate.x - x, candidate.y - y);
    if (candidateDistance < shortestDistance) {
      nearestNode = candidate;
      shortestDistance = candidateDistance;
    }
  }

  const confidence = Math.max(0, 1 - shortestDistance / 120);

  return {
    nodeId: nearestNode.id,
    confidence: Number(confidence.toFixed(2)),
    reason: shortestDistance <= 12 ? "Mapped to a nearby navigable node." : "Nearest valid node used to constrain uncertain position.",
  };
}
