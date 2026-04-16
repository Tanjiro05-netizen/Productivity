import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, TextInput, Platform } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { useApp } from "@/context/AppContext";
import { calculateFocusCredits, getStateColor } from "@/lib/engine";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GlassCard } from "@/components/GlassCard";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { FadeInUp } from "@/components/FadeInUp";
import { AnimatedSheet } from "@/components/AnimatedSheet";
import { PulseHalo } from "@/components/PulseHalo";
import type { EmotionTag, ReturnPoint, Session } from "@/constants/types";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

function scheduleLocalNotification(title: string, body: string, _delaySeconds: number): void {
  if (Platform.OS === "web") {
    console.log(`[Notification Stub] ${title}: ${body} (in ${_delaySeconds}s)`);
    return;
  }
  console.log(`[Notification Stub] Scheduled: "${title}" - "${body}" in ${_delaySeconds}s`);
}

function cancelAllNotifications(): void {
  console.log("[Notification Stub] All scheduled notifications cancelled");
}

export default function FocusSessionScreen() {
  const insets = useSafeAreaInsets();
  const { taskId } = useLocalSearchParams<{ taskId: string }>();
  const { tasks, readiness, preferences, addSession, addReturnPoint, addFocusCredits } = useApp();

  const resolvedTaskId = Array.isArray(taskId) ? taskId[0] : taskId;
  const task = tasks.find((t) => t.id === resolvedTaskId);
  const plannedMinutes = preferences.deepWorkBlockMinutes;
  const totalSeconds = plannedMinutes * 60;

  useEffect(() => {
    if (!resolvedTaskId || !task) {
      router.replace("/(tabs)");
    }
  }, [resolvedTaskId, task]);

  const [elapsed, setElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showReturnPoint, setShowReturnPoint] = useState(false);
  const [nextStep, setNextStep] = useState("");
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionTag | undefined>();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    if (!isPaused && !isComplete) {
      scheduleLocalNotification(
        "Focus Session Complete",
        `Great work on "${task?.title ?? "your task"}"!`,
        totalSeconds - elapsed
      );
      intervalRef.current = setInterval(() => {
        setElapsed((prev) => {
          if (prev + 1 >= totalSeconds) {
            clearInterval(intervalRef.current!);
            setIsComplete(true);
            return totalSeconds;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      cancelAllNotifications();
    };
  }, [isPaused, isComplete, totalSeconds]);

  const progress = elapsed / totalSeconds;
  const remaining = totalSeconds - elapsed;
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  const size = 260;
  const strokeWidth = 4;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const stateColor = getStateColor(readiness.state);

  const ringProgress = useSharedValue(0);
  useEffect(() => {
    ringProgress.value = withTiming(progress, { duration: 800, easing: Easing.out(Easing.cubic) });
  }, [progress, ringProgress]);

  const ringAnimatedProps = useAnimatedProps(() => {
    const dashOffset = circumference * (1 - ringProgress.value);
    return { strokeDashoffset: dashOffset };
  });

  // pause button glow pulse
  const pulse = useSharedValue(1);
  useEffect(() => {
    pulse.value = withSpring(isPaused ? 1.06 : 1, { damping: 12, stiffness: 200 });
  }, [isPaused, pulse]);
  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));

  const handleTogglePause = () => {
    if (isPaused) {
      setIsPaused(false);
      setShowReturnPoint(false);
    } else {
      setIsPaused(true);
      if (intervalRef.current) clearInterval(intervalRef.current);
      setShowReturnPoint(true);
    }
  };

  const handleStop = () => {
    setIsPaused(true);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setShowReturnPoint(true);
  };

  const handleSaveReturnPoint = () => {
    const actualMinutes = elapsed / 60;
    const qualityScore = Math.round(50 + (progress * 50));
    const nk = calculateFocusCredits(actualMinutes, qualityScore);

    const session: Session = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      taskId: resolvedTaskId || "",
      startTime: startTimeRef.current,
      endTime: Date.now(),
      plannedDuration: plannedMinutes,
      actualDuration: Math.round(actualMinutes),
      stateAtStart: readiness.state,
      readinessAtStart: readiness.score,
      qualityScore,
    };
    addSession(session);

    if (nextStep.trim()) {
      const rp: ReturnPoint = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        sessionId: session.id,
        taskId: resolvedTaskId || "",
        createdAt: Date.now(),
        whereStopped: `Completed ${Math.round(actualMinutes)} minutes of "${task?.title || "focus"}"`,
        nextTinyStep: nextStep.trim(),
        emotionTag: selectedEmotion,
      };
      addReturnPoint(rp);
    }

    addFocusCredits(nk);
    setShowReturnPoint(false);

    router.replace({
      pathname: "/session-complete",
      params: {
        duration: Math.round(actualMinutes).toString(),
        planned: plannedMinutes.toString(),
        quality: qualityScore.toString(),
        nk: nk.toString(),
      },
    });
  };

  const hasFinalizedRef = useRef(false);

  useEffect(() => {
    if (isComplete && !showReturnPoint && !hasFinalizedRef.current) {
      hasFinalizedRef.current = true;
      const actualMinutes = elapsed / 60;
      const qualityScore = Math.round(50 + (progress * 50));
      const nk = calculateFocusCredits(actualMinutes, qualityScore);

      const session: Session = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        taskId: resolvedTaskId || "",
        startTime: startTimeRef.current,
        endTime: Date.now(),
        plannedDuration: plannedMinutes,
        actualDuration: Math.round(actualMinutes),
        stateAtStart: readiness.state,
        readinessAtStart: readiness.score,
        qualityScore,
      };
      addSession(session);
      addFocusCredits(nk);

      router.replace({
        pathname: "/session-complete",
        params: {
          duration: Math.round(actualMinutes).toString(),
          planned: plannedMinutes.toString(),
          quality: qualityScore.toString(),
          nk: nk.toString(),
        },
      });
    }
  }, [isComplete, showReturnPoint]);

  const emotions: { label: string; value: EmotionTag }[] = [
    { label: "Fine", value: "fine" },
    { label: "Stressed", value: "stressed" },
    { label: "Bored", value: "bored" },
    { label: "Overwhelmed", value: "overwhelmed" },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
      <AnimatedBackground variant="focus" />

      <FadeInUp>
        <View style={{ alignItems: "center" }}>
          {task?.identityTags[0] ? (
            <Text style={styles.identityLabel}>{task.identityTags[0]}</Text>
          ) : null}
          <Text style={styles.taskTitle} numberOfLines={2}>
            {task?.title || "Focus Session"}
          </Text>
        </View>
      </FadeInUp>

      <FadeInUp delay={120}>
        <View style={styles.timerContainer}>
          <Svg width={size} height={size}>
            <Defs>
              <RadialGradient id="focusFade" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={stateColor} stopOpacity="0.10" />
                <Stop offset="1" stopColor={stateColor} stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Circle cx={size / 2} cy={size / 2} r={radius - 2} fill="url(#focusFade)" />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <AnimatedCircle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={stateColor}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animatedProps={ringAnimatedProps}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          </Svg>
          <View style={styles.timerInner}>
            <Text style={styles.timerText}>
              {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
            </Text>
            <Text style={styles.timerSub}>remaining</Text>
          </View>
        </View>
      </FadeInUp>

      <FadeInUp delay={240}>
        <View style={styles.controls}>
          <Animated.View style={pulseStyle}>
            <AnimatedPressable onPress={handleTogglePause}>
              <GlassCard
                borderRadius={28}
                glowColor="rgba(200,169,110,0.40)"
                fillColor="rgba(34, 30, 24, 0.55)"
                style={styles.controlBtn}
              >
                <Feather name={isPaused ? "play" : "pause"} size={24} color="#FFFFFF" />
              </GlassCard>
            </AnimatedPressable>
          </Animated.View>
          <AnimatedPressable onPress={handleStop}>
            <GlassCard
              borderRadius={28}
              glowColor="rgba(139,123,107,0.35)"
              fillColor="rgba(28,28,34,0.55)"
              style={styles.controlBtn}
            >
              <Feather name="square" size={20} color="#8B7B6B" />
            </GlassCard>
          </AnimatedPressable>
        </View>
      </FadeInUp>

      <AnimatedSheet visible={showReturnPoint} onRequestClose={() => setShowReturnPoint(false)}>
        <GlassCard
          intensity={60}
          borderRadius={24}
          glowColor="rgba(180, 200, 230, 0.30)"
          fillColor="rgba(28, 28, 34, 0.78)"
          style={[styles.rpSheet, { paddingBottom: insets.bottom + 20 }]}
        >
            <View style={styles.rpHandle} />
            <Text style={styles.rpTitle}>Return Point</Text>
            <Text style={styles.rpAuto}>
              You stopped at {Math.round(elapsed / 60)} min of {plannedMinutes} min
            </Text>

            <Text style={styles.rpLabel}>Next tiny step (required)</Text>
            <TextInput
              style={styles.rpInput}
              placeholder="What should you do first when you come back?"
              placeholderTextColor="rgba(138,138,154,0.5)"
              value={nextStep}
              onChangeText={setNextStep}
              multiline
            />

            <Text style={styles.rpLabel}>How are you feeling?</Text>
            <View style={styles.emotionRow}>
              {emotions.map((e) => {
                const isActive = selectedEmotion === e.value;
                return (
                  <AnimatedPressable key={e.value} onPress={() => setSelectedEmotion(e.value)}>
                    <View style={[styles.emotionChip, isActive && styles.emotionChipActive]}>
                      <PulseHalo
                        active={isActive}
                        color="rgba(200,169,110,0.45)"
                        borderRadius={8}
                        blurPx={6}
                      />
                      <Text style={[styles.emotionText, isActive && styles.emotionTextActive]}>
                        {e.label}
                      </Text>
                    </View>
                  </AnimatedPressable>
                );
              })}
            </View>

            <AnimatedPressable onPress={handleSaveReturnPoint} disabled={!nextStep.trim()}>
              <View style={[styles.rpSave, !nextStep.trim() && styles.rpSaveDisabled]}>
                <PulseHalo
                  active={!!nextStep.trim()}
                  color="rgba(200,169,110,0.55)"
                  borderRadius={12}
                  blurPx={12}
                  intensity={0.6}
                />
                <Text style={styles.rpSaveText}>Save & Exit</Text>
              </View>
            </AnimatedPressable>
        </GlassCard>
      </AnimatedSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
  },
  identityLabel: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 2,
    textTransform: "uppercase",
    textAlign: "center",
  },
  taskTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontFamily: "ShipporiMincho_700Bold",
    textAlign: "center",
    marginTop: 8,
  },
  timerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  timerInner: {
    position: "absolute",
    alignItems: "center",
  },
  timerText: {
    fontSize: 48,
    color: "#FFFFFF",
    fontFamily: "JetBrainsMono_300Light",
    letterSpacing: -1,
  },
  timerSub: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_400Regular",
    marginTop: 4,
  },
  controls: {
    flexDirection: "row",
    gap: 24,
  },
  controlBtn: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  rpOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  rpSheet: {
    padding: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  rpHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(180,200,230,0.25)",
    alignSelf: "center",
    marginBottom: 20,
  },
  rpTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontFamily: "DMSans_600SemiBold",
    marginBottom: 8,
  },
  rpAuto: {
    color: "#8A8A9A",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
    marginBottom: 20,
  },
  rpLabel: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 8,
    marginTop: 12,
  },
  rpInput: {
    backgroundColor: "rgba(37,37,48,0.6)",
    borderRadius: 12,
    padding: 14,
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    minHeight: 60,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "rgba(180,200,230,0.12)",
  },
  emotionRow: {
    flexDirection: "row",
    gap: 8,
  },
  emotionChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "rgba(37,37,48,0.6)",
    borderWidth: 1,
    borderColor: "rgba(180,200,230,0.12)",
  },
  emotionChipActive: {
    backgroundColor: "rgba(200,169,110,0.18)",
    borderColor: "#C8A96E",
  },
  emotionText: {
    color: "#8A8A9A",
    fontSize: 13,
    fontFamily: "DMSans_400Regular",
  },
  emotionTextActive: {
    color: "#C8A96E",
  },
  rpSave: {
    height: 50,
    backgroundColor: "#C8A96E",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
  },
  rpSaveDisabled: {
    backgroundColor: "rgba(200,169,110,0.3)",
  },
  rpSaveText: {
    color: "#141418",
    fontSize: 15,
    fontFamily: "DMSans_600SemiBold",
  },
});
