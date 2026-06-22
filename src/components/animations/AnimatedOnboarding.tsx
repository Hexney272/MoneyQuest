import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import LottieView from 'lottie-react-native';
import { getAnimationSource, AnimationName } from './sources';

interface AnimatedOnboardingProps {
  slideIndex: number;
  style?: ViewStyle;
  size?: number;
}

const SLIDE_ANIMATIONS: AnimationName[] = [
  'rocketLaunch',
  'coinSpin',
  'streakFire',
];

export function AnimatedOnboarding({
  slideIndex,
  style,
  size = 200,
}: AnimatedOnboardingProps) {
  const animationName = SLIDE_ANIMATIONS[slideIndex] || SLIDE_ANIMATIONS[0];

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <LottieView
        source={getAnimationSource(animationName)}
        autoPlay
        loop
        speed={0.8}
        style={styles.animation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  animation: {
    width: '100%',
    height: '100%',
  },
});

export default AnimatedOnboarding;
