
export type GPSData = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  capturedAt: number;
  address: string[];
};

export type AspectKey =
  | "4:3"
  | "1:1"
  | "3:2"
  | "4:5"
  | "9:16"
  | "2:3"
  | "5:4"
  | "Full";

export type Shot = {
  capturedAt: Date;
  gps: GPSData | null;
  heightFactor: number;
  lines: string[];
};
