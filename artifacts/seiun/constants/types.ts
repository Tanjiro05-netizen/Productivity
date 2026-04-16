export type TaskType = "DEEP" | "LIGHT" | "ADMIN" | "RECOVERY";

export type CognitiveState = "PEAK" | "MAINTENANCE" | "RECOVERY" | "DEPLETED";

export type ChronotypeClass = "MORNING" | "INTERMEDIATE" | "EVENING";

export type MotivationalTrigger = "interest" | "challenge" | "novelty" | "urgency" | "identity";

export type EmotionTag = "stressed" | "bored" | "overwhelmed" | "fine";

export interface SeiunTask {
  id: string;
  title: string;
  note: string;
  identityTags: string[];
  motivationalTags: MotivationalTrigger[];
  type: TaskType;
  anchoredFrom?: string;
  anchoredTo?: string;
  isCompleted: boolean;
  isArchived: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Session {
  id: string;
  taskId: string;
  startTime: number;
  endTime?: number;
  plannedDuration: number;
  actualDuration: number;
  stateAtStart: CognitiveState;
  readinessAtStart: number;
  qualityScore: number;
}

export interface ReturnPoint {
  id: string;
  sessionId: string;
  taskId: string;
  createdAt: number;
  whereStopped: string;
  nextTinyStep: string;
  emotionTag?: EmotionTag;
}

export interface ReadinessSnapshot {
  timestamp: number;
  score: number;
  hrvToday: number;
  hrvBaseline: number;
  sleepLastNight: number;
  sleepAverage: number;
  restingHR: number;
  restingHRBaseline: number;
  activityToday: number;
  activityBaseline: number;
  state: CognitiveState;
}

export interface Chronotype {
  classification: ChronotypeClass;
  peakStart: number;
  peakEnd: number;
  troughStart: number;
  troughEnd: number;
}

export interface CaptureItem {
  id: string;
  text: string;
  createdAt: number;
  isProcessed: boolean;
  isArchived: boolean;
}

export interface UserPreferences {
  deepWorkBlockMinutes: number;
  targetDeepWorkHoursDay: number;
  targetDeepWorkHoursWeek: number;
  hrvWeight: number;
  sleepWeight: number;
  activityWeight: number;
  recoveryThreshold: number;
  depletedThreshold: number;
  hasCompletedOnboarding: boolean;
  hasConnectedHealth: boolean;
}

export interface DayBlock {
  id: string;
  type: "deep" | "calendar" | "recovery";
  title: string;
  startHour: number;
  endHour: number;
  taskId?: string;
}

export type ArcadeIconName = "aperture" | "clock" | "radio" | "target" | "layers" | "activity";

export interface ArcadeGame {
  id: string;
  name: string;
  japaneseName: string;
  description: string;
  mechanic: string;
  trains: string;
  minNK: number;
  maxNK: number;
  availableStates: CognitiveState[];
  icon: ArcadeIconName;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  deepWorkBlockMinutes: 45,
  targetDeepWorkHoursDay: 4,
  targetDeepWorkHoursWeek: 20,
  hrvWeight: 0.4,
  sleepWeight: 0.4,
  activityWeight: 0.2,
  recoveryThreshold: 40,
  depletedThreshold: 20,
  hasCompletedOnboarding: false,
  hasConnectedHealth: false,
};
