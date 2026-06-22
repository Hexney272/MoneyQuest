import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, shadows } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { Card, Badge } from '../../components';
import { useAuthStore, useGameStore } from '../../store';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const { user, logout } = useAuthStore();
  const { totalXP, currentLevel, currentStreak, lessonsCompleted, achievements } = useGameStore();

  const unlockedAchievements = achievements.filter((a) => a.isUnlocked);

  const menuItems = [
    { icon: 'diamond', label: t('profile.subscription'), color: colors.accent, onPress: () => navigation.navigate('Subscription') },
    { icon: 'language', label: t('profile.language'), color: colors.info, onPress: () => {} },
    { icon: 'notifications', label: t('profile.notifications'), color: colors.secondary, onPress: () => {} },
    { icon: 'moon', label: t('profile.darkMode'), color: colors.textSecondary, onPress: () => {} },
    { icon: 'log-out', label: t('profile.logout'), color: colors.error, onPress: logout },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>{t('profile.title')}</Text>

        {/* Avatar & Name */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.name}>{user?.name || 'Felhasználó'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          {user?.isPremium && <Badge label="PRO" variant="level" />}
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="trophy" size={22} color={colors.accent} />
            <Text style={styles.statValue}>{currentLevel}</Text>
            <Text style={styles.statLabel}>{t('profile.stats.level')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="star" size={22} color={colors.xpGold} />
            <Text style={styles.statValue}>{totalXP.toLocaleString()}</Text>
            <Text style={styles.statLabel}>{t('profile.stats.totalXP')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="book" size={22} color={colors.primary} />
            <Text style={styles.statValue}>{lessonsCompleted}</Text>
            <Text style={styles.statLabel}>{t('profile.stats.lessons')}</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={22} color={colors.streakOrange} />
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>{t('profile.stats.streak')}</Text>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('profile.achievements')}</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>{t('profile.viewAll')}</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.achievementsRow}>
            {achievements.slice(0, 6).map((achievement) => (
              <View
                key={achievement.id}
                style={[styles.achievementItem, !achievement.isUnlocked && styles.achievementLocked]}
              >
                <Ionicons
                  name={achievement.icon as any}
                  size={24}
                  color={achievement.isUnlocked ? colors.xpGold : colors.textLight}
                />
                <Text style={[styles.achievementTitle, !achievement.isUnlocked && styles.achievementTitleLocked]} numberOfLines={1}>
                  {achievement.title}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Menu Items */}
        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={[styles.menuLabel, item.icon === 'log-out' && { color: colors.error }]}>
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textLight} />
            </TouchableOpacity>
          ))}
        </View>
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
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  title: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: fontSizes.xxxl,
    fontWeight: fontWeights.bold,
    color: colors.primary,
  },
  name: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  email: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
  },
  achievementsSection: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  viewAll: {
    fontSize: fontSizes.sm,
    color: colors.primary,
    fontWeight: fontWeights.medium,
  },
  achievementsRow: {
    gap: spacing.md,
  },
  achievementItem: {
    width: 72,
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: '#FFF9E6',
  },
  achievementLocked: {
    backgroundColor: colors.backgroundSecondary,
    opacity: 0.6,
  },
  achievementTitle: {
    fontSize: fontSizes.xs,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  achievementTitleLocked: {
    color: colors.textLight,
  },
  menu: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.medium,
    color: colors.textPrimary,
  },
});
