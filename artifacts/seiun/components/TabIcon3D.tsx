import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Path, Circle, Rect } from "react-native-svg";

type IconName = "now" | "today" | "capture" | "profile";

interface Props {
  name: IconName;
  active: boolean;
  size?: number;
}

const ACTIVE_TOP = "#F4D9A2";
const ACTIVE_BOT = "#A07F47";
const INACTIVE_TOP = "#9FA3B5";
const INACTIVE_BOT = "#4A4D5E";

export function TabIcon3D({ name, active, size = 26 }: Props) {
  const top = active ? ACTIVE_TOP : INACTIVE_TOP;
  const bot = active ? ACTIVE_BOT : INACTIVE_BOT;
  const gradId = `g-${name}-${active ? "a" : "i"}`;
  const shineId = `s-${name}-${active ? "a" : "i"}`;

  return (
    <View style={[styles.wrap, { width: size + 8, height: size + 8 }]}>
      {active ? (
        <View
          style={[
            styles.glow,
            {
              width: size + 16,
              height: size + 16,
              borderRadius: (size + 16) / 2,
            },
          ]}
        />
      ) : null}
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Defs>
          <LinearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={top} stopOpacity="1" />
            <Stop offset="1" stopColor={bot} stopOpacity="1" />
          </LinearGradient>
          <LinearGradient id={shineId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
            <Stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        {renderIconShape(name, gradId, shineId)}
      </Svg>
    </View>
  );
}

function renderIconShape(name: IconName, gradId: string, shineId: string) {
  switch (name) {
    case "now":
      return (
        <>
          <Path
            d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"
            fill={`url(#${gradId})`}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="0.4"
          />
          <Path d="M13 2L4 14h6l-1 8" fill="none" stroke={`url(#${shineId})`} strokeWidth="0.8" />
        </>
      );
    case "today":
      return (
        <>
          <Rect x="3" y="5" width="18" height="16" rx="3" fill={`url(#${gradId})`} stroke="rgba(0,0,0,0.25)" strokeWidth="0.4" />
          <Rect x="3" y="5" width="18" height="5" rx="3" fill={`url(#${shineId})`} />
          <Rect x="7" y="2" width="2" height="5" rx="1" fill={`url(#${gradId})`} />
          <Rect x="15" y="2" width="2" height="5" rx="1" fill={`url(#${gradId})`} />
          <Circle cx="12" cy="15" r="2" fill="rgba(255,255,255,0.7)" />
        </>
      );
    case "capture":
      return (
        <>
          <Path
            d="M3 13l3-7a2 2 0 0 1 1.8-1.2h8.4A2 2 0 0 1 18 6l3 7v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5z"
            fill={`url(#${gradId})`}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="0.4"
          />
          <Path
            d="M3 13h5l1 2h6l1-2h5"
            fill="none"
            stroke="rgba(0,0,0,0.35)"
            strokeWidth="0.8"
          />
          <Path d="M5 6.5h14" stroke={`url(#${shineId})`} strokeWidth="1" />
        </>
      );
    case "profile":
      return (
        <>
          <Circle cx="12" cy="8" r="4" fill={`url(#${gradId})`} stroke="rgba(0,0,0,0.25)" strokeWidth="0.4" />
          <Path
            d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"
            fill={`url(#${gradId})`}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="0.4"
          />
          <Circle cx="11" cy="6.5" r="1.5" fill={`url(#${shineId})`} />
        </>
      );
  }
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  glow: {
    position: "absolute",
    backgroundColor: "rgba(200,169,110,0.25)",
    ...(Platform.OS === "web" ? ({ filter: "blur(6px)" } as object) : { opacity: 0.6 }),
  },
});
