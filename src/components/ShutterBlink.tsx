import { useEffect, useRef } from "react";
import { Animated, StyleProp, ViewStyle } from "react-native";

type Props = { count: number; style: StyleProp<ViewStyle> };

export default function ShutterBlink({ count, style }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (count === 0) return;
    opacity.setValue(1);
    const animation = Animated.timing(opacity, {
      toValue: 0,
      duration: 140,
      useNativeDriver: true
    });
    animation.start();
    return () => animation.stop();
  }, [count, opacity]);

  return <Animated.View pointerEvents="none" style={[style, { backgroundColor: "#000000", opacity }]} />;
}
