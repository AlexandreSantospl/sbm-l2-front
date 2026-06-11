import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Select } from '@/shared/components/ui/select'
import type { PaymentWebhookForm } from '../types/payment'

interface WebhookSimulatorFormProps {
  form: PaymentWebhookForm
  setForm: React.Dispatch<React.SetStateAction<PaymentWebhookForm>>
  onSubmit: () => void
  loading: boolean
}

export function WebhookSimulatorForm({
  form,
  setForm,
  onSubmit,
  loading,
}: WebhookSimulatorFormProps) {
  const translate = useTranslatedMessage()

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-foreground">
          {translate('dashboard.simulatorTitle')}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {translate('dashboard.simulatorDescription')}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {translate('dashboard.transactionId')}
          </label>
          <Input
            className="bg-background"
            value={form.transactionId}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, transactionId: event.target.value }))
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {translate('dashboard.contractId')}
          </label>
          <Input
            className="bg-background"
            value={form.contractId}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, contractId: event.target.value }))
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {translate('dashboard.value')}
          </label>
          <Input
            className="bg-background"
            type="number"
            min="0"
            step="0.01"
            value={form.value}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, value: event.target.value }))
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {translate('dashboard.paymentDate')}
          </label>
          <Input
            className="bg-background"
            type="datetime-local"
            value={form.paymentDate}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, paymentDate: event.target.value }))
            }
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {translate('dashboard.status')}
          </label>
          <Select
            className="bg-background"
            value={form.status}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, status: event.target.value }))
            }
          >
            <option value="SUCESSO">SUCESSO</option>
            <option value="ERRO">ERRO</option>
            <option value="PENDENTE">PENDENTE</option>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {translate('dashboard.signature')}
          </label>
          <Input
            className="bg-background"
            value={form.apiKey}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, apiKey: event.target.value }))
            }
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button loading={loading} onClick={onSubmit}>
          {translate('dashboard.submit')}
        </Button>
      </div>
    </section>
  )
}
