import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { DashboardRouteModal } from './dashboard-route-modal'
import { WebhookImportForm } from './webhook-import-form'
import type { PaymentImportResult } from '../types/payment'

interface ImportRouteModalProps {
  apiKey: string
  setApiKey: React.Dispatch<React.SetStateAction<string>>
  selectedFile: File | null
  setSelectedFile: React.Dispatch<React.SetStateAction<File | null>>
  onSubmit: () => Promise<PaymentImportResult>
  loading: boolean
  result?: PaymentImportResult
  onClose: () => void
}

export function ImportRouteModal(props: ImportRouteModalProps) {
  const translate = useTranslatedMessage()

  return (
    <DashboardRouteModal
      title={translate('import.title')}
      description={translate('import.description')}
      onClose={props.onClose}
    >
      <WebhookImportForm
        apiKey={props.apiKey}
        setApiKey={props.setApiKey}
        selectedFile={props.selectedFile}
        setSelectedFile={props.setSelectedFile}
        onSubmit={props.onSubmit}
        loading={props.loading}
        result={props.result}
      />
    </DashboardRouteModal>
  )
}
