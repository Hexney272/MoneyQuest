import OpenAI from 'openai';
import { OPENAI_CONFIG, CONTENT_SETTINGS, BACKEND_API_URL } from './config';
import { SYSTEM_PROMPT, LESSON_GENERATION_PROMPT, DAILY_TIP_PROMPT, QUIZ_PROMPT } from './prompts';

const openai = new OpenAI({
  apiKey: OPENAI_CONFIG.apiKey,
});

interface GeneratedLesson {
  title: string;
  description: string;
  steps: {
    type: 'text' | 'tip' | 'example' | 'quiz';
    title: string;
    content: string;
    options?: { id: string; text: string; isCorrect: boolean }[];
  }[];
}

interface GeneratedTip {
  tip: string;
}

interface GeneratedQuiz {
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  explanation: string;
}

function fillTemplate(template: string, vars: Record<string, string>): string {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replace(`{{${key}}}`, value);
  }
  return result;
}

export const aiService = {
  async generateLesson(
    topic: string,
    category: string,
    difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner',
    language: string = 'hu'
  ): Promise<GeneratedLesson> {
    try {
      const prompt = fillTemplate(LESSON_GENERATION_PROMPT, {
        topic,
        category,
        difficulty,
        language,
      });

      const response = await openai.chat.completions.create({
        model: OPENAI_CONFIG.model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        max_tokens: OPENAI_CONFIG.maxTokens,
        temperature: OPENAI_CONFIG.temperature,
        response_format: { type: 'json_object' },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No response from AI');

      return JSON.parse(content) as GeneratedLesson;
    } catch (error) {
      console.error('AI Lesson Generation Error:', error);
      throw error;
    }
  },

  async generateDailyTip(
    category: string,
    language: string = 'hu'
  ): Promise<string> {
    try {
      const prompt = fillTemplate(DAILY_TIP_PROMPT, { category, language });

      const response = await openai.chat.completions.create({
        model: OPENAI_CONFIG.model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        max_tokens: 256,
        temperature: 0.8,
        response_format: { type: 'json_object' },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No response from AI');

      const parsed = JSON.parse(content) as GeneratedTip;
      return parsed.tip;
    } catch (error) {
      console.error('AI Daily Tip Error:', error);
      throw error;
    }
  },

  async generateQuiz(
    topic: string,
    difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner',
    language: string = 'hu'
  ): Promise<GeneratedQuiz> {
    try {
      const prompt = fillTemplate(QUIZ_PROMPT, { topic, difficulty, language });

      const response = await openai.chat.completions.create({
        model: OPENAI_CONFIG.model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
        max_tokens: 512,
        temperature: 0.7,
        response_format: { type: 'json_object' },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) throw new Error('No response from AI');

      return JSON.parse(content) as GeneratedQuiz;
    } catch (error) {
      console.error('AI Quiz Generation Error:', error);
      throw error;
    }
  },

  // Alternative: Use backend API instead of direct OpenAI calls
  async generateLessonViaBackend(
    topic: string,
    category: string,
    difficulty: string = 'beginner',
    language: string = 'hu'
  ): Promise<GeneratedLesson> {
    const response = await fetch(`${BACKEND_API_URL}/generate-lesson`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, category, difficulty, language }),
    });

    if (!response.ok) throw new Error('Backend API error');
    return response.json();
  },
};
