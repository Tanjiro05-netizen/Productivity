import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { DayArc } from "@/components/DayArc";
import { GlassCard } from "@/components/GlassCard";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { FadeInUp } from "@/components/FadeInUp";
import { AnimatedSheet } from "@/components/AnimatedSheet";
import { STUB_DAY_BLOCKS } from "@/lib/stubData";
import { formatDuration } from "@/lib/engine";
import type { DayBlock, SeiunTask } from "@/constants/types";

const BLOCK_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  deep: { bg: "rgba(123,158,168,0.1)", border: "#7B9EA8", text: "#7B9EA8" },
  calendar: { bg: "transparent", border: "rgba(255,255,255,0.15)", text: "#8A8A9A" },
  recovery: { bg: "rgba(143,166,135,0.1)", border: "#8FA687", text: "#8FA687" },
};

function BlockCard({ block, assignedTask, onAssign }: { block: DayBlock; assignedTask?: SeiunTask; onAssign: () => void }) {
  const colors = BLOCK_COLORS[block.type] || BLOCK_COLORS.calendar;
  const durationMin = (block.endHour - block.startHour) * 60;
  const startLabel = formatHour(block.startHour);
  const endLabel = formatHour(block.endHour);

  const inner = (
    <GlassCard
      glowColor={colors.border + (colors.border.startsWith("rgba") ? "" : "55")}
      fillColor="rgba(28,28,34,0.45)"
      borderRadius={12}
      style={styles.blockCard}
    >
      <View style={styles.blockInner}>
        <View style={styles.blockTimeCol}>
          <Text style={styles.blockTime}>{startLabel}</Text>
          <Text style={styles.blockTimeDash}>|</Text>
          <Text style={styles.blockTime}>{endLabel}</Text>
        </View>
        <View style={styles.blockContent}>
          <Text style={[styles.blockTitle, { color: colors.text }]}>{block.title}</Text>
          {assignedTask ? (
            <Text style={styles.blockAssigned} numberOfLines={1}>{assignedTask.title}</Text>
          ) : block.type === "deep" ? (
            <Text style={styles.blockTapHint}>Tap to assign task</Text>
          ) : null}
          <Text style={styles.blockDuration}>{formatDuration(durationMin)}</Text>
        </View>
        <View style={[styles.blockTypeBadge, { backgroundColor: colors.border }]}>
          <Text style={styles.blockTypeText}>{block.type.toUpperCase()}</Text>
        </View>
      </View>
    </GlassCard>
  );

  if (block.type === "deep") {
    return <AnimatedPressable onPress={onAssign}>{inner}</AnimatedPressable>;
  }
  return <View>{inner}</View>;
}

function formatHour(h: number): string {
  const hour = Math.floor(h);
  const min = Math.round((h - hour) * 60);
  const ampm = hour >= 12 ? "PM" : "AM";
  const h12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return min > 0 ? `${h12}:${min.toString().padStart(2, "0")} ${ampm}` : `${h12} ${ampm}`;
}

