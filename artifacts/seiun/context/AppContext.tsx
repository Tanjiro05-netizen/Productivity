import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type {
  SeiunTask,
  Session,
  ReturnPoint,
  ReadinessSnapshot,
  CaptureItem,
  UserPreferences,
  Chronotype,
} from "@/constants/types";
import { DEFAULT_PREFERENCES } from "@/constants/types";
import { STUB_READINESS, STUB_READINESS_HISTORY, STUB_TASKS, STUB_SESSIONS, STUB_CAPTURES } from "@/lib/stubData";
import { estimateChronotype, suggestTasks, calculateFocusCredits } from "@/lib/engine";

interface AppState {
  isLoading: boolean;
  preferences: UserPreferences;
  readiness: ReadinessSnapshot;
  readinessHistory: ReadinessSnapshot[];
  tasks: SeiunTask[];
  sessions: Session[];
  returnPoints: ReturnPoint[];
  captures: CaptureItem[];
  chronotype: Chronotype;
  focusCredits: number;
  updatePreferences: (prefs: Partial<UserPreferences>) => Promise<void>;
  addTask: (task: SeiunTask) => void;
  updateTask: (id: string, updates: Partial<SeiunTask>) => void;
  deleteTask: (id: string) => void;
  addSession: (session: Session) => void;
  addReturnPoint: (rp: ReturnPoint) => void;
  addCapture: (text: string) => void;
  processCapture: (id: string) => void;
  archiveCapture: (id: string) => void;
  addFocusCredits: (amount: number) => void;
  resetBacklog: () => void;
}

const AppContext = createContext<AppState | null>(null);

const PREFS_KEY = "@seiun_preferences";
const CREDITS_KEY = "@seiun_focus_credits";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [readiness] = useState<ReadinessSnapshot>(STUB_READINESS);
  const [readinessHistory] = useState<ReadinessSnapshot[]>(STUB_READINESS_HISTORY);
  const [tasks, setTasks] = useState<SeiunTask[]>(STUB_TASKS);
  const [sessions, setSessions] = useState<Session[]>(STUB_SESSIONS);
  const [returnPoints, setReturnPoints] = useState<ReturnPoint[]>([]);
  const [captures, setCaptures] = useState<CaptureItem[]>(STUB_CAPTURES);
  const [focusCredits, setFocusCredits] = useState(1240);
  const [chronotype] = useState<Chronotype>(estimateChronotype(7.5));

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(PREFS_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object") setPreferences((prev) => ({ ...prev, ...parsed }));
        }
        const credits = await AsyncStorage.getItem(CREDITS_KEY);
        if (credits) {
          const val = parseInt(credits, 10);
          if (!isNaN(val)) setFocusCredits(val);
        }
      } catch (e) {
        console.warn("Failed to load preferences from storage:", e);
      }
      setIsLoading(false);
    })();
  }, []);

  const updatePreferences = useCallback(async (updates: Partial<UserPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...updates };
      AsyncStorage.setItem(PREFS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const addTask = useCallback((task: SeiunTask) => {
    setTasks((prev) => [task, ...prev]);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<SeiunTask>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: Date.now() } : t)));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addSession = useCallback((session: Session) => {
    setSessions((prev) => [session, ...prev]);
  }, []);

  const addReturnPoint = useCallback((rp: ReturnPoint) => {
    setReturnPoints((prev) => [rp, ...prev]);
  }, []);

  const addCapture = useCallback((text: string) => {
    const item: CaptureItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      text,
      createdAt: Date.now(),
      isProcessed: false,
      isArchived: false,
    };
    setCaptures((prev) => [item, ...prev]);
  }, []);

  const processCapture = useCallback((id: string) => {
    setCaptures((prev) => prev.map((c) => (c.id === id ? { ...c, isProcessed: true } : c)));
  }, []);

  const archiveCapture = useCallback((id: string) => {
    setCaptures((prev) => prev.map((c) => (c.id === id ? { ...c, isArchived: true } : c)));
  }, []);

  const addFocusCredits = useCallback((amount: number) => {
    setFocusCredits((prev) => {
      const next = prev + amount;
      AsyncStorage.setItem(CREDITS_KEY, next.toString());
      return next;
    });
  }, []);

  const resetBacklog = useCallback(() => {
    setTasks((prev) =>
      prev.map((t) => (t.isCompleted || t.isArchived ? t : { ...t, isArchived: true, updatedAt: Date.now() }))
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        isLoading,
        preferences,
        readiness,
        readinessHistory,
        tasks,
        sessions,
        returnPoints,
        captures,
        chronotype,
        focusCredits,
        updatePreferences,
        addTask,
        updateTask,
        deleteTask,
        addSession,
        addReturnPoint,
        addCapture,
        processCapture,
        archiveCapture,
        addFocusCredits,
        resetBacklog,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
