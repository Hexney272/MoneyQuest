import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing, shadows } from '../../theme/spacing';
import { fontSizes, fontWeights } from '../../theme/typography';
import { Button, ProgressBar, Card } from '../../components';
import { useGameStore } from '../../store';

type StepType = 'text' | 'tip' | 'example' | 'quiz';

interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface LessonStep {
  id: string;
  type: StepType;
  title?: string;
  content: string;
  options?: QuizOption[];
}

const SAMPLE_STEPS: LessonStep[] = [
  {
    id: '1',
    type: 'text',
    title: 'Mi a freelancing?',
    content: 'A freelancing egy olyan munkavégzési forma, ahol független vállalkozóként dolgozol, nem egy fix munkáltatónak. Saját magad választod meg a projektjeidet, az óradíjadat és a munkaidődet.',
  },
  {
    id: '2',
    type: 'tip',
    title: 'Profi tipp',
    content: 'Kezdéshez válassz egy szűk területet (niche-t), amiben igazán jó vagy. Jobb kevés dologban kiválónak lenni, mint sok mindenhez csak kicsit érteni.',
  },
  {
    id: '3',
    type: 'example',
    title: 'Valós példa',
    content: 'Péter 2022-ben kezdett el webfejlesztéssel freelancelni. Az első hónapban 3 kisebb projektet vállalt alacsony áron. 6 hónap múlva már havi 500.000 Ft-ot keresett rendszeres ügyfelekkel.',
  },
  {
    id: '4',
    type: 'quiz',
    title: 'Kvíz',
    content: 'Mi a legfontosabb első lépés a freelancing elkezdéséhez?',
    options: [
      { id: 'a', text: 'Minél több platformon regisztrálni', isCorrect: false },
      { id: 'b', text: 'Egy szűk szakterületet választani', isCorrect: true },
      { id: 'c', text: 'Azonnal magas árakat kérni', isCorrect: false },
      { id: 'd', text: 'Céget alapítani', isCorrect: false },
    ],
  },
];

