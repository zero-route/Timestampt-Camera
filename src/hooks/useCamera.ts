import { useRef, useState } from "react";
import { CameraView } from "expo-camera";

export function useCamera() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [facing, setFacing] = useState<"back" | "front">("back");

  return {
    cameraRef,
    cameraReady,
    setCameraReady,
    facing,
    toggleFacing: () => setFacing((current) => current === "back" ? "front" : "back")
  };
}
