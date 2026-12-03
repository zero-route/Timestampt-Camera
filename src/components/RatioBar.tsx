import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, RATIOS } from "@/constants/theme";
import { AspectKey } from "@/types/location";

type Props = {
  selected: AspectKey;
  onSelect: (key: AspectKey) => void;
  onOpenSettings: () => void;
};

export default function RatioBar({ selected, onSelect, onOpenSettings }: Props) {
  return (
    <View style={styles.bar}>
      {RATIOS.map(({ key }) => (
        <Pressable key={key} onPress={() => onSelect(key)} style={[styles.item, selected === key && styles.active]}>
          <Text allowFontScaling={false} style={styles.label}>
            {key}
          </Text>
        </Pressable>
      ))}
      <View style={styles.divider} />
      <Pressable accessibilityLabel="Pengaturan" onPress={onOpenSettings} style={styles.item}>
        <Ionicons name="ellipsis-horizontal" size={24} color={COLORS.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.bar, borderRadius: 24, padding: 5 },
  item: { width: 52, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  active: { backgroundColor: COLORS.accent },
  label: { color: COLORS.text, fontSize: 14, fontWeight: "700" },
  divider: { width: 1, height: 24, marginHorizontal: 4, backgroundColor: COLORS.border }
});
