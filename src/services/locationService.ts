import * as Location from "expo-location";
import { GPSData } from "@/types/location";
import { formatAddress } from "@/utils/addressFormatter";

export async function requestLocationPermission(): Promise<boolean> {
  const result = await Location.requestForegroundPermissionsAsync();
  return result.status === "granted";
}

export async function getCurrentGPS(): Promise<GPSData | null> {
  try {
    const position = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High
    });
    return {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      accuracy: position.coords.accuracy,
      capturedAt: position.timestamp,
      address: "Mencari alamat..."
    };
  } catch {
    return null;
  }
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<string> {
  try {
    const results = await Location.reverseGeocodeAsync({ latitude, longitude });
    const item = results[0];
    if (!item) return "Alamat tidak tersedia";
    return formatAddress({
      street: [item.street, item.name].filter(Boolean).join(" "),
      district: item.district || item.subregion,
      city: item.city,
      region: item.region,
      postalCode: item.postalCode
    });
  } catch {
    return "Alamat tidak tersedia";
  }
}
