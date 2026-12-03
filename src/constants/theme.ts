 
import { AspectKey } from "@/types/location";

export const COLORS = {
  background: "#000000",
  surface: "#12161E",
  surfaceAlt: "#1D2330",
  bar: "rgba(12,30,52,0.62)",
  button: "rgba(14,18,26,0.82)",
  text: "#FFFFFF",
  muted: "#8B98A8",
  accent: "#1A82FF",
  border: "rgba(255,255,255,0.28)",
  danger: "#FF5B68"
};

export const RATIOS: { key: AspectKey; heightFactor: number | null }[] = [
  { key: "4:3", heightFactor: 4 / 3 },
  { key: "1:1", heightFactor: 1 },
  { key: "3:2", heightFactor: 2 / 3 },
  { key: "4:5", heightFactor: 5 / 4 },
  { key: "9:16", heightFactor: 16 / 9 },
  { key: "2:3", heightFactor: 3 / 2 },
  { key: "5:4", heightFactor: 4 / 5 },
  { key: "FULL", heightFactor: null }
];

export const OUTPUT_WIDTH = 2160;
export const JPEG_QUALITY = 0.92;
