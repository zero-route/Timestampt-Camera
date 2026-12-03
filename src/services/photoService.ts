import * as MediaLibrary from "expo-media-library";
import * as FileSystem from "expo-file-system/legacy";
import { captureRef } from "react-native-view-shot";
import { RefObject } from "react";
import { View } from "react-native";
import ExifWriter from "@/services/nativeExif";

export async function composeAndSavePhoto(
  compositionRef: RefObject<View | null>,
  gps: { latitude: number; longitude: number } | null,
  capturedAt: Date
): Promise<string> {
  const uri = await captureRef(compositionRef, {
    format: "jpg",
    quality: 1,
    result: "tmpfile"
  });

  const output = `${FileSystem.cacheDirectory}kamera-gps-${capturedAt.getTime()}.jpg`;
  await FileSystem.copyAsync({ from: uri, to: output });

  if (gps) {
    await ExifWriter.writeExif(output, gps.latitude, gps.longitude, capturedAt.toISOString());
  } else {
    await ExifWriter.stripExif(output);
  }

  const permission = await MediaLibrary.requestPermissionsAsync(true);
  if (!permission.granted) throw new Error("Izin galeri tidak diberikan.");

  const asset = await MediaLibrary.createAssetAsync(output);
  return asset.uri;
}
