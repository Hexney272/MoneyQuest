import { Platform } from 'react-native';

// AdMob Test IDs - Replace with production IDs before release
export const AD_UNIT_IDS = {
  banner: Platform.select({
    ios: 'ca-app-pub-3940256099942544/2934735716', // iOS test
    android: 'ca-app-pub-3940256099942544/6300978111', // Android test
    default: '',
  }),
  interstitial: Platform.select({
    ios: 'ca-app-pub-3940256099942544/4411468910',
    android: 'ca-app-pub-3940256099942544/1033173712',
    default: '',
  }),
  rewarded: Platform.select({
    ios: 'ca-app-pub-3940256099942544/1712485313',
    android: 'ca-app-pub-3940256099942544/5224354917',
    default: '',
  }),
};

export const AD_RULES = {
  interstitialCooldownSeconds: 120, // 2 minutes between interstitials
  maxInterstitialsPerSession: 5,
  showAfterLessonsCompleted: 2, // Show after every 2 lessons
  rewardedBonusXP: 25, // XP bonus for watching rewarded ad
  bannerRefreshSeconds: 30,
};

let lastInterstitialTime = 0;
let interstitialCount = 0;

export function shouldShowAds(isPremium: boolean): boolean {
  return !isPremium;
}

export function canShowInterstitial(): boolean {
  const now = Date.now() / 1000;
  const cooldownPassed = now - lastInterstitialTime >= AD_RULES.interstitialCooldownSeconds;
  const underLimit = interstitialCount < AD_RULES.maxInterstitialsPerSession;
  return cooldownPassed && underLimit;
}

export function recordInterstitialShown() {
  lastInterstitialTime = Date.now() / 1000;
  interstitialCount++;
}

export function resetAdSession() {
  lastInterstitialTime = 0;
  interstitialCount = 0;
}
