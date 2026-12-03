import { Camera } from "expo-camera";
import { requestPermissionsAsync as requestMediaPermission } from "expo-media-library/legacy";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "@/constants/theme";
import { requestLocationPermission } from "@/services/locationService";

async function requestAll() {
  const camera = await Camera.requestCameraPermissionsAsync();
  const location = await requestLocationPermission();
  const media = await requestMediaPermission(true, ["photo"]);
  return camera.granted && location && media.granted;
}

export default function PermissionGate({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"checking" | "granted" | "denied">("checking");

  const request = useCallback(async () => {
    try {
      setStatus((await requestAll()) ? "granted" : "denied");
    } catch (error) {
      console.warn(error);
      setStatus("denied");
    }
  }, []);

  useEffect(() => {
    void request();
  }, [request]);

  if (status === "granted") return <>{children}</>;

  return (
    <View style={styles.container}>
      {status === "denied" && (
        <>
          <Text style={styles.text}>Izinkan akses kamera, lokasi, dan foto untuk memakai aplikasi.</Text>
          <Pressable onPress={request} style={styles.button}>
            <Text style={styles.text}>Coba lagi</Text>
          </Pressable>
          <Pressable onPress={() => Linking.openSettings()} style={styles.button}>
            <Text style={styles.text}>Buka pengaturan HP</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16
  },
  text: { color: COLORS.text, fontSize: 16, textAlign: "center" },
  button: { backgroundColor: COLORS.accent, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24 }
});
