/**
 * Animation source registry
 * Maps animation names to their JSON file sources
 */
export const ANIMATION_SOURCES = {
  rocketLaunch: require('../../assets/animations/rocket-launch.json'),
  trophyCelebration: require('../../assets/animations/trophy-celebration.json'),
  streakFire: require('../../assets/animations/streak-fire.json'),
  levelUp: require('../../assets/animations/level-up.json'),
  coinSpin: require('../../assets/animations/coin-spin.json'),
} as const;

export type AnimationName = keyof typeof ANIMATION_SOURCES;

export function getAnimationSource(name: AnimationName) {
  return ANIMATION_SOURCES[name];
}
