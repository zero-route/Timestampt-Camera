import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "@/constants/theme";

type Props = {
  onCapture: () => void;
  onFlip: () => void;
  busy: boolean;
  disabled: boolean;
};

export default function CameraControls({ onCapture, onFlip, busy, disabled }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.side} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ambil foto"
        onPress={onCapture}
        disabled={busy || disabled}
        style={[styles.shutterOuter, (busy || disabled) && styles.disabled]}
      >
        <View style={styles.shutterInner} />
      </Pressable>
      <Pressable onPress={onFlip} style={styles.side} accessibilityRole="button">
        <Text style={styles.flip}>↻</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 34,
    left: 0,
    right: 0,
    paddingHorizontal: 34,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  side: { width: 54, height: 54, alignItems: "center", justifyContent: "center" },
  flip: { color: "#FFFFFF", fontSize: 34, fontWeight: "300" },
  shutterOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center"
  },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#FFFFFF" },
  disabled: { opacity: 0.45 }
});
