import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";
import { COLORS } from "@/constants/theme";

type Props = {
  onCapture: () => void;
  onFlip: () => void;
  onGallery: () => void;
};

export default function CameraControls({ onCapture, onFlip, onGallery }: Props) {
  return (
    <View style={styles.container}>
      <Pressable onPress={onGallery} style={styles.side} accessibilityRole="button" accessibilityLabel="Galeri">
        <MaterialCommunityIcons name="image-outline" size={32} color={COLORS.text} />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ambil foto"
        onPressIn={onCapture}
        hitSlop={16}
        style={styles.shutterOuter}
      >
        {({ pressed }) => <View style={[styles.shutterInner, pressed && styles.pressed]} />}
      </Pressable>
      <Pressable onPress={onFlip} style={styles.side} accessibilityRole="button" accessibilityLabel="Ganti kamera">
        <MaterialCommunityIcons name="camera-flip-outline" size={32} color={COLORS.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  side: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.button,
    alignItems: "center",
    justifyContent: "center"
  },
  shutterOuter: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    backgroundColor: COLORS.button,
    outlineWidth: 2,
    outlineColor: COLORS.button,
    alignItems: "center",
    justifyContent: "center"
  },
  shutterInner: { width: 66, height: 66, borderRadius: 33, backgroundColor: "#FFFFFF" },
  pressed: { opacity: 0.5, transform: [{ scale: 0.92 }] }
});
