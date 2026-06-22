// Firebase configuration placeholder
// Replace with actual Firebase project credentials
export const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
  measurementId: 'YOUR_MEASUREMENT_ID',
};

export const COLLECTIONS = {
  USERS: 'users',
  LESSONS: 'lessons',
  CATEGORIES: 'categories',
  PROGRESS: 'progress',
  LEADERBOARD: 'leaderboard',
  ACHIEVEMENTS: 'achievements',
  DAILY_TIPS: 'dailyTips',
  USER_STATS: 'userStats',
} as const;
