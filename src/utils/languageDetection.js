import { SUPPORTED_LANGUAGES } from './constants';

// Devuelve 'es' si alguno de los idiomas preferidos del navegador es español; si no, 'en'.
export const detectBrowserLanguage = () => {
  if (typeof navigator === 'undefined') return 'es';
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of preferred) {
    const code = (tag || '').slice(0, 2).toLowerCase();
    if (SUPPORTED_LANGUAGES.includes(code)) return code;
  }
  return 'en';
};
