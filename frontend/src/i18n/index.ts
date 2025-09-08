import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

// Import language resources
import de from './locales/de.json';
import en from './locales/en.json';

const resources = {
  de: {
    translation: de,
  },
  en: {
    translation: en,
  },
} as const;

i18n
  // Detects user language
  .use(LanguageDetector)
  // Pass the i18n instance to react-i18next
  .use(initReactI18next)
  // Initialize i18next
  .init({
    resources,

    // Language to use if translations in user language are not available
    fallbackLng: 'de',

    // Default namespace
    defaultNS: 'translation',

    // Debug mode
    debug: import.meta.env.DEV,

    // Options for language detector
    detection: {
      // Cache user language
      caches: ['localStorage', 'sessionStorage'],

      // Optional htmlTag with lang attribute
      htmlTag: document.documentElement,

      // Check order and from where user language should be detected
      order: ['localStorage', 'sessionStorage', 'navigator', 'htmlTag'],
    },

    interpolation: {
      // React already does escaping
      escapeValue: false,
    },

    // Disable suspicious pluralization warnings
    missingKeyHandler: (lng, _ns, key) => {
      if (import.meta.env.DEV) {
        console.warn(`Missing translation key: ${key} for language: ${lng}`);
      }
    },
  });

export default i18n;