export default function TodayTab() {
  const insets = useSafeAreaInsets();
  const { readiness, chronotype, preferences, tasks } = useApp();
  const [blockAssignments, setBlockAssignments] = useState<Record<string, string>>({});
  const [assigningBlockId, setAssigningBlockId] = useState<string | null>(null);
  const maxDeepMinutes = readiness.state === "DEPLETED" ? 30 : readiness.state === "RECOVERY" ? 90 : preferences.targetDeepWorkHoursDay * 60;
  const deepBlocks = STUB_DAY_BLOCKS.filter((b) => b.type === "deep");
  const totalDeepMin = deepBlocks.reduce((sum, b) => sum + (b.endHour - b.startHour) * 60, 0);
  const availableTasks = tasks.filter((t) => !t.isCompleted && !t.isArchived);

  const handleAssignTask = (blockId: string, taskId: string) => {
    setBlockAssignments((prev) => ({ ...prev, [blockId]: taskId }));
    setAssigningBlockId(null);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      <FadeInUp>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Today</Text>
          <View style={styles.capacityBadge}>
            <Text style={styles.capacityText}>
              {Math.round(totalDeepMin)}m / {Math.round(maxDeepMinutes)}m deep
            </Text>
          </View>
        </View>
      </FadeInUp>

      <View style={styles.spacer16} />

      <FadeInUp delay={80}>
        <DayArc chronotype={chronotype} />
      </FadeInUp>

      <View style={styles.spacer16} />

      <FadeInUp delay={160}>
        <Text style={styles.sectionTitle}>Schedule</Text>
      </FadeInUp>

      {STUB_DAY_BLOCKS.map((block, i) => {
        const assignedTaskId = blockAssignments[block.id] || block.taskId;
        const assignedTask = assignedTaskId ? tasks.find((t) => t.id === assignedTaskId) : undefined;
        return (
          <FadeInUp key={block.id} delay={200 + i * 70}>
            <BlockCard
              block={block}
              assignedTask={assignedTask}
              onAssign={() => setAssigningBlockId(block.id)}
            />
          </FadeInUp>
        );
      })}

      <View style={styles.spacer16} />

      <AnimatedPressable>
        <View style={styles.addBlock}>
          <Feather name="plus" size={16} color="#8A8A9A" />
          <Text style={styles.addBlockText}>Add block</Text>
        </View>
      </AnimatedPressable>

      <AnimatedSheet visible={assigningBlockId !== null} onRequestClose={() => setAssigningBlockId(null)}>
        <GlassCard
          intensity={60}
          borderRadius={20}
          glowColor="rgba(180,200,230,0.30)"
          fillColor="rgba(28,28,34,0.78)"
          style={styles.modalContent}
        >
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Assign Task</Text>
              <AnimatedPressable onPress={() => setAssigningBlockId(null)}>
                <Feather name="x" size={20} color="#8A8A9A" />
              </AnimatedPressable>
            </View>
            {availableTasks.length === 0 ? (
              <Text style={styles.modalEmpty}>No open tasks to assign</Text>
            ) : (
              <FlatList
                data={availableTasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <AnimatedPressable
                    onPress={() => assigningBlockId && handleAssignTask(assigningBlockId, item.id)}
                  >
                    <View style={styles.modalTaskRow}>
                      <Text style={styles.modalTaskTitle}>{item.title}</Text>
                      <Text style={styles.modalTaskMeta}>{item.type}</Text>
                    </View>
                  </AnimatedPressable>
                )}
              />
            )}
        </GlassCard>
      </AnimatedSheet>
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
  capacityBadge: {
    backgroundColor: "#1C1C22",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  capacityText: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "JetBrainsMono_300Light",
  },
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
  blockCard: {
    marginHorizontal: 24,
    marginBottom: 8,
    padding: 14,
  },
  blockInner: {
    flexDirection: "row",
    alignItems: "center",
  },
  blockTimeCol: {
    width: 60,
    alignItems: "center",
    marginRight: 12,
  },
  blockTime: {
    color: "#8A8A9A",
    fontSize: 10,
    fontFamily: "JetBrainsMono_300Light",
  },
  blockTimeDash: {
    color: "rgba(255,255,255,0.15)",
    fontSize: 10,
    marginVertical: 1,
  },
  blockContent: {
    flex: 1,
  },
  blockTitle: {
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
  },
  blockDuration: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "JetBrainsMono_300Light",
    marginTop: 2,
  },
  blockTypeBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  blockTypeText: {
    color: "#141418",
    fontSize: 9,
    fontFamily: "DMSans_600SemiBold",
    letterSpacing: 0.5,
  },
  blockAssigned: {
    color: "#C8A96E",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    marginTop: 2,
  },
  blockTapHint: {
    color: "rgba(255,255,255,0.25)",
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
    fontStyle: "italic",
    marginTop: 2,
  },
  modalContent: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    padding: 24,
    maxHeight: 420,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "DMSans_600SemiBold",
  },
  modalEmpty: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    textAlign: "center",
    paddingVertical: 20,
  },
  modalTaskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  modalTaskTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    flex: 1,
  },
  modalTaskMeta: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "JetBrainsMono_300Light",
    marginLeft: 12,
  },
  addBlock: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(255,255,255,0.1)",
  },
  addBlockText: {
    color: "#8A8A9A",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
  },
});
