import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/GlassCard";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { FadeInUp } from "@/components/FadeInUp";
import { WEEKLY_DEEP_WORK, IDENTITY_INVESTMENT, INSIGHT_REPORTS } from "@/lib/stubData";
import { getStateColor } from "@/lib/engine";

function WeeklyChart() {
  const maxVal = Math.max(...WEEKLY_DEEP_WORK.map((d) => Math.max(d.actual, d.target)));
  return (
    <View style={styles.chartContainer}>
      <Text style={styles.sectionTitle}>Deep Work This Week</Text>
      <View style={styles.chart}>
        {WEEKLY_DEEP_WORK.map((d) => (
          <View key={d.day} style={styles.chartCol}>
            <View style={styles.barContainer}>
              <View style={[styles.barTarget, { height: (d.target / maxVal) * 80 }]} />
              <View
                style={[
                  styles.barActual,
                  {
                    height: (d.actual / maxVal) * 80,
                    backgroundColor: d.actual >= d.target ? "#C8A96E" : "rgba(200,169,110,0.4)",
                  },
                ]}
              />
            </View>
            <Text style={styles.chartLabel}>{d.day}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ReadinessTrend() {
  const { readinessHistory } = useApp();
  const scores = readinessHistory.map((r) => r.score);
  const maxScore = Math.max(...scores, 100);

  return (
    <View style={styles.trendContainer}>
      <Text style={styles.sectionTitle}>Readiness Trend (14 days)</Text>
      <View style={styles.trendChart}>
        {scores.map((score, i) => (
          <View key={i} style={styles.trendCol}>
            <View
              style={[
                styles.trendBar,
                {
                  height: (score / maxScore) * 60,
                  backgroundColor: getStateColor(readinessHistory[i].state),
                },
              ]}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

function IdentityBars() {
  const maxHours = Math.max(...IDENTITY_INVESTMENT.map((i) => i.hours));
  return (
    <View style={styles.identityContainer}>
      <Text style={styles.sectionTitle}>Identity Investment</Text>
      {IDENTITY_INVESTMENT.map((item) => (
        <View key={item.identity} style={styles.identityRow}>
          <Text style={styles.identityLabel}>{item.identity}</Text>
          <View style={styles.identityBarBg}>
            <View
              style={[
                styles.identityBarFill,
                { width: `${(item.hours / maxHours) * 100}%`, backgroundColor: item.color },
              ]}
            />
          </View>
          <Text style={styles.identityHours}>{item.hours}h</Text>
        </View>
      ))}
    </View>
  );
}

export default function ProfileTab() {
  const insets = useSafeAreaInsets();
  const { focusCredits } = useApp();
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null);

  const activeInsight = INSIGHT_REPORTS.find((r) => r.id === selectedInsight);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.nkBadge}>
          <Text style={styles.nkLabel}>NK</Text>
          <Text style={styles.nkValue}>{focusCredits.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.spacer24} />

      <WeeklyChart />
      <View style={styles.spacer24} />
      <ReadinessTrend />
      <View style={styles.spacer24} />
      <IdentityBars />

      <View style={styles.spacer24} />

      <Text style={styles.sectionTitle}>Insight Store</Text>
      {INSIGHT_REPORTS.map((report) => (
        <AnimatedPressable
          key={report.id}
          onPress={() => setSelectedInsight(selectedInsight === report.id ? null : report.id)}
        >
          <View style={styles.insightCard}>
            <View style={styles.insightHeader}>
              <Text style={styles.insightTitle}>{report.title}</Text>
              <View style={styles.insightCost}>
                <Text style={styles.insightCostText}>{report.cost} NK</Text>
              </View>
            </View>
            <Text style={styles.insightDesc}>{report.description}</Text>
            {selectedInsight === report.id ? (
              <View style={styles.insightContent}>
                <View style={styles.insightDivider} />
                <Text style={styles.insightContentText}>{report.content}</Text>
              </View>
            ) : null}
          </View>
        </AnimatedPressable>
      ))}

      <View style={styles.spacer24} />

      <FadeInUp delay={120}>
        <AnimatedPressable onPress={() => router.push("/arcade")}>
          <GlassCard
            borderRadius={12}
            glowColor="rgba(168,155,191,0.40)"
            fillColor="rgba(28,28,34,0.55)"
            style={styles.arcadeCard}
          >
            <View style={styles.arcadeRow}>
              <View style={styles.arcadeLeft}>
                <Feather name="grid" size={20} color="#A89BBF" />
                <View>
                  <Text style={styles.arcadeTitle}>ARCADE</Text>
                  <Text style={styles.arcadeSub}>6 games for ADHD brains</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#8A8A9A" />
            </View>
          </GlassCard>
        </AnimatedPressable>
      </FadeInUp>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: "ShipporiMincho_700Bold",
  },
  nkBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1C1C22",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "rgba(200,169,110,0.2)",
  },
  nkLabel: {
    color: "#C8A96E",
    fontSize: 11,
    fontFamily: "DMSans_600SemiBold",
    letterSpacing: 1,
  },
  nkValue: {
    color: "#C8A96E",
    fontSize: 14,
    fontFamily: "JetBrainsMono_300Light",
  },
  spacer24: { height: 24 },
  sectionTitle: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  chartContainer: {
    paddingHorizontal: 0,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    height: 110,
    paddingHorizontal: 24,
  },
  chartCol: {
    alignItems: "center",
    flex: 1,
  },
  barContainer: {
    height: 80,
    width: 24,
    justifyContent: "flex-end",
    position: "relative",
  },
  barTarget: {
    position: "absolute",
    bottom: 0,
    width: 24,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 4,
  },
  barActual: {
    width: 24,
    borderRadius: 4,
  },
  chartLabel: {
    color: "#8A8A9A",
    fontSize: 10,
    fontFamily: "DMSans_400Regular",
    marginTop: 6,
  },
  trendContainer: {},
  trendChart: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 80,
    paddingHorizontal: 24,
    gap: 4,
  },
  trendCol: {
    flex: 1,
    justifyContent: "flex-end",
  },
  trendBar: {
    borderRadius: 3,
    width: "100%",
    minHeight: 4,
  },
  identityContainer: {
    paddingHorizontal: 0,
  },
  identityRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 10,
  },
  identityLabel: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
    width: 80,
  },
  identityBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: "#252530",
    borderRadius: 4,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  identityBarFill: {
    height: 8,
    borderRadius: 4,
  },
  identityHours: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "JetBrainsMono_300Light",
    width: 36,
    textAlign: "right",
  },
  insightCard: {
    backgroundColor: "#1C1C22",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  insightHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  insightTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
    flex: 1,
  },
  insightCost: {
    backgroundColor: "rgba(200,169,110,0.1)",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  insightCostText: {
    color: "#C8A96E",
    fontSize: 11,
    fontFamily: "JetBrainsMono_300Light",
  },
  insightDesc: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 6,
  },
  insightContent: {
    marginTop: 12,
  },
  insightDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.06)",
    marginBottom: 12,
  },
  insightContentText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    lineHeight: 20,
  },
  arcadeCard: {
    padding: 16,
    marginHorizontal: 24,
  },
  arcadeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  arcadeLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  arcadeTitle: {
    color: "#A89BBF",
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
    letterSpacing: 2,
  },
  arcadeSub: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 2,
  },
});
