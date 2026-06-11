import { useEffect } from 'react'
import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { Button } from '@/shared/components/ui/button'
import { Select } from '@/shared/components/ui/select'

interface AppSettingsModalProps {
  language: string
  theme: 'light' | 'dark'
  onClose: () => void
  onLanguageChange: (language: string) => void
  onThemeChange: (theme: 'light' | 'dark') => void
}

export function AppSettingsModal({
  language,
  theme,
  onClose,
  onLanguageChange,
  onThemeChange,
}: AppSettingsModalProps) {
  const translate = useTranslatedMessage()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {translate('settings.title')}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {translate('settings.description')}
            </p>
          </div>

          <Button
            variant="outline"
            className="shrink-0 text-foreground"
            onClick={onClose}
          >
            {translate('common.close')}
          </Button>
        </div>

        <div className="space-y-5 p-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              {translate('settings.language')}
            </label>
            <Select
              className="bg-background"
              value={language}
              onChange={(event) => onLanguageChange(event.target.value)}
            >
              <option value="pt">PT-BR</option>
              <option value="en">EN</option>
              <option value="es">ES</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              {translate('settings.theme')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                className="justify-center"
                onClick={() => onThemeChange('light')}
              >
                {translate('settings.light')}
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                className="justify-center"
                onClick={() => onThemeChange('dark')}
              >
                {translate('settings.dark')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
