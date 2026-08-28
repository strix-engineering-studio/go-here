export type BuildingStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type NodeType =
  | "ENTRANCE"
  | "EXIT"
  | "ROOM"
  | "CORRIDOR"
  | "JUNCTION"
  | "STAIRCASE"
  | "ELEVATOR"
  | "RAMP"
  | "RECEPTION"
  | "POI"
  | "QR_CHECKPOINT"
  | "BLE_ZONE"
  | "EMERGENCY_EXIT"
  | "PARKING";

export type EdgeType = "WALK" | "STAIR" | "ELEVATOR" | "RAMP" | "DOOR" | "CORRIDOR";
export type LocationSource = "QR" | "BLE" | "BLE_IMU" | "QR_IMU" | "GPS" | "BAROMETER" | "MAP_MATCH";

export type RoutePreferences = {
  accessible?: boolean;
  avoidStairs?: boolean;
  preferElevator?: boolean;
};

export type Building = {
  id: string;
  organizationId: string;
  name: string;
  slug: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  description?: string;
  timezone?: string;
  status: BuildingStatus;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type Floor = {
  id: string;
  buildingId: string;
  name: string;
  level: number;
  mapAssetId?: string;
  width: number;
  height: number;
  scale: number;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type Destination = {
  id: string;
  buildingId: string;
  floorId: string;
  nodeId: string;
  name: string;
  category: string;
  description?: string;
  searchableAliases: string[];
  accessibility: boolean;
  status: "ACTIVE" | "HIDDEN" | "ARCHIVED";
  metadata?: Record<string, unknown>;
};

export type NavigationNode = {
  id: string;
  floorId: string;
  type: NodeType;
  x: number;
  y: number;
  label?: string;
  destinationId?: string;
  qrCodeId?: string;
  metadata?: Record<string, unknown>;
};

export type NavigationEdge = {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  distance: number;
  estimatedTime: number;
  type: EdgeType;
  accessible: boolean;
  restricted: boolean;
  oneWay: boolean;
  metadata?: Record<string, unknown>;
};

export type QRCode = {
  id: string;
  buildingId: string;
  floorId: string;
  nodeId: string;
  code: string;
  url?: string;
  label?: string;
  status: "ACTIVE" | "INACTIVE";
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

export type Beacon = {
  id: string;
  buildingId: string;
  floorId: string;
  beaconIdentifier: string;
  nodeId: string;
  type: "ENTRY" | "ZONE" | "TRANSITION";
  txPower?: number;
  advertisingInterval?: number;
  status: "ACTIVE" | "INACTIVE";
  metadata?: Record<string, unknown>;
};

export type RouteRequest = {
  buildingId: string;
  startNodeId: string;
  destinationNodeId: string;
  preferences?: RoutePreferences;
};

export type RouteResult = {
  nodes: string[];
  distance: number;
  estimatedTime: number;
  floors: number;
  instructions: string[];
};

export type LocationEstimate = {
  buildingId: string;
  floorId: string;
  nodeId?: string;
  x?: number;
  y?: number;
  confidence: number;
  sources: LocationSource[];
  timestamp: number;
};

export type MapMatchResult = {
  nodeId: string | null;
  confidence: number;
  reason: string;
};
