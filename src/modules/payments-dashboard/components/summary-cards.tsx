import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import type { PaymentSummary } from '../types/payment'

interface SummaryCardsProps {
  summary: PaymentSummary
}

const cards = [
  { key: 'cardTotal', field: 'totalEventos' },
  { key: 'cardProcessed', field: 'totalProcessados' },
  { key: 'cardErrors', field: 'totalComErro' },
  { key: 'cardContracts', field: 'contratosUnicos' },
  { key: 'cardActive', field: 'operacoesAtivas' },
] as const

export function SummaryCards({ summary }: SummaryCardsProps) {
  const translate = useTranslatedMessage()

  return (
    <section className="border-border bg-card rounded-xl border p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-foreground text-xs font-semibold tracking-[0.12em] uppercase">
          {translate('dashboard.summaryTitle')}
        </h3>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.key}
            className="border-border bg-background rounded-lg border px-3 py-2.5"
          >
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              {translate(`dashboard.${card.key}`)}
            </p>
            <p className="text-foreground mt-1.5 text-lg font-semibold sm:text-xl">
              {summary[card.field]}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
