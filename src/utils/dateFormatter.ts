const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

const pad = (value: number, length = 2) => String(value).padStart(length, "0");

export function formatIndonesianTimestamp(date: Date): string {
  const day = `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  return `${day} ${pad(date.getHours())}.${pad(date.getMinutes())}.${pad(date.getSeconds())}`;
}

export function formatExifDate(date: Date): string {
  const day = `${date.getFullYear()}:${pad(date.getMonth() + 1)}:${pad(date.getDate())}`;
  return `${day} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function buildFileName(date: Date): string {
  const stamp = formatExifDate(date).replace(/:/g, "").replace(" ", "_");
  return `GPS_${stamp}_${pad(date.getMilliseconds(), 3)}.jpg`;
}
