import { createGraph } from "./graph";
import type { Beacon, Building, Destination, Floor, NavigationEdge, NavigationNode, QRCode } from "./types";

export const demoBuilding: Building = {
  id: "school-demo",
  organizationId: "org-demo",
  name: "GoHere Demo School",
  slug: "school-demo",
  address: "12 Learning Way, Campus District",
  description: "Demo building for indoor wayfinding and QR recovery flows.",
  timezone: "UTC",
  status: "PUBLISHED",
  createdAt: "2025-01-01T00:00:00.000Z",
  updatedAt: "2025-01-01T00:00:00.000Z",
};

export const demoFloors: Floor[] = [
  { id: "floor-ground", buildingId: "school-demo", name: "Ground", level: 0, width: 800, height: 500, scale: 1, createdAt: "2025-01-01T00:00:00.000Z", updatedAt: "2025-01-01T00:00:00.000Z" },
  { id: "floor-first", buildingId: "school-demo", name: "First", level: 1, width: 800, height: 500, scale: 1, createdAt: "2025-01-01T00:00:00.000Z", updatedAt: "2025-01-01T00:00:00.000Z" },
];

export const demoNodes: NavigationNode[] = [
  { id: "main-entrance", floorId: "floor-ground", type: "ENTRANCE", x: 80, y: 250, label: "Main Entrance" },
  { id: "reception", floorId: "floor-ground", type: "RECEPTION", x: 170, y: 250, label: "Reception" },
  { id: "corridor-a", floorId: "floor-ground", type: "CORRIDOR", x: 260, y: 250, label: "Corridor A" },
  { id: "junction-1", floorId: "floor-ground", type: "JUNCTION", x: 400, y: 250, label: "Junction 1" },
  { id: "staircase-1", floorId: "floor-ground", type: "STAIRCASE", x: 520, y: 250, label: "Staircase" },
  { id: "room-101", floorId: "floor-ground", type: "ROOM", x: 620, y: 200, label: "Room 101" },
  { id: "room-102", floorId: "floor-ground", type: "ROOM", x: 620, y: 300, label: "Room 102" },
  { id: "lobby-first", floorId: "floor-first", type: "JUNCTION", x: 180, y: 250, label: "Lobby" },
  { id: "f1-corridor", floorId: "floor-first", type: "CORRIDOR", x: 320, y: 250, label: "Corridor B" },
  { id: "room-105", floorId: "floor-first", type: "ROOM", x: 520, y: 200, label: "Room 105" },
  { id: "lab", floorId: "floor-first", type: "ROOM", x: 520, y: 300, label: "Laboratory" },
  { id: "elevator-1", floorId: "floor-ground", type: "ELEVATOR", x: 510, y: 350, label: "Elevator" },
  { id: "elevator-1-f1", floorId: "floor-first", type: "ELEVATOR", x: 510, y: 350, label: "Elevator" },
];

export const demoEdges: NavigationEdge[] = [
  { id: "e-1", fromNodeId: "main-entrance", toNodeId: "reception", distance: 90, estimatedTime: 60, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-2", fromNodeId: "reception", toNodeId: "corridor-a", distance: 90, estimatedTime: 60, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-3", fromNodeId: "corridor-a", toNodeId: "junction-1", distance: 140, estimatedTime: 90, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-4", fromNodeId: "junction-1", toNodeId: "staircase-1", distance: 120, estimatedTime: 80, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-5", fromNodeId: "junction-1", toNodeId: "room-101", distance: 100, estimatedTime: 70, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-6", fromNodeId: "junction-1", toNodeId: "room-102", distance: 110, estimatedTime: 75, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-7", fromNodeId: "staircase-1", toNodeId: "lobby-first", distance: 110, estimatedTime: 70, type: "STAIR", accessible: true, restricted: false, oneWay: false },
  { id: "e-8", fromNodeId: "lobby-first", toNodeId: "f1-corridor", distance: 140, estimatedTime: 80, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-9", fromNodeId: "f1-corridor", toNodeId: "room-105", distance: 110, estimatedTime: 70, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-10", fromNodeId: "f1-corridor", toNodeId: "lab", distance: 120, estimatedTime: 75, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "e-11", fromNodeId: "elevator-1", toNodeId: "elevator-1-f1", distance: 90, estimatedTime: 55, type: "ELEVATOR", accessible: true, restricted: false, oneWay: false },
];

export const demoDestinations: Destination[] = [
  { id: "dest-reception", buildingId: "school-demo", floorId: "floor-ground", nodeId: "reception", name: "Reception", category: "Front Desk", searchableAliases: ["welcome desk", "front desk"], accessibility: true, status: "ACTIVE" },
  { id: "dest-principal", buildingId: "school-demo", floorId: "floor-ground", nodeId: "room-101", name: "Principal's Office", category: "Office", searchableAliases: ["principal office", "office", "room 101"], accessibility: true, status: "ACTIVE" },
  { id: "dest-room-105", buildingId: "school-demo", floorId: "floor-first", nodeId: "room-105", name: "Room 105", category: "Classroom", searchableAliases: ["room105", "classroom 105", "105"], accessibility: true, status: "ACTIVE" },
  { id: "dest-lab", buildingId: "school-demo", floorId: "floor-first", nodeId: "lab", name: "Laboratory", category: "Lab", searchableAliases: ["lab", "science lab"], accessibility: true, status: "ACTIVE" },
  { id: "dest-cafeteria", buildingId: "school-demo", floorId: "floor-ground", nodeId: "junction-1", name: "Cafeteria", category: "Dining", searchableAliases: ["canteen", "cafeteria"], accessibility: true, status: "ACTIVE" },
];

export const demoQrCodes: QRCode[] = [
  { id: "qr-entrance", buildingId: "school-demo", floorId: "floor-ground", nodeId: "main-entrance", code: "GOHERE-001", label: "Main Entrance", status: "ACTIVE", createdAt: "2025-01-01T00:00:00.000Z", updatedAt: "2025-01-01T00:00:00.000Z" },
  { id: "qr-stair", buildingId: "school-demo", floorId: "floor-ground", nodeId: "staircase-1", code: "GOHERE-002", label: "Staircase", status: "ACTIVE", createdAt: "2025-01-01T00:00:00.000Z", updatedAt: "2025-01-01T00:00:00.000Z" },
  { id: "qr-elevator", buildingId: "school-demo", floorId: "floor-ground", nodeId: "elevator-1", code: "GOHERE-003", label: "Elevator", status: "ACTIVE", createdAt: "2025-01-01T00:00:00.000Z", updatedAt: "2025-01-01T00:00:00.000Z" },
  { id: "qr-105", buildingId: "school-demo", floorId: "floor-first", nodeId: "room-105", code: "GOHERE-105", label: "Room 105", status: "ACTIVE", createdAt: "2025-01-01T00:00:00.000Z", updatedAt: "2025-01-01T00:00:00.000Z" },
];

export const demoBeacons: Beacon[] = [
  { id: "beacon-1", buildingId: "school-demo", floorId: "floor-ground", beaconIdentifier: "B001", nodeId: "main-entrance", type: "ENTRY", status: "ACTIVE" },
  { id: "beacon-2", buildingId: "school-demo", floorId: "floor-ground", beaconIdentifier: "B002", nodeId: "corridor-a", type: "ZONE", status: "ACTIVE" },
  { id: "beacon-3", buildingId: "school-demo", floorId: "floor-first", beaconIdentifier: "B101", nodeId: "f1-corridor", type: "ZONE", status: "ACTIVE" },
];

export const demoGraph = createGraph(demoNodes, demoEdges);
