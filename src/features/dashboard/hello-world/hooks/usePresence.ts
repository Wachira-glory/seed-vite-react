import { useState, useEffect, useRef } from 'react'
import { supabase } from '@/services/supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

interface UserPresence {
  user_id: string
  online_at: string
  // Add other user metadata here if needed
}

export function usePresence() {
  const [onlineUsers, setOnlineUsers] = useState<UserPresence[]>([])
  const [status, setStatus] = useState<'connected' | 'disconnected' | 'connecting' | 'error'>('disconnected')
  const channelRef = useRef<RealtimeChannel | null>(null)
  
  // Use a random ID for the current user for demo purposes
  const myId = useRef(Math.random().toString(36).substring(2, 9))

  useEffect(() => {
    setStatus('connecting')
    
    const channel = supabase.channel('presence_room', {
      config: {
        presence: {
          key: myId.current,
        },
      },
    })

    channel
      .on('presence', { event: 'sync' }, () => {
        const newState = channel.presenceState<UserPresence>()
        const users = Object.values(newState).flat()
        setOnlineUsers(users)
      })
      .on('presence', { event: 'join' }, ({ key, newPresences }) => {
        console.log('join', key, newPresences)
      })
      .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
        console.log('leave', key, leftPresences)
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          setStatus('connected')
          await channel.track({
            user_id: myId.current,
            online_at: new Date().toISOString(),
          })
        } else if (status === 'CLOSED') {
          setStatus('disconnected')
        } else if (status === 'CHANNEL_ERROR') {
          setStatus('error')
        }
      })

    channelRef.current = channel

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return {
    onlineUsers,
    myId: myId.current,
    status
  }
}
