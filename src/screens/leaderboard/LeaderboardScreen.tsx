import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, shadows } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { Card } from '../../components';
import { useAuthStore, useGameStore } from '../../store';

interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  level: number;
  avatar?: string;
}

const SAMPLE_DATA: LeaderboardEntry[] = [
  { id: '1', name: 'Anna K.', xp: 12500, level: 15 },
  { id: '2', name: 'Béla T.', xp: 10200, level: 13 },
  { id: '3', name: 'Csaba M.', xp: 8900, level: 11 },
  { id: '4', name: 'Dóra P.', xp: 7600, level: 10 },
  { id: '5', name: 'Erik L.', xp: 6400, level: 9 },
  { id: '6', name: 'Fanni R.', xp: 5100, level: 8 },
  { id: '7', name: 'Gábor S.', xp: 4300, level: 7 },
  { id: '8', name: 'Hanna V.', xp: 3800, level: 6 },
  { id: '9', name: 'István N.', xp: 2900, level: 5 },
  { id: '10', name: 'Júlia F.', xp: 2100, level: 4 },
];

export default function LeaderboardScreen() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'weekly' | 'allTime'>('weekly');
  const user = useAuthStore((state) => state.user);
  const totalXP = useGameStore((state) => state.totalXP);
  const currentLevel = useGameStore((state) => state.currentLevel);

  const getPodiumColor = (rank: number) => {
    switch (rank) {
      case 1: return colors.badgeGold;
      case 2: return colors.badgeSilver;
      case 3: return colors.badgeBronze;
      default: return colors.textLight;
    }
  };

  const topThree = SAMPLE_DATA.slice(0, 3);
  const rest = SAMPLE_DATA.slice(3);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{t('leaderboard.title')}</Text>

      {/* Tab Switcher */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setActiveTab('weekly')}
          style={[styles.tab, activeTab === 'weekly' && styles.activeTab]}
        >
          <Text style={[styles.tabText, activeTab === 'weekly' && styles.activeTabText]}>
            {t('leaderboard.weekly')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('allTime')}
          style={[styles.tab, activeTab === 'allTime' && styles.activeTab]}
        >
          <Text style={[styles.tabText, activeTab === 'allTime' && styles.activeTabText]}>
            {t('leaderboard.allTime')}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ListHeaderComponent={
          <>
            {/* Top 3 Podium */}
            <View style={styles.podium}>
              {/* 2nd place */}
              <View style={[styles.podiumItem, styles.podiumSecond]}>
                <View style={[styles.podiumAvatar, { borderColor: getPodiumColor(2) }]}>
                  <Text style={styles.podiumInitial}>{topThree[1]?.name[0]}</Text>
                </View>
                <Text style={styles.podiumName} numberOfLines={1}>{topThree[1]?.name}</Text>
                <Text style={styles.podiumXP}>{topThree[1]?.xp.toLocaleString()} XP</Text>
                <View style={[styles.podiumBar, { height: 60, backgroundColor: colors.badgeSilver }]}>
                  <Text style={styles.podiumRank}>2</Text>
                </View>
              </View>

              {/* 1st place */}
              <View style={[styles.podiumItem, styles.podiumFirst]}>
                <Ionicons name="crown" size={24} color={colors.badgeGold} style={styles.crown} />
                <View style={[styles.podiumAvatar, styles.podiumAvatarFirst, { borderColor: getPodiumColor(1) }]}>
                  <Text style={[styles.podiumInitial, styles.podiumInitialFirst]}>{topThree[0]?.name[0]}</Text>
                </View>
                <Text style={styles.podiumName} numberOfLines={1}>{topThree[0]?.name}</Text>
                <Text style={styles.podiumXP}>{topThree[0]?.xp.toLocaleString()} XP</Text>
                <View style={[styles.podiumBar, { height: 80, backgroundColor: colors.badgeGold }]}>
                  <Text style={styles.podiumRank}>1</Text>
                </View>
              </View>

              {/* 3rd place */}
              <View style={[styles.podiumItem, styles.podiumThird]}>
                <View style={[styles.podiumAvatar, { borderColor: getPodiumColor(3) }]}>
                  <Text style={styles.podiumInitial}>{topThree[2]?.name[0]}</Text>
                </View>
                <Text style={styles.podiumName} numberOfLines={1}>{topThree[2]?.name}</Text>
                <Text style={styles.podiumXP}>{topThree[2]?.xp.toLocaleString()} XP</Text>
                <View style={[styles.podiumBar, { height: 44, backgroundColor: colors.badgeBronze }]}>
                  <Text style={styles.podiumRank}>3</Text>
                </View>
              </View>
            </View>
          </>
        }
        data={rest}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <View style={styles.listItem}>
            <Text style={styles.rank}>#{index + 4}</Text>
            <View style={styles.listAvatar}>
              <Text style={styles.listAvatarText}>{item.name[0]}</Text>
            </View>
            <View style={styles.listInfo}>
              <Text style={styles.listName}>{item.name}</Text>
              <Text style={styles.listLevel}>Szint {item.level}</Text>
            </View>
            <Text style={styles.listXP}>{item.xp.toLocaleString()} XP</Text>
          </View>
        )}
        ListFooterComponent={
          /* Your Rank Card */
          <Card variant="colored" color={colors.primarySoft} style={styles.yourRankCard}>
            <View style={styles.yourRankContent}>
              <Text style={styles.yourRankLabel}>{t('leaderboard.yourRank')}</Text>
              <View style={styles.yourRankRow}>
                <Text style={styles.yourRankPosition}>#42</Text>
                <View style={styles.yourRankInfo}>
                  <Text style={styles.yourRankName}>{user?.name || 'Te'}</Text>
                  <Text style={styles.yourRankXP}>{totalXP.toLocaleString()} XP · Szint {currentLevel}</Text>
                </View>
              </View>
            </View>
          </Card>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.full,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.full,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.textWhite,
    fontWeight: fontWeights.bold,
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  podiumItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  podiumFirst: {},
  podiumSecond: { marginTop: spacing.xl },
  podiumThird: { marginTop: spacing.xxl },
  crown: {
    marginBottom: spacing.xs,
  },
  podiumAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
  },
  podiumAvatarFirst: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  podiumInitial: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  podiumInitialFirst: {
    fontSize: fontSizes.xl,
  },
  podiumName: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.textPrimary,
    maxWidth: 80,
  },
  podiumXP: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
  },
  podiumBar: {
    width: '80%',
    borderTopLeftRadius: borderRadius.sm,
    borderTopRightRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  podiumRank: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.extraBold,
    color: colors.textWhite,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  rank: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textSecondary,
    width: 30,
  },
  listAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listAvatarText: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.primary,
  },
  listInfo: {
    flex: 1,
  },
  listName: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.medium,
    color: colors.textPrimary,
  },
  listLevel: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
  },
  listXP: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
    color: colors.textSecondary,
  },
  yourRankCard: {
    marginTop: spacing.xl,
  },
  yourRankContent: {
    gap: spacing.sm,
  },
  yourRankLabel: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.primary,
  },
  yourRankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  yourRankPosition: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.extraBold,
    color: colors.primary,
  },
  yourRankInfo: {
    flex: 1,
  },
  yourRankName: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  yourRankXP: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
});
