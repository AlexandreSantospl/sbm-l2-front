import { useEffect, useState } from 'react'
import i18n from '@/core/lib/i18n/i18n'

export type ThemeMode = 'light' | 'dark'

export function useAppSettings() {
  const [theme, setTheme] = useState<ThemeMode>('light')
  const [language, setLanguage] = useState(i18n.language || 'pt')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('sabemi-theme')
    const storedLanguage = window.localStorage.getItem('sabemi-language')
    const nextTheme = storedTheme === 'dark' ? 'dark' : 'light'
    const nextLanguage = storedLanguage || i18n.language || 'pt'

    setTheme(nextTheme)
    setLanguage(nextLanguage)
    document.documentElement.dataset.theme = nextTheme
    void i18n.changeLanguage(nextLanguage)
  }, [])

  const applyTheme = (nextTheme: ThemeMode) => {
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('sabemi-theme', nextTheme)
  }

  const applyLanguage = async (nextLanguage: string) => {
    setLanguage(nextLanguage)
    window.localStorage.setItem('sabemi-language', nextLanguage)
    await i18n.changeLanguage(nextLanguage)
  }

  return {
    theme,
    language,
    isSettingsOpen,
    openSettings: () => setIsSettingsOpen(true),
    closeSettings: () => setIsSettingsOpen(false),
    applyTheme,
    applyLanguage,
  }
}
