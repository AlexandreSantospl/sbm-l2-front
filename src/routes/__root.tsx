import { Providers } from '@/app/providers'
import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import '@/styles.css'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Sabemi' },
    ],
  }),
  component: () => (
    <Providers>
      <html lang="pt-BR">
        <head>
          <HeadContent />
        </head>
        <body>
          <Outlet />
          <Scripts />
          <Toaster position="bottom-left" richColors />
        </body>
      </html>
    </Providers>
  ),
})
