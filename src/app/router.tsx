import { createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router'
import { lazy } from 'react'
import { DashboardLayout } from '@/features/dashboard/DashboardLayout'
import { authGuard } from '@/features/public/auth/utils/authGuard'
import { guestGuard } from '@/features/public/auth/utils/guestGuard'
import { NotFoundPage } from '@/components/ui/NotFoundPage'
import { ErrorFallback } from '@/components/ui/ErrorFallback'
import { FlashContainer } from '@/components/ui/FlashContainer'
import { Modal } from '@/components/ui/Modal'
import { ProgressBar } from '@/components/ui/ProgressBar'

import { useAuthStore } from '@/features/public/auth/stores/authStore'

const rootRoute = createRootRoute({
  component: () => (
    <>
      <ProgressBar />
      <FlashContainer />
      <Modal />
      <Outlet />
    </>
  ),
  notFoundComponent: NotFoundPage, // Catch-all for 404s
  errorComponent: ({ error, reset }) => <ErrorFallback error={error} resetErrorBoundary={reset} />,
})

const HomePage = lazy(
  () => import('../features/public/home/pages/HomePage'),
)

const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  component: DashboardLayout,
})

// Public Route (Dashboard) - Now child of appRoute
// const indexRoute = createRoute({
//   getParentRoute: () => appRoute,
//   path: '/',
//   component: () => <HomePage />,
//   staticData: {
//     title: 'Home',
//     ssg: true,
//   },
// })

const HelloWorldPage = lazy(
  () => import('../features/dashboard/hello-world/pages/HelloWorldPage'),
)

// Protected Route Logic - Now child of appRoute
const helloFeatureRoute = createRoute({
  getParentRoute: () => appRoute,
  path: 'hello-world',
  beforeLoad: ({ location }) => authGuard({ location }),
  staticData: {
    title: 'Hello World',
  },
})

// Feature Index Route
const helloIndexRoute = createRoute({
  getParentRoute: () => helloFeatureRoute,
  path: '/',
  component: () => <HelloWorldPage />,
  staticData: {
    title: 'Dashboard',
  },
})

// Home Route (Marketing Layout)
const HomeLayout = lazy(
  () => import('../features/public/home/HomeLayout').then(m => ({ default: m.HomeLayout })),
)

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'home',
  component: () => <HomeLayout />,
})

// Public Route (Landing Page) - Now child of homeRoute
const indexRoute = createRoute({
  getParentRoute: () => homeRoute,
  path: '/',
  component: () => <HomePage />,
  staticData: {
    title: 'Home',
    ssg: true,
  },
})

// Auth Routes
const AuthLayout = lazy(
  () => import('../features/public/auth/AuthLayout').then(m => ({ default: m.AuthLayout })),
)
const LoginPage = lazy(
  () => import('../features/public/auth/pages/LoginPage').then(m => ({ default: m.LoginPage })),
)
const SignupPage = lazy(
  () => import('../features/public/auth/pages/SignupPage').then(m => ({ default: m.SignupPage })),
)

// Auth Routes - Child of rootRoute (sibling to appRoute)
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'auth',
  component: () => <AuthLayout />,
})

const loginRoute = createRoute({
  getParentRoute: () => authRoute,
  path: '/auth/login',
  component: () => <LoginPage />,
  beforeLoad: () => guestGuard(), // Redirect to hello-world if already logged in
  staticData: {
    title: 'Login',
  },
})

const signupRoute = createRoute({
  getParentRoute: () => authRoute,
  path: '/auth/signup',
  component: () => <SignupPage />,
  beforeLoad: () => guestGuard(), // Redirect to hello-world if already logged in
  staticData: {
    title: 'Sign Up',
  },
})

const routeTree = rootRoute.addChildren([
  homeRoute.addChildren([
    indexRoute
  ]),
  appRoute.addChildren([
    helloFeatureRoute.addChildren([
      helloIndexRoute
    ]),
  ]),
  authRoute.addChildren([
    loginRoute,
    signupRoute
  ])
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
