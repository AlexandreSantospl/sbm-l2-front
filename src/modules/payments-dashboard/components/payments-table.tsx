import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { formatCurrency, formatDateTime } from '@/core/lib/utils'
import { Badge } from '@/shared/components/ui/badge'
import {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table'
import type { PaymentDashboardItem } from '../types/payment'

function mapStatusToVariant(status: string) {
  const normalized = status.toUpperCase()

  if (normalized === 'SUCESSO' || normalized === 'PROCESSED') {
    return 'success' as const
  }

  if (normalized === 'ERRO' || normalized === 'ERROR') {
    return 'destructive' as const
  }

  if (normalized === 'VALIDATIONERROR' || normalized === 'INVALID') {
    return 'destructive' as const
  }

  return 'warning' as const
}

interface PaymentsTableProps {
  payments: PaymentDashboardItem[]
}

export function PaymentsTable({ payments }: PaymentsTableProps) {
  const translate = useTranslatedMessage()

  return (
    <div className="border-border bg-background min-h-0 flex-1 overflow-hidden rounded-xl border">
      <div className="h-full overflow-auto">
        <table className="w-full min-w-[880px] text-xs sm:text-sm">
          <TableHeader className="bg-muted">
            <TableRow>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.transactionId')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.contractId')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.value')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.paymentDate')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.status')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.processing')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.validationError')}
              </TableHead>
              <TableHead className="bg-muted sticky top-0 z-10">
                {translate('dashboard.receivedAt')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-muted-foreground text-center"
                >
                  {translate('dashboard.empty')}
                </TableCell>
              </TableRow>
            ) : (
              payments.map((payment) => (
                <TableRow
                  key={payment.rawEventId}
                  className={
                    payment.validationError ? 'bg-destructive/10' : 'bg-card'
                  }
                >
                  <TableCell className="text-foreground font-medium">
                    {payment.transactionId}
                  </TableCell>
                  <TableCell>{payment.contractId}</TableCell>
                  <TableCell>{formatCurrency(payment.value)}</TableCell>
                  <TableCell>{formatDateTime(payment.paymentDate)}</TableCell>
                  <TableCell>
                    <Badge variant={mapStatusToVariant(payment.status)}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={mapStatusToVariant(payment.processingStatus)}
                    >
                      {payment.processingStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-destructive max-w-[18rem] whitespace-normal">
                    {payment.validationError ?? '-'}
                  </TableCell>
                  <TableCell>{formatDateTime(payment.receivedAt)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </table>
      </div>
    </div>
  )
}
