import { Provider as TanstackQueryProvider } from '@/core/integrations/tanstack-query/root-provider'

export function Providers({ children }: { children: React.ReactNode }) {
  return <TanstackQueryProvider>{children}</TanstackQueryProvider>
}
