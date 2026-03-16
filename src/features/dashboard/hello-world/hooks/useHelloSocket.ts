import { useState, useEffect } from 'react'
import { helloSocket } from '../services/helloSocket'
import { on } from '@/realtime/eventBus'
import { useHelloStore } from '../stores/helloStore'

export function useHelloSocket() {
  const [message, setMessage] = useState('')
  const [received, setReceived] = useState<string[]>([])
  
  const { status, lastError } = useHelloStore()
  const channel = 'hello'

  useEffect(() => {
    // Initialize connection
    helloSocket.connect()

    const unsubscribe = on(`${channel}.echo`, (payload: any) => {
      setReceived((prev) => [`Echo: ${payload}`, ...prev].slice(0, 5))
    })

    const unsubscribeRaw = on(`${channel}.raw`, (payload: any) => {
      // Handle raw messages if they don't match our structure
      if (typeof payload === 'string' || typeof payload === 'number') {
        setReceived((prev) => [`Raw: ${payload}`, ...prev].slice(0, 5))
      }
    })

    return () => {
      unsubscribe()
      unsubscribeRaw()
    }
  }, [])

  const sendMessage = (msg: string) => {
    if (!msg) return
    helloSocket.send('echo', msg)
  }

  const toggleConnection = () => {
    if (status === 'connected' || status === 'connecting') {
      helloSocket.disconnect()
    } else {
      helloSocket.connect()
    }
  }

  return {
    message,
    setMessage,
    received,
    status,
    lastError,
    sendMessage,
    toggleConnection
  }
}
