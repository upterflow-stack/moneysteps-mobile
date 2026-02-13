import i18n from '../i18n';

export function useAppLanguage() {
  const setLanguage = (languageCode: 'pt' | 'en') => i18n.changeLanguage(languageCode);

  return {
    currentLanguage: i18n.language,
    setLanguage
  };
}
