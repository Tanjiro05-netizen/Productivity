import React, { useEffect } from "react";
import { StyleSheet, View, Platform } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

interface OrbProps {
  size: number;
  color: string;
  startX: number;
  startY: number;
  driftX: number;
  driftY: number;
  duration: number;
  delay?: number;
}

function Orb({ size, color, startX, startY, driftX, driftY, duration, delay = 0 }: OrbProps) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [duration, t]);

  const animatedStyle = useAnimatedStyle(() => {
    const x = startX + driftX * t.value;
    const y = startY + driftY * t.value;
    const opacity = 0.45 + 0.25 * t.value;
    return {
      transform: [{ translateX: x }, { translateY: y }],
      opacity,
    };
  });

  return (
    <Animated.View
      style={[
        styles.orbBase,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          ...(Platform.OS === "web"
            ? ({ filter: `blur(${size / 3}px)` } as object)
            : {}),
        },
        animatedStyle,
      ]}
      pointerEvents="none"
    />
  );
}

interface Props {
  variant?: "now" | "focus";
}

export function AnimatedBackground({ variant = "now" }: Props) {
  const orbs =
    variant === "focus"
      ? [
          { size: 320, color: "rgba(123, 158, 168, 0.22)", startX: -80, startY: -40, driftX: 60, driftY: 80, duration: 11000 },
          { size: 260, color: "rgba(200, 169, 110, 0.15)", startX: 180, startY: 360, driftX: -90, driftY: -60, duration: 14000 },
          { size: 220, color: "rgba(168, 155, 191, 0.18)", startX: 60, startY: 600, driftX: 70, driftY: -100, duration: 16000 },
        ]
      : [
          { size: 280, color: "rgba(200, 169, 110, 0.18)", startX: -60, startY: -20, driftX: 80, driftY: 60, duration: 12000 },
          { size: 240, color: "rgba(123, 158, 168, 0.20)", startX: 200, startY: 180, driftX: -70, driftY: 90, duration: 15000 },
          { size: 200, color: "rgba(168, 155, 191, 0.14)", startX: 80, startY: 480, driftX: 90, driftY: -70, duration: 18000 },
          { size: 180, color: "rgba(143, 166, 135, 0.14)", startX: 220, startY: 720, driftX: -60, driftY: -80, duration: 13000 },
        ];

  return (
    <View style={styles.container} pointerEvents="none">
      {orbs.map((o, i) => (
        <Orb key={i} {...o} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  orbBase: {
    position: "absolute",
    top: 0,
    left: 0,
  },
});
