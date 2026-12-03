import { File, Paths } from "expo-file-system";
import { saveToLibraryAsync } from "expo-media-library/legacy";
import { ComponentRef, RefObject } from "react";
import { View } from "react-native";
import { captureRef } from "react-native-view-shot";
import { JPEG_QUALITY } from "@/constants/theme";
import { replaceExif } from "@/services/exif";
import { buildFileName } from "@/utils/dateFormatter";

export function removeTempFile(uri: string) {
  try {
    new File(uri).delete();
  } catch (error) {
    console.warn(error);
  }
}

export async function composeAndSavePhoto(
  compositionRef: RefObject<ComponentRef<typeof View> | null>,
  gps: { latitude: number; longitude: number } | null,
  capturedAt: Date
): Promise<void> {
  const uri = await captureRef(compositionRef, {
    format: "jpg",
    quality: JPEG_QUALITY,
    result: "tmpfile"
  });
  const source = uri.startsWith("file://") ? uri : `file://${uri}`;
  const bytes = await new File(source).bytes();
  const output = new File(Paths.cache, buildFileName(capturedAt));
  output.create({ overwrite: true });
  await output.write(replaceExif(bytes, capturedAt, gps));
  await saveToLibraryAsync(output.uri);
  removeTempFile(source);
  removeTempFile(output.uri);
}
