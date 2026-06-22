import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { colors } from '../theme/colors';
import { borderRadius, spacing } from '../theme/spacing';
import { fontSizes, fontWeights } from '../theme/typography';
import { Button } from './Button';

interface PremiumGateProps {
  onUpgrade: () => void;
  feature?: string;
}

export function PremiumGate({ onUpgrade, feature }: PremiumGateProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="diamond" size={40} color={colors.accent} />
      </View>
      <Text style={styles.title}>PRO tartalom</Text>
      <Text style={styles.description}>
        {feature
          ? `A "${feature}" funkció csak PRO előfizetőknek érhető el.`
          : 'Ez a tartalom csak PRO előfizetőknek érhető el.'}
      </Text>
      <Button
        title={t('subscription.subscribe')}
        onPress={onUpgrade}
        variant="primary"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.accentSoft,
    borderRadius: borderRadius.xl,
    padding: spacing.xxl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.accent,
    borderStyle: 'dashed',
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    color: colors.accent,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
});

export default PremiumGate;
