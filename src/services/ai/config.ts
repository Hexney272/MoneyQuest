// OpenAI Configuration
// In production, use environment variables or a secure backend
export const OPENAI_CONFIG = {
  apiKey: 'YOUR_OPENAI_API_KEY', // Replace with actual key or use backend
  model: 'gpt-4o-mini',
  maxTokens: 2048,
  temperature: 0.7,
};

// Backend API URL for AI content generation
// Use a backend to keep the OpenAI key secure
export const BACKEND_API_URL = 'https://your-backend.com/api';

export const CONTENT_SETTINGS = {
  maxLessonSteps: 8,
  minLessonSteps: 4,
  quizOptionsCount: 4,
  maxTipLength: 200,
  languages: ['hu', 'en'] as const,
  defaultLanguage: 'hu' as const,
  regenerateAfterDays: 7,
  dailyTipRefreshHour: 6, // Refresh daily tip at 6 AM
};
