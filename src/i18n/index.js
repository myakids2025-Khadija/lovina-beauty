import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import fr from './fr.json';
import ar from './ar.json';
import en from './en.json';

const savedLanguage = localStorage.getItem('lovina-lang') || 'fr';

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    ar: { translation: ar },
    en: { translation: en },
  },
  lng: savedLanguage,
  fallbackLng: 'fr',
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

// Update document direction and lang attribute when language changes
const updateDocumentDirection = (lng) => {
  const dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', lng);
};

// Set initial direction
updateDocumentDirection(savedLanguage);

// Listen for language changes
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lovina-lang', lng);
  updateDocumentDirection(lng);
});

export default i18n;
