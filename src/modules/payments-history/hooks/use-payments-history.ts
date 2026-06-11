import { paymentsDashboardService } from '@/modules/payments-dashboard/services/payments-dashboard-service'
import { useQuery } from '@tanstack/react-query'

const historyRefreshInterval = 300_000

export function usePaymentsHistory() {
  const paymentsQuery = useQuery({
    queryKey: ['payments-history'],
    queryFn: () => paymentsDashboardService.list({ limit: 500 }),
    refetchInterval: historyRefreshInterval,
  })

  return {
    payments: paymentsQuery.data ?? [],
    isLoading: paymentsQuery.isLoading,
  }
}
