import { Platform } from 'react-native';

export const REVENUECAT_CONFIG = {
  apiKey: Platform.select({
    ios: 'YOUR_REVENUECAT_IOS_API_KEY',
    android: 'YOUR_REVENUECAT_ANDROID_API_KEY',
    default: '',
  }) as string,
};

export const PRODUCT_IDS = {
  MONTHLY: 'moneyquest_pro_monthly',
  YEARLY: 'moneyquest_pro_yearly',
};

export const ENTITLEMENTS = {
  PRO: 'pro',
};

export const SUBSCRIPTION_PLANS = {
  monthly: {
    id: PRODUCT_IDS.MONTHLY,
    title: 'Havi',
    titleEn: 'Monthly',
    price: '2 990 Ft',
    priceEn: '$4.99',
    period: 'month',
    features: ['noAds', 'allLessons', 'aiPersonalized'],
  },
  yearly: {
    id: PRODUCT_IDS.YEARLY,
    title: 'Éves',
    titleEn: 'Yearly',
    price: '23 990 Ft',
    priceEn: '$39.99',
    period: 'year',
    savings: '33%',
    features: ['noAds', 'allLessons', 'aiPersonalized', 'offlineAccess', 'prioritySupport', 'exclusiveContent'],
    recommended: true,
  },
};

export const PREMIUM_FEATURES = [
  { id: 'noAds', icon: 'close-circle', labelKey: 'subscription.features.noAds' },
  { id: 'allLessons', icon: 'book', labelKey: 'subscription.features.allLessons' },
  { id: 'aiPersonalized', icon: 'sparkles', labelKey: 'subscription.features.aiPersonalized' },
  { id: 'offlineAccess', icon: 'cloud-download', labelKey: 'subscription.features.offlineAccess' },
  { id: 'prioritySupport', icon: 'headset', labelKey: 'subscription.features.prioritySupport' },
  { id: 'exclusiveContent', icon: 'diamond', labelKey: 'subscription.features.exclusiveContent' },
];
