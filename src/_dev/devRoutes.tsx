import { createRoute } from '@tanstack/react-router'
import { lazy } from 'react'

export function createDevRootChild({ rootRoute }: { rootRoute: any }) {
  const StorybookLayout = lazy(
    () => import('./storybook/StorybookLayout').then(m => ({ default: m.StorybookLayout })),
  )

  const StorybookHomePage = lazy(
    () => import('./storybook/pages/StorybookHomePage'),
  )

  const StorybookUiPage = lazy(
    () => import('./storybook/pages/StorybookUiPage'),
  )

  const storybookRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: 'storybook',
    component: () => <StorybookLayout />,
    staticData: {
      title: 'Storybook',
    },
  })

  const storybookIndexRoute = createRoute({
    getParentRoute: () => storybookRoute,
    path: '/',
    component: () => <StorybookHomePage />,
    staticData: {
      title: 'Storybook',
    },
  })

  const storybookUiRoute = createRoute({
    getParentRoute: () => storybookRoute,
    path: 'ui',
    component: () => <StorybookUiPage />,
    staticData: {
      title: 'UI Kit',
    },
  })

  return storybookRoute.addChildren([storybookIndexRoute, storybookUiRoute])
}
