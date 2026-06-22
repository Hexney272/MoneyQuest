import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import LottieView from 'lottie-react-native';
import { AnimationName, getAnimationSource } from './sources';

interface LottieAnimationProps {
  name: AnimationName;
  autoPlay?: boolean;
  loop?: boolean;
  speed?: number;
  style?: ViewStyle;
  size?: number;
  onAnimationFinish?: () => void;
}

export function LottieAnimation({
  name,
  autoPlay = true,
  loop = true,
  speed = 1,
  style,
  size = 150,
  onAnimationFinish,
}: LottieAnimationProps) {
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    if (autoPlay && animationRef.current) {
      animationRef.current.play();
    }
  }, [autoPlay]);

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <LottieView
        ref={animationRef}
        source={getAnimationSource(name)}
        autoPlay={autoPlay}
        loop={loop}
        speed={speed}
        style={styles.animation}
        onAnimationFinish={onAnimationFinish}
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

export default LottieAnimation;
