import { AppSettingsModal } from '@/app/components/app-settings-modal'
import { TutorialOnboardingModal } from '@/app/components/tutorial-onboarding-modal'
import { useAppSettings } from '@/app/hooks/use-app-settings'
import { useProcessingSocket } from '@/app/hooks/use-processing-socket'
import { useTutorialOnboarding } from '@/app/hooks/use-tutorial-onboarding'
import { RouteNavigate } from '@/core/constants/routes'
import { useTranslatedMessage } from '@/core/lib/i18n/i18n'
import { cn, formatDateTime } from '@/core/lib/utils'
import { useDashboardSidebarActions } from '@/modules/payments-dashboard/hooks/use-dashboard-sidebar-actions'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { Link, useLocation } from '@tanstack/react-router'
import {
  Activity,
  History,
  LayoutDashboard,
  Menu,
  Send,
  Settings,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'

export function MainLayout({ children }: { children: React.ReactNode }) {
  const translate = useTranslatedMessage()
  const { pathname } = useLocation()
  const { activeOperations, connectionState, visibleOperations } =
    useProcessingSocket()
  const { openImportModal, openSimulatorModal, latestWebhookReceivedAt } =
    useDashboardSidebarActions()
  const {
    theme,
    language,
    isSettingsOpen,
    openSettings,
    closeSettings,
    applyTheme,
    applyLanguage,
  } = useAppSettings()
  const { isTutorialOpen, dismissTutorialPrompt, acceptTutorialPrompt } =
    useTutorialOnboarding()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const pageCopy =
    pathname === RouteNavigate.History
      ? {
          title: translate('history.title'),
          description: translate('history.description'),
        }
      : {
          title: translate('dashboard.title'),
          description: translate('dashboard.description'),
        }

  const navItems = [
    {
      to: RouteNavigate.Dashboard,
      icon: LayoutDashboard,
      label: translate('routes.dashboard'),
    },
    {
      to: RouteNavigate.History,
      icon: History,
      label: translate('routes.history'),
    },
  ]

  useEffect(() => {
    setIsSidebarOpen(false)
  }, [pathname])

  const sidebarContent = (
    <>
      <div className="border-border border-b px-5 py-5 sm:px-6 sm:py-6">
        <h1 className="text-foreground text-xl font-semibold tracking-tight sm:text-2xl">
          {translate('app.title')}
        </h1>
        <p className="text-muted-foreground mt-2 text-xs sm:text-sm">
          {translate('app.subtitle')}
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4 sm:px-4 sm:py-5">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.to

            return (
              <Link key={item.to} to={item.to}>
                <Button
                  variant="ghost"
                  className={cn(
                    'text-muted-foreground w-full justify-start gap-3 rounded-xl px-4 py-5 text-left text-sm',
                    isActive &&
                      'border-border bg-secondary text-foreground border',
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            )
          })}
        </div>

        <div className="mt-auto space-y-2">
          <Button
            variant="outline"
            className="text-foreground w-full justify-start gap-3 text-sm"
            onClick={openSimulatorModal}
          >
            <Send className="h-4 w-4" />
            {translate('sidebar.openSimulator')}
          </Button>

          <Button
            variant="outline"
            className="text-foreground w-full justify-start gap-3 text-sm"
            onClick={openImportModal}
          >
            <Upload className="h-4 w-4" />
            {translate('sidebar.openImport')}
          </Button>

          <Button
            variant="outline"
            className="text-foreground w-full justify-start gap-3 text-sm"
            onClick={openSettings}
          >
            <Settings className="h-4 w-4" />
            {translate('sidebar.openSettings')}
          </Button>

          <div className="border-border bg-background rounded-2xl border p-4">
            <p className="text-muted-foreground text-[11px] font-semibold tracking-[0.18em] uppercase">
              {translate('sidebar.lastWebhookAt')}
            </p>
            <p className="text-foreground mt-2 text-xs font-medium sm:text-sm">
              {latestWebhookReceivedAt
                ? formatDateTime(latestWebhookReceivedAt)
                : translate('sidebar.noWebhookYet')}
            </p>
          </div>
        </div>
      </nav>
    </>
  )

  return (
    <div className="bg-background text-foreground flex h-screen overflow-hidden">
      <aside className="border-border bg-card hidden h-screen w-72 shrink-0 border-r lg:flex lg:flex-col">
        {sidebarContent}
      </aside>

      {isSidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/55"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close navigation"
          />

          <aside className="border-border bg-card relative flex h-full w-[84vw] max-w-[20rem] flex-col overflow-hidden border-r shadow-2xl">
            <div className="border-border flex items-center justify-end border-b px-3 py-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Close navigation"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <header className="border-border bg-card shrink-0 border-b px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Button
                variant="outline"
                size="sm"
                className="mt-0.5 lg:hidden"
                onClick={() => setIsSidebarOpen(true)}
                aria-label="Open navigation"
              >
                <Menu className="h-4 w-4" />
              </Button>

              <div>
                <h2 className="text-foreground text-lg font-semibold sm:text-xl">
                  {pageCopy.title}
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  {pageCopy.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant={
                  connectionState === 'connected'
                    ? 'success'
                    : connectionState === 'connecting'
                      ? 'warning'
                      : 'destructive'
                }
              >
                <Activity className="mr-1 h-3 w-3" />
                {connectionState === 'connected'
                  ? 'SignalR'
                  : connectionState === 'connecting'
                    ? translate('dashboard.connectingShort')
                    : 'Offline'}
              </Badge>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
          {children}
        </main>

        {activeOperations.length > 0 ? (
          <div className="pointer-events-none fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-sm sm:right-6 sm:bottom-6">
            <div className="border-border bg-card pointer-events-auto rounded-2xl border p-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground text-sm font-semibold">
                    {translate('dashboard.socketConnected')}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {visibleOperations[0]?.operationType === 'batch'
                      ? `${visibleOperations[0].completedOperations} ${translate('dashboard.processOfLabel')} 1`
                      : `${activeOperations.length} ${translate('dashboard.operationsLabel')}`}
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-3">
                {visibleOperations.slice(0, 4).map((operation) => (
                  <div key={operation.operationId} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-foreground font-medium">
                        {operation.operationType === 'batch'
                          ? translate('dashboard.importOperationLabel')
                          : operation.operationName}
                      </span>
                      <span className="text-muted-foreground">
                        {operation.operationType === 'batch'
                          ? `${Math.round(operation.progress)}%`
                          : `${Math.round(operation.progress)}%`}
                      </span>
                    </div>
                    <div className="bg-secondary h-2 rounded-full">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${operation.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {isSettingsOpen ? (
          <AppSettingsModal
            language={language}
            theme={theme}
            onClose={closeSettings}
            onLanguageChange={(nextLanguage) => {
              void applyLanguage(nextLanguage)
            }}
            onThemeChange={applyTheme}
          />
        ) : null}

        {isTutorialOpen ? (
          <TutorialOnboardingModal
            onAccept={acceptTutorialPrompt}
            onDecline={dismissTutorialPrompt}
          />
        ) : null}
      </div>
    </div>
  )
}
