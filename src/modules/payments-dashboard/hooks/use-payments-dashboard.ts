import { showToast } from '@/app/hooks/useToast'
import { AxiosError } from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getRouteApi, useNavigate } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import { paymentsDashboardService } from '../services/payments-dashboard-service'
import type {
  DashboardModal,
  PaymentImportResult,
  PaymentWebhookForm,
} from '../types/payment'

const routeApi = getRouteApi('/_private/dashboard/')

const defaultForm: PaymentWebhookForm = {
  transactionId: '',
  contractId: '',
  value: '',
  paymentDate: '',
  status: 'SUCESSO',
  apiKey: 'sabemi-dev-key',
}

const dashboardRefreshInterval = 300_000

function notifyImportResult(result: PaymentImportResult) {
  const hasDuplicates = result.duplicates > 0
  const hasValidationErrors = result.validationErrors > 0
  const hasWarnings = hasDuplicates || hasValidationErrors

  if (!hasWarnings) {
    showToast('success', 'import.successTitle', {
      description: 'import.successDescription',
    })
    return
  }

  if (result.queued === 0 && hasDuplicates && hasValidationErrors) {
    showToast('warning', 'import.warningTitle', {
      description: 'import.warningNothingQueuedDescription',
    })
    return
  }

  if (result.queued === 0 && hasDuplicates) {
    showToast('warning', 'import.warningTitle', {
      description: 'import.warningDuplicateOnlyDescription',
    })
    return
  }

  if (result.queued === 0 && hasValidationErrors) {
    showToast('warning', 'import.warningTitle', {
      description: 'import.warningValidationOnlyDescription',
    })
    return
  }

  showToast('warning', 'import.warningTitle', {
    description: 'import.warningPartialDescription',
  })
}

function notifyImportError(error: unknown) {
  if (error instanceof AxiosError && error.response?.status === 507) {
    showToast('warning', 'import.storageLimitTitle', {
      description: 'import.storageLimitDescription',
    })
    return
  }

  showToast('error', 'import.errorTitle', {
    description: 'import.errorDescription',
  })
}

export function usePaymentsDashboard() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const search = routeApi.useSearch()
  const [form, setForm] = useState<PaymentWebhookForm>(defaultForm)
  const [importApiKey, setImportApiKey] = useState(defaultForm.apiKey)
  const [selectedImportFile, setSelectedImportFile] = useState<File | null>(
    null,
  )

  const paymentsQuery = useQuery({
    queryKey: [
      'payments-dashboard',
      search.contractId ?? '',
      search.status ?? '',
    ],
    queryFn: () =>
      paymentsDashboardService.list({
        contractId: search.contractId || undefined,
        status: search.status || undefined,
        limit: 200,
      }),
    refetchInterval: dashboardRefreshInterval,
  })

  const summaryQuery = useQuery({
    queryKey: ['payments-dashboard-summary'],
    queryFn: paymentsDashboardService.getSummary,
    refetchInterval: dashboardRefreshInterval,
  })

  const sendWebhookMutation = useMutation({
    mutationFn: paymentsDashboardService.sendWebhook,
    onSuccess: async () => {
      showToast('success', 'simulator.successTitle', {
        description: 'simulator.successDescription',
      })
      setForm({
        ...defaultForm,
        apiKey: form.apiKey,
      })
      await queryClient.invalidateQueries({ queryKey: ['payments-dashboard'] })
      await queryClient.invalidateQueries({
        queryKey: ['payments-dashboard-summary'],
      })
    },
    onError: () => {
      showToast('error', 'simulator.errorTitle', {
        description: 'simulator.errorDescription',
      })
    },
  })

  const importMutation = useMutation({
    mutationFn: async () => {
      if (!selectedImportFile) {
        throw new Error('missing-file')
      }

      return paymentsDashboardService.importFile(
        selectedImportFile,
        importApiKey,
      )
    },
    onSuccess: async (result: PaymentImportResult) => {
      notifyImportResult(result)
      setSelectedImportFile(null)
      await queryClient.invalidateQueries({ queryKey: ['payments-dashboard'] })
      await queryClient.invalidateQueries({
        queryKey: ['payments-dashboard-summary'],
      })
      return result
    },
    onError: (error) => {
      notifyImportError(error)
    },
  })

  const statusOptions = useMemo(() => ['', 'SUCESSO', 'ERRO', 'PENDENTE'], [])

  useEffect(() => {
    const currentParams = new URLSearchParams(window.location.search)
    const legacyTab = currentParams.get('tab')
    const hasLegacyTab = legacyTab === 'import' || legacyTab === 'simulator'

    if (!hasLegacyTab) {
      return
    }

    currentParams.delete('tab')

    if (!search.modal) {
      currentParams.set('modal', legacyTab)
    }

    const nextSearch = currentParams.toString()
    const nextUrl = nextSearch ? `/dashboard?${nextSearch}` : '/dashboard'

    window.history.replaceState(window.history.state, '', nextUrl)

    if (search.modal) {
      return
    }

    void navigate({
      to: '/dashboard',
      replace: true,
      search: (prev) => ({
        ...prev,
        modal: legacyTab,
      }),
    })
  }, [navigate, search.modal])

  const setFilter = (field: 'contractId' | 'status', value: string) => {
    navigate({
      to: '/dashboard',
      search: (prev) => ({
        ...prev,
        [field]: value || undefined,
      }),
    })
  }

  const setFilters = (filters: { contractId?: string; status?: string }) => {
    navigate({
      to: '/dashboard',
      search: (prev) => ({
        ...prev,
        contractId: filters.contractId || undefined,
        status: filters.status || undefined,
      }),
    })
  }

  const clearFilters = () => {
    navigate({
      to: '/dashboard',
      search: (prev) => ({
        ...prev,
        contractId: undefined,
        status: undefined,
      }),
    })
  }

  const openModal = (modal: DashboardModal) => {
    navigate({
      to: '/dashboard',
      search: (prev) => ({
        ...prev,
        modal,
      }),
    })
  }

  const closeModal = () => {
    navigate({
      to: '/dashboard',
      search: (prev) => ({
        ...prev,
        modal: undefined,
      }),
    })
  }

  const submitWebhook = async () => {
    await sendWebhookMutation.mutateAsync(form)
  }

  const submitImport = async () => {
    return importMutation.mutateAsync()
  }

  return {
    modal: search.modal as DashboardModal | undefined,
    payments: paymentsQuery.data ?? [],
    summary: summaryQuery.data ?? {
      totalEventos: 0,
      totalProcessados: 0,
      totalComErro: 0,
      contratosUnicos: 0,
      operacoesAtivas: 0,
      ultimaRecepcaoWebhook: null,
    },
    isLoading: paymentsQuery.isLoading,
    isRefetching: paymentsQuery.isRefetching,
    filters: search,
    statusOptions,
    form,
    setForm,
    setFilter,
    setFilters,
    clearFilters,
    submitWebhook,
    openModal,
    closeModal,
    selectedImportFile,
    setSelectedImportFile,
    importApiKey,
    setImportApiKey,
    submitImport,
    importResult: importMutation.data,
    refresh: paymentsQuery.refetch,
    isSubmitting: sendWebhookMutation.isPending,
    isImporting: importMutation.isPending,
  }
}
