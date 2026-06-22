import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';

interface XPCounterProps {
  xp: number;
  size?: 'small' | 'medium' | 'large';
}

export function XPCounter({ xp, size = 'medium' }: XPCounterProps) {
  const iconSize = size === 'small' ? 14 : size === 'medium' ? 18 : 24;
  const fontSize = size === 'small' ? fontSizes.sm : size === 'medium' ? fontSizes.md : fontSizes.xl;

  return (
    <View style={styles.container}>
      <Ionicons name="star" size={iconSize} color={colors.xpGold} />
      <Text style={[styles.text, { fontSize }]}>{xp.toLocaleString()}</Text>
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

export default XPCounter;
