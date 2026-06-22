import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { borderRadius, spacing } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';
import { useAuthStore } from '../store';

interface AdBannerProps {
  size?: 'banner' | 'mediumRectangle';
}

export function AdBanner({ size = 'banner' }: AdBannerProps) {
  const user = useAuthStore((state) => state.user);

  // Don't show ads for premium users
  if (user?.isPremium) return null;

  const height = size === 'banner' ? 60 : 250;

  return (
    <View style={[styles.container, { height }]}>
      <Ionicons name="megaphone-outline" size={20} color={colors.textLight} />
      <Text style={styles.text}>Hirdetés</Text>
      <Text style={styles.subtext}>Előfizess a PRO-ra a reklámmentes élményért</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    marginVertical: spacing.sm,
  },
  text: {
    fontSize: fontSizes.sm,
    color: colors.textLight,
    fontWeight: fontWeights.medium,
    marginTop: spacing.xs,
  },
  subtext: {
    fontSize: fontSizes.xs,
    color: colors.textLight,
    marginTop: 2,
  },
});

export default AdBanner;
