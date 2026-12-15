import { useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { detectBrowserLanguage } from '../utils/languageDetection';

// El idioma guardado manda. Si no hay ninguno (primera visita), se usa el idioma del navegador.
export const useLanguageDetection = () => {
  const [language, setLanguage] = useLocalStorage('portfolio-language', null);

  useEffect(() => {
    if (!language) {
      setLanguage(detectBrowserLanguage());
    }
  }, [language, setLanguage]);

  const currentLanguage = language || detectBrowserLanguage();

  // Mantiene <html lang> sincronizado para lectores de pantalla y buscadores.
  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  const toggleLanguage = useCallback(() => {
    setLanguage(currentLanguage === 'es' ? 'en' : 'es');
  }, [currentLanguage, setLanguage]);

  return { language: currentLanguage, toggleLanguage, isLanguageLoading: false };
};
