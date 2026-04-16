import React from "react";
import { View, StyleSheet, Platform, ViewStyle, StyleProp } from "react-native";
import { BlurView } from "expo-blur";

interface Props {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  tint?: "light" | "dark" | "default";
  glowColor?: string;
  fillColor?: string;
  borderRadius?: number;
}

export function GlassCard({
  children,
  style,
  intensity = 40,
  tint = "dark",
  glowColor = "rgba(180, 200, 230, 0.18)",
  fillColor = "rgba(28, 28, 34, 0.55)",
  borderRadius = 14,
}: Props) {
  if (Platform.OS === "web") {
    return (
      <View
        style={[
          styles.base,
          {
            borderRadius,
            backgroundColor: fillColor,
            borderColor: glowColor,
            // @ts-ignore web only
            backdropFilter: `blur(${Math.max(8, intensity / 2)}px) saturate(140%)`,
            // @ts-ignore web only
            WebkitBackdropFilter: `blur(${Math.max(8, intensity / 2)}px) saturate(140%)`,
            boxShadow: `0 1px 0 ${glowColor} inset, 0 8px 24px rgba(0,0,0,0.35)`,
          } as ViewStyle,
          style,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <View style={[styles.base, { borderRadius, borderColor: glowColor, overflow: "hidden" }, style]}>
      <BlurView
        intensity={intensity}
        tint={tint}
        style={[StyleSheet.absoluteFill, { borderRadius }]}
      />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: fillColor, borderRadius }]} />
      <View style={{ position: "relative" }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    overflow: "hidden",
  },
});
