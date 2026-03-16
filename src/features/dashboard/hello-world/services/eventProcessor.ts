import { on } from '@/realtime/eventBus'
import { useHelloStore } from '../stores/helloStore'

export function setupHelloEventProcessor() {
  const { setStatus, setError } = useHelloStore.getState()
  const channel = 'hello'

  on(`${channel}.ws.connecting`, () => {
    setStatus('connecting')
    setError(null)
  })

  on(`${channel}.ws.connected`, () => {
    setStatus('connected')
    setError(null)
  })

  on(`${channel}.ws.disconnected`, () => {
    setStatus('disconnected')
  })

  on(`${channel}.ws.error`, (payload: any) => {
    setStatus('error')
    setError(payload.error?.message || 'Unknown WebSocket error')
  })
}
