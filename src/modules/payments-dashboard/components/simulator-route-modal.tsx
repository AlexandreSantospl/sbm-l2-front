import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { DashboardRouteModal } from './dashboard-route-modal'
import { WebhookSimulatorForm } from './webhook-simulator-form'
import type { PaymentWebhookForm } from '../types/payment'

interface SimulatorRouteModalProps {
  form: PaymentWebhookForm
  setForm: React.Dispatch<React.SetStateAction<PaymentWebhookForm>>
  onSubmit: () => void
  loading: boolean
  onClose: () => void
}

export function SimulatorRouteModal(props: SimulatorRouteModalProps) {
  const translate = useTranslatedMessage()

  return (
    <DashboardRouteModal
      title={translate('dashboard.simulatorTitle')}
      description={translate('dashboard.simulatorDescription')}
      onClose={props.onClose}
    >
      <WebhookSimulatorForm
        form={props.form}
        setForm={props.setForm}
        onSubmit={props.onSubmit}
        loading={props.loading}
      />
    </DashboardRouteModal>
  )
}
