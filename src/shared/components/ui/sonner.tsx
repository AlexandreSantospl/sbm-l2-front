import { cva } from 'class-variance-authority'
import { X } from 'lucide-react'
import { toast as sonnerToast } from 'sonner'
import { cn } from '@/core/lib/utils'

interface CustomToastProps {
  id: string | number
  variant?: 'success' | 'error' | 'warning'
  title: string
  description?: string
  icon?: React.ReactNode
}

const toastVariants = cva(
  'group/toast flex min-h-20 min-w-[340px] items-start gap-3 rounded-md border px-4 py-3',
  {
    variants: {
      variant: {
        success: 'border-emerald-300 bg-emerald-50',
        error: 'border-red-300 bg-red-50',
        warning: 'border-amber-300 bg-amber-50',
      },
    },
    defaultVariants: {
      variant: 'success',
    },
  },
)

export function CustomToast({
  id,
  variant = 'success',
  title,
  description,
  icon,
}: CustomToastProps) {
  return (
    <div className={cn(toastVariants({ variant }))}>
      {icon}
      <div className="flex flex-1 flex-col gap-0.5">
        <p className="text-sm font-bold text-slate-900">{title}</p>
        {description ? <p className="text-sm text-slate-600">{description}</p> : null}
      </div>

      <button
        onClick={() => sonnerToast.dismiss(id)}
        className="cursor-pointer text-slate-500 hover:text-slate-900"
        aria-label="Fechar"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
