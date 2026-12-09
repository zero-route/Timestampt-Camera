import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";
import { COLORS } from "@/constants/theme";
import { FlashMode } from "@/types/location";

type Props = {
  mode: FlashMode;
  onChange: (mode: FlashMode) => void;
};

const MODES: { key: FlashMode; label: string; icon: "flash-off" | "flash" | "flash-auto" | "flashlight" }[] = [
  { key: "off", label: "Flash mati", icon: "flash-off" },
  { key: "on", label: "Flash tiap jepret", icon: "flash" },
  { key: "auto", label: "Flash auto", icon: "flash-auto" },
  { key: "torch", label: "Lampu menyala", icon: "flashlight" }
];

export default function FlashButton({ mode, onChange }: Props) {
  const index = MODES.findIndex((item) => item.key === mode);
  const current = MODES[index];
  const next = MODES[(index + 1) % MODES.length];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${current.label}, ketuk untuk ${next.label}`}
      onPress={() => onChange(next.key)}
      style={[styles.button, mode !== "off" && styles.active]}
    >
      <MaterialCommunityIcons name={current.icon} size={22} color={COLORS.text} />
      <Text allowFontScaling={false} style={styles.label}>
        {current.label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.bar
  },
  active: { backgroundColor: COLORS.accent },
  label: { color: COLORS.text, fontSize: 13, fontWeight: "700" }
});
