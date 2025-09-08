import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Extended translation hook with additional utilities
 */
export const useI18n = () => {
  const { t, i18n } = useTranslation();

  const currentLanguage = useMemo(() => i18n.language, [i18n.language]);
  const isGerman = useMemo(
    () => currentLanguage.startsWith('de'),
    [currentLanguage]
  );
  const isEnglish = useMemo(
    () => currentLanguage.startsWith('en'),
    [currentLanguage]
  );

  // Helper for translating with fallbacks
  const tSafe = (key: string, fallback?: string) => {
    const translation = t(key);
    return translation === key ? fallback || key : translation;
  };

  // Helper for translating with interpolation
  const tInterpolate = (
    key: string,
    values: Record<string, string | number>,
    fallback?: string
  ) => {
    const translation = t(key, values);
    return translation === key ? fallback || key : translation;
  };

  // Helper for pluralization
  const tPlural = (key: string, count: number, fallback?: string) => {
    const translation = t(key, { count });
    return translation === key ? fallback || key : translation;
  };

  // Format functions for common data types
  const formatters = useMemo(
    () => ({
      currency: (amount: number, currency = 'EUR') => {
        return new Intl.NumberFormat(currentLanguage, {
          style: 'currency',
          currency,
        }).format(amount);
      },

      date: (date: Date, options?: Intl.DateTimeFormatOptions) => {
        return new Intl.DateTimeFormat(currentLanguage, {
          dateStyle: 'medium',
          ...options,
        }).format(date);
      },

      time: (date: Date, options?: Intl.DateTimeFormatOptions) => {
        return new Intl.DateTimeFormat(currentLanguage, {
          timeStyle: 'short',
          ...options,
        }).format(date);
      },

      dateTime: (date: Date, options?: Intl.DateTimeFormatOptions) => {
        return new Intl.DateTimeFormat(currentLanguage, {
          dateStyle: 'medium',
          timeStyle: 'short',
          ...options,
        }).format(date);
      },

      number: (num: number, options?: Intl.NumberFormatOptions) => {
        return new Intl.NumberFormat(currentLanguage, options).format(num);
      },
    }),
    [currentLanguage]
  );

  return {
    t,
    tSafe,
    tInterpolate,
    tPlural,
    i18n,
    currentLanguage,
    isGerman,
    isEnglish,
    formatters,
  };
};

/**
 * Hook for navigation-specific translations
 */
export const useNavigationTranslations = () => {
  const { t } = useTranslation();

  return useMemo(
    () => ({
      home: t('navigation.home', 'Startseite'),
      products: t('navigation.products', 'Produkte'),
      catering: t('navigation.catering', 'Leckereien'),
      gallery: t('navigation.gallery', 'Galerie'),
      contact: t('navigation.contact', 'Kontakt'),
      cart: t('navigation.cart', 'Warenkorb'),
      impressum: t('navigation.impressum', 'Impressum'),
    }),
    [t]
  );
};
