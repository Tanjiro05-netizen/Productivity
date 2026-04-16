import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView, Switch } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const PERMISSIONS = [
  { id: "sleep", label: "Sleep Sessions & Stages", desc: "Duration, deep/light/REM breakdown", icon: "moon" as const },
  { id: "hrv", label: "Heart Rate Variability", desc: "Autonomic nervous system recovery", icon: "heart" as const },
  { id: "hr", label: "Resting Heart Rate", desc: "Cardiovascular baseline tracking", icon: "activity" as const },
  { id: "resp", label: "Respiratory Rate", desc: "Breathing patterns during sleep", icon: "wind" as const },
  { id: "steps", label: "Steps & Activity", desc: "Daily movement and exercise", icon: "trending-up" as const },
];

export default function ConnectScreen() {
  const insets = useSafeAreaInsets();
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(PERMISSIONS.map((p) => [p.id, true]))
  );

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top + 20 }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
    >
      <Text style={styles.step}>01 / 03</Text>
      <Text style={styles.title}>Connect your data</Text>
      <Text style={styles.subtitle}>
        SEIUN reads biometric data to compute your cognitive readiness. All data stays on-device.
      </Text>

      <View style={styles.spacer32} />

      {PERMISSIONS.map((perm) => (
        <View key={perm.id} style={styles.permRow}>
          <View style={styles.permIcon}>
            <Feather name={perm.icon} size={18} color="#C8A96E" />
          </View>
          <View style={styles.permText}>
            <Text style={styles.permLabel}>{perm.label}</Text>
            <Text style={styles.permDesc}>{perm.desc}</Text>
          </View>
          <Switch
            value={toggles[perm.id]}
            onValueChange={(val) => setToggles((prev) => ({ ...prev, [perm.id]: val }))}
            trackColor={{ false: "#252530", true: "rgba(200,169,110,0.4)" }}
            thumbColor={toggles[perm.id] ? "#C8A96E" : "#8A8A9A"}
          />
        </View>
      ))}

      <View style={styles.spacer32} />

      <View style={styles.infoBox}>
        <Feather name="shield" size={16} color="#8FA687" />
        <Text style={styles.infoText}>
          Your health data never leaves your device. SEIUN processes everything locally.
        </Text>
      </View>

      <View style={styles.spacer16} />

      <View style={styles.fallbackBox}>
        <Feather name="alert-circle" size={16} color="#C8A96E" />
        <Text style={styles.fallbackText}>
          Health Connect not available? SEIUN will use stubbed biometric data until a wearable is connected.
        </Text>
      </View>

      <View style={styles.spacer32} />

      <Pressable
        testID="grant-access-button"
        role="button"
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
        onPress={() => router.push("/onboarding/baseline")}
      >
        <Text style={styles.buttonText}>Grant Access</Text>
      </Pressable>

      <Pressable style={styles.skipButton} onPress={() => router.push("/onboarding/baseline")}>
        <Text style={styles.skipText}>Use Stub Data Instead</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
    paddingHorizontal: 24,
  },
  step: {
    color: "#C8A96E",
    fontSize: 12,
    fontFamily: "JetBrainsMono_300Light",
    letterSpacing: 1,
    marginBottom: 16,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: "ShipporiMincho_700Bold",
    marginBottom: 8,
  },
  subtitle: {
    color: "#8A8A9A",
    fontSize: 15,
    fontFamily: "DMSans_400Regular",
    lineHeight: 22,
  },
  spacer16: { height: 16 },
  spacer32: { height: 32 },
  permRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  permIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(200,169,110,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  permText: {
    flex: 1,
  },
  permLabel: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
  },
  permDesc: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 2,
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: "rgba(143,166,135,0.1)",
    borderRadius: 10,
    padding: 14,
    gap: 10,
    alignItems: "flex-start",
  },
  infoText: {
    flex: 1,
    color: "#8FA687",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    lineHeight: 18,
  },
  fallbackBox: {
    flexDirection: "row",
    backgroundColor: "rgba(200,169,110,0.08)",
    borderRadius: 10,
    padding: 14,
    gap: 10,
    alignItems: "flex-start",
  },
  fallbackText: {
    flex: 1,
    color: "#C8A96E",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    lineHeight: 18,
  },
  button: {
    height: 52,
    backgroundColor: "#C8A96E",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#141418",
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
  },
  skipButton: {
    alignItems: "center",
    marginTop: 16,
    padding: 12,
  },
  skipText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
  },
});
