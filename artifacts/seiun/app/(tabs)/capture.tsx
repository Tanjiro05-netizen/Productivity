import React, { useState, useRef } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, FlatList, Animated, PanResponder } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useApp } from "@/context/AppContext";
import { GlassCard } from "@/components/GlassCard";
import { AnimatedPressable } from "@/components/AnimatedPressable";
import { AnimatedSheet } from "@/components/AnimatedSheet";
import { PulseHalo } from "@/components/PulseHalo";
import type { CaptureItem, SeiunTask, TaskType, MotivationalTrigger } from "@/constants/types";

function SwipeableCapture({
  item,
  onProcess,
  onArchive,
}: {
  item: CaptureItem;
  onProcess: () => void;
  onArchive: () => void;
}) {
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dx) > 15,
    onPanResponderMove: (_, gestureState) => {
      translateX.setValue(gestureState.dx);
    },
    onPanResponderRelease: (_, gestureState) => {
      if (gestureState.dx > 80) {
        Animated.timing(translateX, { toValue: 400, duration: 200, useNativeDriver: true }).start(onProcess);
      } else if (gestureState.dx < -80) {
        Animated.timing(translateX, { toValue: -400, duration: 200, useNativeDriver: true }).start(onArchive);
      } else {
        Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
      }
    },
  });

  return (
    <View style={styles.swipeContainer}>
      <View style={[styles.swipeBg, styles.swipeRight]}>
        <Feather name="check-circle" size={18} color="#8FA687" />
        <Text style={styles.swipeLabel}>Process</Text>
      </View>
      <View style={[styles.swipeBg, styles.swipeLeft]}>
        <Text style={styles.swipeLabel}>Archive</Text>
        <Feather name="archive" size={18} color="#8B7B6B" />
      </View>
      <Animated.View style={[styles.captureItem, { transform: [{ translateX }] }]} {...panResponder.panHandlers}>
        <Text style={styles.captureText}>{item.text}</Text>
        <Text style={styles.captureTime}>
          {new Date(item.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </Text>
      </Animated.View>
    </View>
  );
}

function ProcessSheet({
  item,
  onSave,
  onCancel,
}: {
  item: CaptureItem;
  onSave: (task: SeiunTask) => void;
  onCancel: () => void;
}) {
  const [identity, setIdentity] = useState("Writer");
  const [taskType, setTaskType] = useState<TaskType>("LIGHT");
  const [trigger, setTrigger] = useState<MotivationalTrigger>("interest");

  const identities = ["Writer", "Student", "Engineer", "Founder", "Designer"];
  const types: TaskType[] = ["DEEP", "LIGHT", "ADMIN", "RECOVERY"];
  const triggers: MotivationalTrigger[] = ["interest", "challenge", "novelty", "urgency", "identity"];

  const handleSave = () => {
    const task: SeiunTask = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      title: item.text,
      note: "",
      identityTags: [identity],
      motivationalTags: [trigger],
      type: taskType,
      isCompleted: false,
      isArchived: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    onSave(task);
  };

  return (
    <View style={styles.sheet}>
      <View style={styles.sheetHandle} />
      <Text style={styles.sheetTitle}>Route this capture</Text>
      <Text style={styles.sheetCapture}>{item.text}</Text>

      <Text style={styles.sheetLabel}>Identity</Text>
      <View style={styles.chipRow}>
        {identities.map((id) => {
          const isActive = identity === id;
          return (
            <AnimatedPressable key={id} onPress={() => setIdentity(id)}>
              <View style={[styles.selectChip, isActive && styles.selectChipActive]}>
                <PulseHalo active={isActive} color="rgba(200,169,110,0.45)" borderRadius={8} blurPx={6} />
                <Text style={[styles.selectChipText, isActive && styles.selectChipTextActive]}>{id}</Text>
              </View>
            </AnimatedPressable>
          );
        })}
      </View>

      <Text style={styles.sheetLabel}>Type</Text>
      <View style={styles.chipRow}>
        {types.map((t) => {
          const isActive = taskType === t;
          return (
            <AnimatedPressable key={t} onPress={() => setTaskType(t)}>
              <View style={[styles.selectChip, isActive && styles.selectChipActive]}>
                <PulseHalo active={isActive} color="rgba(200,169,110,0.45)" borderRadius={8} blurPx={6} />
                <Text style={[styles.selectChipText, isActive && styles.selectChipTextActive]}>{t}</Text>
              </View>
            </AnimatedPressable>
          );
        })}
      </View>

      <Text style={styles.sheetLabel}>Motivation</Text>
      <View style={styles.chipRow}>
        {triggers.map((tr) => {
          const isActive = trigger === tr;
          return (
            <AnimatedPressable key={tr} onPress={() => setTrigger(tr)}>
              <View style={[styles.selectChip, isActive && styles.selectChipActive]}>
                <PulseHalo active={isActive} color="rgba(200,169,110,0.45)" borderRadius={8} blurPx={6} />
                <Text style={[styles.selectChipText, isActive && styles.selectChipTextActive]}>{tr}</Text>
              </View>
            </AnimatedPressable>
          );
        })}
      </View>

      <View style={styles.sheetButtons}>
        <AnimatedPressable onPress={onCancel} style={{ flex: 1 }}>
          <View style={styles.cancelBtn}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </View>
        </AnimatedPressable>
        <AnimatedPressable onPress={handleSave} style={{ flex: 1 }}>
          <View style={styles.saveBtn}>
            <PulseHalo active color="rgba(200,169,110,0.55)" borderRadius={12} blurPx={12} intensity={0.6} />
            <Text style={styles.saveBtnText}>Save as Task</Text>
          </View>
        </AnimatedPressable>
      </View>
    </View>
  );
}

export default function CaptureTab() {
  const insets = useSafeAreaInsets();
  const { captures, addCapture, processCapture, archiveCapture, addTask } = useApp();
  const [text, setText] = useState("");
  const [processingItem, setProcessingItem] = useState<CaptureItem | null>(null);

  const unsorted = captures.filter((c) => !c.isProcessed && !c.isArchived);

  const handleSubmit = () => {
    if (text.trim()) {
      addCapture(text.trim());
      setText("");
    }
  };

  const handleProcess = (item: CaptureItem) => {
    setProcessingItem(item);
  };

  const handleSaveTask = (task: SeiunTask) => {
    addTask(task);
    if (processingItem) processCapture(processingItem.id);
    setProcessingItem(null);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom }]}>
      <Text style={styles.headerTitle}>Capture</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Dump what's in your head"
          placeholderTextColor="rgba(138,138,154,0.5)"
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
        />
        <AnimatedPressable onPress={handleSubmit}>
          <View style={styles.sendBtn}>
            <PulseHalo
              active={!!text.trim()}
              color="rgba(200,169,110,0.55)"
              borderRadius={20}
              blurPx={10}
              intensity={0.5}
            />
            <Feather name="arrow-up" size={18} color={text.trim() ? "#141418" : "#8A8A9A"} />
          </View>
        </AnimatedPressable>
      </View>

      {unsorted.length >= 3 ? (
        <AnimatedPressable>
          <View style={styles.routePrompt}>
            <Feather name="zap" size={14} color="#C8A96E" />
            <Text style={styles.routePromptText}>Route these now? ~60 seconds.</Text>
          </View>
        </AnimatedPressable>
      ) : null}

      <View style={styles.spacer16} />

      <Text style={styles.sectionTitle}>
        Unsorted{" "}
        <Text style={styles.countBadge}>{unsorted.length}</Text>
      </Text>

      <FlatList
        data={unsorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <SwipeableCapture
            item={item}
            onProcess={() => handleProcess(item)}
            onArchive={() => archiveCapture(item.id)}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="inbox" size={32} color="#252530" />
            <Text style={styles.emptyText}>Inbox clear</Text>
          </View>
        }
      />

      <AnimatedSheet visible={!!processingItem} onRequestClose={() => setProcessingItem(null)}>
        <GlassCard
          intensity={60}
          borderRadius={24}
          glowColor="rgba(180,200,230,0.30)"
          fillColor="rgba(28,28,34,0.78)"
          style={styles.sheetWrap}
        >
          {processingItem ? (
            <ProcessSheet
              item={processingItem}
              onSave={handleSaveTask}
              onCancel={() => setProcessingItem(null)}
            />
          ) : null}
        </GlassCard>
      </AnimatedSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141418",
    paddingHorizontal: 24,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontFamily: "ShipporiMincho_700Bold",
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: "#1C1C22",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "DMSans_400Regular",
    paddingHorizontal: 16,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#C8A96E",
    alignItems: "center",
    justifyContent: "center",
  },
  routePrompt: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(200,169,110,0.08)",
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
  },
  routePromptText: {
    color: "#C8A96E",
    fontSize: 13,
    fontFamily: "DMSans_500Medium",
  },
  spacer16: { height: 16 },
  sectionTitle: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  countBadge: {
    color: "#C8A96E",
    fontFamily: "JetBrainsMono_300Light",
  },
  swipeContainer: {
    marginBottom: 8,
    position: "relative",
  },
  swipeBg: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  swipeRight: {
    backgroundColor: "rgba(143,166,135,0.15)",
    justifyContent: "flex-start",
    gap: 8,
  },
  swipeLeft: {
    backgroundColor: "rgba(139,123,107,0.15)",
    justifyContent: "flex-end",
    gap: 8,
  },
  swipeLabel: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
  },
  captureItem: {
    backgroundColor: "#1C1C22",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  captureText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    flex: 1,
  },
  captureTime: {
    color: "#8A8A9A",
    fontSize: 11,
    fontFamily: "JetBrainsMono_300Light",
    marginLeft: 12,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
  },
  sheetOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-end",
  },
  sheetBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheetWrap: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  sheet: {
    padding: 24,
    paddingBottom: 40,
  },
  sheetHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#252530",
    alignSelf: "center",
    marginBottom: 20,
  },
  sheetTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "DMSans_600SemiBold",
    marginBottom: 8,
  },
  sheetCapture: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_400Regular",
    marginBottom: 20,
  },
  sheetLabel: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 8,
    marginTop: 12,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  selectChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: "#252530",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  selectChipActive: {
    backgroundColor: "rgba(200,169,110,0.15)",
    borderColor: "#C8A96E",
  },
  selectChipText: {
    color: "#8A8A9A",
    fontSize: 12,
    fontFamily: "DMSans_500Medium",
  },
  selectChipTextActive: {
    color: "#C8A96E",
  },
  sheetButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  cancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtnText: {
    color: "#8A8A9A",
    fontSize: 14,
    fontFamily: "DMSans_500Medium",
  },
  saveBtn: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#C8A96E",
    alignItems: "center",
    justifyContent: "center",
  },
  saveBtnText: {
    color: "#141418",
    fontSize: 14,
    fontFamily: "DMSans_600SemiBold",
  },
});
