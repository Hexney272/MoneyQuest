import {
  InterstitialAd,
  RewardedAd,
  AdEventType,
  RewardedAdEventType,
} from 'react-native-google-mobile-ads';
import { AD_UNIT_IDS, canShowInterstitial, recordInterstitialShown, AD_RULES } from './config';

class AdService {
  private interstitialAd: InterstitialAd | null = null;
  private rewardedAd: RewardedAd | null = null;
  private isInterstitialReady = false;
  private isRewardedReady = false;

  initialize() {
    this.loadInterstitial();
    this.loadRewarded();
  }

  // Interstitial Ads
  loadInterstitial() {
    if (!AD_UNIT_IDS.interstitial) return;

    this.interstitialAd = InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial);

    this.interstitialAd.addAdEventListener(AdEventType.LOADED, () => {
      this.isInterstitialReady = true;
    });

    this.interstitialAd.addAdEventListener(AdEventType.CLOSED, () => {
      this.isInterstitialReady = false;
      this.loadInterstitial(); // Preload next ad
    });

    this.interstitialAd.addAdEventListener(AdEventType.ERROR, () => {
      this.isInterstitialReady = false;
      // Retry after delay
      setTimeout(() => this.loadInterstitial(), 30000);
    });

    this.interstitialAd.load();
  }

  async showInterstitial(): Promise<boolean> {
    if (!this.isInterstitialReady || !this.interstitialAd) return false;
    if (!canShowInterstitial()) return false;

    try {
      await this.interstitialAd.show();
      recordInterstitialShown();
      return true;
    } catch {
      return false;
    }
  }

  // Rewarded Ads
  loadRewarded() {
    if (!AD_UNIT_IDS.rewarded) return;

    this.rewardedAd = RewardedAd.createForAdRequest(AD_UNIT_IDS.rewarded);

    this.rewardedAd.addAdEventListener(RewardedAdEventType.LOADED, () => {
      this.isRewardedReady = true;
    });

    this.rewardedAd.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
      // Reward will be handled by the callback
    });

    this.rewardedAd.addAdEventListener(AdEventType.CLOSED, () => {
      this.isRewardedReady = false;
      this.loadRewarded(); // Preload next ad
    });

    this.rewardedAd.addAdEventListener(AdEventType.ERROR, () => {
      this.isRewardedReady = false;
      setTimeout(() => this.loadRewarded(), 30000);
    });

    this.rewardedAd.load();
  }

  async showRewarded(onRewarded: (amount: number) => void): Promise<boolean> {
    if (!this.isRewardedReady || !this.rewardedAd) return false;

    try {
      // Set up reward listener
      const unsubscribe = this.rewardedAd.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        () => {
          onRewarded(AD_RULES.rewardedBonusXP);
          unsubscribe();
        }
      );

      await this.rewardedAd.show();
      return true;
    } catch {
      return false;
    }
  }

  isInterstitialAvailable(): boolean {
    return this.isInterstitialReady && canShowInterstitial();
  }

  isRewardedAvailable(): boolean {
    return this.isRewardedReady;
  }

  cleanup() {
    this.interstitialAd = null;
    this.rewardedAd = null;
    this.isInterstitialReady = false;
    this.isRewardedReady = false;
  }
}

export const adService = new AdService();
