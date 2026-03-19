import { createRoute, type AnyRoute } from '@tanstack/react-router'
import { lazy } from 'react'
import { DashboardLayout } from './DashboardLayout'
import { authGuard } from '@/features/public/auth/utils/authGuard'

const StackDemoPage = lazy(
  () => import('./stack-demo/pages/StackDemoPage'),
)

export function createDashboardLayoutRoutes({ rootRoute }: { rootRoute: AnyRoute }) {
  const appRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'app',
    component: DashboardLayout,
  })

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

  return appRoute.addChildren([
    stackDemoFeatureRoute.addChildren([stackDemoIndexRoute]),
  ])
}
