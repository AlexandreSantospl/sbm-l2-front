import { apiBaseUrl } from '@/core/api/apiClient'
import type { ProcessingOperation } from '@/modules/payments-dashboard/types/payment'
import * as signalR from '@microsoft/signalr'
import { useEffect, useMemo, useState } from 'react'

const RECENTLY_COMPLETED_WINDOW_MS = 5000

export function useProcessingSocket() {
  const [operations, setOperations] = useState<ProcessingOperation[]>([])
  const [recentlyCompletedIds, setRecentlyCompletedIds] = useState<
    Record<string, number>
  >({})
  const [connectionState, setConnectionState] = useState<
    'connecting' | 'connected' | 'disconnected'
  >('connecting')

  useEffect(() => {
    let isDisposed = false
    let retryTimeout: ReturnType<typeof setTimeout> | null = null

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${apiBaseUrl}/progress`, {
        withCredentials: false,
      })
      .withAutomaticReconnect([0, 2000, 5000, 10000])
      .build()

    const scheduleReconnect = () => {
      if (isDisposed || retryTimeout) {
        return
      }

      retryTimeout = setTimeout(() => {
        retryTimeout = null
        void startConnection()
      }, 3000)
    }

    const startConnection = async () => {
      if (
        isDisposed ||
        connection.state === signalR.HubConnectionState.Connected
      ) {
        return
      }

      try {
        setConnectionState('connecting')
        await connection.start()
        setConnectionState('connected')
      } catch {
        setConnectionState('disconnected')
        scheduleReconnect()
      }
    }

    connection.on('Progress', (message: ProcessingOperation[]) => {
      const nextOperations = Array.isArray(message) ? message : []

      setOperations(nextOperations)
      setRecentlyCompletedIds((previous) => {
        const now = Date.now()
        const nextCompleted = { ...previous }

        for (const operation of nextOperations) {
          if (!operation.isProcessing && operation.progress >= 100) {
            nextCompleted[operation.operationId] = now
          }
        }

        for (const [operationId, completedAt] of Object.entries(
          nextCompleted,
        )) {
          if (now - completedAt > RECENTLY_COMPLETED_WINDOW_MS) {
            delete nextCompleted[operationId]
          }
        }

        return nextCompleted
      })
    })

    connection.onreconnecting(() => setConnectionState('connecting'))
    connection.onreconnected(() => setConnectionState('connected'))
    connection.onclose(() => {
      setConnectionState('disconnected')
      scheduleReconnect()
    })

    void startConnection()

    return () => {
      isDisposed = true
      if (retryTimeout) {
        clearTimeout(retryTimeout)
      }
      connection.stop().catch(() => undefined)
    }
  }, [])

  useEffect(() => {
    if (Object.keys(recentlyCompletedIds).length === 0) {
      return
    }

    const cleanupInterval = window.setInterval(() => {
      const now = Date.now()

      setRecentlyCompletedIds((previous) => {
        const nextCompleted = { ...previous }

        for (const [operationId, completedAt] of Object.entries(
          nextCompleted,
        )) {
          if (now - completedAt > RECENTLY_COMPLETED_WINDOW_MS) {
            delete nextCompleted[operationId]
          }
        }

        return nextCompleted
      })
    }, 1000)

    return () => {
      window.clearInterval(cleanupInterval)
    }
  }, [recentlyCompletedIds])

  const activeOperations = useMemo(
    () =>
      operations.filter(
        (item) =>
          item.isProcessing ||
          Boolean(recentlyCompletedIds[item.operationId]) ||
          (item.progress > 0 && item.progress < 100),
      ),
    [operations, recentlyCompletedIds],
  )
  const visibleOperations = useMemo(() => {
    const batchOperations = activeOperations.filter(
      (item) => item.operationType === 'batch',
    )

    return batchOperations.length > 0 ? batchOperations : activeOperations
  }, [activeOperations])

  return {
    connectionState,
    operations,
    activeOperations,
    visibleOperations,
  }
}
