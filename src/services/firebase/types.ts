export interface FirestoreUser {
  uid: string;
  name: string;
  email: string;
  isPremium: boolean;
  language: 'hu' | 'en';
  avatar?: string;
  createdAt: number;
  updatedAt: number;
  totalXP: number;
  currentLevel: number;
  currentStreak: number;
  longestStreak: number;
  lessonsCompleted: number;
  dailyGoal: number;
  lastActiveDate?: string;
  fcmToken?: string;
}

export interface FirestoreLesson {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  categoryId: string;
  icon: string;
  iconColor: string;
  xpReward: number;
  isPremium: boolean;
  order: number;
  steps: FirestoreLessonStep[];
  createdAt: number;
  generatedByAI: boolean;
}

export interface FirestoreLessonStep {
  id: string;
  type: 'text' | 'tip' | 'example' | 'quiz';
  title?: string;
  titleEn?: string;
  content: string;
  contentEn?: string;
  options?: FirestoreQuizOption[];
}

export interface FirestoreQuizOption {
  id: string;
  text: string;
  textEn?: string;
  isCorrect: boolean;
}

export interface FirestoreCategory {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
  color: string;
  order: number;
  lessonCount: number;
}

export interface FirestoreProgress {
  userId: string;
  lessonId: string;
  currentStep: number;
  totalSteps: number;
  completed: boolean;
  completedAt?: number;
  startedAt: number;
  xpEarned: number;
}

export interface FirestoreLeaderboardEntry {
  userId: string;
  name: string;
  avatar?: string;
  weeklyXP: number;
  totalXP: number;
  level: number;
  updatedAt: number;
}

export interface FirestoreAchievement {
  userId: string;
  achievementId: string;
  unlockedAt: number;
}
