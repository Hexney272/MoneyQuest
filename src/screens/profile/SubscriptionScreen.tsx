import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, shadows } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { Button, Badge } from '../../components';

type Plan = 'monthly' | 'yearly';

const FEATURES = [
  { icon: 'close-circle', key: 'noAds' },
  { icon: 'book', key: 'allLessons' },
  { icon: 'sparkles', key: 'aiPersonalized' },
  { icon: 'cloud-download', key: 'offlineAccess' },
  { icon: 'headset', key: 'prioritySupport' },
  { icon: 'diamond', key: 'exclusiveContent' },
];

export default function SubscriptionScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const [selectedPlan, setSelectedPlan] = useState<Plan>('yearly');

  const handleSubscribe = () => {
    // RevenueCat purchase flow
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="diamond" size={48} color={colors.accent} />
          </View>
          <Text style={styles.title}>{t('subscription.title')}</Text>
          <Text style={styles.subtitle}>{t('subscription.subtitle')}</Text>
        </View>

        {/* Features List */}
        <View style={styles.featuresList}>
          {FEATURES.map((feature) => (
            <View key={feature.key} style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={22} color={colors.success} />
              <Text style={styles.featureText}>
                {t(`subscription.features.${feature.key}`)}
              </Text>
            </View>
          ))}
        </View>

        {/* Plan Selection */}
        <View style={styles.plansContainer}>
          {/* Yearly Plan */}
          <TouchableOpacity
            onPress={() => setSelectedPlan('yearly')}
            style={[styles.planCard, selectedPlan === 'yearly' && styles.planCardSelected]}
          >
            <View style={styles.planRadio}>
              {selectedPlan === 'yearly' && <View style={styles.planRadioInner} />}
            </View>
            <View style={styles.planInfo}>
              <View style={styles.planTitleRow}>
                <Text style={styles.planTitle}>{t('subscription.yearly.title')}</Text>
                <Badge label={t('subscription.yearly.savings')} variant="success" size="small" />
              </View>
              <Text style={styles.planPrice}>{t('subscription.yearly.price')}</Text>
            </View>
          </TouchableOpacity>

          {/* Monthly Plan */}
          <TouchableOpacity
            onPress={() => setSelectedPlan('monthly')}
            style={[styles.planCard, selectedPlan === 'monthly' && styles.planCardSelected]}
          >
            <View style={styles.planRadio}>
              {selectedPlan === 'monthly' && <View style={styles.planRadioInner} />}
            </View>
            <View style={styles.planInfo}>
              <Text style={styles.planTitle}>{t('subscription.monthly.title')}</Text>
              <Text style={styles.planPrice}>{t('subscription.monthly.price')}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Subscribe Button */}
        <Button
          title={t('subscription.subscribe')}
          onPress={handleSubscribe}
          variant="primary"
        />

        {/* Restore & Terms */}
        <TouchableOpacity style={styles.restoreButton}>
          <Text style={styles.restoreText}>{t('subscription.restore')}</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>{t('subscription.terms')}</Text>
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
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  backButton: {
    marginBottom: spacing.lg,
    padding: spacing.xs,
    alignSelf: 'flex-start',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  featuresList: {
    marginBottom: spacing.xxl,
    gap: spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureText: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    fontWeight: fontWeights.medium,
  },
  plansContainer: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
    gap: spacing.md,
  },
  planCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  planRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  planInfo: {
    flex: 1,
  },
  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  planTitle: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  planPrice: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    marginTop: 2,
  },
  restoreButton: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  restoreText: {
    fontSize: fontSizes.md,
    color: colors.primary,
    fontWeight: fontWeights.medium,
  },
  terms: {
    fontSize: fontSizes.xs,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.lg,
    lineHeight: 18,
  },
});
