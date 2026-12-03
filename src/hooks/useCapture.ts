import { CameraView } from "expo-camera";
import { RefObject, useCallback, useRef, useState } from "react";
import { Alert } from "react-native";
import { JPEG_QUALITY } from "@/constants/theme";
import { Shot } from "@/types/location";

export type CaptureJob = Shot & {
  id: number;
  photo: { uri: string; width: number; height: number };
};

export function useCapture(cameraRef: RefObject<CameraView | null>) {
  const [jobs, setJobs] = useState<CaptureJob[]>([]);
  const chain = useRef<Promise<void>>(Promise.resolve());
  const counter = useRef(0);

  const capture = useCallback(
    (shot: Shot) => {
      counter.current += 1;
      const id = counter.current;
      chain.current = chain.current.then(async () => {
        try {
          const photo = await cameraRef.current?.takePictureAsync({ quality: JPEG_QUALITY });
          if (!photo) throw new Error("Kamera belum siap.");
          setJobs((list) => [...list, { ...shot, id, photo }]);
        } catch (error) {
          Alert.alert("Foto gagal diambil", String(error));
        }
      });
    },
    [cameraRef]
  );

  const finish = useCallback((id: number) => {
    setJobs((list) => list.filter((job) => job.id !== id));
  }, []);

  return { job: jobs[0], capture, finish };
}
