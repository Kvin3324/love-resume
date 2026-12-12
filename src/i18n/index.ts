import i18next from 'i18next';
import fr from './locales/fr.json';
import en from './locales/en.json';
import { findGuideExample } from '../content/examples';
import { pathForLanguage, resolveLanguage, type SupportedLanguage } from './routing';

export type { SupportedLanguage };
export const SUPPORTED_LANGUAGES: readonly SupportedLanguage[] = ['fr', 'en'];

const LANGUAGE_STORAGE_KEY = 'loveresume:language';

const getStoredLanguage = (): string | null => {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
};

const getInitialLanguage = (): SupportedLanguage => {
  if (typeof window === 'undefined') return 'fr';

  const { pathname, search } = window.location;
  const example = findGuideExample(new URLSearchParams(search).get('example'));
  return example?.language ?? resolveLanguage(pathname, getStoredLanguage());
};

export const persistLanguage = (language: SupportedLanguage): void => {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    return;
  }
};

/** Aligne la page (langue, titre, URL) sur la langue, sans recharger ni toucher au brouillon. */
const syncDocument = (language: SupportedLanguage): void => {
  document.documentElement.lang = language;
  document.title = i18next.t('meta.title');

  const { pathname, search, hash } = window.location;
  const path = pathForLanguage(pathname, language);
  if (path !== pathname) window.history.replaceState(window.history.state, '', path + search + hash);
};

const initialLanguage = getInitialLanguage();

i18next.init({
  lng: initialLanguage,
  fallbackLng: 'fr',
  resources: {
    fr: { translation: fr },
    en: { translation: en }
  },
  interpolation: { escapeValue: false }
});

if (typeof document !== 'undefined') {
  syncDocument(initialLanguage);
  i18next.on('languageChanged', (language) => syncDocument(language as SupportedLanguage));
}

export { i18next };
