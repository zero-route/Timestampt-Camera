import { CameraView } from "expo-camera";
import { StyleSheet, View } from "react-native";
import { RefObject } from "react";

type Props = {
  cameraRef: RefObject<CameraView | null>;
  facing: "back" | "front";
  onReady: () => void;
};

export default function CameraPreview({ cameraRef, facing, onReady }: Props) {
  return (
    <View style={StyleSheet.absoluteFill}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        onCameraReady={onReady}
        animateShutter={false}
      />
    </View>
  );
}
