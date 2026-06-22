import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { borderRadius, spacing, shadows } from '../theme/spacing';

type CardVariant = 'default' | 'elevated' | 'outlined' | 'colored';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  style?: ViewStyle;
  color?: string;
}

export function Card({
  children,
  variant = 'default',
  onPress,
  style,
  color = colors.primarySoft,
}: CardProps) {
  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case 'default':
        return {
          backgroundColor: colors.cardBackground,
          ...shadows.sm,
        };
      case 'elevated':
        return {
          backgroundColor: colors.cardBackground,
          ...shadows.md,
        };
      case 'outlined':
        return {
          backgroundColor: colors.cardBackground,
          borderWidth: 1.5,
          borderColor: colors.border,
        };
      case 'colored':
        return {
          backgroundColor: color,
        };
    }
  };

  const content = (
    <View style={[styles.container, getVariantStyles(), style]}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
});

export default Card;
