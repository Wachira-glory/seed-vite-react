import { createRoute, redirect, type AnyRoute } from '@tanstack/react-router'
import { lazy } from 'react'
import { authGuard } from '@/features/public/auth/utils/authGuard'

const SettingsLayout = lazy(
  () => import('./SettingsLayout').then(m => ({ default: m.SettingsLayout })),
)

const SettingHomePage = lazy(
  () => import('./pages/SettingHomePage'),
)

const PaymentChannelsPage = lazy(
  () => import('./pages/PaymentChannelsPage'),
)

export function createSettingsLayoutRoutes({ rootRoute }: { rootRoute: AnyRoute }) {
  const settingsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: 'settings',
    beforeLoad: ({ location }) => authGuard({ location }),
    component: () => <SettingsLayout />,
    staticData: {
      title: 'Settings',
    },
  })

  const settingsIndexRedirectRoute = createRoute({
    getParentRoute: () => settingsRoute,
    path: '/',
    beforeLoad: () => {
      throw redirect({ to: '/settings/setting-home' })
    },
    component: () => null,
  })

  const settingsHomeRoute = createRoute({
    getParentRoute: () => settingsRoute,
    path: 'setting-home',
    component: () => <SettingHomePage />,
    staticData: {
      title: 'Settings',
    },
  })

  const paymentChannelsRoute = createRoute({
    getParentRoute: () => settingsRoute,
    path: 'payment-channels',
    component: () => <PaymentChannelsPage />,
    staticData: {
      title: 'Payment Channels',
    },
  })

  return settingsRoute.addChildren([
    settingsIndexRedirectRoute,
    settingsHomeRoute,
    paymentChannelsRoute,
  ])
}
