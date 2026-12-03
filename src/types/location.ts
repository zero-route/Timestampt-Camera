export type GPSData = {
  latitude: number;
  longitude: number;
  accuracy: number | null;
  capturedAt: number;
  address: string[];
};

export type AspectKey = "4:3" | "1:1" | "16:9";

export type Shot = {
  capturedAt: Date;
  gps: GPSData | null;
  heightFactor: number;
  lines: string[];
};
