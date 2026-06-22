import { aiService } from './aiService';
import { CATEGORY_TOPICS } from './prompts';
import { CONTENT_SETTINGS } from './config';
import { firestoreService } from '../firebase/firestoreService';
import type { FirestoreLesson, FirestoreLessonStep } from '../firebase/types';

export const contentManager = {
  /**
   * Generate and store a new lesson in Firestore
   */
  async generateAndStoreLesson(
    categoryId: string,
    topicIndex: number = 0,
    language: string = CONTENT_SETTINGS.defaultLanguage
  ): Promise<string> {
    const topics = CATEGORY_TOPICS[categoryId];
    if (!topics || topicIndex >= topics.length) {
      throw new Error(`Invalid category or topic index: ${categoryId}`);
    }

    const topic = topics[topicIndex];
    const generated = await aiService.generateLesson(topic, categoryId, 'beginner', language);

    const steps: FirestoreLessonStep[] = generated.steps.map((step, index) => ({
      id: `step_${index}`,
      type: step.type,
      title: step.title,
      content: step.content,
      options: step.options?.map((opt) => ({
        id: opt.id,
        text: opt.text,
        isCorrect: opt.isCorrect,
      })),
    }));

    const lesson: Omit<FirestoreLesson, 'id'> = {
      title: generated.title,
      titleEn: generated.title, // Would need separate EN generation
      description: generated.description,
      descriptionEn: generated.description,
      categoryId,
      icon: getCategoryIcon(categoryId),
      iconColor: getCategoryColor(categoryId),
      xpReward: calculateXPReward(steps.length),
      isPremium: topicIndex > 2, // First 3 topics are free
      order: topicIndex,
      steps,
      createdAt: Date.now(),
      generatedByAI: true,
    };

    const lessonId = await firestoreService.createLesson(lesson);
    return lessonId;
  },

  /**
   * Get or generate the daily tip
   */
  async getDailyTip(language: string = 'hu'): Promise<string> {
    const categories = Object.keys(CATEGORY_TOPICS);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];

    try {
      const tip = await aiService.generateDailyTip(randomCategory, language);
      return tip;
    } catch {
      // Fallback tips
      const fallbackTips = [
        'A konzisztencia a kulcs! Minden nap tanulj legalább 10 percet az online pénzkeresésről.',
        'Kezd kicsiben, gondolkodj nagyban. Minden sikeres vállalkozás egy kis lépéssel indult.',
        'Hálózatépítés: Kapcsolódj más vállalkozókkal a közösségi médiában!',
      ];
      return fallbackTips[Math.floor(Math.random() * fallbackTips.length)];
    }
  },

  /**
   * Generate batch lessons for a category
   */
  async generateCategoryLessons(
    categoryId: string,
    count: number = 3,
    language: string = 'hu'
  ): Promise<string[]> {
    const lessonIds: string[] = [];
    const topics = CATEGORY_TOPICS[categoryId] || [];

    for (let i = 0; i < Math.min(count, topics.length); i++) {
      try {
        const id = await this.generateAndStoreLesson(categoryId, i, language);
        lessonIds.push(id);
      } catch (error) {
        console.error(`Failed to generate lesson ${i} for ${categoryId}:`, error);
      }
    }

    return lessonIds;
  },
};

function getCategoryIcon(categoryId: string): string {
  const icons: Record<string, string> = {
    freelancing: 'laptop',
    ecommerce: 'cart',
    contentCreation: 'videocam',
    investing: 'trending-up',
    affiliate: 'link',
    digitalProducts: 'cube',
  };
  return icons[categoryId] || 'book';
}

function getCategoryColor(categoryId: string): string {
  const colorMap: Record<string, string> = {
    freelancing: '#1B8A6B',
    ecommerce: '#F5A623',
    contentCreation: '#E91E63',
    investing: '#27AE60',
    affiliate: '#3498DB',
    digitalProducts: '#7C4DFF',
  };
  return colorMap[categoryId] || '#1B8A6B';
}

function calculateXPReward(stepCount: number): number {
  return Math.max(30, stepCount * 10);
}
