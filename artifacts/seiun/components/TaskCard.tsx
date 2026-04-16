import React from "react";
import { View, Text, StyleSheet } from "react-native";
import type { SeiunTask } from "@/constants/types";
import { GlassCard } from "./GlassCard";
import { AnimatedPressable } from "./AnimatedPressable";

interface Props {
  task: SeiunTask;
  isPrimary?: boolean;
  onPress?: () => void;
}

const TYPE_COLORS: Record<string, string> = {
  DEEP: "#7B9EA8",
  LIGHT: "#A89BBF",
  ADMIN: "#8A8A9A",
  RECOVERY: "#8FA687",
};

const TRIGGER_COLORS: Record<string, string> = {
  interest: "#C8A96E",
  challenge: "#7B9EA8",
  novelty: "#A89BBF",
  urgency: "#8B7B6B",
  identity: "#8FA687",
};

export function TaskCard({ task, isPrimary = false, onPress }: Props) {
  return (
    <AnimatedPressable onPress={onPress}>
      <GlassCard
        intensity={isPrimary ? 50 : 35}
        borderRadius={14}
        glowColor={isPrimary ? "rgba(200,169,110,0.40)" : "rgba(180,200,230,0.18)"}
        fillColor={isPrimary ? "rgba(34, 30, 24, 0.55)" : "rgba(28, 28, 34, 0.55)"}
        style={styles.card}
      >
        <Text
          style={[styles.title, isPrimary && styles.primaryTitle]}
          numberOfLines={isPrimary ? 3 : 2}
        >
          {task.title}
        </Text>
        {task.note ? (
          <Text style={styles.note} numberOfLines={1}>
            {task.note}
          </Text>
        ) : null}
        <View style={styles.chips}>
          {task.identityTags.map((tag) => (
            <View key={tag} style={[styles.chip, { borderColor: "#C8A96E" }]}>
              <Text style={[styles.chipText, { color: "#C8A96E" }]}>{tag}</Text>
            </View>
          ))}
          {task.motivationalTags.slice(0, 2).map((tag) => (
            <View key={tag} style={[styles.chip, { borderColor: TRIGGER_COLORS[tag] || "#8A8A9A" }]}>
              <Text style={[styles.chipText, { color: TRIGGER_COLORS[tag] || "#8A8A9A" }]}>{tag}</Text>
            </View>
          ))}
          <View style={[styles.typeChip, { backgroundColor: TYPE_COLORS[task.type] || "#8A8A9A" }]}>
            <Text style={styles.typeText}>{task.type}</Text>
          </View>
        </View>
      </GlassCard>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "DMSans_500Medium",
    lineHeight: 21,
  },
  primaryTitle: {
    fontSize: 17,
    fontFamily: "ShipporiMincho_700Bold",
    lineHeight: 24,
  },
  note: {
    color: "#8A8A9A",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    marginTop: 4,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 10,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  chipText: {
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
  },
  typeChip: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  typeText: {
    fontSize: 10,
    fontFamily: "DMSans_600SemiBold",
    color: "#141418",
    letterSpacing: 0.5,
  },
});
