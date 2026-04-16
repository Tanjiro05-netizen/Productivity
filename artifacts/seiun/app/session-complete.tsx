import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";

const INSIGHTS = [
  "Your focus quality tends to peak in the morning. Today was no exception.",
  "Sessions above 40 minutes show 23% higher quality scores for you.",
  "You've completed more deep work this week than last.",
  "Your HRV suggests good recovery. Tomorrow could be a strong day.",
  "Consistency matters more than duration. You're building the pattern.",
];

export default function SessionCompleteScreen() {
  const insets = useSafeAreaInsets();
  const { duration, planned, quality, nk } = useLocalSearchParams<{
    duration: string;
    planned: string;
    quality: string;
    nk: string;
  }>();

  const showInsight = Math.random() > 0.4;
  const insight = INSIGHTS[Math.floor(Math.random() * INSIGHTS.length)];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
      <Feather name="check-circle" size={48} color="#C8A96E" />

      <Text style={styles.title}>Session complete</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{duration}m</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{planned}m</Text>
          <Text style={styles.statLabel}>Planned</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{quality}</Text>
          <Text style={styles.statLabel}>Quality</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: "#C8A96E" }]}>+{nk}</Text>
          <Text style={styles.statLabel}>NK earned</Text>
        </View>
      </View>

      {showInsight ? (
        <View style={styles.insightBox}>
          <Feather name="zap" size={14} color="#C8A96E" />
          <Text style={styles.insightText}>{insight}</Text>
        </View>
      ) : null}

      <View style={{ flex: 1 }} />

      <Pressable
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
        onPress={() => router.replace("/(tabs)")}
      >
        <Text style={styles.buttonText}>Return to Now</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontFamily: "ShipporiMincho_700Bold",
    marginTop: 20,
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    width: "100%",
  },
  statCard: {
    flex: 1,
    minWidth: "40%",
    backgroundColor: "#1C1C22",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 24,
    fontFamily: "JetBrainsMono_300Light",
  },
  statLabel: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 4,
  },
  insightBox: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "rgba(200,169,110,0.08)",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
    width: "100%",
    alignItems: "flex-start",
  },
  insightText: {
    flex: 1,
    color: "#C8A96E",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    lineHeight: 20,
  },
  button: {
    width: "100%",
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
});
