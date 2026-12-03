
import { Ionicons } from "@expo/vector-icons";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { COLORS, RATIOS } from "@/constants/theme";
import { AspectKey } from "@/types/location";

type Props = {
  selected: AspectKey;
  onSelect: (key: AspectKey) => void;
  onOpenSettings: () => void;
};

export default function RatioBar({
  selected,
  onSelect,
  onOpenSettings
}: Props) {
  return (
    <View style={styles.bar}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.ratios}
      >
        {RATIOS.map(({ key }) => (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={`Rasio ${key}`}
            accessibilityState={{ selected: selected === key }}
            onPress={() => onSelect(key)}
            style={[
              styles.item,
              selected === key && styles.active
            ]}
          >
            <Text
              allowFontScaling={false}
              style={styles.label}
            >
              {key}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.divider} />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Pengaturan"
        onPress={onOpenSettings}
        style={styles.settings}
      >
        <Ionicons
          name="ellipsis-horizontal"
          size={24}
          color={COLORS.text}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: "94%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.bar,
    borderRadius: 24,
    padding: 5
  },
  ratios: {
    alignItems: "center",
    gap: 2
  },
  item: {
    width: 48,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center"
  },
  active: {
    backgroundColor: COLORS.accent
  },
  label: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700"
  },
  divider: {
    width: 1,
    height: 24,
    marginHorizontal: 4,
    backgroundColor: COLORS.border
  },
  settings: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center"
  }
});
