import { getTranslate } from '@/core/lib/i18n/i18n'
import { PaymentsTable } from '@/modules/payments-dashboard/components/payments-table'
import { usePaymentsHistory } from '../hooks/use-payments-history'

export function PaymentsHistoryPage() {
  const { payments } = usePaymentsHistory()

  return (
    <div className="flex h-full min-h-0 flex-col gap-4 overflow-hidden">
      <section className="border-border bg-card shrink-0 rounded-2xl border p-4 shadow-sm sm:p-5">
        <h3 className="text-foreground text-lg font-semibold sm:text-xl">
          {getTranslate('history.title')}
        </h3>
        <p className="text-muted-foreground mt-2 max-w-3xl text-xs leading-5 sm:text-sm sm:leading-6">
          {getTranslate('history.description')}
        </p>
      </section>

      <section className="border-border bg-card flex min-h-0 flex-1 flex-col rounded-2xl border p-4 sm:p-5">
        <div className="mb-4 shrink-0">
          <h3 className="text-foreground text-sm font-semibold sm:text-base">
            {getTranslate('dashboard.tableTitle')}
          </h3>
        </div>

        <PaymentsTable payments={payments} />
      </section>
    </div>
  )
}
