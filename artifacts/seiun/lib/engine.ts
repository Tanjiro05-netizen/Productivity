import type {
  ReadinessSnapshot,
  CognitiveState,
  SeiunTask,
  Chronotype,
  ChronotypeClass,
  UserPreferences,
} from "@/constants/types";

export function calculateReadiness(
  hrvToday: number,
  hrvBaseline: number,
  sleepLastNight: number,
  sleepAverage: number,
  restingHR: number,
  restingHRBaseline: number,
  activityToday: number,
  activityBaseline: number,
  prefs: UserPreferences
): ReadinessSnapshot {
  const hrvRatio = Math.min(hrvToday / Math.max(hrvBaseline, 1), 1.3);
  const hrvScore = Math.round(hrvRatio * 100);

  const sleepRatio = Math.min(sleepLastNight / Math.max(sleepAverage, 1), 1.2);
  const sleepScore = Math.round(sleepRatio * 100);

  const hrDelta = restingHRBaseline - restingHR;
  const hrScore = Math.round(Math.min(Math.max(50 + hrDelta * 3, 0), 100));

  const activityRatio = Math.min(activityToday / Math.max(activityBaseline, 1), 1.5);
  const activityScore = Math.round(activityRatio * 80 + 10);

  const rawScore =
    hrvScore * prefs.hrvWeight +
    sleepScore * prefs.sleepWeight +
    ((hrScore + activityScore) / 2) * prefs.activityWeight;

  const score = Math.round(Math.min(Math.max(rawScore, 0), 100));

  return {
    timestamp: Date.now(),
    score,
    hrvToday,
    hrvBaseline,
    sleepLastNight,
    sleepAverage,
    restingHR,
    restingHRBaseline,
    activityToday,
    activityBaseline,
    state: classifyState(score, prefs),
  };
}

export function classifyState(score: number, prefs: UserPreferences): CognitiveState {
  if (score <= prefs.depletedThreshold) return "DEPLETED";
  if (score <= prefs.recoveryThreshold) return "RECOVERY";
  if (score >= 70) return "PEAK";
  return "MAINTENANCE";
}

export function estimateChronotype(avgWakeHour: number): Chronotype {
  let classification: ChronotypeClass;
  let peakStart: number;
  let peakEnd: number;
  let troughStart: number;
  let troughEnd: number;

  if (avgWakeHour <= 6.5) {
    classification = "MORNING";
    peakStart = 8;
    peakEnd = 12;
    troughStart = 13;
    troughEnd = 15;
  } else if (avgWakeHour >= 8.5) {
    classification = "EVENING";
    peakStart = 14;
    peakEnd = 20;
    troughStart = 8;
    troughEnd = 11;
  } else {
    classification = "INTERMEDIATE";
    peakStart = 9;
    peakEnd = 12.5;
    troughStart = 13;
    troughEnd = 14.5;
  }

  return { classification, peakStart, peakEnd, troughStart, troughEnd };
}

export function suggestTasks(
  tasks: SeiunTask[],
  state: CognitiveState,
  currentHour: number,
  chronotype: Chronotype
): { primary: SeiunTask | null; alternates: SeiunTask[] } {
  const available = tasks.filter((t) => !t.isCompleted && !t.isArchived);
  if (available.length === 0) return { primary: null, alternates: [] };

  const isInPeakWindow = currentHour >= chronotype.peakStart && currentHour <= chronotype.peakEnd;
  const isInTrough = currentHour >= chronotype.troughStart && currentHour <= chronotype.troughEnd;

  const scored = available.map((task) => {
    let s = 50;

    if (state === "PEAK" || state === "MAINTENANCE") {
      if (task.type === "DEEP") s += isInPeakWindow ? 30 : 10;
      if (task.type === "ADMIN") s += isInPeakWindow ? -10 : 15;
      if (task.type === "RECOVERY") s -= 20;
    } else if (state === "RECOVERY") {
      if (task.type === "RECOVERY") s += 30;
      if (task.type === "LIGHT") s += 20;
      if (task.type === "ADMIN") s += 10;
      if (task.type === "DEEP") s -= 20;
    } else {
      if (task.type === "RECOVERY") s += 40;
      if (task.type === "DEEP") s -= 40;
      if (task.type === "LIGHT") s += 10;
    }

    if (isInTrough && task.type === "DEEP") s -= 15;
    if (task.identityTags.length > 0) s += 5;
    if (task.motivationalTags.includes("identity")) s += 8;
    if (task.motivationalTags.includes("interest")) s += 5;

    return { task, score: s };
  });

  scored.sort((a, b) => b.score - a.score);

  return {
    primary: scored[0]?.task ?? null,
    alternates: scored.slice(1, 3).map((s) => s.task),
  };
}

export function shouldShowResetFlow(tasks: SeiunTask[], lastOpenedAt?: number): boolean {
  const now = Date.now();
  const twoDaysMs = 2 * 86400000;
  const open = tasks.filter((t) => !t.isCompleted && !t.isArchived);
  const overdue = open.filter((t) => now - t.createdAt > twoDaysMs);
  if (overdue.length >= 3) return true;
  if (lastOpenedAt && now - lastOpenedAt > 7 * 86400000) return true;
  return false;
}

export function calculateFocusCredits(actualMinutes: number, qualityScore: number): number {
  const qualityFactor = Math.max(qualityScore / 100, 0.5);
  return Math.round(actualMinutes * qualityFactor);
}

export function getStateColor(state: CognitiveState): string {
  switch (state) {
    case "PEAK": return "#C8A96E";
    case "MAINTENANCE": return "#7B9EA8";
    case "RECOVERY": return "#8FA687";
    case "DEPLETED": return "#8B7B6B";
  }
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}
