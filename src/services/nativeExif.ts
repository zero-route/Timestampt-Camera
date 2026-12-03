import { requireNativeModule } from "expo-modules-core";

type NativeExifModule = {
  writeExif(uri: string, latitude: number, longitude: number, isoDate: string): Promise<void>;
  stripExif(uri: string): Promise<void>;
};

export default requireNativeModule<NativeExifModule>("ExifWriter");
