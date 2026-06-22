import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';

interface StreakCounterProps {
  days: number;
  size?: 'small' | 'medium' | 'large';
}

export function StreakCounter({ days, size = 'medium' }: StreakCounterProps) {
  const iconSize = size === 'small' ? 14 : size === 'medium' ? 18 : 24;
  const fontSize = size === 'small' ? fontSizes.sm : size === 'medium' ? fontSizes.md : fontSizes.xl;

  return (
    <View style={styles.container}>
      <Ionicons name="flame" size={iconSize} color={colors.streakOrange} />
      <Text style={[styles.text, { fontSize }]}>{days}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  text: {
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
});

export default StreakCounter;
