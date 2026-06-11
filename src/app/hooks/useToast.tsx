import { getTranslate } from '@/core/lib/i18n/i18n'
import type { TranslationKeys } from '@/core/lib/i18n/interface'
import { CustomToast } from '@/shared/components/ui/sonner'
import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react'
import { toast as sonnerToast } from 'sonner'

interface ToastOptions {
  description?: TranslationKeys | (string & {})
  duration?: number
}

export const showToast = (
  type: 'success' | 'error' | 'warning',
  title: TranslationKeys,
  options?: ToastOptions,
) => {
  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-700" />,
    error: <XCircle className="h-5 w-5 text-red-700" />,
    warning: <AlertCircle className="h-5 w-5 text-amber-700" />,
  }

  return sonnerToast.custom(
    (id) => (
      <CustomToast
        id={id}
        variant={type}
        title={getTranslate(title)}
        description={
          options?.description ? getTranslate(options.description) : undefined
        }
        icon={icons[type]}
      />
    ),
    {
      duration: options?.duration ?? 3000,
    },
  )
}
