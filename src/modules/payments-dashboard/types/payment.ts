export type PaymentDashboardItem = {
  rawEventId: string
  transactionId: string
  contractId: string
  value: number
  paymentDate: string
  status: string
  receivedAt: string
  processingStatus: string
  validationError: string | null
  rawPayload: string
}

export type PaymentWebhookForm = {
  transactionId: string
  contractId: string
  value: string
  paymentDate: string
  status: string
  apiKey: string
}

export type ProcessingOperation = {
  operationId: string
  operationName: string
  description: string
  progress: number
  isProcessing: boolean
  isError: boolean
  errorMessage: string
  transactionId: string
  operationType: 'single' | 'batch'
  completedOperations: number
  totalOperations: number
}

export type PaymentSummary = {
  totalEventos: number
  totalProcessados: number
  totalComErro: number
  contratosUnicos: number
  operacoesAtivas: number
  ultimaRecepcaoWebhook: string | null
}

export type DashboardModal = 'import' | 'simulator'

export type PaymentImportResult = {
  total: number
  queued: number
  duplicates: number
  validationErrors: number
}
