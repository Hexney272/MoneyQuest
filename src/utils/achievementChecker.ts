import { Achievement } from '../store/gameStore';

interface GameState {
  totalXP: number;
  currentLevel: number;
  currentStreak: number;
  longestStreak: number;
  lessonsCompleted: number;
}

export interface DailyChallenge {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  goal: number;
  type: 'xp' | 'lessons' | 'streak';
  xpReward: number;
  icon: string;
}

export const dailyChallenges: DailyChallenge[] = [
  {
    id: 'daily_xp_50',
    title: 'XP Gyűjtő',
    titleEn: 'XP Collector',
    description: 'Szerezz 50 XP-t ma',
    descriptionEn: 'Earn 50 XP today',
    goal: 50,
    type: 'xp',
    xpReward: 20,
    icon: 'star',
  },
  {
    id: 'daily_xp_100',
    title: 'XP Mester',
    titleEn: 'XP Master',
    description: 'Szerezz 100 XP-t ma',
    descriptionEn: 'Earn 100 XP today',
    goal: 100,
    type: 'xp',
    xpReward: 40,
    icon: 'star-half',
  },
  {
    id: 'daily_lesson_1',
    title: 'Napi tanuló',
    titleEn: 'Daily Learner',
    description: 'Teljesíts 1 leckét ma',
    descriptionEn: 'Complete 1 lesson today',
    goal: 1,
    type: 'lessons',
    xpReward: 15,
    icon: 'book',
  },
  {
    id: 'daily_lesson_3',
    title: 'Szorgalmas tanuló',
    titleEn: 'Diligent Learner',
    description: 'Teljesíts 3 leckét ma',
    descriptionEn: 'Complete 3 lessons today',
    goal: 3,
    type: 'lessons',
    xpReward: 50,
    icon: 'library',
  },
  {
    id: 'daily_streak',
    title: 'Sorozat fenntartó',
    titleEn: 'Streak Keeper',
    description: 'Tartsd fenn a sorozatodat',
    descriptionEn: 'Maintain your streak',
    goal: 1,
    type: 'streak',
    xpReward: 10,
    icon: 'flame',
  },
];

/**
 * Check which achievements should be unlocked based on current game state
 */
export function checkAchievements(
  state: GameState,
  currentAchievements: Achievement[]
): string[] {
  const newlyUnlocked: string[] = [];

  const checks: Record<string, boolean> = {
    first_lesson: state.lessonsCompleted >= 1,
    streak_3: state.currentStreak >= 3,
    streak_7: state.currentStreak >= 7,
    streak_30: state.currentStreak >= 30,
    xp_1000: state.totalXP >= 1000,
    xp_5000: state.totalXP >= 5000,
    lessons_5: state.lessonsCompleted >= 5,
    lessons_20: state.lessonsCompleted >= 20,
    level_5: state.currentLevel >= 5,
    level_10: state.currentLevel >= 10,
  };

  for (const [achievementId, condition] of Object.entries(checks)) {
    const achievement = currentAchievements.find((a) => a.id === achievementId);
    if (achievement && !achievement.isUnlocked && condition) {
      newlyUnlocked.push(achievementId);
    }
  }

  return newlyUnlocked;
}

/**
 * Calculate bonus XP based on streak and other factors
 */
export function calculateBonusXP(
  baseXP: number,
  streak: number,
  isPremium: boolean = false
): number {
  let bonus = 0;

  // Streak bonus: 5% per day, max 50%
  const streakMultiplier = Math.min(streak * 0.05, 0.5);
  bonus += Math.floor(baseXP * streakMultiplier);

  // Premium bonus: 25% extra XP
  if (isPremium) {
    bonus += Math.floor(baseXP * 0.25);
  }

  return bonus;
}

/**
 * Get level title based on current level
 */
export function getLevelTitle(level: number): { hu: string; en: string } {
  if (level <= 2) return { hu: 'Kezdő', en: 'Beginner' };
  if (level <= 5) return { hu: 'Tanuló', en: 'Learner' };
  if (level <= 8) return { hu: 'Haladó', en: 'Intermediate' };
  if (level <= 12) return { hu: 'Szakértő', en: 'Expert' };
  if (level <= 16) return { hu: 'Mester', en: 'Master' };
  if (level <= 20) return { hu: 'Nagymester', en: 'Grandmaster' };
  return { hu: 'Legenda', en: 'Legend' };
}

/**
 * Get today's daily challenges (deterministic based on date)
 */
export function getTodaysChallenges(count: number = 3): DailyChallenge[] {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );

  // Use day of year as seed for deterministic selection
  const shuffled = [...dailyChallenges].sort((a, b) => {
    const hashA = (a.id.length * dayOfYear) % 100;
    const hashB = (b.id.length * dayOfYear) % 100;
    return hashA - hashB;
  });

  return shuffled.slice(0, count);
}
