import { useRouterState } from '@tanstack/react-router'
import NProgress from 'nprogress'
import { useEffect } from 'react'
import 'nprogress/nprogress.css'

// Configure NProgress
NProgress.configure({ showSpinner: false })

export function ProgressBar() {
  const isLoading = useRouterState({ select: (s) => s.isLoading })

  useEffect(() => {
    if (isLoading) {
      NProgress.start()
    } else {
      NProgress.done()
    }
    return () => {
      NProgress.done()
    }
  }, [isLoading])

  return null
}
