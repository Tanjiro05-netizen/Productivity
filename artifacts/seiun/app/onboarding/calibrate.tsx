import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";
import { useApp } from "@/context/AppContext";

function OptionRow({ label, options, selected, onSelect }: { label: string; options: number[]; selected: number; onSelect: (v: number) => void }) {
  return (
    <View style={styles.optionRow}>
      <Text style={styles.optionLabel}>{label}</Text>
      <View style={styles.optionButtons}>
        {options.map((opt) => (
          <Pressable
            key={opt}
            style={[styles.optionBtn, selected === opt && styles.optionBtnActive]}
            onPress={() => onSelect(opt)}
          >
            <Text style={[styles.optionBtnText, selected === opt && styles.optionBtnTextActive]}>
              {opt}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

function SliderRow({ label, value, onChange, min, max, suffix }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; suffix: string }) {
  return (
    <View style={styles.sliderRow}>
      <View style={styles.sliderHeader}>
        <Text style={styles.sliderLabel}>{label}</Text>
        <Text style={styles.sliderValue}>{Math.round(value * 100)}{suffix}</Text>
      </View>
      <Slider
        minimumValue={min}
        maximumValue={max}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor="#C8A96E"
        maximumTrackTintColor="#252530"
        thumbTintColor="#C8A96E"
        style={styles.slider}
      />
    </View>
  );
}

export default function CalibrateScreen() {
  const insets = useSafeAreaInsets();
  const { updatePreferences } = useApp();
  const [blockLength, setBlockLength] = useState(45);
  const [targetHoursDay, setTargetHoursDay] = useState(4);
  const [hrvWeight, setHrvWeight] = useState(0.4);
  const [sleepWeight, setSleepWeight] = useState(0.4);
  const [recoveryThreshold, setRecoveryThreshold] = useState(40);
  const [depletedThreshold, setDepletedThreshold] = useState(20);

  const handleComplete = async () => {
    const activityWeight = Math.max(0, 1 - hrvWeight - sleepWeight);
    await updatePreferences({
      deepWorkBlockMinutes: blockLength,
      targetDeepWorkHoursDay: targetHoursDay,
      hrvWeight,
      sleepWeight,
      activityWeight,
      recoveryThreshold,
      depletedThreshold,
      hasCompletedOnboarding: true,
      hasConnectedHealth: true,
    });
    router.replace("/(tabs)");
  };

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top + 20 }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.step}>03 / 03</Text>
      <Text style={styles.title}>Calibrate</Text>
      <Text style={styles.subtitle}>Set your preferences. You can change these anytime.</Text>

      <View style={styles.spacer32} />

      <OptionRow
        label="Deep work block (min)"
        options={[25, 45, 60, 90]}
        selected={blockLength}
        onSelect={setBlockLength}
      />

      <OptionRow
        label="Target deep work (hours/day)"
        options={[2, 3, 4, 5, 6]}
        selected={targetHoursDay}
        onSelect={setTargetHoursDay}
      />

      <View style={styles.spacer24} />
      <Text style={styles.sectionTitle}>Readiness weights</Text>

      <SliderRow label="HRV" value={hrvWeight} onChange={setHrvWeight} min={0.1} max={0.7} suffix="%" />
      <SliderRow label="Sleep" value={sleepWeight} onChange={setSleepWeight} min={0.1} max={0.7} suffix="%" />
      <View style={styles.weightInfo}>
        <Text style={styles.weightInfoText}>
          Activity: {Math.round(Math.max(0, 1 - hrvWeight - sleepWeight) * 100)}%
        </Text>
      </View>

      <View style={styles.spacer24} />
      <Text style={styles.sectionTitle}>State thresholds</Text>

      <OptionRow
        label="Recovery below"
        options={[30, 35, 40, 45, 50]}
        selected={recoveryThreshold}
        onSelect={setRecoveryThreshold}
      />
      <OptionRow
        label="Depleted below"
        options={[10, 15, 20, 25, 30]}
        selected={depletedThreshold}
        onSelect={setDepletedThreshold}
      />

      <View style={styles.spacer32} />

      <Pressable
        testID="begin-button"
        role="button"
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] }]}
        onPress={handleComplete}
      >
        <Text style={styles.buttonText}>Begin</Text>
      </Pressable>
    </ScrollView>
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
  spacer32: { height: 32 },
  sectionTitle: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 16,
  },
  optionRow: {
    marginBottom: 20,
  },
  optionLabel: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
    marginBottom: 10,
  },
  optionButtons: {
    flexDirection: "row",
    gap: 8,
  },
  optionBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#1C1C22",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  optionBtnActive: {
    backgroundColor: "rgba(200,169,110,0.15)",
    borderColor: "#C8A96E",
  },
  optionBtnText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "JetBrainsMono_300Light",
  },
  optionBtnTextActive: {
    color: "#C8A96E",
  },
  sliderRow: {
    marginBottom: 20,
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sliderLabel: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
  },
  sliderValue: {
    color: "#C8A96E",
    fontSize: 14,
    fontFamily: "JetBrainsMono_300Light",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  weightInfo: {
    alignItems: "flex-end",
  },
  weightInfoText: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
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
});
