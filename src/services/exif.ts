import { toDMSParts } from "@/utils/coordinateFormatter";
import { formatExifDate } from "@/utils/dateFormatter";

type Coordinates = { latitude: number; longitude: number };

type Entry = { tag: number; type: number; count: number; data: number[] };

const ASCII = 2;
const LONG = 4;
const RATIONAL = 5;

const u16 = (value: number) => [value & 255, (value >>> 8) & 255];
const u32 = (value: number) => [value & 255, (value >>> 8) & 255, (value >>> 16) & 255, (value >>> 24) & 255];
const chars = (text: string) => [...text].map((c) => c.charCodeAt(0));

const ascii = (tag: number, text: string): Entry => ({
  tag,
  type: ASCII,
  count: text.length + 1,
  data: [...chars(text), 0]
});

const long = (tag: number, value: number): Entry => ({ tag, type: LONG, count: 1, data: u32(value) });

const dms = (tag: number, value: number): Entry => {
  const { degrees, minutes, milliseconds } = toDMSParts(value);
  return {
    tag,
    type: RATIONAL,
    count: 3,
    data: [degrees, 1, minutes, 1, milliseconds, 1000].flatMap(u32)
  };
};

function buildIfd(entries: Entry[], offset: number): number[] {
  const head = u16(entries.length);
  const extra: number[] = [];
  const extraStart = offset + 2 + entries.length * 12 + 4;
  for (const entry of entries) {
    head.push(...u16(entry.tag), ...u16(entry.type), ...u32(entry.count));
    if (entry.data.length <= 4) {
      head.push(...entry.data, ...new Array(4 - entry.data.length).fill(0));
    } else {
      head.push(...u32(extraStart + extra.length));
      extra.push(...entry.data);
    }
  }
  return [...head, ...u32(0), ...extra];
}

function buildSegment(capturedAt: Date, gps: Coordinates | null): number[] {
  const rootStart = 8;
  const rootCount = gps ? 2 : 1;
  const exifStart = rootStart + 2 + rootCount * 12 + 4;
  const exif = buildIfd([ascii(0x9003, formatExifDate(capturedAt))], exifStart);
  const gpsStart = exifStart + exif.length;
  const root = [long(0x8769, exifStart)];
  let gpsIfd: number[] = [];

  if (gps) {
    root.push(long(0x8825, gpsStart));
    gpsIfd = buildIfd(
      [
        ascii(1, gps.latitude < 0 ? "S" : "N"),
        dms(2, gps.latitude),
        ascii(3, gps.longitude < 0 ? "W" : "E"),
        dms(4, gps.longitude)
      ],
      gpsStart
    );
  }

  const tiff = [...chars("II"), ...u16(42), ...u32(rootStart), ...buildIfd(root, rootStart), ...exif, ...gpsIfd];
  const body = [...chars("Exif"), 0, 0, ...tiff];
  const length = body.length + 2;
  return [0xff, 0xe1, length >> 8, length & 255, ...body];
}

export function replaceExif(jpeg: Uint8Array, capturedAt: Date, gps: Coordinates | null): Uint8Array {
  if (jpeg[0] !== 0xff || jpeg[1] !== 0xd8) {
    throw new Error("File hasil foto bukan JPEG.");
  }

  const parts: Uint8Array[] = [jpeg.subarray(0, 2), new Uint8Array(buildSegment(capturedAt, gps))];
  let offset = 2;

  while (offset + 4 <= jpeg.length && jpeg[offset] === 0xff && jpeg[offset + 1] !== 0xda) {
    const marker = jpeg[offset + 1];
    const end = offset + 2 + (jpeg[offset + 2] << 8) + jpeg[offset + 3];
    if (marker !== 0xe1 && marker !== 0xed && marker !== 0xfe) {
      parts.push(jpeg.subarray(offset, end));
    }
    offset = end;
  }

  parts.push(jpeg.subarray(offset));

  const output = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let position = 0;
  for (const part of parts) {
    output.set(part, position);
    position += part.length;
  }
  return output;
}
