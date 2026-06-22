import { create } from 'zustand';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedAt?: number;
}

interface LessonProgress {
  lessonId: string;
  currentStep: number;
  totalSteps: number;
  completed: boolean;
  completedAt?: number;
}

interface GameState {
  totalXP: number;
  currentLevel: number;
  xpToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  lessonsCompleted: number;
  lessonProgress: Record<string, LessonProgress>;
  achievements: Achievement[];
  dailyGoal: number;
  dailyProgress: number;
  lastActiveDate: string | null;

  addXP: (amount: number) => void;
  completeLesson: (lessonId: string, xpEarned: number) => void;
  updateStreak: () => void;
  unlockAchievement: (achievementId: string) => void;
  updateLessonProgress: (lessonId: string, step: number, totalSteps: number) => void;
  setDailyGoal: (goal: number) => void;
  resetDailyProgress: () => void;
}

const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 3800,
  4700, 5700, 6800, 8000, 9500, 11000, 13000, 15000, 17500, 20000,
];

export function calculateLevel(totalXP: number): { level: number; xpToNext: number } {
  let level = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXP >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  const nextThreshold = level < LEVEL_THRESHOLDS.length
    ? LEVEL_THRESHOLDS[level]
    : LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] + (level - LEVEL_THRESHOLDS.length + 1) * 3000;
  return { level, xpToNext: nextThreshold - totalXP };
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_lesson', title: 'Első lépés', description: 'Teljesítsd az első leckédet', icon: 'school', isUnlocked: false },
  { id: 'streak_3', title: 'Lángoló', description: '3 napos sorozat', icon: 'flame', isUnlocked: false },
  { id: 'streak_7', title: 'Hét mestere', description: '7 napos sorozat', icon: 'flame-outline', isUnlocked: false },
  { id: 'streak_30', title: 'Elszánt', description: '30 napos sorozat', icon: 'bonfire', isUnlocked: false },
  { id: 'xp_1000', title: 'XP Gyűjtő', description: 'Gyűjts 1000 XP-t', icon: 'star', isUnlocked: false },
  { id: 'xp_5000', title: 'XP Mester', description: 'Gyűjts 5000 XP-t', icon: 'star-half', isUnlocked: false },
  { id: 'lessons_5', title: 'Tanuló', description: 'Teljesíts 5 leckét', icon: 'book', isUnlocked: false },
  { id: 'lessons_20', title: 'Tudásszomjas', description: 'Teljesíts 20 leckét', icon: 'library', isUnlocked: false },
  { id: 'level_5', title: 'Szintlépő', description: 'Érj el 5-ös szintet', icon: 'trophy', isUnlocked: false },
  { id: 'level_10', title: 'Profi', description: 'Érj el 10-es szintet', icon: 'medal', isUnlocked: false },
];

export const useGameStore = create<GameState>((set, get) => ({
  totalXP: 0,
  currentLevel: 1,
  xpToNextLevel: 100,
  currentStreak: 0,
  longestStreak: 0,
  lessonsCompleted: 0,
  lessonProgress: {},
  achievements: DEFAULT_ACHIEVEMENTS,
  dailyGoal: 50,
  dailyProgress: 0,
  lastActiveDate: null,

  addXP: (amount: number) => {
    const newTotalXP = get().totalXP + amount;
    const { level, xpToNext } = calculateLevel(newTotalXP);
    set({
      totalXP: newTotalXP,
      currentLevel: level,
      xpToNextLevel: xpToNext,
      dailyProgress: get().dailyProgress + amount,
    });
  },

  completeLesson: (lessonId: string, xpEarned: number) => {
    const state = get();
    const newTotalXP = state.totalXP + xpEarned;
    const { level, xpToNext } = calculateLevel(newTotalXP);
    set({
      totalXP: newTotalXP,
      currentLevel: level,
      xpToNextLevel: xpToNext,
      lessonsCompleted: state.lessonsCompleted + 1,
      dailyProgress: state.dailyProgress + xpEarned,
      lessonProgress: {
        ...state.lessonProgress,
        [lessonId]: {
          lessonId,
          currentStep: state.lessonProgress[lessonId]?.totalSteps || 0,
          totalSteps: state.lessonProgress[lessonId]?.totalSteps || 0,
          completed: true,
          completedAt: Date.now(),
        },
      },
    });
  },

  updateStreak: () => {
    const state = get();
    const today = new Date().toDateString();
    if (state.lastActiveDate === today) return;

    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const newStreak = state.lastActiveDate === yesterday ? state.currentStreak + 1 : 1;
    const newLongest = Math.max(newStreak, state.longestStreak);

    set({
      currentStreak: newStreak,
      longestStreak: newLongest,
      lastActiveDate: today,
    });
  },

  unlockAchievement: (achievementId: string) => {
    set((state) => ({
      achievements: state.achievements.map((a) =>
        a.id === achievementId ? { ...a, isUnlocked: true, unlockedAt: Date.now() } : a
      ),
    }));
  },

  updateLessonProgress: (lessonId: string, step: number, totalSteps: number) => {
    set((state) => ({
      lessonProgress: {
        ...state.lessonProgress,
        [lessonId]: {
          lessonId,
          currentStep: step,
          totalSteps,
          completed: step >= totalSteps,
          completedAt: step >= totalSteps ? Date.now() : undefined,
        },
      },
    }));
  },

  setDailyGoal: (goal: number) => {
    set({ dailyGoal: goal });
  },

  resetDailyProgress: () => {
    set({ dailyProgress: 0 });
  },
}));
