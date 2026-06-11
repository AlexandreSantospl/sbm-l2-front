import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/core/lib/utils'

const badgeVariants = cva(
  'inline-flex w-fit items-center rounded-md px-2.5 py-1 text-xs font-semibold',
  {
    variants: {
      variant: {
        default: 'bg-slate-100 text-slate-800',
        success: 'bg-emerald-100 text-emerald-800',
        warning: 'bg-amber-100 text-amber-800',
        destructive: 'bg-red-100 text-red-800',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge }
