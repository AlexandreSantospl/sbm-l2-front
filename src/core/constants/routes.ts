import type { FileRoutesByFullPath } from '@/routeTree.gen'

export type AppRoutePath = keyof FileRoutesByFullPath

export const RouteNavigate = {
  Dashboard: '/dashboard',
  History: '/history',
} satisfies Record<string, AppRoutePath>
