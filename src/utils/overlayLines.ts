import { GPSData } from "@/types/location";
import { formatCoordinatesDMS } from "@/utils/coordinateFormatter";
import { formatIndonesianTimestamp } from "@/utils/dateFormatter";

export function buildOverlayLines(capturedAt: Date, gps: GPSData | null, note: string): string[] {
  return [
    formatIndonesianTimestamp(capturedAt),
    gps ? formatCoordinatesDMS(gps.latitude, gps.longitude) : "Koordinat GPS tidak tersedia",
    ...(gps?.address ?? []),
    note.trim() ? `Catatan: ${note.trim()}` : ""
  ].filter(Boolean);
}
