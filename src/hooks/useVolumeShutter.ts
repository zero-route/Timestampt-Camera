import { useEffect, useRef } from "react";
import { Platform } from "react-native";
import { VolumeManager } from "react-native-volume-manager";

const MIN_GAP = 500;

export function useVolumeShutter(onPress: () => void, enabled: boolean) {
  const handler = useRef(onPress);
  handler.current = onPress;

  useEffect(() => {
    if (!enabled || Platform.OS !== "android") return;
    let last = 0;
    VolumeManager.showNativeVolumeUI({ enabled: false });
    const subscription = VolumeManager.addVolumeListener(() => {
      const now = Date.now();
      if (now - last < MIN_GAP) return;
      last = now;
      handler.current();
    });
    return () => {
      subscription.remove();
      VolumeManager.showNativeVolumeUI({ enabled: true });
    };
  }, [enabled]);
}
