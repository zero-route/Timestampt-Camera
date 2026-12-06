import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import { COLORS } from "@/constants/theme";

type Props = { frameTop: number; frameBottom: number };

const DURATION = 260;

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
      <Animated.View style={[styles.panel, styles.upper, { height: top }]} />
      <Animated.View style={[styles.panel, styles.lower, { top: bottom }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: "absolute",
    left: 0,
    right: 0,
    backgroundColor: COLORS.background
  },
  upper: { top: 0 },
  lower: { bottom: 0 }
});
