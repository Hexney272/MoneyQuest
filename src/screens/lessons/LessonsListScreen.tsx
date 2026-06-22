import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { LessonCard } from '../../components';
import { useGameStore, useAuthStore } from '../../store';

interface Category {
  id: string;
  titleKey: string;
  icon: string;
  color: string;
}

const CATEGORIES: Category[] = [
  { id: 'all', titleKey: 'Összes', icon: 'grid', color: colors.textSecondary },
  { id: 'freelancing', titleKey: 'lessons.categories.freelancing.title', icon: 'laptop', color: colors.primary },
  { id: 'ecommerce', titleKey: 'lessons.categories.ecommerce.title', icon: 'cart', color: colors.secondary },
  { id: 'contentCreation', titleKey: 'lessons.categories.contentCreation.title', icon: 'videocam', color: '#E91E63' },
  { id: 'investing', titleKey: 'lessons.categories.investing.title', icon: 'trending-up', color: colors.success },
  { id: 'affiliate', titleKey: 'lessons.categories.affiliate.title', icon: 'link', color: colors.info },
  { id: 'digitalProducts', titleKey: 'lessons.categories.digitalProducts.title', icon: 'cube', color: colors.accent },
];

interface LessonItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  iconColor: string;
  xpReward: number;
  isPremium: boolean;
  isLocked: boolean;
}

const SAMPLE_LESSONS: LessonItem[] = [
  { id: '1', title: 'Freelancing alapok', description: 'Ismerd meg a szabadúszó munka alapjait', category: 'freelancing', icon: 'laptop', iconColor: colors.primary, xpReward: 50, isPremium: false, isLocked: false },
  { id: '2', title: 'Profil optimalizálás', description: 'Készíts vonzó freelancer profilt', category: 'freelancing', icon: 'person-circle', iconColor: colors.primary, xpReward: 40, isPremium: false, isLocked: false },
  { id: '3', title: 'Ügyfelek keresése', description: 'Hogyan találj megbízókat online', category: 'freelancing', icon: 'search', iconColor: colors.primary, xpReward: 60, isPremium: false, isLocked: true },
  { id: '4', title: 'Shopify bolt indítása', description: 'Lépésről lépésre útmutató', category: 'ecommerce', icon: 'storefront', iconColor: colors.secondary, xpReward: 70, isPremium: false, isLocked: false },
  { id: '5', title: 'YouTube csatorna', description: 'Indíts YouTube csatornát a nulláról', category: 'contentCreation', icon: 'logo-youtube', iconColor: '#E91E63', xpReward: 55, isPremium: false, isLocked: false },
  { id: '6', title: 'Részvénybefektetés', description: 'Befektetési alapismeretek kezdőknek', category: 'investing', icon: 'trending-up', iconColor: colors.success, xpReward: 65, isPremium: true, isLocked: false },
  { id: '7', title: 'Affiliate stratégiák', description: 'Haladó affiliate technikák', category: 'affiliate', icon: 'link', iconColor: colors.info, xpReward: 80, isPremium: true, isLocked: false },
  { id: '8', title: 'Online kurzus készítés', description: 'Készíts és adj el online kurzusokat', category: 'digitalProducts', icon: 'school', iconColor: colors.accent, xpReward: 75, isPremium: true, isLocked: true },
];

export default function LessonsListScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const lessonProgress = useGameStore((state) => state.lessonProgress);
  const isPremium = useAuthStore((state) => state.user?.isPremium);

  const filteredLessons = selectedCategory === 'all'
    ? SAMPLE_LESSONS
    : SAMPLE_LESSONS.filter((l) => l.category === selectedCategory);

  const handleLessonPress = (lesson: LessonItem) => {
    navigation.navigate('LessonDetail', {
      lessonId: lesson.id,
      lessonTitle: lesson.title,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{t('lessons.title')}</Text>

      {/* Category Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsContainer}
        style={styles.chipsScroll}
      >
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const label = cat.id === 'all' ? cat.titleKey : t(cat.titleKey);
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              style={[
                styles.chip,
                isSelected && { backgroundColor: colors.primary },
              ]}
            >
              <Ionicons
                name={cat.icon as any}
                size={16}
                color={isSelected ? colors.textWhite : cat.color}
              />
              <Text
                style={[
                  styles.chipText,
                  isSelected && { color: colors.textWhite },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Lessons Path View */}
      <FlatList
        data={filteredLessons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lessonsList}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => (
          <View style={styles.connector}>
            <View style={styles.connectorLine} />
          </View>
        )}
        renderItem={({ item }) => {
          const progress = lessonProgress[item.id];
          return (
            <LessonCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              iconColor={item.iconColor}
              xpReward={item.xpReward}
              isPremium={item.isPremium}
              isLocked={item.isLocked && !isPremium}
              isCompleted={progress?.completed}
              progress={progress ? progress.currentStep / progress.totalSteps : 0}
              onPress={() => handleLessonPress(item)}
            />
          );
        }}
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
  chipsScroll: {
    maxHeight: 52,
  },
  chipsContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.textPrimary,
  },
  lessonsList: {
    padding: spacing.lg,
  },
  connector: {
    alignItems: 'center',
    height: 24,
    justifyContent: 'center',
  },
  connectorLine: {
    width: 2,
    height: '100%',
    backgroundColor: colors.border,
  },
});
