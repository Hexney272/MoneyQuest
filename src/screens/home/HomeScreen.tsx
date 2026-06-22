import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, shadows } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { Card, ProgressBar, XPCounter, StreakCounter, DailyChallengeCard, AdBanner } from '../../components';
import { useAuthStore, useGameStore } from '../../store';

export default function HomeScreen() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const {
    totalXP,
    currentLevel,
    xpToNextLevel,
    currentStreak,
    longestStreak,
    lessonsCompleted,
    dailyGoal,
    dailyProgress,
  } = useGameStore();

  const levelProgress = xpToNextLevel > 0 ? 1 - xpToNextLevel / (totalXP + xpToNextLevel) : 1;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              {t('home.greeting', { name: user?.name || 'Tanuló' })}
            </Text>
            <Text style={styles.levelText}>
              {t('home.level', { level: currentLevel })}
            </Text>
          </View>
          <View style={styles.headerStats}>
            <StreakCounter days={currentStreak} />
            <XPCounter xp={totalXP} />
          </View>
        </View>

        {/* Daily Progress Card */}
        <Card variant="colored" color={colors.primarySoft} style={styles.dailyCard}>
          <View style={styles.dailyHeader}>
            <Ionicons name="flag" size={20} color={colors.primary} />
            <Text style={styles.dailyTitle}>{t('home.dailyGoal')}</Text>
          </View>
          <Text style={styles.dailyProgressText}>
            {t('home.dailyProgress', { current: dailyProgress, goal: dailyGoal })}
          </Text>
          <ProgressBar
            progress={dailyProgress / dailyGoal}
            color={colors.primary}
            height={10}
          />
        </Card>

        {/* Daily Tip */}
        <Card variant="elevated" style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Ionicons name="bulb" size={20} color={colors.secondary} />
            <Text style={styles.tipTitle}>{t('home.dailyTip')}</Text>
          </View>
          <Text style={styles.tipText}>
            A freelancing piacon a legfontosabb az első 5 értékelés megszerzése.
            Vállalj alacsonyabb áron munkákat az elején a referenciák felépítéséhez!
          </Text>
        </Card>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="book" size={22} color={colors.primary} />
            <Text style={styles.statValue}>{lessonsCompleted}</Text>
            <Text style={styles.statLabel}>{t('home.stats.lessonsCompleted')}</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="star" size={22} color={colors.xpGold} />
            <Text style={styles.statValue}>{totalXP.toLocaleString()}</Text>
            <Text style={styles.statLabel}>{t('home.stats.totalXP')}</Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="flame" size={22} color={colors.streakOrange} />
            <Text style={styles.statValue}>{longestStreak}</Text>
            <Text style={styles.statLabel}>{t('home.stats.longestStreak')}</Text>
          </View>
        </View>

        {/* Level Progress */}
        <Card variant="outlined" style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <Ionicons name="trophy" size={20} color={colors.accent} />
            <Text style={styles.levelCardTitle}>
              {t('home.level', { level: currentLevel })}
            </Text>
            <Text style={styles.xpNeeded}>{xpToNextLevel} XP</Text>
          </View>
          <ProgressBar progress={levelProgress} color={colors.accent} height={10} showLabel />
        </Card>

        {/* Daily Challenge */}
        <Text style={styles.sectionTitle}>Napi kihívás</Text>
        <DailyChallengeCard
          title="Tanuló sorozat"
          description="Szerezz 50 XP-t ma"
          progress={dailyProgress}
          goal={dailyGoal}
          xpReward={20}
          icon="flash"
          isCompleted={dailyProgress >= dailyGoal}
        />

        {/* Recommended Lessons */}
        <Text style={styles.sectionTitle}>{t('home.recommendedLessons')}</Text>
        <Card variant="default" onPress={() => {}}>
          <View style={styles.lessonPreview}>
            <View style={[styles.lessonIcon, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="laptop" size={24} color={colors.primary} />
            </View>
            <View style={styles.lessonInfo}>
              <Text style={styles.lessonTitle}>Freelancing alapok</Text>
              <Text style={styles.lessonDesc}>Ismerd meg a szabadúszó munka világát</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textLight} />
          </View>
        </Card>

        {/* Ad Banner for free users */}
        <AdBanner />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  levelText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  headerStats: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  dailyCard: {
    gap: spacing.sm,
  },
  dailyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dailyTitle: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.primary,
  },
  dailyProgressText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  tipCard: {},
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  tipTitle: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  tipText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statItem: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  levelCard: {},
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  levelCardTitle: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  xpNeeded: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  lessonPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  lessonIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  lessonDesc: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
