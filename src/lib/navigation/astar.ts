import { getNeighbors, type NavigationGraph } from "./graph";
import type { RoutePreferences, RouteResult } from "./types";

export function aStarRoute(
  graph: NavigationGraph,
  startNodeId: string,
  destinationNodeId: string,
  preferences: RoutePreferences = {},
): RouteResult | null {
  const open = new Set<string>([startNodeId]);
  const cameFrom = new Map<string, string | null>();
  const gScore = new Map<string, number>();
  const fScore = new Map<string, number>();

  const startNode = graph.nodes.get(startNodeId);
  const destNode = graph.nodes.get(destinationNodeId);

  if (!startNode || !destNode) {
    return null;
  }

  gScore.set(startNodeId, 0);
  fScore.set(startNodeId, heuristic(startNode, destNode));
  cameFrom.set(startNodeId, null);

  while (open.size > 0) {
    const current = getLowestFScore([...open], fScore);
    if (!current) {
      break;
    }

    if (current === destinationNodeId) {
      const nodes = reconstructPath(cameFrom, current);

      const totalDistance = nodes.slice(1).reduce((sum, nodeId, index) => {
        const previousNodeId = nodes[index];
        const previousNode = previousNodeId ? graph.nodes.get(previousNodeId) : undefined;
        const currentNode = graph.nodes.get(nodeId);

        if (!previousNode || !currentNode) {
          return sum;
        }

        return sum + Math.hypot(currentNode.x - previousNode.x, currentNode.y - previousNode.y);
      }, 0);

      return {
        nodes,
        distance: Math.round(totalDistance),
        estimatedTime: Math.max(30, Math.round(totalDistance * 1.5)),
        floors: new Set(nodes.map((nodeId) => graph.nodes.get(nodeId)?.floorId)).size,
        instructions: nodes.length <= 1 ? ["You are already at your destination."] : [
          `Proceed toward ${destNode.label ?? destinationNodeId}.`,
          `Route length ${Math.round(totalDistance)} units.`,
        ],
      };
    }

    open.delete(current);
    const neighbors = getNeighbors(graph, current, preferences);

    for (const edge of neighbors) {
      const nextNodeId = edge.toNodeId;
      const tentativeGScore = (gScore.get(current) ?? Number.POSITIVE_INFINITY) + edge.distance;

      if (tentativeGScore < (gScore.get(nextNodeId) ?? Number.POSITIVE_INFINITY)) {
        cameFrom.set(nextNodeId, current);
        gScore.set(nextNodeId, tentativeGScore);
        fScore.set(nextNodeId, tentativeGScore + heuristic(graph.nodes.get(nextNodeId) ?? startNode, destNode));
        open.add(nextNodeId);
      }
    }
  }

  return null;
}

function heuristic(a: { x: number; y: number } | undefined, b: { x: number; y: number } | undefined) {
  if (!a || !b) {
    return 0;
  }

  return Math.hypot(a.x - b.x, a.y - b.y);
}

function getLowestFScore(nodeIds: string[], scores: Map<string, number>) {
  if (nodeIds.length === 0) {
    return null;
  }

  return nodeIds.reduce((lowest, nodeId) => {
    if (!lowest) {
      return nodeId;
    }

    return (scores.get(nodeId) ?? Number.POSITIVE_INFINITY) < (scores.get(lowest) ?? Number.POSITIVE_INFINITY)
      ? nodeId
      : lowest;
  }, null as string | null);
}

function reconstructPath(cameFrom: Map<string, string | null>, current: string) {
  const path: string[] = [current];
  let cursor: string | null = current;

  while (cameFrom.get(cursor ?? "") !== undefined && cameFrom.get(cursor ?? "") !== null) {
    const previous = cameFrom.get(cursor ?? "");
    if (!previous) {
      break;
    }
    path.unshift(previous);
    cursor = previous;
  }

  return path;
}
