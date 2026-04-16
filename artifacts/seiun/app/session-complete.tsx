import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { GlassCard } from "@/components/GlassCard";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { FadeInUp } from "@/components/FadeInUp";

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

  const stats = [
    { value: `${duration}m`, label: "Duration" },
    { value: `${planned}m`, label: "Planned" },
    { value: `${quality}`, label: "Quality" },
    { value: `+${nk}`, label: "NK earned", accent: true },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
      <AnimatedBackground variant="focus" />

      <FadeInUp>
        <View style={{ alignItems: "center" }}>
          <Feather name="check-circle" size={48} color="#C8A96E" />
          <Text style={styles.title}>Session complete</Text>
        </View>
      </FadeInUp>

      <View style={styles.statsGrid}>
        {stats.map((s, i) => (
          <FadeInUp key={s.label} delay={120 + i * 80} style={styles.statCardWrap}>
            <GlassCard
              borderRadius={12}
              glowColor={s.accent ? "rgba(200,169,110,0.40)" : "rgba(180,200,230,0.18)"}
              fillColor="rgba(28,28,34,0.55)"
              style={styles.statCard}
            >
              <Text style={[styles.statValue, s.accent ? { color: "#C8A96E" } : null]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </GlassCard>
          </FadeInUp>
        ))}
      </View>

      {showInsight ? (
        <FadeInUp delay={460}>
          <GlassCard
            borderRadius={12}
            glowColor="rgba(200,169,110,0.30)"
            fillColor="rgba(34, 30, 24, 0.50)"
            style={styles.insightBox}
          >
            <View style={styles.insightInner}>
              <Feather name="zap" size={14} color="#C8A96E" />
              <Text style={styles.insightText}>{insight}</Text>
            </View>
          </GlassCard>
        </FadeInUp>
      ) : null}

      <View style={{ flex: 1 }} />

      <FadeInUp delay={600}>
        <AnimatedPressable onPress={() => router.replace("/(tabs)")}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>Return to Now</Text>
          </View>
        </AnimatedPressable>
      </FadeInUp>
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
  statCardWrap: {
    flexBasis: "47%",
    flexGrow: 1,
  },
  statCard: {
    padding: 16,
    alignItems: "center",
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
    padding: 16,
    marginTop: 24,
    width: "100%",
  },
  insightInner: {
    flexDirection: "row",
    gap: 10,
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
