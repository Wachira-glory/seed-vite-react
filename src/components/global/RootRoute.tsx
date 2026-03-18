import { Outlet } from '@tanstack/react-router'
import { useEffect } from 'react'
import { FlashContainer } from '@/components/ui/FlashContainer'
import { Modal } from '@/components/ui/Modal'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StatusWidget } from '@/components/ui/StatusWidget'
import { useHelloStore } from '@/features/dashboard/stack-demo/stores/helloStore'
import { setupHelloEventProcessor } from '@/features/dashboard/stack-demo/services/eventProcessor'

export function RootRoute() {
  return (
    <>
      <RootStatusWidget />
      <ProgressBar />
      <FlashContainer />
      <Modal />
      <Outlet />
    </>
  )
}

function RootStatusWidget() {
  const { status, count, lastError } = useHelloStore()

  useEffect(() => {
    setupHelloEventProcessor()
  }, [])

  return <StatusWidget status={status} count={count} lastError={lastError} />
}
