import * as Location from "expo-location";
import { GPSData } from "@/types/location";
import { formatAddress } from "@/utils/addressFormatter";

export async function requestLocationPermission(): Promise<boolean> {
  const result = await Location.requestForegroundPermissionsAsync();
  return result.granted;
}

export function toGPSData(position: Location.LocationObject): GPSData {
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    accuracy: position.coords.accuracy,
    capturedAt: position.timestamp,
    address: []
  };
}

export async function getCurrentGPS(): Promise<GPSData | null> {
  try {
    const position = await Location.getLastKnownPositionAsync({ maxAge: 30000, requiredAccuracy: 50 });
    return position ? toGPSData(position) : null;
  } catch {
    return null;
  }
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<string[]> {
  try {
    const [item] = await Location.reverseGeocodeAsync({ latitude, longitude });
    return item ? formatAddress(item) : [];
  } catch {
    return [];
  }
}
