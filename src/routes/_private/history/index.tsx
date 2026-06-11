import { PaymentsHistoryPage } from '@/modules/payments-history/pages/payments-history-page'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_private/history/')({
  component: PaymentsHistoryPage,
})
