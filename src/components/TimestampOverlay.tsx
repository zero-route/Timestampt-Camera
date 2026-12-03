import { StyleSheet, Text, View } from "react-native";

type Props = { lines: string[]; width: number; lift?: number };

export default function TimestampOverlay({ lines, width, lift = 0 }: Props) {
  const margin = width * 0.041;
  const size = {
    fontSize: width * 0.031,
    lineHeight: width * 0.042,
    textShadowRadius: width * 0.005,
    textShadowOffset: { width: 0, height: width * 0.0015 }
  };

  return (
    <View pointerEvents="none" style={[styles.container, { left: margin, right: margin, bottom: margin + lift }]}>
      {lines.map((line, index) => (
        <Text key={index} allowFontScaling={false} style={[styles.line, size]}>
          {line}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: "absolute", alignItems: "flex-end" },
  line: { color: "#FFFFFF", textAlign: "right", textShadowColor: "rgba(0,0,0,0.75)" }
});
