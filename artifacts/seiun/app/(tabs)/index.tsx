import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { ReadinessRing } from "@/components/ReadinessRing";
import { MetricRow } from "@/components/MetricRow";
import { TaskCard } from "@/components/TaskCard";
import { suggestTasks, shouldShowResetFlow } from "@/lib/engine";

export default function NowTab() {
  const insets = useSafeAreaInsets();
  const { readiness, tasks, chronotype, preferences, resetBacklog, deferBacklog, resetToday, lastOpenedAt } = useApp();

  const currentHour = new Date().getHours() + new Date().getMinutes() / 60;
  const { primary, alternates } = suggestTasks(tasks, readiness.state, currentHour, chronotype);
  const needsReset = shouldShowResetFlow(tasks, lastOpenedAt);

  const handleStartSession = (taskId: string) => {
    router.push({ pathname: "/focus-session", params: { taskId } });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Now</Text>
        <Text style={styles.headerTime}>
          {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Text>
      </View>

      <View style={styles.ringSection}>
        <ReadinessRing score={readiness.score} state={readiness.state} size={200} />
      </View>

      <View style={styles.metricsSection}>
        <MetricRow
          label="HRV"
          value={`${readiness.hrvToday} ms`}
          baseline={`${readiness.hrvBaseline} ms`}
          isAbove={readiness.hrvToday >= readiness.hrvBaseline}
        />
        <View style={{ height: 8 }} />
        <MetricRow
          label="Sleep"
          value={`${readiness.sleepLastNight.toFixed(1)}h`}
          baseline={`${readiness.sleepAverage.toFixed(1)}h avg`}
          isAbove={readiness.sleepLastNight >= readiness.sleepAverage}
        />
      </View>

      {needsReset ? (
        <View style={styles.resetCard}>
          <Text style={styles.resetTitle}>Looks like things piled up.</Text>
          <Text style={styles.resetSub}>No judgment. Want to clear the deck and plan from here?</Text>
          <View style={styles.resetActions}>
            <Pressable style={styles.resetBtn} onPress={resetToday}>
              <Text style={styles.resetBtnText}>Reset today</Text>
            </Pressable>
            <Pressable style={styles.resetBtn} onPress={resetBacklog}>
              <Text style={styles.resetBtnText}>Forgive backlog</Text>
            </Pressable>
            <Pressable style={[styles.resetBtn, styles.resetBtnPrimary]} onPress={deferBacklog}>
              <Text style={styles.resetBtnPrimaryText}>Plan from here</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      <View style={styles.spacer24} />

      <Text style={styles.sectionTitle}>Next Task</Text>

      {primary ? (
        <View style={styles.taskSection}>
          <TaskCard task={primary} isPrimary onPress={() => handleStartSession(primary.id)} />
        </View>
      ) : (
        <View style={styles.emptyTask}>
          <Text style={styles.emptyTaskText}>No tasks available. Capture something first.</Text>
        </View>
      )}

      {alternates.length > 0 ? (
        <>
          <View style={styles.spacer16} />
          <Text style={styles.altTitle}>Alternatives</Text>
          <View style={styles.altSection}>
            {alternates.map((task) => (
              <TaskCard key={task.id} task={task} onPress={() => handleStartSession(task.id)} />
            ))}
          </View>
        </>
      ) : null}

      {readiness.state === "DEPLETED" ? (
        <View style={styles.depletedNotice}>
          <Text style={styles.depletedText}>
            Your readiness is low. Consider rest or a tiny step. No pressure.
          </Text>
        </View>
      ) : null}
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
  headerTime: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "JetBrainsMono_300Light",
  },
  ringSection: {
    alignItems: "center",
    paddingVertical: 24,
  },
  metricsSection: {
    paddingHorizontal: 24,
  },
  spacer24: { height: 24 },
  spacer16: { height: 16 },
  sectionTitle: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  taskSection: {
    paddingHorizontal: 24,
  },
  emptyTask: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  emptyTaskText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
  },
  altTitle: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  altSection: {
    paddingHorizontal: 24,
    gap: 8,
  },
  resetCard: {
    backgroundColor: "#1C1C22",
    borderRadius: 14,
    padding: 18,
    marginHorizontal: 24,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "rgba(200,169,110,0.15)",
  },
  resetTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "DMSans_600SemiBold",
  },
  resetSub: {
    color: "#8A8A9A",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    marginTop: 6,
    lineHeight: 19,
  },
  resetActions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
    flexWrap: "wrap",
  },
  resetBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  resetBtnText: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
  },
  resetBtnPrimary: {
    backgroundColor: "rgba(200,169,110,0.15)",
    borderColor: "#C8A96E",
  },
  resetBtnPrimaryText: {
    color: "#C8A96E",
    fontSize: 12,
    fontFamily: "DMSans_600SemiBold",
  },
  depletedNotice: {
    marginHorizontal: 24,
    marginTop: 16,
    padding: 14,
    backgroundColor: "rgba(139,123,107,0.1)",
    borderRadius: 10,
  },
  depletedText: {
    color: "#8B7B6B",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    lineHeight: 19,
  },
});
