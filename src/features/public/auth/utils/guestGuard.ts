import { redirect } from '@tanstack/react-router'
import { useAuthStore } from '../stores/authStore'
import { authService } from '../services/authService'

/**
 * Reusable route guard that checks if the user is ALREADY authenticated.
 * Usage: 
 *   beforeLoad: () => guestGuard()
 */
export async function guestGuard() {
  // Ensure we have the latest session state before making a decision
  await authService.ensureInitialized()
  
  const { user } = useAuthStore.getState()

  // If already logged in, redirect to hello-world or home
  if (user) {
    // Exception: If we are on the login page and the user is new (Post-Login Check),
    // we want to allow the component to render so it can sign them out.
    const search = window.location.search
    if (search.includes('intent=login')) {
      return // Allow access to LoginPage so it can handle the rejection
    }

    throw redirect({
      to: '/hello-world',
    })
  }
}
