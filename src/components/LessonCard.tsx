import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { borderRadius, spacing, shadows } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';
import { ProgressBar } from './ProgressBar';
import { Badge } from './Badge';

interface LessonCardProps {
  title: string;
  description: string;
  icon: string;
  iconColor?: string;
  progress?: number;
  xpReward: number;
  isLocked?: boolean;
  isPremium?: boolean;
  isCompleted?: boolean;
  onPress?: () => void;
}

export function LessonCard({
  title,
  description,
  icon,
  iconColor = colors.primary,
  progress = 0,
  xpReward,
  isLocked = false,
  isPremium = false,
  isCompleted = false,
  onPress,
}: LessonCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLocked}
      activeOpacity={0.7}
      style={[styles.container, isLocked && styles.locked]}
    >
      <View style={[styles.iconCircle, { backgroundColor: `${iconColor}20` }]}>
        <Ionicons
          name={icon as any}
          size={28}
          color={isLocked ? colors.textLight : iconColor}
        />
        {isLocked && (
          <View style={styles.lockOverlay}>
            <Ionicons name="lock-closed" size={14} color={colors.textLight} />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, isLocked && styles.lockedText]} numberOfLines={1}>
            {title}
          </Text>
          <View style={styles.badges}>
            {isPremium && <Badge label="PRO" variant="level" size="small" />}
            {isCompleted && <Badge label="✓" variant="success" size="small" />}
          </View>
        </View>
        <Text style={[styles.description, isLocked && styles.lockedText]} numberOfLines={2}>
          {description}
        </Text>

        {progress > 0 && !isCompleted && (
          <View style={styles.progressContainer}>
            <ProgressBar progress={progress} height={6} color={iconColor} />
          </View>
        )}

        <View style={styles.footer}>
          <View style={styles.xpBadge}>
            <Ionicons name="star" size={12} color={colors.xpGold} />
            <Text style={styles.xpText}>+{xpReward} XP</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
    gap: spacing.md,
  },
  locked: {
    opacity: 0.6,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockOverlay: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  title: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  description: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  lockedText: {
    color: colors.textLight,
  },
  progressContainer: {
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  xpText: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.xpGold,
  },
});

export default LessonCard;
