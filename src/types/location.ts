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

export type ManualFields = {
  day: string;
  month: string;
  year: string;
  hour: string;
  minute: string;
  second: string;
  latitude: string;
  longitude: string;
  street: string;
  district: string;
  regency: string;
};

export type Shot = {
  capturedAt: Date;
  gps: GPSData | null;
  heightFactor: number;
  lines: string[];
};
