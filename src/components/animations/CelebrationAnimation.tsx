import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';
import { getAnimationSource } from './sources';

const { width, height } = Dimensions.get('window');

interface CelebrationAnimationProps {
  visible: boolean;
  onFinish?: () => void;
  type?: 'trophy' | 'levelUp' | 'coin';
}

export function CelebrationAnimation({
  visible,
  onFinish,
  type = 'trophy',
}: CelebrationAnimationProps) {
  if (!visible) return null;

  const sourceMap = {
    trophy: 'trophyCelebration' as const,
    levelUp: 'levelUp' as const,
    coin: 'coinSpin' as const,
  };

  return (
    <View style={styles.container} pointerEvents="none">
      <LottieView
        source={getAnimationSource(sourceMap[type])}
        autoPlay
        loop={false}
        speed={1}
        style={styles.animation}
        onAnimationFinish={onFinish}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animation: {
    width: width,
    height: height,
  },
});

export default CelebrationAnimation;
