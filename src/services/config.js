/**
 * Pembaca konfigurasi runtime dari `public/config.js` (`window.APP_CONFIG`).
 */
const FALLBACK_CONFIG = {
  IS_PREVIEW: true,
  GAS_URL: '',
  APP_NAME: 'Jurnal 7 Kebiasaan',
  APP_SUBTITLE: 'Anak Indonesia Hebat',
  DEFAULT_SCHOOL_NAME: 'SD Negeri Harapan Nusantara',
  MAX_BACKDATE_DAYS: 2,
  STARS_PER_HABIT: 2,
  MAX_PHOTO_KB: 180,
};

export function getAppConfig() {
  const runtime = typeof window !== 'undefined' && window.APP_CONFIG ? window.APP_CONFIG : {};
  const merged = { ...FALLBACK_CONFIG, ...runtime };
  const urlValid =
    typeof merged.GAS_URL === 'string' &&
    merged.GAS_URL.startsWith('https://script.google.com/');
  return {
    ...merged,
    IS_CONNECTED: !merged.IS_PREVIEW && urlValid,
  };
}
