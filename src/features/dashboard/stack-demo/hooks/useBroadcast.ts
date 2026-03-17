import { useState, useEffect, useRef } from 'react'
import { useHelloStore } from '../stores/helloStore'
import { supabase } from '@/services/supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

export function useBroadcast() {
  const [message, setMessage] = useState('')
  const [received, setReceived] = useState<string[]>([])
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set())
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  
  const { status, lastError, setStatus, setError } = useHelloStore()
  const channelRef = useRef<RealtimeChannel | null>(null)
  const roomName = 'hello_world_room'
  const myId = useRef(Math.random().toString(36).substring(2, 9)).current

  const connect = () => {
    if (channelRef.current) return

    setStatus('connecting')
    setError(null)

    // We are using the "Broadcast" strategy here.
    const channel = supabase.channel(roomName, {
      config: {
        broadcast: { ack: false },
      },
    })

    channel
      .on('broadcast', { event: 'chat_message' }, (payload) => {
        setReceived((prev) => [`Broadcast: ${payload.payload.message}`, ...prev].slice(0, 5))
      })
      .on('broadcast', { event: 'typing' }, (payload) => {
        const { userId, isTyping } = payload.payload
        if (userId === myId) return

        setTypingUsers((prev) => {
          const next = new Set(prev)
          if (isTyping) {
            next.add(userId)
          } else {
            next.delete(userId)
          }
          return next
        })
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setStatus('connected')
        } else if (status === 'CLOSED') {
          setStatus('disconnected')
        } else if (status === 'CHANNEL_ERROR') {
          setStatus('error')
          setError('Supabase Realtime Channel Error')
        }
      })

    channelRef.current = channel
  }

  const disconnect = () => {
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current)
      channelRef.current = null
      setStatus('disconnected')
    }
  }

  useEffect(() => {
    // Auto-connect on mount
    connect()

    return () => {
      disconnect()
    }
  }, [])

  const sendMessage = async (msg: string) => {
    if (!msg || !channelRef.current || status !== 'connected') return

    // Send the broadcast message to other clients
    await channelRef.current.send({
      type: 'broadcast',
      event: 'chat_message',
      payload: { message: msg },
    })

    // Optimistically update our own UI (Broadcast messages are not echoed back to the sender by default)
    setReceived((prev) => [`You: ${msg}`, ...prev].slice(0, 5))
  }

  const sendTyping = async (isTyping: boolean) => {
    if (!channelRef.current || status !== 'connected') return

    await channelRef.current.send({
      type: 'broadcast',
      event: 'typing',
      payload: { userId: myId, isTyping },
    })
  }

  const handleTyping = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    } else {
      sendTyping(true)
    }

    typingTimeoutRef.current = setTimeout(() => {
      sendTyping(false)
      typingTimeoutRef.current = null
    }, 1000)
  }

  const toggleConnection = () => {
    if (status === 'connected' || status === 'connecting') {
      disconnect()
    } else {
      connect()
    }
  }

  return {
    message,
    setMessage,
    received,
    status,
    lastError,
    sendMessage,
    toggleConnection,
    handleTyping,
    typingUsers: Array.from(typingUsers)
  }
}
