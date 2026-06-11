import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { showToast } from '@/app/hooks/useToast'
import { cn } from '@/core/lib/utils'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Select } from '@/shared/components/ui/select'
import { Download, Paperclip, Upload, Wand2, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import type { PaymentImportResult } from '../types/payment'

function createPseudoRandomGenerator(seed: number) {
  let current = seed >>> 0

  return () => {
    current = (current * 1664525 + 1013904223) >>> 0
    return current / 0x100000000
  }
}

function createFileToken() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replaceAll('-', '').slice(0, 12)
  }

  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

function createSeed() {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    return crypto.getRandomValues(new Uint32Array(1))[0] ?? Date.now()
  }

  return Date.now()
}

interface WebhookImportFormProps {
  apiKey: string
  setApiKey: React.Dispatch<React.SetStateAction<string>>
  selectedFile: File | null
  setSelectedFile: React.Dispatch<React.SetStateAction<File | null>>
  onSubmit: () => Promise<PaymentImportResult>
  loading: boolean
  result?: PaymentImportResult
}

export function WebhookImportForm({
  apiKey,
  setApiKey,
  selectedFile,
  setSelectedFile,
  onSubmit,
  loading,
  result,
}: WebhookImportFormProps) {
  const translate = useTranslatedMessage()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [generatorSize, setGeneratorSize] = useState<
    '1000' | '20000' | '50000' | '200000'
  >('1000')
  const [generatingFile, setGeneratingFile] = useState(false)
  const [isDraggingFile, setIsDraggingFile] = useState(false)

  const selectedFileSizeLabel = selectedFile
    ? `${(selectedFile.size / 1024).toFixed(1)} KB`
    : null

  const generatorOptions = useMemo(
    () => [
      { value: '1000', label: translate('import.generatorOption1000') },
      { value: '20000', label: translate('import.generatorOption20000') },
      { value: '50000', label: translate('import.generatorOption50000') },
      { value: '200000', label: translate('import.generatorOption200000') },
    ],
    [translate],
  )

  const handleGenerateFile = async () => {
    try {
      setGeneratingFile(true)

      const total = Number(generatorSize)
      const now = new Date()
      const baseDate = now.toISOString()
      const fileToken = createFileToken()
      const random = createPseudoRandomGenerator(createSeed())
      const contractPoolSize = Math.max(500, Math.floor(total / 8))

      const lineChunks: string[] = []
      const chunkSize = 5000

      for (let start = 0; start < total; start += chunkSize) {
        const end = Math.min(start + chunkSize, total)
        const chunkLines: string[] = []

        for (let index = start; index < end; index++) {
          const randomSuffix = Math.floor(random() * 0xffffff)
            .toString(36)
            .padStart(5, '0')
          const contractNumber = Math.floor(random() * contractPoolSize) + 1
          const status = random() < 0.14 ? 'ERRO' : 'SUCESSO'
          const value = (50 + random() * 4950).toFixed(2)
          const paymentOffsetInMinutes = Math.floor(random() * 60 * 24 * 45)
          const paymentDate = new Date(
            now.getTime() - paymentOffsetInMinutes * 60_000,
          ).toISOString()

          chunkLines.push(
            JSON.stringify({
              id_transacao: `tx-${fileToken}-${index.toString(36)}-${randomSuffix}`,
              id_contrato: `ct-${fileToken.slice(0, 4)}-${String(contractNumber).padStart(6, '0')}`,
              valor: Number(value),
              data_pagamento: paymentDate,
              status,
              metadata: {
                generated_at: baseDate,
                source: 'sabemi-webhooks-generator',
                batch: generatorSize,
                file_token: fileToken,
              },
            }),
          )
        }

        lineChunks.push(chunkLines.join('\n'))
      }

      const blob = new Blob(lineChunks.flatMap((chunk) => [chunk, '\n']), {
        type: 'application/x-ndjson;charset=utf-8',
      })
      const url = window.URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      const timestamp = now.toISOString().replaceAll(':', '-')

      anchor.href = url
      anchor.download = `sabemi-webhooks-${generatorSize}-${timestamp}.ndjson`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.URL.revokeObjectURL(url)

      showToast('success', 'import.generatorSuccessTitle', {
        description: 'import.generatorSuccessDescription',
      })
    } catch {
      showToast('error', 'import.errorTitle', {
        description: 'import.errorDescription',
      })
    } finally {
      setGeneratingFile(false)
    }
  }

  const handleFileSelection = (file: File | null) => {
    setSelectedFile(file)

    if (!fileInputRef.current) {
      return
    }

    if (!file) {
      fileInputRef.current.value = ''
      return
    }

    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(file)
    fileInputRef.current.files = dataTransfer.files
  }

  return (
    <section className="border-border bg-card rounded-2xl border p-6">
      <div className="grid gap-4">
        <div className="space-y-2">
          <label className="text-foreground text-sm font-medium">
            {translate('dashboard.signature')}
          </label>
          <Input
            className="bg-background"
            value={apiKey}
            onChange={(event) => setApiKey(event.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-foreground text-sm font-medium">
            {translate('import.fileLabel')}
          </label>
          <input
            ref={fileInputRef}
            className="hidden"
            type="file"
            accept=".csv,.json,.jsonl,.ndjson"
            onChange={(event) =>
              handleFileSelection(event.target.files?.[0] ?? null)
            }
          />

          <button
            type="button"
            className={cn(
              'w-full rounded-2xl border border-dashed p-4 text-left transition-colors',
              'bg-background hover:border-primary/50 hover:bg-muted/40',
              'cursor-pointer',
              isDraggingFile
                ? 'border-primary bg-primary/5 ring-primary/20 ring-4'
                : 'border-border',
            )}
            onClick={() => fileInputRef.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault()
              setIsDraggingFile(true)
            }}
            onDragOver={(event) => {
              event.preventDefault()
              event.dataTransfer.dropEffect = 'copy'
              setIsDraggingFile(true)
            }}
            onDragLeave={(event) => {
              event.preventDefault()
              const nextTarget = event.relatedTarget

              if (
                nextTarget instanceof Node &&
                event.currentTarget.contains(nextTarget)
              ) {
                return
              }

              setIsDraggingFile(false)
            }}
            onDrop={(event) => {
              event.preventDefault()
              setIsDraggingFile(false)
              handleFileSelection(event.dataTransfer.files?.[0] ?? null)
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="border-border bg-card rounded-xl border p-2.5">
                  {selectedFile ? (
                    <Paperclip className="text-foreground h-4 w-4" />
                  ) : (
                    <Upload className="text-foreground h-4 w-4" />
                  )}
                </div>

                <div>
                  <p className="text-foreground text-sm font-medium">
                    {selectedFile
                      ? translate('import.fileSelected')
                      : translate('import.fileChoose')}
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {selectedFile?.name ?? translate('import.fileHint')}
                  </p>
                  {selectedFileSizeLabel ? (
                    <p className="text-muted-foreground mt-1 text-xs">
                      {selectedFileSizeLabel}
                    </p>
                  ) : isDraggingFile ? (
                    <p className="text-primary mt-1 text-xs font-medium">
                      {translate('import.fileDropHint')}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={(event) => {
                    event.stopPropagation()
                    fileInputRef.current?.click()
                  }}
                >
                  {translate('import.fileChooseButton')}
                </Button>

                {selectedFile ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={(event) => {
                      event.stopPropagation()
                      handleFileSelection(null)
                    }}
                  >
                    <X className="mr-2 h-4 w-4" />
                    {translate('import.fileRemove')}
                  </Button>
                ) : null}
              </div>
            </div>
          </button>
        </div>

        <div className="border-border bg-background rounded-2xl border p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="border-border bg-card rounded-xl border p-2">
                  <Wand2 className="text-foreground h-4 w-4" />
                </div>
                <h4 className="text-foreground text-sm font-semibold">
                  {translate('import.generatorTitle')}
                </h4>
              </div>
              <p className="text-muted-foreground text-xs">
                {translate('import.generatorDescription')}
              </p>
            </div>

            <div className="grid w-full gap-3 lg:max-w-xl lg:grid-cols-[minmax(0,1fr)_auto]">
              <div className="space-y-2">
                <label className="text-foreground text-sm font-medium">
                  {translate('import.generatorSizeLabel')}
                </label>
                <Select
                  value={generatorSize}
                  onChange={(event) =>
                    setGeneratorSize(
                      event.target.value as
                        | '1000'
                        | '20000'
                        | '50000'
                        | '200000',
                    )
                  }
                  className="bg-card"
                >
                  {generatorOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>

              <Button
                type="button"
                variant="outline"
                className="cursor-pointer lg:self-end"
                loading={generatingFile}
                onClick={() => void handleGenerateFile()}
              >
                <Download className="mr-2 h-4 w-4" />
                {translate('import.generatorSubmit')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {result ? (
        <div className="border-border bg-background mt-5 grid gap-3 rounded-xl border p-4 md:grid-cols-4">
          <ResultItem label={translate('import.total')} value={result.total} />
          <ResultItem
            label={translate('import.queued')}
            value={result.queued}
          />
          <ResultItem
            label={translate('import.duplicates')}
            value={result.duplicates}
          />
          <ResultItem
            label={translate('import.validationErrors')}
            value={result.validationErrors}
          />
        </div>
      ) : null}

      <div className="mt-5 flex justify-end">
        <Button
          loading={loading}
          onClick={() => void onSubmit()}
          disabled={!selectedFile}
        >
          {translate('import.submit')}
        </Button>
      </div>
    </section>
  )
}

function ResultItem({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-muted-foreground text-xs tracking-[0.14em] uppercase">
        {label}
      </p>
      <p className="text-foreground mt-2 text-2xl font-semibold">{value}</p>
    </div>
  )
}
