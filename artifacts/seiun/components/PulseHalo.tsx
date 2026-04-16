import React, { useEffect } from "react";
import { StyleSheet, Platform, ViewStyle, StyleProp } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

interface Props {
  active: boolean;
  color: string;
  borderRadius?: number;
  blurPx?: number;
  intensity?: number;
  style?: StyleProp<ViewStyle>;
}

export function PulseHalo({
  active,
  color,
  borderRadius = 10,
  blurPx = 8,
  intensity = 0.55,
  style,
}: Props) {
  const t = useSharedValue(0);

  useEffect(() => {
    if (active) {
      t.value = withRepeat(
        withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sin) }),
        -1,
        true
      );
    } else {
      t.value = withTiming(0, { duration: 200 });
    }
  }, [active, t]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: active ? 0.25 + t.value * intensity : 0,
    transform: [{ scale: 1 + t.value * 0.04 }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          borderRadius,
          backgroundColor: color,
          ...(Platform.OS === "web" ? ({ filter: `blur(${blurPx}px)` } as object) : {}),
        },
        animatedStyle,
        style,
      ]}
    />
  );
}
