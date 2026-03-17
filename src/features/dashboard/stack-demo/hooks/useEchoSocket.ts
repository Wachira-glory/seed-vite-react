import { useState, useEffect } from 'react'
import { echoSocket } from '../services/echoSocket'
import { on } from '@/realtime/eventBus'
import { useHelloStore } from '../stores/helloStore'

export function useEchoSocket() {
  const [message, setMessage] = useState('')
  const [received, setReceived] = useState<string[]>([])
  const [localStatus, setLocalStatus] = useState<'connected' | 'disconnected' | 'connecting' | 'error'>('disconnected')
  
  const channel = 'echo'

  useEffect(() => {
    // Initialize connection
    echoSocket.connect()
    setLocalStatus('connecting')

    const unsubscribeConnected = on(`${channel}.ws.connected`, () => setLocalStatus('connected'))
    const unsubscribeDisconnected = on(`${channel}.ws.disconnected`, () => setLocalStatus('disconnected'))
    const unsubscribeError = on(`${channel}.ws.error`, () => setLocalStatus('error'))

    const unsubscribeEcho = on(`${channel}.echo`, (payload: any) => {
      setReceived((prev) => [`Echo: ${payload}`, ...prev].slice(0, 5))
    })

    const unsubscribeRaw = on(`${channel}.raw`, (payload: any) => {
      // Handle raw messages if they don't match our structure
      if (typeof payload === 'string' || typeof payload === 'number') {
        setReceived((prev) => [`Raw: ${payload}`, ...prev].slice(0, 5))
      }
    })

    return () => {
      unsubscribeConnected()
      unsubscribeDisconnected()
      unsubscribeError()
      unsubscribeEcho()
      unsubscribeRaw()
      echoSocket.disconnect()
    }
  }, [])

  const sendMessage = (msg: string) => {
    if (!msg) return
    echoSocket.send('echo', msg)
    // Also add to local log immediately for UX
    setReceived((prev) => [`You: ${msg}`, ...prev].slice(0, 5))
  }

  const toggleConnection = () => {
    if (localStatus === 'connected' || localStatus === 'connecting') {
      echoSocket.disconnect()
    } else {
      echoSocket.connect()
    }
  }

  return {
    message,
    setMessage,
    received,
    status: localStatus,
    sendMessage,
    toggleConnection
  }
}
