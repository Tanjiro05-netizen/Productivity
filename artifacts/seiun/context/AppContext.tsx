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
import { estimateChronotype } from "@/lib/engine";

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
  lastOpenedAt: number | undefined;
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
  deferBacklog: () => void;
  resetToday: () => void;
}

const AppContext = createContext<AppState | null>(null);

const STORAGE_KEYS = {
  preferences: "@seiun_preferences",
  credits: "@seiun_focus_credits",
  tasks: "@seiun_tasks",
  sessions: "@seiun_sessions",
  returnPoints: "@seiun_return_points",
  captures: "@seiun_captures",
  readiness: "@seiun_readiness",
  readinessHistory: "@seiun_readiness_history",
  chronotype: "@seiun_chronotype",
  lastOpenedAt: "@seiun_last_opened_at",
} as const;

async function persistJson<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Failed to persist ${key}:`, e);
  }
}

async function loadJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch (e) {
    console.warn(`Failed to load ${key}:`, e);
  }
  return null;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [readiness, setReadiness] = useState<ReadinessSnapshot>(STUB_READINESS);
  const [readinessHistory, setReadinessHistory] = useState<ReadinessSnapshot[]>(STUB_READINESS_HISTORY);
  const [tasks, setTasks] = useState<SeiunTask[]>(STUB_TASKS);
  const [sessions, setSessions] = useState<Session[]>(STUB_SESSIONS);
  const [returnPoints, setReturnPoints] = useState<ReturnPoint[]>([]);
  const [captures, setCaptures] = useState<CaptureItem[]>(STUB_CAPTURES);
  const [focusCredits, setFocusCredits] = useState(1240);
  const [chronotype, setChronotype] = useState<Chronotype>(estimateChronotype(7.5));
  const [lastOpenedAt, setLastOpenedAt] = useState<number | undefined>(undefined);

  useEffect(() => {
    (async () => {
      try {
        const [
          storedPrefs, storedCredits, storedTasks, storedSessions,
          storedRPs, storedCaptures, storedReadiness, storedHistory,
          storedChronotype, storedLastOpened,
        ] = await Promise.all([
          loadJson<UserPreferences>(STORAGE_KEYS.preferences),
          AsyncStorage.getItem(STORAGE_KEYS.credits),
          loadJson<SeiunTask[]>(STORAGE_KEYS.tasks),
          loadJson<Session[]>(STORAGE_KEYS.sessions),
          loadJson<ReturnPoint[]>(STORAGE_KEYS.returnPoints),
          loadJson<CaptureItem[]>(STORAGE_KEYS.captures),
          loadJson<ReadinessSnapshot>(STORAGE_KEYS.readiness),
          loadJson<ReadinessSnapshot[]>(STORAGE_KEYS.readinessHistory),
          loadJson<Chronotype>(STORAGE_KEYS.chronotype),
          AsyncStorage.getItem(STORAGE_KEYS.lastOpenedAt),
        ]);

        if (storedPrefs && typeof storedPrefs === "object") {
          setPreferences((prev) => ({ ...prev, ...storedPrefs }));
        }
        if (storedCredits) {
          const val = parseInt(storedCredits, 10);
          if (!isNaN(val)) setFocusCredits(val);
        }
        if (Array.isArray(storedTasks) && storedTasks.length > 0) {
          setTasks(storedTasks);
        }
        if (Array.isArray(storedSessions) && storedSessions.length > 0) {
          setSessions(storedSessions);
        }
        if (Array.isArray(storedRPs)) {
          setReturnPoints(storedRPs);
        }
        if (Array.isArray(storedCaptures) && storedCaptures.length > 0) {
          setCaptures(storedCaptures);
        }
        if (storedReadiness && typeof storedReadiness === "object") {
          setReadiness(storedReadiness);
        }
        if (Array.isArray(storedHistory) && storedHistory.length > 0) {
          setReadinessHistory(storedHistory);
        }
        if (storedChronotype && typeof storedChronotype === "object") {
          setChronotype(storedChronotype);
        }
        if (storedLastOpened) {
          const ts = parseInt(storedLastOpened, 10);
          if (!isNaN(ts)) setLastOpenedAt(ts);
        }

        if (!storedReadiness) persistJson(STORAGE_KEYS.readiness, STUB_READINESS);
        if (!storedHistory) persistJson(STORAGE_KEYS.readinessHistory, STUB_READINESS_HISTORY);
        if (!storedChronotype) persistJson(STORAGE_KEYS.chronotype, estimateChronotype(7.5));
        await AsyncStorage.setItem(STORAGE_KEYS.lastOpenedAt, Date.now().toString());
      } catch (e) {
        console.warn("Failed to load app state from storage:", e);
      }
      setIsLoading(false);
    })();
  }, []);

  const updatePreferences = useCallback(async (updates: Partial<UserPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...updates };
      persistJson(STORAGE_KEYS.preferences, next);
      return next;
    });
  }, []);

  const addTask = useCallback((task: SeiunTask) => {
    setTasks((prev) => {
      const next = [task, ...prev];
      persistJson(STORAGE_KEYS.tasks, next);
      return next;
    });
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<SeiunTask>) => {
    setTasks((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: Date.now() } : t));
      persistJson(STORAGE_KEYS.tasks, next);
      return next;
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => {
      const next = prev.filter((t) => t.id !== id);
      persistJson(STORAGE_KEYS.tasks, next);
      return next;
    });
  }, []);

  const addSession = useCallback((session: Session) => {
    setSessions((prev) => {
      const next = [session, ...prev];
      persistJson(STORAGE_KEYS.sessions, next);
      return next;
    });
  }, []);

  const addReturnPoint = useCallback((rp: ReturnPoint) => {
    setReturnPoints((prev) => {
      const next = [rp, ...prev];
      persistJson(STORAGE_KEYS.returnPoints, next);
      return next;
    });
  }, []);

  const addCapture = useCallback((text: string) => {
    const item: CaptureItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      text,
      createdAt: Date.now(),
      isProcessed: false,
      isArchived: false,
    };
    setCaptures((prev) => {
      const next = [item, ...prev];
      persistJson(STORAGE_KEYS.captures, next);
      return next;
    });
  }, []);

  const processCapture = useCallback((id: string) => {
    setCaptures((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, isProcessed: true } : c));
      persistJson(STORAGE_KEYS.captures, next);
      return next;
    });
  }, []);

  const archiveCapture = useCallback((id: string) => {
    setCaptures((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, isArchived: true } : c));
      persistJson(STORAGE_KEYS.captures, next);
      return next;
    });
  }, []);

  const addFocusCredits = useCallback((amount: number) => {
    setFocusCredits((prev) => {
      const next = prev + amount;
      persistJson(STORAGE_KEYS.credits, next);
      return next;
    });
  }, []);

  const resetBacklog = useCallback(() => {
    setTasks((prev) => {
      const next = prev.map((t) =>
        t.isCompleted || t.isArchived ? t : { ...t, isArchived: true, updatedAt: Date.now() }
      );
      persistJson(STORAGE_KEYS.tasks, next);
      return next;
    });
  }, []);

  const deferBacklog = useCallback(() => {
    setTasks((prev) => {
      const next = prev.map((t) => {
        if (t.isCompleted || t.isArchived) return t;
        return { ...t, updatedAt: Date.now() };
      });
      persistJson(STORAGE_KEYS.tasks, next);
      return next;
    });
  }, []);

  const resetToday = useCallback(() => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayMs = todayStart.getTime();
    setTasks((prev) => {
      const next = prev.map((t) => {
        if (t.isCompleted || t.isArchived) return t;
        if (t.updatedAt >= todayMs) return { ...t, isArchived: true, updatedAt: Date.now() };
        return t;
      });
      persistJson(STORAGE_KEYS.tasks, next);
      return next;
    });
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
        deferBacklog,
        resetToday,
        lastOpenedAt,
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
