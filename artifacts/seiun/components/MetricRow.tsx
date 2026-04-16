import React from "react";
import { Text, StyleSheet, View } from "react-native";
import { GlassCard } from "./GlassCard";

interface Props {
  label: string;
  value: string;
  baseline: string;
  isAbove?: boolean;
}

export function MetricRow({ label, value, baseline, isAbove }: Props) {
  return (
    <GlassCard
      intensity={30}
      borderRadius={12}
      glowColor="rgba(180, 200, 230, 0.16)"
      fillColor="rgba(28, 28, 34, 0.50)"
      style={styles.row}
    >
      <View style={styles.inner}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.right}>
          <Text style={styles.value}>{value}</Text>
          <Text style={[styles.baseline, isAbove === true && styles.above, isAbove === false && styles.below]}>
            vs {baseline}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  inner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    color: "#8A8A9A",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
  },
  right: {
    alignItems: "flex-end",
  },
  value: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "JetBrainsMono_300Light",
  },
  baseline: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
    marginTop: 1,
  },
  above: {
    color: "#8FA687",
  },
  below: {
    color: "#8B7B6B",
  },
});
