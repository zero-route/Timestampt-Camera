import { CameraView } from "expo-camera";
import { StyleSheet } from "react-native";
import { RefObject } from "react";
import { FlashMode } from "@/types/location";

type Props = {
  cameraRef: RefObject<CameraView | null>;
  facing: "back" | "front";
  flash: FlashMode;
  onReady: () => void;
};

export default function CameraPreview({ cameraRef, facing, flash, onReady }: Props) {
  return (
    <CameraView
      key={facing}
      ref={cameraRef}
      style={StyleSheet.absoluteFill}
      facing={facing}
      flash={flash === "on" || flash === "auto" ? flash : "off"}
      enableTorch={flash === "torch"}
      onCameraReady={onReady}
      animateShutter={false}
    />
  );
}
