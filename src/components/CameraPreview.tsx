import { CameraView } from "expo-camera";
import { StyleSheet } from "react-native";
import { RefObject } from "react";

type Props = {
  cameraRef: RefObject<CameraView | null>;
  facing: "back" | "front";
  onReady: () => void;
};

export default function CameraPreview({ cameraRef, facing, onReady }: Props) {
  return (
    <CameraView
      key={facing}
      ref={cameraRef}
      style={StyleSheet.absoluteFill}
      facing={facing}
      onCameraReady={onReady}
      animateShutter={false}
    />
  );
}
