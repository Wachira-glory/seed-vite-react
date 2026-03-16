import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

interface HelloState {
  count: number
  persistedCount: number
  increment: () => void
  decrement: () => void
  incrementPersisted: () => void
  resetPersisted: () => void
  
  // WebSocket State
  status: ConnectionStatus
  lastError: string | null
  setStatus: (status: ConnectionStatus) => void
  setError: (error: string | null) => void
}

export const useHelloStore = create<HelloState>()(
  persist(
    (set) => ({
      count: 0,
      persistedCount: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      incrementPersisted: () => set((state) => ({ persistedCount: state.persistedCount + 1 })),
      resetPersisted: () => set({ persistedCount: 0 }),

      // WebSocket State
      status: 'disconnected',
      lastError: null,
      setStatus: (status) => set({ status }),
      setError: (error) => set({ lastError: error }),
    }),
    {
      name: 'hello-storage', // unique name
      partialize: (state) => ({ persistedCount: state.persistedCount }), // only persist this field
    }
  )
)
