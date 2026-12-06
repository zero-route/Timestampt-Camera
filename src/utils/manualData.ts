import { GPSData, ManualFields } from "@/types/location";
import { formatCoordinatesDecimal } from "@/utils/coordinateFormatter";

export type ManualValue = {
  base: number;
  gps: GPSData | null;
  fields: ManualFields;
};

const pad = (value: number) => String(value).padStart(2, "0");

export function defaultFields(now: Date, gps: GPSData | null): ManualFields {
  return {
    day: pad(now.getDate()),
    month: pad(now.getMonth() + 1),
    year: String(now.getFullYear()),
    hour: pad(now.getHours()),
    minute: pad(now.getMinutes()),
    second: pad(now.getSeconds()),
    latitude: gps ? formatCoordinatesDecimal(gps.latitude) : "",
    longitude: gps ? formatCoordinatesDecimal(gps.longitude) : "",
    street: "",
    district: "",
    regency: ""
  };
}

function integer(text: string, min: number, max: number): number | null {
  if (!/^\d+$/.test(text.trim())) return null;
  const value = Number(text);
  return value >= min && value <= max ? value : null;
}

function decimal(text: string, limit: number): number | null {
  const clean = text.trim().replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(clean)) return null;
  const value = Number(clean);
  return Math.abs(value) <= limit ? value : null;
}

export function parseManual(fields: ManualFields): ManualValue | string {
  const year = integer(fields.year, 1970, 2100);
  const month = integer(fields.month, 1, 12);
  const day = integer(fields.day, 1, 31);
  const hour = integer(fields.hour, 0, 23);
  const minute = integer(fields.minute, 0, 59);
  const second = integer(fields.second, 0, 59);

  if (year === null || month === null || day === null) return "Tanggal tidak valid.";
  if (hour === null || minute === null || second === null) return "Jam tidak valid.";

  const date = new Date(year, month - 1, day, hour, minute, second);
  if (date.getMonth() !== month - 1 || date.getDate() !== day) return "Tanggal tidak ada di kalender.";

  const hasLatitude = fields.latitude.trim() !== "";
  const hasLongitude = fields.longitude.trim() !== "";
  if (hasLatitude !== hasLongitude) return "Isi latitude dan longitude, atau kosongkan keduanya.";

  let gps: GPSData | null = null;
  const places = [fields.street, fields.district, fields.regency].map((item) => item.trim()).filter(Boolean);
  const address = places.length > 0 ? [places.join(", "), "Indonesia"] : [];

  if (hasLatitude) {
    const latitude = decimal(fields.latitude, 90);
    const longitude = decimal(fields.longitude, 180);
    if (latitude === null) return "Latitude harus angka antara -90 dan 90.";
    if (longitude === null) return "Longitude harus angka antara -180 dan 180.";
    gps = { latitude, longitude, accuracy: null, capturedAt: date.getTime(), address };
  }

  return { base: date.getTime(), gps, fields };
}
