import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import hu from './locales/hu';
import en from './locales/en';

const resources = {
  hu: { translation: hu },
  en: { translation: en },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'hu',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: 'v4',
});

export default i18n;
