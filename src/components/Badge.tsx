import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { borderRadius, spacing } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'xp' | 'streak' | 'level';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'small' | 'medium';
}

const VARIANT_COLORS: Record<BadgeVariant, { bg: string; text: string }> = {
  default: { bg: colors.primarySoft, text: colors.primary },
  success: { bg: '#E8F8F0', text: colors.success },
  warning: { bg: '#FFF4E0', text: colors.warning },
  error: { bg: '#FDE8E8', text: colors.error },
  xp: { bg: '#FFF9E6', text: '#B8860B' },
  streak: { bg: '#FFF0EB', text: colors.streakOrange },
  level: { bg: colors.accentSoft, text: colors.accent },
};

export function Badge({ label, variant = 'default', size = 'medium' }: BadgeProps) {
  const variantColor = VARIANT_COLORS[variant];
  const isSmall = size === 'small';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: variantColor.bg,
          paddingVertical: isSmall ? 2 : spacing.xs,
          paddingHorizontal: isSmall ? spacing.sm : spacing.md,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: variantColor.text,
            fontSize: isSmall ? fontSizes.xs : fontSizes.sm,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: fontWeights.bold,
  },
});

export default Badge;
