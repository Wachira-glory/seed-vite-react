import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode, useEffect } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { authService } from '@/features/public/auth/services/authService'

const queryClient = new QueryClient()

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Initialize Auth Listener
    const { unsubscribe } = authService.initialize()
    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </HelmetProvider>
  )
}
