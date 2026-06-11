import i18n, { t } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { useTranslation } from 'react-i18next'
import type { TranslationKeys } from './interface'
import enTranslation from './locales/en/translation.json'
import esTranslation from './locales/es/translation.json'
import ptTranslation from './locales/pt/translation.json'

const resources = {
  pt: { translation: ptTranslation },
  en: { translation: enTranslation },
  es: { translation: esTranslation },
}

const initialLanguage =
  typeof window !== 'undefined'
    ? window.localStorage.getItem('sabemi-language') || 'pt'
    : 'pt'

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n

export function getTranslate(
  key: TranslationKeys | (string & {}),
  params?: Record<string, string | number>,
) {
  return t(key as string, params)
}

export const getTranslatedMessage = getTranslate

export function useTranslatedMessage() {
  const { t: reactTranslate } = useTranslation()

  return (
    key: TranslationKeys | (string & {}),
    params?: Record<string, string | number>,
  ) => reactTranslate(key as string, params)
}
