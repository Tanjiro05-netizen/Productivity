import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import type { Chronotype } from "@/constants/types";

interface Props {
  chronotype: Chronotype;
}

export function DayArc({ chronotype }: Props) {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getSegmentColor = (hour: number) => {
    if (hour >= chronotype.peakStart && hour < chronotype.peakEnd) return "#7B9EA8";
    if (hour >= chronotype.troughStart && hour < chronotype.troughEnd) return "#8FA687";
    return "#252530";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Day Arc</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.arc}>
          {hours.map((hour) => (
            <View key={hour} style={styles.segment}>
              <View style={[styles.bar, { backgroundColor: getSegmentColor(hour) }]} />
              <Text style={styles.hourLabel}>
                {hour === 0 ? "12a" : hour > 12 ? `${hour - 12}p` : hour === 12 ? "12p" : `${hour}a`}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#7B9EA8" }]} />
          <Text style={styles.legendText}>Peak</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#8FA687" }]} />
          <Text style={styles.legendText}>Recovery</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#252530" }]} />
          <Text style={styles.legendText}>Normal</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
    paddingHorizontal: 24,
  },
  arc: {
    flexDirection: "row",
    paddingHorizontal: 24,
    gap: 3,
  },
  segment: {
    alignItems: "center",
    width: 28,
  },
  bar: {
    width: 24,
    height: 32,
    borderRadius: 4,
  },
  hourLabel: {
    color: "#8A8A9A",
    fontSize: 9,
    fontFamily: "JetBrainsMono_300Light",
    marginTop: 4,
  },
  legend: {
    flexDirection: "row",
    gap: 16,
    paddingHorizontal: 24,
    marginTop: 10,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
  },
});
