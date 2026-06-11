import { PaymentsDashboardPage } from '@/modules/payments-dashboard/pages/payments-dashboard-page'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

const schema = z.object({
  contractId: z.string().optional(),
  status: z.string().optional(),
  modal: z.enum(['import', 'simulator']).optional(),
})

export const Route = createFileRoute('/_private/dashboard/')({
  component: PaymentsDashboardPage,
  validateSearch: schema,
})
