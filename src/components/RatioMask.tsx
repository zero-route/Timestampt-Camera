import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { COLORS } from "@/constants/theme";

type Props = { frameTop: number; frameBottom: number };

const DURATION = 260;

function Glass() {
  return (
    <>
      <View style={styles.sheenWide} />
      <View style={styles.sheenThin} />
    </>
  );
}

export default function RatioMask({ frameTop, frameBottom }: Props) {
  const top = useRef(new Animated.Value(frameTop)).current;
  const bottom = useRef(new Animated.Value(frameBottom)).current;

  useEffect(() => {
    const move = (value: Animated.Value, toValue: number) =>
      Animated.timing(value, {
        toValue,
        duration: DURATION,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false
      });
    const animation = Animated.parallel([move(top, frameTop), move(bottom, frameBottom)]);
    animation.start();
    return () => animation.stop();
  }, [top, bottom, frameTop, frameBottom]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Animated.View style={[styles.panel, styles.upper, { height: top }]}>
        <Glass />
      </Animated.View>
      <Animated.View style={[styles.panel, styles.lower, { top: bottom }]}>
        <Glass />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: "absolute",
    left: 0,
    right: 0,
    overflow: "hidden",
    backgroundColor: COLORS.glass,
    borderColor: COLORS.glassEdge
  },
  upper: { top: 0, borderBottomWidth: 1.5 },
  lower: { bottom: 0, borderTopWidth: 1.5 },
  sheenWide: {
    position: "absolute",
    top: -120,
    bottom: -120,
    left: "8%",
    width: "30%",
    backgroundColor: COLORS.glassSheen,
    transform: [{ rotate: "24deg" }]
  },
  sheenThin: {
    position: "absolute",
    top: -120,
    bottom: -120,
    left: "48%",
    width: "7%",
    backgroundColor: COLORS.glassSheen,
    transform: [{ rotate: "24deg" }]
  }
});
