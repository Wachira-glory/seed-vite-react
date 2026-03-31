import { createRoute, type AnyRoute } from '@tanstack/react-router'
import { lazy } from 'react'
import { DashboardLayout } from './DashboardLayout'
import { authGuard } from '@/features/public/auth/utils/authGuard'

const StackDemoPage = lazy(
  () => import('./stack-demo/pages/StackDemoPage'),
)

export function createDashboardLayoutRoute({ rootRoute }: { rootRoute: AnyRoute }) {
  return createRoute({
    getParentRoute: () => rootRoute,
    id: 'app',
    component: DashboardLayout,
  })
}

export function createDashboardChildren({ appRoute }: { appRoute: AnyRoute }) {
  const stackDemoFeatureRoute = createRoute({
    getParentRoute: () => appRoute,
    path: 'stack-demo',
    beforeLoad: ({ location }) => authGuard({ location }),
    staticData: {
      title: 'Stack Demo',
    },
  })

  const stackDemoIndexRoute = createRoute({
    getParentRoute: () => stackDemoFeatureRoute,
    path: '/',
    component: () => <StackDemoPage />,
    staticData: {
      title: 'Dashboard',
    },
  })

  return [
    stackDemoFeatureRoute.addChildren([stackDemoIndexRoute]),
  ]
}

export function createDashboardLayoutRoutes({ rootRoute }: { rootRoute: AnyRoute }) {
  const appRoute = createDashboardLayoutRoute({ rootRoute })
  return appRoute.addChildren(createDashboardChildren({ appRoute }))
}
