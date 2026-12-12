/** URL publique de l'app, utilisée dans le CV exporté pour créer le sien. */
export const APP_URL = 'https://loveresume.fr/';

/** Même URL, en version lisible (affichée dans le PDF). */
export const APP_DOMAIN = 'loveresume.fr';

/** Accueil de l'app dans la langue donnée. */
export const homeUrl = (language: string): string =>
  language === 'en' ? `${APP_URL}en/` : APP_URL;
