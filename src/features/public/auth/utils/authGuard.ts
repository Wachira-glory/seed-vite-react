import { redirect } from '@tanstack/react-router'
import { useAuthStore } from '../stores/authStore'
import { useUiStore } from '@/stores/uiStore'
import { authService } from '../services/authService'

/**
 * Reusable route guard that checks if the user is authenticated.
 * Usage: 
 *   beforeLoad: ({ location }) => authGuard({ location })
 */
export async function authGuard({ location }: { location: { href: string } }) {
  await authService.ensureInitialized()

  const { user, isLoading } = useAuthStore.getState()
  
  // If not logged in, redirect to login page with return URL
  if (!isLoading && !user) {
    // Add flash message
    useUiStore.getState().addFlash({
      type: 'error',
      message: 'You must be logged in to access this page',
    })

    throw redirect({
      to: '/auth/login',
      search: {
        redirect: location.href,
      },
    })
  }
}
