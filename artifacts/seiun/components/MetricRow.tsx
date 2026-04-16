import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  label: string;
  value: string;
  baseline: string;
  isAbove?: boolean;
}

export function MetricRow({ label, value, baseline, isAbove }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.right}>
        <Text style={styles.value}>{value}</Text>
        <Text style={[styles.baseline, isAbove === true && styles.above, isAbove === false && styles.below]}>
          vs {baseline}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#1C1C22",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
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
