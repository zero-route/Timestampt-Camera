import { useState } from "react";
import {
  Alert,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CameraControls from "@/components/CameraControls";
import CameraPreview from "@/components/CameraPreview";
import FlashButton from "@/components/FlashButton";
import PermissionGate from "@/components/PermissionGate";
import PhotoComposer from "@/components/PhotoComposer";
import RatioBar from "@/components/RatioBar";
import RatioMask from "@/components/RatioMask";
import SettingsModal from "@/components/SettingsModal";
import ShutterBlink from "@/components/ShutterBlink";
import TimestampOverlay from "@/components/TimestampOverlay";

import { COLORS, RATIOS } from "@/constants/theme";

import { useCamera } from "@/hooks/useCamera";
import { useCapture } from "@/hooks/useCapture";
import { useClock } from "@/hooks/useClock";
import { useDataSource } from "@/hooks/useDataSource";
import { useLocation } from "@/hooks/useLocation";
import { useVolumeShutter } from "@/hooks/useVolumeShutter";

import { openGallery } from "@/services/openGallery";

import { AspectKey, FlashMode } from "@/types/location";
import { buildOverlayLines } from "@/utils/overlayLines";

const CONTROLS_HEIGHT = 122;
const SENSOR_FACTOR = 4 / 3;

function CameraContent() {
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();

  const [screenHeight, setScreenHeight] = useState(
    window.height
  );

  const [ratio, setRatio] = useState<AspectKey>("4:3");
  const [note, setNote] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shots, setShots] = useState(0);
  const [flash, setFlash] = useState<FlashMode>("off");

  const autoNow = useClock();

  const { gps: autoGps, latest } = useLocation();

  const { manualMode, now, gps, fields, snapshot, apply } =
    useDataSource(autoNow, autoGps, latest);

  const {
    cameraRef,
    readyRef,
    facing,
    setCameraReady,
    toggleFacing
  } = useCamera();

  const { job, capture, finish } = useCapture(cameraRef);

  const heightFactor =
    RATIOS.find((item) => item.key === ratio)?.heightFactor ??
    screenHeight / window.width;

  const frameWidth = Math.min(
    window.width,
    screenHeight / heightFactor
  );

  const frameHeight = frameWidth * heightFactor;

  const controlsTop =
    screenHeight - insets.bottom - CONTROLS_HEIGHT;

  const frameTop = Math.max(
    0,
    Math.min(
      (screenHeight - frameHeight) / 2,
      controlsTop - frameHeight
    )
  );

  const lift = Math.max(
    0,
    frameTop + frameHeight - controlsTop
  );

  const cameraHeight = Math.max(
    frameHeight,
    frameWidth * SENSOR_FACTOR
  );

  const frameBox = {
    position: "absolute" as const,
    top: frameTop,
    left: (window.width - frameWidth) / 2,
    width: frameWidth,
    height: frameHeight
  };

  const shoot = () => {
    if (!readyRef.current) return;

    setShots((count) => count + 1);

    const { capturedAt, gps: position } = snapshot();

    capture({
      capturedAt,
      gps: position,
      heightFactor,
      lines: buildOverlayLines(
        capturedAt,
        position,
        note
      )
    });
  };

  useVolumeShutter(shoot, !settingsOpen);

  const showGallery = () => {
    openGallery().catch((error) =>
      Alert.alert(
        "Galeri tidak bisa dibuka",
        String(error)
      )
    );
  };

  return (
    <View
      style={styles.root}
      onLayout={(event) =>
        setScreenHeight(event.nativeEvent.layout.height)
      }
    >
      {job && (
        <PhotoComposer
          key={job.id}
          job={job}
          onDone={finish}
        />
      )}

      <View style={styles.screen}>
        <View
          style={[
            styles.camera,
            {
              top: frameTop + (frameHeight - cameraHeight) / 2,
              left: (window.width - frameWidth) / 2,
              width: frameWidth,
              height: cameraHeight
            }
          ]}
        >
          <CameraPreview
            cameraRef={cameraRef}
            facing={facing}
            flash={flash}
            onReady={setCameraReady}
          />
        </View>

        <RatioMask
          frameTop={frameTop}
          frameBottom={frameTop + frameHeight}
        />

        <ShutterBlink count={shots} style={frameBox} />

        <View pointerEvents="none" style={frameBox}>
          <TimestampOverlay
            lines={buildOverlayLines(now, gps, note)}
            width={frameWidth}
            lift={lift}
          />
        </View>

        <View
          style={[
            styles.top,
            { top: insets.top + 8 }
          ]}
        >
          <RatioBar
            selected={ratio}
            onSelect={setRatio}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </View>

        <View
          style={[
            styles.flash,
            { top: insets.top + 64 }
          ]}
        >
          <FlashButton mode={flash} onChange={setFlash} />
        </View>

        <View
          style={[
            styles.bottom,
            { bottom: insets.bottom + 20 }
          ]}
        >
          <CameraControls
            onCapture={shoot}
            onFlip={toggleFacing}
            onGallery={showGallery}
          />
        </View>
      </View>

      <SettingsModal
        visible={settingsOpen}
        note={note}
        manualMode={manualMode}
        fields={fields}
        onChangeNote={setNote}
        onApply={apply}
        onClose={() => setSettingsOpen(false)}
      />
    </View>
  );
}

export default function CameraScreen() {
  return (
    <PermissionGate>
      <CameraContent />
    </PermissionGate>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  screen: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.background
  },
  camera: {
    position: "absolute",
    overflow: "hidden"
  },
  top: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center"
  },
  flash: {
    position: "absolute",
    left: 16
  },
  bottom: {
    position: "absolute",
    left: 0,
    right: 0
  }
});
