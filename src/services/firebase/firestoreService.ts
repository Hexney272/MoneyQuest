import firestore from '@react-native-firebase/firestore';
import { COLLECTIONS } from './config';
import type {
  FirestoreUser,
  FirestoreLesson,
  FirestoreCategory,
  FirestoreProgress,
  FirestoreLeaderboardEntry,
  FirestoreAchievement,
} from './types';

export const firestoreService = {
  // Users
  async createUser(user: FirestoreUser) {
    await firestore().collection(COLLECTIONS.USERS).doc(user.uid).set(user);
  },

  async getUser(uid: string): Promise<FirestoreUser | null> {
    const doc = await firestore().collection(COLLECTIONS.USERS).doc(uid).get();
    return doc.exists ? (doc.data() as FirestoreUser) : null;
  },

  async updateUser(uid: string, data: Partial<FirestoreUser>) {
    await firestore().collection(COLLECTIONS.USERS).doc(uid).update({
      ...data,
      updatedAt: Date.now(),
    });
  },

  // Lessons
  async getLessons(categoryId?: string): Promise<FirestoreLesson[]> {
    let query = firestore().collection(COLLECTIONS.LESSONS).orderBy('order', 'asc');
    if (categoryId) {
      query = query.where('categoryId', '==', categoryId) as any;
    }
    const snapshot = await query.get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as FirestoreLesson));
  },

  async getLesson(lessonId: string): Promise<FirestoreLesson | null> {
    const doc = await firestore().collection(COLLECTIONS.LESSONS).doc(lessonId).get();
    return doc.exists ? ({ id: doc.id, ...doc.data() } as FirestoreLesson) : null;
  },

  async createLesson(lesson: Omit<FirestoreLesson, 'id'>) {
    const docRef = await firestore().collection(COLLECTIONS.LESSONS).add(lesson);
    return docRef.id;
  },

  // Categories
  async getCategories(): Promise<FirestoreCategory[]> {
    const snapshot = await firestore()
      .collection(COLLECTIONS.CATEGORIES)
      .orderBy('order', 'asc')
      .get();
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as FirestoreCategory));
  },

  // Progress
  async getUserProgress(userId: string): Promise<FirestoreProgress[]> {
    const snapshot = await firestore()
      .collection(COLLECTIONS.PROGRESS)
      .where('userId', '==', userId)
      .get();
    return snapshot.docs.map((doc) => doc.data() as FirestoreProgress);
  },

  async updateProgress(userId: string, lessonId: string, data: Partial<FirestoreProgress>) {
    const docId = `${userId}_${lessonId}`;
    await firestore().collection(COLLECTIONS.PROGRESS).doc(docId).set(
      { userId, lessonId, ...data },
      { merge: true }
    );
  },

  // Leaderboard
  async getLeaderboard(type: 'weekly' | 'allTime', limit = 50): Promise<FirestoreLeaderboardEntry[]> {
    const field = type === 'weekly' ? 'weeklyXP' : 'totalXP';
    const snapshot = await firestore()
      .collection(COLLECTIONS.LEADERBOARD)
      .orderBy(field, 'desc')
      .limit(limit)
      .get();
    return snapshot.docs.map((doc) => doc.data() as FirestoreLeaderboardEntry);
  },

  async updateLeaderboardEntry(userId: string, data: Partial<FirestoreLeaderboardEntry>) {
    await firestore().collection(COLLECTIONS.LEADERBOARD).doc(userId).set(data, { merge: true });
  },

  // Achievements
  async getUserAchievements(userId: string): Promise<FirestoreAchievement[]> {
    const snapshot = await firestore()
      .collection(COLLECTIONS.ACHIEVEMENTS)
      .where('userId', '==', userId)
      .get();
    return snapshot.docs.map((doc) => doc.data() as FirestoreAchievement);
  },

  async unlockAchievement(userId: string, achievementId: string) {
    const docId = `${userId}_${achievementId}`;
    await firestore().collection(COLLECTIONS.ACHIEVEMENTS).doc(docId).set({
      userId,
      achievementId,
      unlockedAt: Date.now(),
    });
  },
};
