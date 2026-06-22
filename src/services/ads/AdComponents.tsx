import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';
import { AD_UNIT_IDS } from './config';
import { useAuthStore } from '../../store';
import { spacing } from '../../theme/spacing';

interface BannerAdComponentProps {
  size?: BannerAdSize;
}

export function BannerAdComponent({ size = BannerAdSize.ANCHORED_ADAPTIVE_BANNER }: BannerAdComponentProps) {
  const isPremium = useAuthStore((state) => state.user?.isPremium);

  if (isPremium || !AD_UNIT_IDS.banner) return null;

  return (
    <View style={styles.bannerContainer}>
      <BannerAd
        unitId={AD_UNIT_IDS.banner}
        size={size}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
      />
    </View>
  );
}

interface InlineBannerAdProps {
  size?: BannerAdSize;
}

export function InlineBannerAd({ size = BannerAdSize.MEDIUM_RECTANGLE }: InlineBannerAdProps) {
  const isPremium = useAuthStore((state) => state.user?.isPremium);

  if (isPremium || !AD_UNIT_IDS.banner) return null;

  return (
    <View style={styles.inlineBannerContainer}>
      <BannerAd
        unitId={AD_UNIT_IDS.banner}
        size={size}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  inlineBannerContainer: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
});
