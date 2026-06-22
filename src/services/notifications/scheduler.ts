import { notificationService } from './notificationService';
import { DEFAULT_SCHEDULE, NOTIFICATION_MESSAGES, ANDROID_CHANNELS } from './config';

type Language = 'hu' | 'en';

export class NotificationScheduler {
  private language: Language;

  constructor(language: Language = 'hu') {
    this.language = language;
  }

  setLanguage(language: Language) {
    this.language = language;
  }

  private getMessage(type: keyof typeof NOTIFICATION_MESSAGES['hu'], vars?: Record<string, string>) {
    const messages = NOTIFICATION_MESSAGES[this.language][type];
    let title = messages.title;
    let body = messages.body;

    if (vars) {
      for (const [key, value] of Object.entries(vars)) {
        title = title.replace(`{{${key}}}`, value);
        body = body.replace(`{{${key}}}`, value);
      }
    }

    return { title, body };
  }

  async scheduleDailyReminder() {
    // Cancel existing daily reminder
    await notificationService.cancelAllNotifications();

    const { title, body } = this.getMessage('dailyReminder');

    await notificationService.scheduleNotification(
      title,
      body,
      {
        type: 'daily',
        hour: DEFAULT_SCHEDULE.dailyReminderHour,
        minute: DEFAULT_SCHEDULE.dailyReminderMinute,
      } as any,
      ANDROID_CHANNELS.DAILY_REMINDER.id
    );
  }

  async scheduleStreakWarning(currentStreak: number) {
    const { title, body } = this.getMessage('streakWarning', {
      streak: currentStreak.toString(),
    });

    await notificationService.scheduleNotification(
      title,
      body,
      {
        type: 'daily',
        hour: DEFAULT_SCHEDULE.streakWarningHour,
        minute: DEFAULT_SCHEDULE.streakWarningMinute,
      } as any,
      ANDROID_CHANNELS.STREAK_WARNING.id
    );
  }

  async sendAchievementNotification(achievementTitle: string) {
    const { title, body } = this.getMessage('achievementUnlocked', {
      achievement: achievementTitle,
    });

    await notificationService.scheduleNotification(
      title,
      body,
      { type: 'timeInterval', seconds: 1 } as any,
      ANDROID_CHANNELS.ACHIEVEMENT.id
    );
  }

  async sendLevelUpNotification(level: number) {
    const { title, body } = this.getMessage('levelUp', {
      level: level.toString(),
    });

    await notificationService.scheduleNotification(
      title,
      body,
      { type: 'timeInterval', seconds: 1 } as any,
      ANDROID_CHANNELS.LEVEL_UP.id
    );
  }

  async sendNewLessonNotification(lessonTitle: string) {
    const { title, body } = this.getMessage('newLesson', {
      lesson: lessonTitle,
    });

    await notificationService.scheduleNotification(
      title,
      body,
      { type: 'timeInterval', seconds: 60 } as any,
      ANDROID_CHANNELS.DAILY_REMINDER.id
    );
  }

  async cancelAll() {
    await notificationService.cancelAllNotifications();
  }
}

export const notificationScheduler = new NotificationScheduler();
