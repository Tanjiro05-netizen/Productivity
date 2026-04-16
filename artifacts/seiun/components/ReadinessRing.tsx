import React, { useEffect } from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
  useAnimatedStyle,
  withRepeat,
  withSequence,
} from "react-native-reanimated";
import { getStateColor } from "@/lib/engine";
import type { CognitiveState } from "@/constants/types";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  score: number;
  state: CognitiveState;
  size?: number;
}

export function ReadinessRing({ score, state, size = 200 }: Props) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const color = getStateColor(state);

  const progress = useSharedValue(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(score / 100, {
      duration: 1400,
      easing: Easing.out(Easing.cubic),
    });
  }, [score, progress]);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2200, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2200, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );
  }, [pulse]);

  const animatedProps = useAnimatedProps(() => {
    const dash = circumference * progress.value;
    return {
      strokeDasharray: `${dash} ${circumference - dash}`,
    };
  });

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + pulse.value * 0.25,
    transform: [{ scale: 0.96 + pulse.value * 0.06 }],
  }));

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.glow,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
            ...(Platform.OS === "web"
              ? ({ filter: `blur(${size / 6}px)` } as object)
              : {}),
          },
          glowStyle,
        ]}
        pointerEvents="none"
      />
      <Svg width={size} height={size}>
        <Defs>
          <RadialGradient id="ringFade" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity="0.08" />
            <Stop offset="1" stopColor={color} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={radius - 2} fill="url(#ringFade)" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          animatedProps={animatedProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.inner}>
        <Text style={[styles.score, { fontFamily: "JetBrainsMono_300Light" }]}>{score}</Text>
        <Text style={[styles.stateLabel, { color }]}>{state}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  inner: {
    position: "absolute",
    alignItems: "center",
  },
  score: {
    fontSize: 48,
    color: "#FFFFFF",
    letterSpacing: -1,
  },
  stateLabel: {
    fontSize: 11,
    fontFamily: "DMSans_600SemiBold",
    letterSpacing: 2,
    marginTop: 2,
  },
  glow: {
    position: "absolute",
    opacity: 0.4,
  },
});
