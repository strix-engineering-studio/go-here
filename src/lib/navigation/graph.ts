import type { NavigationEdge, NavigationNode, RoutePreferences } from "./types";

export type NavigationGraph = {
  nodes: Map<string, NavigationNode>;
  edges: Map<string, NavigationEdge[]>;
};

export function createGraph(nodes: NavigationNode[], edges: NavigationEdge[]): NavigationGraph {
  const graph: NavigationGraph = {
    nodes: new Map(),
    edges: new Map(),
  };

  for (const node of nodes) {
    graph.nodes.set(node.id, node);
    graph.edges.set(node.id, []);
  }

  for (const edge of edges) {
    const neighborList = graph.edges.get(edge.fromNodeId) ?? [];
    neighborList.push(edge);
    graph.edges.set(edge.fromNodeId, neighborList);

    if (!edge.oneWay) {
      const reverseEdge: NavigationEdge = {
        ...edge,
        id: `${edge.id}-reverse`,
        fromNodeId: edge.toNodeId,
        toNodeId: edge.fromNodeId,
      };

      const reverseList = graph.edges.get(edge.toNodeId) ?? [];
      reverseList.push(reverseEdge);
      graph.edges.set(edge.toNodeId, reverseList);
    }
  }

  return graph;
}

export function validateGraph(nodes: NavigationNode[], edges: NavigationEdge[]) {
  const warnings: string[] = [];
  const nodeIds = new Set(nodes.map((node) => node.id));

  for (const edge of edges) {
    if (!nodeIds.has(edge.fromNodeId)) {
      warnings.push(`Edge ${edge.id} references missing source node ${edge.fromNodeId}.`);
    }

    if (!nodeIds.has(edge.toNodeId)) {
      warnings.push(`Edge ${edge.id} references missing target node ${edge.toNodeId}.`);
    }
  }

  const unreachable = nodes.filter(
    (node) => !edges.some((edge) => edge.fromNodeId === node.id || edge.toNodeId === node.id),
  );

  if (unreachable.length > 0) {
    warnings.push(`Nodes without any connected edges: ${unreachable.map((node) => node.id).join(", ")}`);
  }

  return warnings;
}

export function getNeighbors(graph: NavigationGraph, nodeId: string, preferences: RoutePreferences = {}) {
  const edges = graph.edges.get(nodeId) ?? [];

  return edges.filter((edge) => {
    if (preferences.accessible && !edge.accessible) {
      return false;
    }

    if (preferences.avoidStairs && edge.type === "STAIR") {
      return false;
    }

    if (edge.restricted) {
      return false;
    }

    return true;
  });
}

export function getNode(graph: NavigationGraph, nodeId: string) {
  return graph.nodes.get(nodeId) ?? null;
}
