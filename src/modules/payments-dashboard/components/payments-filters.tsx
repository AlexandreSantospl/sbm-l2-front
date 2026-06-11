import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Select } from '@/shared/components/ui/select'
import { Filter } from 'lucide-react'
import { useEffect, useState } from 'react'

interface PaymentsFiltersProps {
  contractId?: string
  status?: string
  statusOptions: string[]
  onApply: (filters: { contractId?: string; status?: string }) => void
  onClear: () => void
  onRefresh: () => void
}

export function PaymentsFilters({
  contractId,
  status,
  statusOptions,
  onApply,
  onClear,
  onRefresh,
}: PaymentsFiltersProps) {
  const translate = useTranslatedMessage()
  const [isOpen, setIsOpen] = useState(false)
  const [draftContractId, setDraftContractId] = useState(contractId ?? '')
  const [draftStatus, setDraftStatus] = useState(status ?? '')

  const activeFilters = [
    contractId ? `${translate('dashboard.contractId')}: ${contractId}` : null,
    status ? `${translate('dashboard.status')}: ${status}` : null,
  ].filter(Boolean)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <>
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-foreground text-sm font-semibold sm:text-base">
            {translate('dashboard.tableTitle')}
          </h3>
          <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
            {activeFilters.length > 0
              ? activeFilters.join(' • ')
              : translate('dashboard.filtersEmpty')}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => {
              setDraftContractId(contractId ?? '')
              setDraftStatus(status ?? '')
              setIsOpen(true)
            }}
          >
            <Filter className="mr-2 h-4 w-4" />
            {translate('dashboard.filtersOpen')}
          </Button>
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={onRefresh}
          >
            {translate('dashboard.refresh')}
          </Button>
        </div>
      </div>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="border-border bg-card w-full max-w-xl rounded-2xl border p-5 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5">
              <h4 className="text-foreground text-base font-semibold sm:text-lg">
                {translate('dashboard.filtersTitle')}
              </h4>
              <p className="text-muted-foreground text-xs sm:text-sm">
                {translate('dashboard.filtersSubtitle')}
              </p>
            </div>

            <div className="grid gap-4">
              <div className="space-y-2">
                <label className="text-foreground text-sm font-medium">
                  {translate('dashboard.contractId')}
                </label>
                <Input
                  className="bg-background"
                  value={draftContractId}
                  onChange={(event) => setDraftContractId(event.target.value)}
                  placeholder={translate('dashboard.contractId')}
                />
              </div>

              <div className="space-y-2">
                <label className="text-foreground text-sm font-medium">
                  {translate('dashboard.status')}
                </label>
                <Select
                  className="bg-background"
                  value={draftStatus}
                  onChange={(event) => setDraftStatus(event.target.value)}
                >
                  <option value="">{translate('dashboard.allStatuses')}</option>
                  {statusOptions.filter(Boolean).map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setDraftContractId('')
                  setDraftStatus('')
                  onClear()
                  setIsOpen(false)
                }}
              >
                {translate('dashboard.clear')}
              </Button>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                {translate('dashboard.cancel')}
              </Button>
              <Button
                onClick={() => {
                  onApply({
                    contractId: draftContractId || undefined,
                    status: draftStatus || undefined,
                  })
                  setIsOpen(false)
                }}
              >
                {translate('dashboard.applyFilters')}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
