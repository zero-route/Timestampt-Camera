function toDMS(value: number, positive: string, negative: string): string {
  const abs = Math.abs(value);
  const degrees = Math.floor(abs);
  const minutesFloat = (abs - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = (minutesFloat - minutes) * 60;
  const secondsText = seconds.toFixed(3).replace(".", ",").padStart(6, "0");
  const direction = value >= 0 ? positive : negative;
  return `${degrees}°${minutes}'${secondsText}"${direction}`;
}

export function formatCoordinatesDMS(latitude: number, longitude: number): string {
  return `${toDMS(latitude, "N", "S")} ${toDMS(longitude, "E", "W")}`;
}
