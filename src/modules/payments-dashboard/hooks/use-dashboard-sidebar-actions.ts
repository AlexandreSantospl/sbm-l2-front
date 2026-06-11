import { RouteNavigate } from '@/core/constants/routes'
import { useLocation, useNavigate } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { paymentsDashboardService } from '../services/payments-dashboard-service'
import type { DashboardModal } from '../types/payment'

const sidebarRefreshInterval = 300_000

type DashboardSearchState = {
  contractId?: string
  status?: string
  modal?: DashboardModal
}

export function useDashboardSidebarActions() {
  const navigate = useNavigate()
  const location = useLocation()

  const summaryQuery = useQuery({
    queryKey: ['payments-dashboard-summary'],
    queryFn: paymentsDashboardService.getSummary,
    refetchInterval: sidebarRefreshInterval,
  })

  const currentSearch =
    location.pathname === RouteNavigate.Dashboard
      ? ((location.search as DashboardSearchState | undefined) ?? {})
      : {}

  const openModal = (modal: DashboardModal) => {
    void navigate({
      to: RouteNavigate.Dashboard,
      search: {
        contractId: currentSearch.contractId,
        status: currentSearch.status,
        modal,
      },
    })
  }

  return {
    openImportModal: () => openModal('import'),
    openSimulatorModal: () => openModal('simulator'),
    latestWebhookReceivedAt: summaryQuery.data?.ultimaRecepcaoWebhook ?? null,
  }
}
