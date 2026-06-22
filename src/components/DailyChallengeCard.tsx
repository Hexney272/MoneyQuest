import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { borderRadius, spacing, shadows } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';
import { ProgressBar } from './ProgressBar';

interface DailyChallengeCardProps {
  title: string;
  description: string;
  progress: number;
  goal: number;
  xpReward: number;
  icon?: string;
  isCompleted?: boolean;
}

export function DailyChallengeCard({
  title,
  description,
  progress,
  goal,
  xpReward,
  icon = 'flag',
  isCompleted = false,
}: DailyChallengeCardProps) {
  return (
    <View style={[styles.container, isCompleted && styles.completed]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, isCompleted && styles.iconCompleted]}>
          <Ionicons
            name={isCompleted ? 'checkmark-circle' : (icon as any)}
            size={24}
            color={isCompleted ? colors.success : colors.secondary}
          />
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <View style={styles.xpBadge}>
          <Text style={styles.xpText}>+{xpReward}</Text>
          <Ionicons name="star" size={12} color={colors.xpGold} />
        </View>
      </View>
      <View style={styles.progressSection}>
        <ProgressBar
          progress={progress / goal}
          color={isCompleted ? colors.success : colors.secondary}
          height={8}
        />
        <Text style={styles.progressText}>
          {Math.min(progress, goal)}/{goal}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  completed: {
    borderColor: colors.success,
    borderWidth: 1,
    backgroundColor: '#F0FFF4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  iconCompleted: {
    backgroundColor: '#E8F8F0',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  description: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FFF9E6',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  xpText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    color: '#B8860B',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
    minWidth: 30,
  },
});

export default DailyChallengeCard;
