import { ImportRouteModal } from '../components/import-route-modal'
import { PaymentsFilters } from '../components/payments-filters'
import { PaymentsTable } from '../components/payments-table'
import { SimulatorRouteModal } from '../components/simulator-route-modal'
import { SummaryCards } from '../components/summary-cards'
import { usePaymentsDashboard } from '../hooks/use-payments-dashboard'

export function PaymentsDashboardPage() {
  const {
    payments,
    summary,
    filters,
    statusOptions,
    setFilters,
    clearFilters,
    form,
    setForm,
    submitWebhook,
    isSubmitting,
    refresh,
    selectedImportFile,
    setSelectedImportFile,
    importApiKey,
    setImportApiKey,
    submitImport,
    importResult,
    isImporting,
    modal,
    closeModal,
  } = usePaymentsDashboard()

  return (
    <>
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-hidden">
        <SummaryCards summary={summary} />

        <section className="border-border bg-card flex min-h-0 flex-1 flex-col rounded-2xl border p-4 sm:p-5">
          <div className="mb-4 shrink-0">
            <PaymentsFilters
              contractId={filters.contractId}
              status={filters.status}
              statusOptions={statusOptions}
              onApply={setFilters}
              onClear={clearFilters}
              onRefresh={() => {
                refresh()
              }}
            />
          </div>

          <PaymentsTable payments={payments} />
        </section>
      </div>

      {modal === 'simulator' ? (
        <SimulatorRouteModal
          form={form}
          setForm={setForm}
          onSubmit={() => void submitWebhook()}
          loading={isSubmitting}
          onClose={closeModal}
        />
      ) : null}

      {modal === 'import' ? (
        <ImportRouteModal
          apiKey={importApiKey}
          setApiKey={setImportApiKey}
          selectedFile={selectedImportFile}
          setSelectedFile={setSelectedImportFile}
          onSubmit={submitImport}
          loading={isImporting}
          result={importResult}
          onClose={closeModal}
        />
      ) : null}
    </>
  )
}
