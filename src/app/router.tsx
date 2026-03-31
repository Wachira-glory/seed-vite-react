import { createRouter, createRootRoute } from '@tanstack/react-router'
import { NotFoundPage } from '@/features/public/not-found/pages/NotFoundPage'
import { ErrorFallback } from '@/components/ui/ErrorFallback'
import { RootRoute } from '@/components/global/RootRoute'
import { createDevRootChild } from '../_dev/devRoutes'
import { createHomeLayoutRoutes } from '@/features/public/home/HomeLayoutRoutes'
import { createAuthLayoutRoutes } from '@/features/public/auth/AuthLayoutRoutes'
import { createDashboardChildren, createDashboardLayoutRoute } from '@/features/dashboard/DashboardLayoutRoutes'
import { createSettingsLayoutRoutes } from '@/features/settings/SettingsLayoutRoutes'

import { useAuthStore } from '@/features/public/auth/stores/authStore'

const rootRoute = createRootRoute({
  component: RootRoute,
  notFoundComponent: NotFoundPage, // Catch-all for 404s
  errorComponent: ({ error, reset }) => <ErrorFallback error={error} resetErrorBoundary={reset} />,
})

const dashboardLayoutRoute = createDashboardLayoutRoute({ rootRoute })

const routeTree = rootRoute.addChildren([
  createHomeLayoutRoutes({ rootRoute }),
  createAuthLayoutRoutes({ rootRoute }),
  ...(__ENABLE_DEV_ROUTES__ ? [createDevRootChild({ rootRoute })] : []),
  dashboardLayoutRoute.addChildren([
    ...createDashboardChildren({ appRoute: dashboardLayoutRoute }),
  ]),
  createSettingsLayoutRoutes({ rootRoute }),
])

export function createAppRouter() {
  const baseUrl = import.meta.env.BASE_URL || '/'
  const basepath = baseUrl === '/' ? '/' : baseUrl.replace(/\/$/, '')
  const router = createRouter({
    routeTree,
    basepath,
    defaultNotFoundComponent: NotFoundPage
  })

  // Clear auth errors when navigating between routes (e.g. from login to signup)
  router.subscribe('onBeforeLoad', () => {
    const authStore = useAuthStore.getState()
    if (authStore.error) {
      authStore.setError(null)
    }
  })

  return router
}

export const router = createAppRouter()

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
