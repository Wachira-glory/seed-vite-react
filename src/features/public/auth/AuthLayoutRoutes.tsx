import { createRoute, type AnyRoute } from '@tanstack/react-router'
import { lazy } from 'react'
import { guestGuard } from './utils/guestGuard'

const AuthLayout = lazy(
  () => import('./AuthLayout').then(m => ({ default: m.AuthLayout })),
)

const LoginPage = lazy(
  () => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })),
)

const SignupPage = lazy(
  () => import('./pages/SignupPage').then(m => ({ default: m.SignupPage })),
)

export function createAuthLayoutRoutes({ rootRoute }: { rootRoute: AnyRoute }) {
  const authRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'auth',
    component: () => <AuthLayout />,
  })

  const loginRoute = createRoute({
    getParentRoute: () => authRoute,
    path: '/auth/login',
    component: () => <LoginPage />,
    beforeLoad: () => guestGuard(),
    staticData: {
      title: 'Login',
    },
  })

  const signupRoute = createRoute({
    getParentRoute: () => authRoute,
    path: '/auth/signup',
    component: () => <SignupPage />,
    beforeLoad: () => guestGuard(),
    staticData: {
      title: 'Sign Up',
    },
  })

  return authRoute.addChildren([loginRoute, signupRoute])
}
