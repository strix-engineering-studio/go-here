export type BuildingConfig = {
  name: string;
  slug: string;
  address: string;
  description: string;
  latitude: string;
  longitude: string;
  timezone: string;
  status: "Draft" | "Published";
  version: number;
};

export type FloorConfig = {
  id: string;
  name: string;
  level: number;
  mapWidth: number;
  mapHeight: number;
  scale: number;
  status: "Active" | "Hidden";
};

export type RoomConfig = {
  id: string;
  name: string;
  roomNumber: string;
  floor: string;
  category: string;
  description: string;
  aliases: string[];
  accessible: boolean;
  status: "Active" | "Inactive";
  nodeId: string;
};

export type NavigationNodeConfig = {
  id: string;
  floor: string;
  label: string;
  type: "ENTRANCE" | "EXIT" | "ROOM" | "CORRIDOR" | "JUNCTION" | "STAIRCASE" | "ELEVATOR" | "RAMP" | "RECEPTION" | "POI" | "QR_CHECKPOINT" | "EMERGENCY_EXIT" | "PARKING";
  x: number;
  y: number;
  destination?: string;
  qrCodeId?: string;
};

export type NavigationEdgeConfig = {
  id: string;
  from: string;
  to: string;
  distance: number;
  estimatedTime: number;
  type: "WALK" | "STAIR" | "ELEVATOR" | "RAMP" | "DOOR" | "CORRIDOR";
  accessible: boolean;
  restricted: boolean;
  oneWay: boolean;
};

export type QrConfig = {
  id: string;
  code: string;
  label: string;
  floor: string;
  nodeId: string;
  status: "Active" | "Inactive";
};

export const buildingConfig: BuildingConfig = {
  name: "City Hospital",
  slug: "city-hospital",
  address: "123 Main Street, Springfield",
  description: "Main hospital building for patient and visitor wayfinding.",
  latitude: "40.7128",
  longitude: "-74.0060",
  timezone: "America/New_York",
  status: "Published",
  version: 12,
};

export const floors: FloorConfig[] = [
  { id: "ground", name: "Ground Floor", level: 0, mapWidth: 1200, mapHeight: 900, scale: 1, status: "Active" },
  { id: "first", name: "First Floor", level: 1, mapWidth: 1200, mapHeight: 900, scale: 1, status: "Active" },
  { id: "second", name: "Second Floor", level: 2, mapWidth: 1200, mapHeight: 900, scale: 1, status: "Active" },
];

export const rooms: RoomConfig[] = [
  { id: "room-101", name: "Room 101", roomNumber: "101", floor: "Ground Floor", category: "Office", description: "Administration office", aliases: ["Admin", "Front desk"], accessible: true, status: "Active", nodeId: "main-entrance" },
  { id: "room-105", name: "Room 105", roomNumber: "105", floor: "First Floor", category: "Classroom", description: "Cardiology wing", aliases: ["Cardiology", "Heart Clinic"], accessible: true, status: "Active", nodeId: "room-105" },
  { id: "reception", name: "Reception", roomNumber: "R1", floor: "Ground Floor", category: "Reception", description: "Visitor reception desk", aliases: ["Front Desk", "Welcome Desk"], accessible: true, status: "Active", nodeId: "reception" },
  { id: "lab-204", name: "Laboratory", roomNumber: "204", floor: "Second Floor", category: "Laboratory", description: "Diagnostic lab", aliases: ["Lab", "Diagnostics"], accessible: true, status: "Active", nodeId: "lab-204" },
];

export const navigationNodes: NavigationNodeConfig[] = [
  { id: "main-entrance", floor: "Ground Floor", label: "Main Entrance", type: "ENTRANCE", x: 90, y: 260, destination: "reception", qrCodeId: "qr-001" },
  { id: "reception", floor: "Ground Floor", label: "Reception", type: "RECEPTION", x: 220, y: 260, destination: "reception" },
  { id: "corridor-a", floor: "Ground Floor", label: "Corridor A", type: "CORRIDOR", x: 410, y: 260 },
  { id: "staircase-1", floor: "Ground Floor", label: "Staircase 1", type: "STAIRCASE", x: 620, y: 260 },
  { id: "room-105", floor: "First Floor", label: "Room 105", type: "ROOM", x: 620, y: 220, destination: "room-105" },
  { id: "room-204", floor: "Second Floor", label: "Room 204", type: "ROOM", x: 620, y: 220, destination: "lab-204" },
  { id: "elevator-1", floor: "Ground Floor", label: "Elevator 1", type: "ELEVATOR", x: 740, y: 260 },
];

export const navigationEdges: NavigationEdgeConfig[] = [
  { id: "edge-1", from: "main-entrance", to: "reception", distance: 120, estimatedTime: 60, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "edge-2", from: "reception", to: "corridor-a", distance: 170, estimatedTime: 90, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "edge-3", from: "corridor-a", to: "staircase-1", distance: 210, estimatedTime: 110, type: "WALK", accessible: true, restricted: false, oneWay: false },
  { id: "edge-4", from: "staircase-1", to: "room-105", distance: 260, estimatedTime: 140, type: "STAIR", accessible: true, restricted: false, oneWay: false },
  { id: "edge-5", from: "corridor-a", to: "elevator-1", distance: 180, estimatedTime: 100, type: "ELEVATOR", accessible: true, restricted: false, oneWay: false },
  { id: "edge-6", from: "room-105", to: "room-204", distance: 200, estimatedTime: 120, type: "ELEVATOR", accessible: true, restricted: false, oneWay: false },
];

export const qrCodes: QrConfig[] = [
  { id: "qr-001", code: "QR-001", label: "Main Entrance", floor: "Ground Floor", nodeId: "main-entrance", status: "Active" },
  { id: "qr-002", code: "QR-002", label: "Staircase 1", floor: "Ground Floor", nodeId: "staircase-1", status: "Active" },
  { id: "qr-003", code: "QR-003", label: "Room 105", floor: "First Floor", nodeId: "room-105", status: "Active" },
];

export function validateBuildingData() {
  const issues: string[] = [];

  if (navigationNodes.length === 0) {
    issues.push("No navigation nodes are defined.");
  }

  if (rooms.some((room) => !room.nodeId)) {
    issues.push("At least one room is missing a mapped navigation node.");
  }

  if (!navigationEdges.some((edge) => edge.type === "STAIR" || edge.type === "ELEVATOR")) {
    issues.push("No vertical transition is configured between floors.");
  }

  if (!qrCodes.length) {
    issues.push("No QR checkpoints have been configured.");
  }

  return {
    valid: issues.length === 0,
    issues,
    summary: `${issues.length === 0 ? "No issues found" : `${issues.length} problem(s) found`}`,
  };
}
