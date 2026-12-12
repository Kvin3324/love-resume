export type SupportedLanguage = 'fr' | 'en';

const ENGLISH_HOME = '/en/';

const isEnglishPath = (pathname: string): boolean =>
  pathname === '/en' || pathname.startsWith(ENGLISH_HOME);

/** L'URL prime (lien partagé, résultat Google), puis la préférence enregistrée. */
export const resolveLanguage = (pathname: string, stored: string | null): SupportedLanguage =>
  isEnglishPath(pathname) || stored === 'en' ? 'en' : 'fr';

/** Les URL de campagne (/tiktok, /insta, /yt) ne changent pas avec la langue. */
export const pathForLanguage = (pathname: string, language: SupportedLanguage): string => {
  if (language === 'en') return pathname === '/' ? ENGLISH_HOME : pathname;
  return isEnglishPath(pathname) ? '/' : pathname;
};
