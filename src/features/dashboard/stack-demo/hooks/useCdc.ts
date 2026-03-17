import { useState, useEffect } from 'react'
import { supabase } from '@/services/supabase'

interface RealtimePost {
  id: number
  content: string
  created_at: string
}

export function useCdc() {
  const [posts, setPosts] = useState<RealtimePost[]>([])
  const [status, setStatus] = useState<'connected' | 'disconnected' | 'connecting' | 'error'>('disconnected')

  useEffect(() => {
    setStatus('connecting')
    
    // Subscribe to realtime changes
    const channel = supabase.channel('realtime_posts_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'realtime_posts',
        },
        (payload: any) => {
          handleRealtimeEvent(payload)
        }
      )
      .subscribe((status: string, err: Error) => {
        if (status === 'SUBSCRIBED') {
          setStatus('connected')
          // Fetch data ONLY after we are successfully subscribed to avoid race conditions
          fetchPosts()
        } else if (status === 'CLOSED') {
          setStatus('disconnected')
        } else if (status === 'CHANNEL_ERROR') {
          setStatus('error')
          console.error('[CDC] Channel Error:', err)
        }
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('realtime_posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10)
    
    if (data) {
      setPosts(data)
    }
  }

  const handleRealtimeEvent = (payload: any) => {
    const { eventType, new: newRecord, old: oldRecord } = payload

    // Fix: Supabase Realtime DELETE events only send the 'old' record with the primary key.
    // However, depending on REPLICA IDENTITY settings, 'old' might be partial.
    // Typically for DELETE, oldRecord contains { id: ... }

    if (eventType === 'INSERT') {
      setPosts((prev) => {
        // Prevent duplicates if we received the event before the fetch completed
        if (prev.some(p => p.id === newRecord.id)) return prev
        return [newRecord, ...prev].slice(0, 10)
      })
    } else if (eventType === 'DELETE') {
      // Use oldRecord.id for deletion
      setPosts((prev) => prev.filter((post) => post.id !== oldRecord.id))
    } else if (eventType === 'UPDATE') {
      // Use newRecord for update
      setPosts((prev) => prev.map((post) => (post.id === newRecord.id ? newRecord : post)))
    }
  }

  const addPost = async (content: string) => {
    const { error } = await supabase.from('realtime_posts').insert([{ content }])
    if (error) {
      console.error('[CDC] Error adding post:', error)
      alert('Error adding post: ' + error.message)
    }
  }

  const deletePost = async (id: number) => {
    const { error } = await supabase.from('realtime_posts').delete().eq('id', id)
    if (error) {
      console.error('[CDC] Error deleting post:', error)
    }
  }

  const updatePost = async (id: number, content: string) => {
    const { error } = await supabase.from('realtime_posts').update({ content }).eq('id', id)
    if (error) {
      console.error('[CDC] Error updating post:', error)
    }
  }

  return {
    posts,
    status,
    addPost,
    deletePost,
    updatePost,
    refresh: fetchPosts
  }
}
