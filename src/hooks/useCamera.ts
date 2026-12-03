import { useRef, useState } from "react";
import { CameraView } from "expo-camera";

export function useCamera() {
  const cameraRef = useRef<CameraView>(null);
  const readyRef = useRef(false);
  const [facing, setFacing] = useState<"back" | "front">("back");

  return {
    cameraRef,
    readyRef,
    facing,
    setCameraReady: () => {
      readyRef.current = true;
    },
    toggleFacing: () => {
      readyRef.current = false;
      setFacing((current) => (current === "back" ? "front" : "back"));
    }
  };
}
