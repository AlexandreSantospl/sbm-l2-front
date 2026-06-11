import { useEffect, type ReactNode } from 'react'
import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { Button } from '@/shared/components/ui/button'

interface DashboardRouteModalProps {
  title: string
  description: string
  onClose: () => void
  children: ReactNode
}

export function DashboardRouteModal({
  title,
  description,
  onClose,
  children,
}: DashboardRouteModalProps) {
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
        className="w-full max-w-5xl rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>

          <Button
            variant="outline"
            className="shrink-0 text-foreground"
            onClick={onClose}
          >
            {translate('common.close')}
          </Button>
        </div>

        <div className="max-h-[calc(100vh-12rem)] overflow-y-auto p-6">
          {children}
        </div>
      </div>
    </div>
  )
}
