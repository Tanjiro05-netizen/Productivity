import type { SeiunTask, ReadinessSnapshot, CaptureItem, Session, ArcadeGame, DayBlock } from "@/constants/types";

const now = Date.now();
const hour = 3600000;
const day = 86400000;

export const STUB_READINESS: ReadinessSnapshot = {
  timestamp: now,
  score: 72,
  hrvToday: 48,
  hrvBaseline: 55,
  sleepLastNight: 7.2,
  sleepAverage: 7.5,
  restingHR: 62,
  restingHRBaseline: 58,
  activityToday: 6200,
  activityBaseline: 8000,
  state: "PEAK",
};

export const STUB_READINESS_HISTORY: ReadinessSnapshot[] = Array.from({ length: 14 }, (_, i) => ({
  timestamp: now - (13 - i) * day,
  score: Math.round(40 + Math.random() * 45),
  hrvToday: Math.round(40 + Math.random() * 25),
  hrvBaseline: 55,
  sleepLastNight: 5.5 + Math.random() * 3,
  sleepAverage: 7.5,
  restingHR: Math.round(55 + Math.random() * 15),
  restingHRBaseline: 58,
  activityToday: Math.round(3000 + Math.random() * 10000),
  activityBaseline: 8000,
  state: (["PEAK", "MAINTENANCE", "RECOVERY", "DEPLETED"] as const)[Math.floor(Math.random() * 4)],
}));

export const STUB_TASKS: SeiunTask[] = [
  {
    id: "t1",
    title: "Draft chapter outline for Systems Thinking",
    note: "Focus on feedback loops section",
    identityTags: ["Writer"],
    motivationalTags: ["interest", "identity"],
    type: "DEEP",
    isCompleted: false,
    isArchived: false,
    createdAt: now - 2 * day,
    updatedAt: now - 2 * day,
  },
  {
    id: "t2",
    title: "Review lecture notes on neural networks",
    note: "Chapters 4-6, prepare questions",
    identityTags: ["Student"],
    motivationalTags: ["challenge", "novelty"],
    type: "DEEP",
    isCompleted: false,
    isArchived: false,
    createdAt: now - 3 * day,
    updatedAt: now - 1 * day,
  },
  {
    id: "t3",
    title: "Clear email inbox to zero",
    note: "",
    identityTags: ["Founder"],
    motivationalTags: ["urgency"],
    type: "ADMIN",
    isCompleted: false,
    isArchived: false,
    createdAt: now - 1 * day,
    updatedAt: now - 1 * day,
  },
  {
    id: "t4",
    title: "Organize project files and close stale PRs",
    note: "GitHub cleanup",
    identityTags: ["Engineer"],
    motivationalTags: ["urgency", "identity"],
    type: "LIGHT",
    isCompleted: false,
    isArchived: false,
    createdAt: now - 4 * day,
    updatedAt: now - 2 * day,
  },
  {
    id: "t5",
    title: "Read 20 pages of Deep Work",
    note: "Continue from chapter 3",
    identityTags: ["Student"],
    motivationalTags: ["interest"],
    type: "RECOVERY",
    isCompleted: false,
    isArchived: false,
    createdAt: now - 5 * day,
    updatedAt: now - 3 * day,
  },
  {
    id: "t6",
    title: "Sketch wireframes for dashboard redesign",
    note: "Focus on data density",
    identityTags: ["Designer"],
    motivationalTags: ["novelty", "challenge"],
    type: "DEEP",
    isCompleted: false,
    isArchived: false,
    createdAt: now - 1 * day,
    updatedAt: now - 1 * day,
  },
];

export const STUB_SESSIONS: Session[] = [
  {
    id: "s1",
    taskId: "t1",
    startTime: now - 2 * hour,
    endTime: now - 1.2 * hour,
    plannedDuration: 45,
    actualDuration: 48,
    stateAtStart: "PEAK",
    readinessAtStart: 78,
    qualityScore: 85,
  },
  {
    id: "s2",
    taskId: "t2",
    startTime: now - day - 3 * hour,
    endTime: now - day - 2 * hour,
    plannedDuration: 60,
    actualDuration: 55,
    stateAtStart: "MAINTENANCE",
    readinessAtStart: 65,
    qualityScore: 72,
  },
];

export const STUB_CAPTURES: CaptureItem[] = [
  { id: "c1", text: "Look into spaced repetition tools", createdAt: now - 1 * hour, isProcessed: false, isArchived: false },
  { id: "c2", text: "Schedule dentist appointment", createdAt: now - 3 * hour, isProcessed: false, isArchived: false },
  { id: "c3", text: "Research ergonomic keyboard options", createdAt: now - 5 * hour, isProcessed: false, isArchived: false },
];

export const STUB_DAY_BLOCKS: DayBlock[] = [
  { id: "b1", type: "deep", title: "Deep Work", startHour: 9, endHour: 11, taskId: "t1" },
  { id: "b2", type: "calendar", title: "Team standup", startHour: 11, endHour: 11.5 },
  { id: "b3", type: "recovery", title: "Recovery", startHour: 11.5, endHour: 12.5 },
  { id: "b4", type: "deep", title: "Deep Work", startHour: 13, endHour: 15, taskId: "t2" },
  { id: "b5", type: "calendar", title: "Design review", startHour: 15, endHour: 16 },
  { id: "b6", type: "recovery", title: "Wind down", startHour: 16, endHour: 17 },
];

