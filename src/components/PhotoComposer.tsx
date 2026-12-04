import { ComponentRef, useRef } from "react";
import { Alert, Image, PixelRatio, StyleSheet, View } from "react-native";
import TimestampOverlay from "@/components/TimestampOverlay";
import { OUTPUT_WIDTH } from "@/constants/theme";
import { CaptureJob } from "@/hooks/useCapture";
import { composeAndSavePhoto, removeTempFile } from "@/services/photoService";

type Props = { job: CaptureJob; onDone: (id: number) => void };

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

export default function PhotoComposer({ job, onDone }: Props) {
  const viewRef = useRef<ComponentRef<typeof View>>(null);
  const shortSide = Math.min(job.photo.width, job.photo.height);
  const longSide = Math.max(job.photo.width, job.photo.height);
  const pixelWidth = Math.floor(Math.min(OUTPUT_WIDTH, shortSide, longSide / job.heightFactor));
  const width = pixelWidth / PixelRatio.get();
  const height = width * job.heightFactor;

  const fail = (error: unknown) => {
    Alert.alert("Foto gagal disimpan", String(error));
    onDone(job.id);
  };

  const compose = async () => {
    try {
      await nextFrame();
      await nextFrame();
      await composeAndSavePhoto(viewRef, job.gps, job.capturedAt);
      removeTempFile(job.photo.uri);
      onDone(job.id);
    } catch (error) {
      fail(error);
    }
  };

  return (
    <View ref={viewRef} collapsable={false} pointerEvents="none" style={[styles.canvas, { width, height }]}>
      <Image
        source={{ uri: job.photo.uri }}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        fadeDuration={0}
        onLoad={compose}
        onError={(event) => fail(event.nativeEvent.error)}
      />
      <TimestampOverlay lines={job.lines} width={width} />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { position: "absolute", top: 0, left: 0, overflow: "hidden" }
});
