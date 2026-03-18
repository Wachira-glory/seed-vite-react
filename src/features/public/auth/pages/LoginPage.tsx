import { LoginForm } from '../components/LoginForm'
import { useAuthStore } from '../stores/authStore'
import { useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'

import { authService } from '../services/authService'
import { getPostAuthRedirect } from '../utils/postAuthRedirect'

export function LoginPage() {
  const { user, error: storeError, setError } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      // Check for "Login with Google" attempting to sign up (Post-Login Check)
      // Since metadata is unreliable for OAuth, we check if a new user was created during a 'login' intent flow.
      // NOTE: We cannot use Supabase Auth Hooks (Postgres Triggers) for this because `signInWithOAuth` 
      // does not pass `options.data` to the `auth.users` insert in the current Supabase version.
      // Therefore, we must rely on this client-side check to "undo" the creation by signing them out.
      const params = new URLSearchParams(window.location.search)
      // Check both URL params and sessionStorage fallback
      const intentParam = params.get('intent')
      const intentSession = sessionStorage.getItem('auth_intent')
      const intent = intentParam || intentSession
      
      // Clear sessionStorage to keep it clean
      sessionStorage.removeItem('auth_intent')
      
      if (intent === 'login' && user.created_at) {
        const createdAt = new Date(user.created_at).getTime()
        const now = new Date().getTime()
        const diff = now - createdAt
        
        const isNewUser = diff < 10000 // Created within last 10 seconds

        if (isNewUser) {
           // Delete the user record so they can't just wait 10s and login
           authService.deleteSelf().then(() => {
             setError("User does not exist. Please sign up first.")
           })
           return // Don't navigate
        }
      }

      navigate({ to: getPostAuthRedirect() })
    }
  }, [user, navigate, setError])

  useEffect(() => {
    // Parse potential hash errors from OAuth redirect
    const hash = window.location.hash
    const search = window.location.search
    
    let errorDesc = null

    if (hash && hash.includes('error=')) {
      const params = new URLSearchParams(hash.replace('#', '?'))
      errorDesc = params.get('error_description')
    } else if (search && search.includes('error=')) {
      const params = new URLSearchParams(search)
      errorDesc = params.get('error_description')
    }

    if (errorDesc) {
      const decodedError = decodeURIComponent(errorDesc.replace(/\+/g, ' '))
      // Use setTimeout to ensure the state update happens after the initial render cycle
      // and doesn't get immediately wiped by the cleanup function in Strict Mode
      setTimeout(() => {
        setError(decodedError)
      }, 50)
      
      // Clean up the URL to prevent showing the error again on refresh
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [setError])

  return (
    <LoginForm />
  )
}
