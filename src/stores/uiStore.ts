import { create } from 'zustand'
import { ReactNode } from 'react'

export type FlashType = 'success' | 'error' | 'info' | 'warning'

export interface FlashMessage {
  id: string
  type: FlashType
  message: string
  duration?: number
}

// Global Dialog State
export interface DialogOptions {
  title?: string
  content: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closeOnOverlayClick?: boolean
  onClose?: () => void
}

interface UiState {
  // Flash Messages
  flashes: FlashMessage[]
  addFlash: (flash: Omit<FlashMessage, 'id'>) => void
  removeFlash: (id: string) => void

  // Global Dialog
  dialog: DialogOptions | null
  openDialog: (options: DialogOptions) => void
  closeDialog: () => void
}

export const useUiStore = create<UiState>((set, get) => ({
  // Flash Implementation
  flashes: [],
  addFlash: (flash) => {
    const id = Math.random().toString(36).substring(2, 9)
    // Fix: Correctly access the state within the set function or use a functional update
    set((state) => {
      // Auto-remove logic
      if (flash.duration !== 0) {
        setTimeout(() => {
          set((currentState) => ({
            flashes: currentState.flashes.filter((f) => f.id !== id),
          }))
        }, flash.duration || 5000)
      }

      return {
        flashes: [...state.flashes, { ...flash, id }],
      }
    })
  },
  removeFlash: (id) =>
    set((state) => ({
      flashes: state.flashes.filter((f) => f.id !== id),
    })),

  // Dialog Implementation
  dialog: null,
  openDialog: (options) => set({ dialog: options }),
  closeDialog: () => {
    const state = get()
    if (state.dialog?.onClose) {
      state.dialog.onClose()
    }
    set({ dialog: null })
  },
}))
