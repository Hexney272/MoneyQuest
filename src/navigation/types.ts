import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  LessonsTab: NavigatorScreenParams<LessonsStackParamList>;
  LeaderboardTab: NavigatorScreenParams<LeaderboardStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

export type HomeStackParamList = {
  Home: undefined;
};

export type LessonsStackParamList = {
  LessonsList: undefined;
  LessonDetail: { lessonId: string; lessonTitle: string };
  LessonComplete: { lessonId: string; xpEarned: number };
};

export type ProfileStackParamList = {
  Profile: undefined;
  Subscription: undefined;
};

export type LeaderboardStackParamList = {
  Leaderboard: undefined;
};
