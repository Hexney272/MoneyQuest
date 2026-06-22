import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { Button, Card } from '../../components';
import { useGameStore } from '../../store';

export default function LessonCompleteScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { lessonId, xpEarned } = route.params;
  const { completeLesson, currentStreak, currentLevel } = useGameStore();

  useEffect(() => {
    completeLesson(lessonId, xpEarned);
  }, []);

  const streakBonus = currentStreak > 1 ? Math.floor(xpEarned * 0.1 * currentStreak) : 0;
  const totalXPEarned = xpEarned + streakBonus;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Trophy Icon */}
        <View style={styles.trophyContainer}>
          <Ionicons name="trophy" size={80} color={colors.xpGold} />
        </View>

        {/* Title */}
        <Text style={styles.title}>{t('lessonComplete.title')}</Text>
        <Text style={styles.subtitle}>{t('lessonComplete.subtitle')}</Text>

        {/* XP Earned */}
        <Card variant="colored" color={colors.primarySoft} style={styles.xpCard}>
          <View style={styles.xpRow}>
            <Ionicons name="star" size={28} color={colors.xpGold} />
            <Text style={styles.xpAmount}>{t('lessonComplete.xpEarned', { xp: xpEarned })}</Text>
          </View>
          {streakBonus > 0 && (
            <View style={styles.bonusRow}>
              <Ionicons name="flame" size={20} color={colors.streakOrange} />
              <Text style={styles.bonusText}>
                {t('lessonComplete.streakBonus')}: +{streakBonus} XP
              </Text>
            </View>
          )}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Összesen:</Text>
            <Text style={styles.totalAmount}>{totalXPEarned} XP</Text>
          </View>
        </Card>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="flame" size={24} color={colors.streakOrange} />
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>Sorozat</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Ionicons name="trophy" size={24} color={colors.accent} />
            <Text style={styles.statValue}>{currentLevel}</Text>
            <Text style={styles.statLabel}>Szint</Text>
          </View>
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.footer}>
        <Button
          title={t('lessonComplete.backToLessons')}
          onPress={() => navigation.navigate('LessonsList')}
          variant="primary"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  trophyContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFF9E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSizes.xxxl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fontSizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xxl,
  },
  xpCard: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.md,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  xpAmount: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.extraBold,
    color: colors.primary,
  },
  bonusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bonusText: {
    fontSize: fontSizes.md,
    color: colors.streakOrange,
    fontWeight: fontWeights.medium,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    width: '100%',
    justifyContent: 'center',
  },
  totalLabel: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
  },
  totalAmount: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxl,
    gap: spacing.xl,
  },
  statItem: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  footer: {
    padding: spacing.xl,
  },
});
