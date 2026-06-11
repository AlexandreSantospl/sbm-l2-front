import { createRouter as createTanstackRouter } from '@tanstack/react-router'
import * as TanstackQuery from './core/integrations/tanstack-query/root-provider'
import { routeTree } from './routeTree.gen'

export const createRouter = () => {
  const router = createTanstackRouter({
    routeTree,
    context: {
      ...TanstackQuery.getContext(),
    },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  })

  return router
}

export const getRouter = () => createRouter()

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createRouter>
  }
}
