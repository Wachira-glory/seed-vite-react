import { SignupForm } from '../components/SignupForm'
import { useAuthStore } from '../stores/authStore'
import { useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { getPostAuthRedirect } from '../utils/postAuthRedirect'

export function SignupPage() {
  const { user, error: storeError, setError } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) {
      navigate({ to: getPostAuthRedirect() })
    }
  }, [user, navigate])

  useEffect(() => {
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
      setTimeout(() => {
        setError(decodedError)
      }, 50)
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [setError])

  return (
    <SignupForm />
  )
}
