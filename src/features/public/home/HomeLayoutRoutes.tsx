import { createRoute, type AnyRoute } from '@tanstack/react-router'
import { lazy } from 'react'

const HomeLayout = lazy(
  () => import('./HomeLayout').then(m => ({ default: m.HomeLayout })),
)

const HomePage = lazy(
  () => import('./pages/HomePage'),
)

export function createHomeLayoutRoutes({ rootRoute }: { rootRoute: AnyRoute }) {
  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'home',
    component: () => <HomeLayout />,
  })

  const indexRoute = createRoute({
    getParentRoute: () => homeRoute,
    path: '/',
    component: () => <HomePage />,
    staticData: {
      title: 'Home',
      ssg: true,
    },
  })

  return homeRoute.addChildren([indexRoute])
}