export const ARCADE_GAMES: ArcadeGame[] = [
  {
    id: "nebula",
    name: "Nebula",
    japaneseName: "星雲",
    description: "Your work, made visible as a galaxy",
    mechanic: "Persistent galaxy",
    trains: "Long-term motivation",
    minNK: 0,
    maxNK: 0,
    availableStates: ["PEAK", "MAINTENANCE", "RECOVERY", "DEPLETED"],
    icon: "aperture",
  },
  {
    id: "clock",
    name: "The Clock",
    japaneseName: "時計",
    description: "Train your broken time sense",
    mechanic: "Time estimation",
    trains: "Time perception",
    minNK: 10,
    maxNK: 75,
    availableStates: ["RECOVERY", "DEPLETED"],
    icon: "clock",
  },
  {
    id: "signal",
    name: "Signal",
    japaneseName: "信号",
    description: "Find the pattern in the noise",
    mechanic: "Signal detection",
    trains: "Sustained attention",
    minNK: 15,
    maxNK: 100,
    availableStates: ["PEAK", "RECOVERY"],
    icon: "radio",
  },
  {
    id: "ma",
    name: "The Ma Game",
    japaneseName: "間",
    description: "The game you win by doing nothing",
    mechanic: "Restraint puzzle",
    trains: "Impulse inhibition",
    minNK: 20,
    maxNK: 400,
    availableStates: ["PEAK", "MAINTENANCE", "RECOVERY", "DEPLETED"],
    icon: "target",
  },
  {
    id: "stack",
    name: "Stack",
    japaneseName: "積み上げ",
    description: "Build your tower. Watch it grow.",
    mechanic: "Block stacking",
    trains: "Visual rhythm",
    minNK: 5,
    maxNK: 300,
    availableStates: ["PEAK", "MAINTENANCE", "RECOVERY", "DEPLETED"],
    icon: "layers",
  },
  {
    id: "wave",
    name: "Wave",
    japaneseName: "波",
    description: "A rhythm game that primes your brain",
    mechanic: "Rhythm tapping",
    trains: "Focus priming",
    minNK: 30,
    maxNK: 160,
    availableStates: ["PEAK", "MAINTENANCE"],
    icon: "activity",
  },
];

export const BASELINE_DATA = [
  { label: "HRV Baseline", value: "55 ms", source: "last 14 days", delay: 400 },
  { label: "Avg Sleep Duration", value: "7h 32m", source: "last 14 days", delay: 800 },
  { label: "Deep Sleep", value: "18%", source: "last 14 days", delay: 1200 },
  { label: "Resting HR", value: "58 bpm", source: "last 14 days", delay: 1600 },
  { label: "Avg Steps", value: "8,024", source: "last 14 days", delay: 2000 },
  { label: "Chronotype", value: "Intermediate", source: "sleep-wake pattern", delay: 2400 },
  { label: "Peak Window", value: "9:00 – 12:30", source: "estimated", delay: 2800 },
  { label: "Recovery Pattern", value: "Normal", source: "activity data", delay: 3200 },
];

export const WEEKLY_DEEP_WORK = [
  { day: "Mon", actual: 3.2, target: 4 },
  { day: "Tue", actual: 4.1, target: 4 },
  { day: "Wed", actual: 2.8, target: 4 },
  { day: "Thu", actual: 3.9, target: 4 },
  { day: "Fri", actual: 1.5, target: 4 },
  { day: "Sat", actual: 2.0, target: 2 },
  { day: "Sun", actual: 0.5, target: 1 },
];

export const IDENTITY_INVESTMENT = [
  { identity: "Writer", hours: 8.5, color: "#C8A96E" },
  { identity: "Student", hours: 6.2, color: "#7B9EA8" },
  { identity: "Engineer", hours: 4.8, color: "#A89BBF" },
  { identity: "Founder", hours: 3.1, color: "#8FA687" },
  { identity: "Designer", hours: 2.4, color: "#8B7B6B" },
];

export const INSIGHT_REPORTS = [
  {
    id: "i1",
    title: "Best Conditions for Deep Work",
    cost: 500,
    description: "Analysis of your peak performance patterns across 14 days of data.",
    content: "Your deep work quality peaks when HRV is above 50ms and you've slept 7+ hours. Morning sessions (9-11am) show 34% higher quality scores than afternoon sessions. Consider front-loading your most important work.",
  },
  {
    id: "i2",
    title: "Chronotype Drift Analysis",
    cost: 750,
    description: "How your sleep-wake patterns have shifted over time.",
    content: "Your natural wake time has drifted 23 minutes later over the past month. Your peak cognitive window has shifted accordingly. Current optimal deep work window: 9:30am - 12:30pm.",
  },
  {
    id: "i3",
    title: "Your Most Productive Hours",
    cost: 300,
    description: "Hour-by-hour breakdown of focus quality.",
    content: "Top 3 productive hours: 10am (quality: 87), 9am (quality: 82), 2pm (quality: 76). Avoid scheduling deep work between 1-2pm — your post-lunch dip shows a 41% quality drop.",
  },
];
