export function toDMSParts(value: number) {
  const total = Math.round(Math.abs(value) * 3600000);
  return {
    degrees: Math.floor(total / 3600000),
    minutes: Math.floor((total % 3600000) / 60000),
    milliseconds: total % 60000
  };
}

function toDMS(value: number, positive: string, negative: string): string {
  const { degrees, minutes, milliseconds } = toDMSParts(value);
  const seconds = (milliseconds / 1000).toFixed(3).replace(".", ",");
  return `${degrees}°${minutes}'${seconds}"${value >= 0 ? positive : negative}`;
}

export function formatCoordinatesDecimal(value: number): string {
  return value.toFixed(6);
}

export function formatCoordinatesDMS(latitude: number, longitude: number): string {
  return `${toDMS(latitude, "N", "S")} ${toDMS(longitude, "E", "W")}`;
}

export function distanceMeters(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number }
): number {
  const rad = Math.PI / 180;
  const x = (b.longitude - a.longitude) * rad * Math.cos(((a.latitude + b.latitude) / 2) * rad);
  const y = (b.latitude - a.latitude) * rad;
  return Math.sqrt(x * x + y * y) * 6371000;
}
