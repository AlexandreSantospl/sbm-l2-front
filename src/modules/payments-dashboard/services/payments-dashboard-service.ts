import { apiClient } from '@/core/api/apiClient'
import type {
  PaymentDashboardItem,
  PaymentImportResult,
  PaymentSummary,
  PaymentWebhookForm,
} from '../types/payment'

type DashboardResponse = {
  items: PaymentDashboardItem[]
}

type SummaryResponse = PaymentSummary

export const paymentsDashboardService = {
  async list(params: { contractId?: string; status?: string; limit?: number }) {
    const response = await apiClient.get<DashboardResponse>(
      '/dashboard/pagamentos',
      {
        params,
      },
    )

    return response.data.items
  },

  async sendWebhook(payload: PaymentWebhookForm) {
    return apiClient.post(
      '/webhooks/pagamento',
      {
        id_transacao: payload.transactionId,
        id_contrato: payload.contractId,
        valor: Number(payload.value),
        data_pagamento: payload.paymentDate,
        status: payload.status,
      },
      {
        headers: {
          'X-Api-Key': payload.apiKey,
        },
      },
    )
  },

  async getSummary() {
    const response = await apiClient.get<SummaryResponse>('/dashboard/resumo')
    return response.data
  },

  async importFile(file: File, apiKey: string) {
    const formData = new FormData()
    formData.append('file', file)

    const response = await apiClient.post<PaymentImportResult>(
      '/webhooks/pagamento/import',
      formData,
      {
        headers: {
          'X-Api-Key': apiKey,
        },
      },
    )

    return response.data
  },
}
