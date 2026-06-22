export const ANDROID_CHANNELS = {
  DAILY_REMINDER: {
    id: 'daily-reminder',
    name: 'Napi emlékeztető',
    description: 'Napi tanulási emlékeztetők',
    importance: 4, // HIGH
    sound: 'default',
  },
  STREAK_WARNING: {
    id: 'streak-warning',
    name: 'Sorozat figyelmeztetés',
    description: 'Figyelmeztetés, ha veszélyben a sorozatod',
    importance: 4,
    sound: 'default',
  },
  ACHIEVEMENT: {
    id: 'achievement',
    name: 'Eredmények',
    description: 'Értesítés új eredményekről',
    importance: 3, // DEFAULT
    sound: 'default',
  },
  LEVEL_UP: {
    id: 'level-up',
    name: 'Szintlépés',
    description: 'Értesítés szintlépéskor',
    importance: 3,
    sound: 'default',
  },
};

export const NOTIFICATION_TYPES = {
  DAILY_REMINDER: 'daily_reminder',
  STREAK_WARNING: 'streak_warning',
  ACHIEVEMENT_UNLOCKED: 'achievement_unlocked',
  LEVEL_UP: 'level_up',
  NEW_LESSON: 'new_lesson',
  WEEKLY_SUMMARY: 'weekly_summary',
} as const;

export const DEFAULT_SCHEDULE = {
  dailyReminderHour: 9,
  dailyReminderMinute: 0,
  streakWarningHour: 20,
  streakWarningMinute: 0,
};

export const NOTIFICATION_MESSAGES = {
  hu: {
    dailyReminder: {
      title: 'Ideje tanulni! 📚',
      body: 'Tartsd fenn a sorozatodat! Csak 5 perc kell ma.',
    },
    streakWarning: {
      title: 'Ne veszítsd el a sorozatodat! 🔥',
      body: 'Még nem tanultál ma. A {{streak}} napos sorozatod veszélyben van!',
    },
    achievementUnlocked: {
      title: 'Új eredmény! 🏆',
      body: 'Feloldottad: {{achievement}}',
    },
    levelUp: {
      title: 'Szintlépés! 🎉',
      body: 'Elérted a {{level}}. szintet! Szép munka!',
    },
    newLesson: {
      title: 'Új lecke elérhető! 🆕',
      body: 'Nézd meg az új leckét: {{lesson}}',
    },
    weeklySummary: {
      title: 'Heti összefoglaló 📊',
      body: 'Ezen a héten {{xp}} XP-t szereztél és {{lessons}} leckét teljesítettél!',
    },
  },
  en: {
    dailyReminder: {
      title: "Time to learn! 📚",
      body: 'Keep your streak alive! Just 5 minutes today.',
    },
    streakWarning: {
      title: "Don't lose your streak! 🔥",
      body: "You haven't learned today. Your {{streak}}-day streak is at risk!",
    },
    achievementUnlocked: {
      title: 'New Achievement! 🏆',
      body: 'Unlocked: {{achievement}}',
    },
    levelUp: {
      title: 'Level Up! 🎉',
      body: "You've reached level {{level}}! Great work!",
    },
    newLesson: {
      title: 'New Lesson Available! 🆕',
      body: 'Check out the new lesson: {{lesson}}',
    },
    weeklySummary: {
      title: 'Weekly Summary 📊',
      body: 'This week you earned {{xp}} XP and completed {{lessons}} lessons!',
    },
  },
};
