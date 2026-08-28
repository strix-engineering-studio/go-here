import { demoQrCodes } from "./demo-building";
import type { QRCode } from "./types";

export function normalizeQrCode(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
}

export function resolveQrCode(code: string, qrCodes: QRCode[] = demoQrCodes) {
  const normalized = normalizeQrCode(code);
  return qrCodes.find((qrCode) => normalizeQrCode(qrCode.code) === normalized && qrCode.status === "ACTIVE") ?? null;
}

export function getQrRouteData(code: string) {
  const match = resolveQrCode(code);
  return match ? { buildingId: match.buildingId, nodeId: match.nodeId, floorId: match.floorId } : null;
}