export default function LessonDetailScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { lessonId, lessonTitle } = route.params;
  const { updateLessonProgress } = useGameStore();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const steps = SAMPLE_STEPS;
  const currentStep = steps[currentStepIndex];
  const progress = (currentStepIndex + 1) / steps.length;
  const isLastStep = currentStepIndex === steps.length - 1;

  const handleNext = () => {
    if (currentStep.type === 'quiz' && !showFeedback) {
      setShowFeedback(true);
      return;
    }

    if (isLastStep) {
      const xpEarned = 50;
      navigation.replace('LessonComplete', { lessonId, xpEarned });
      return;
    }

    setCurrentStepIndex(currentStepIndex + 1);
    setSelectedAnswer(null);
    setShowFeedback(false);
    updateLessonProgress(lessonId, currentStepIndex + 1, steps.length);
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      navigation.goBack();
    }
  };

  const getStepIcon = (type: StepType) => {
    switch (type) {
      case 'text': return 'document-text';
      case 'tip': return 'bulb';
      case 'example': return 'code-slash';
      case 'quiz': return 'help-circle';
    }
  };

  const getStepColor = (type: StepType) => {
    switch (type) {
      case 'text': return colors.primary;
      case 'tip': return colors.secondary;
      case 'example': return colors.info;
      case 'quiz': return colors.accent;
    }
  };

  const isAnswerCorrect = selectedAnswer
    ? currentStep.options?.find((o) => o.id === selectedAnswer)?.isCorrect
    : false;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <ProgressBar progress={progress} color={colors.primary} height={8} />
        </View>
        <Text style={styles.stepCount}>
          {currentStepIndex + 1}/{steps.length}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Step Type Badge */}
        <View style={[styles.typeBadge, { backgroundColor: `${getStepColor(currentStep.type)}15` }]}>
          <Ionicons name={getStepIcon(currentStep.type) as any} size={16} color={getStepColor(currentStep.type)} />
          <Text style={[styles.typeBadgeText, { color: getStepColor(currentStep.type) }]}>
            {currentStep.type === 'text' ? 'Tananyag' :
             currentStep.type === 'tip' ? 'Tipp' :
             currentStep.type === 'example' ? 'Példa' : 'Kvíz'}
          </Text>
        </View>

        {/* Step Title */}
        {currentStep.title && (
          <Text style={styles.stepTitle}>{currentStep.title}</Text>
        )}

        {/* Step Content */}
        <Text style={styles.stepContent}>{currentStep.content}</Text>

        {/* Quiz Options */}
        {currentStep.type === 'quiz' && currentStep.options && (
          <View style={styles.quizOptions}>
            {currentStep.options.map((option) => {
              const isSelected = selectedAnswer === option.id;
              const showCorrect = showFeedback && option.isCorrect;
              const showIncorrect = showFeedback && isSelected && !option.isCorrect;

              return (
                <TouchableOpacity
                  key={option.id}
                  onPress={() => !showFeedback && setSelectedAnswer(option.id)}
                  style={[
                    styles.quizOption,
                    isSelected && !showFeedback && styles.quizOptionSelected,
                    showCorrect && styles.quizOptionCorrect,
                    showIncorrect && styles.quizOptionIncorrect,
                  ]}
                >
                  <View style={[
                    styles.optionRadio,
                    isSelected && styles.optionRadioSelected,
                    showCorrect && styles.optionRadioCorrect,
                    showIncorrect && styles.optionRadioIncorrect,
                  ]}>
                    {(isSelected || showCorrect) && (
                      <Ionicons
                        name={showCorrect ? 'checkmark' : showIncorrect ? 'close' : 'ellipse'}
                        size={14}
                        color={colors.textWhite}
                      />
                    )}
                  </View>
                  <Text style={styles.optionText}>{option.text}</Text>
                </TouchableOpacity>
              );
            })}

            {showFeedback && (
              <View style={[styles.feedbackCard, isAnswerCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect]}>
                <Ionicons
                  name={isAnswerCorrect ? 'checkmark-circle' : 'close-circle'}
                  size={24}
                  color={isAnswerCorrect ? colors.success : colors.error}
                />
                <Text style={styles.feedbackText}>
                  {isAnswerCorrect ? t('lessons.quiz.correct') : t('lessons.quiz.incorrect')}
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Footer Button */}
      <View style={styles.footer}>
        <Button
          title={
            currentStep.type === 'quiz' && !showFeedback
              ? t('lessons.quiz.checkAnswer')
              : isLastStep
              ? t('lessons.completed')
              : t('lessons.quiz.next')
          }
          onPress={handleNext}
          disabled={currentStep.type === 'quiz' && !selectedAnswer}
          variant={showFeedback && !isAnswerCorrect ? 'secondary' : 'primary'}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  progressContainer: {
    flex: 1,
  },
  stepCount: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    marginBottom: spacing.lg,
  },
  typeBadgeText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
  },
  stepTitle: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.extraBold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  stepContent: {
    fontSize: fontSizes.lg,
    color: colors.textSecondary,
    lineHeight: 28,
    marginBottom: spacing.xl,
  },
  quizOptions: {
    gap: spacing.md,
  },
  quizOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.border,
    gap: spacing.md,
  },
  quizOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  quizOptionCorrect: {
    borderColor: colors.success,
    backgroundColor: '#E8F8F0',
  },
  quizOptionIncorrect: {
    borderColor: colors.error,
    backgroundColor: '#FDE8E8',
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionRadioSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  optionRadioCorrect: {
    borderColor: colors.success,
    backgroundColor: colors.success,
  },
  optionRadioIncorrect: {
    borderColor: colors.error,
    backgroundColor: colors.error,
  },
  optionText: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    flex: 1,
  },
  feedbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginTop: spacing.sm,
  },
  feedbackCorrect: {
    backgroundColor: '#E8F8F0',
  },
  feedbackIncorrect: {
    backgroundColor: '#FDE8E8',
  },
  feedbackText: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
