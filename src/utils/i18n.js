import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Récupération de la langue préférée si disponible
const savedLanguage = typeof window !== 'undefined' ? localStorage.getItem('preferredLanguage') : null;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'fr',
    lng: savedLanguage || undefined,
    detection: {
      order: ['localStorage', 'navigator'],
    },
    interpolation: { escapeValue: false },
    resources: {
      en: {
        translation: require('../../public/locales/en.json')
      },
      fr: {
        translation: require('../../public/locales/fr.json')
      }
    }
  });

export default i18n;