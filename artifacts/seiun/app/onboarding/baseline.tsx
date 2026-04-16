import React, { useState, useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Animated } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { BASELINE_DATA } from "@/lib/stubData";

function BaselineRow({ label, value, source, delay }: { label: string; value: string; source: string; delay: number }) {
  const [visible, setVisible] = useState(false);
  const opacity = React.useRef(new Animated.Value(0)).current;
  const translateY = React.useRef(new Animated.Value(12)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]).start();
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  if (!visible) {
    return (
      <View style={styles.row}>
        <View style={styles.rowLeft}>
          <Text style={styles.rowLabel}>{label}</Text>
        </View>
        <View style={styles.computing}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.row, { opacity, transform: [{ translateY }] }]}>
      <View style={styles.rowLeft}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowSource}>{source}</Text>
      </View>
      <Text style={styles.rowValue}>{value}</Text>
    </Animated.View>
  );
}

export default function BaselineScreen() {
  const insets = useSafeAreaInsets();
  const [allDone, setAllDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAllDone(true), BASELINE_DATA.length * 400 + 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
      <Text style={styles.step}>02 / 03</Text>
      <Text style={styles.title}>Computing baselines</Text>
      <Text style={styles.subtitle}>Analyzing your recent health data to establish personal baselines.</Text>

      <View style={styles.spacer24} />

      {BASELINE_DATA.map((item) => (
        <BaselineRow key={item.label} {...item} />
      ))}

      <View style={{ flex: 1 }} />

      {allDone ? (
        <Pressable
          testID="continue-button"
          role="button"
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
          onPress={() => router.push("/onboarding/calibrate")}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      ) : (
        <View style={styles.loadingFooter}>
          <Feather name="loader" size={16} color="#C8A96E" />
          <Text style={styles.loadingText}>Processing health data...</Text>
        </View>
      )}
    </View>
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
  spacer24: { height: 24 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  rowLeft: {
    flex: 1,
  },
  rowLabel: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
  },
  rowSource: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "DMSans_400Regular",
    marginTop: 2,
  },
  rowValue: {
    color: "#C8A96E",
    fontSize: 16,
    fontFamily: "JetBrainsMono_300Light",
  },
  computing: {
    flexDirection: "row",
    gap: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#8A8A9A",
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
  loadingFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
  },
  loadingText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
  },
});
