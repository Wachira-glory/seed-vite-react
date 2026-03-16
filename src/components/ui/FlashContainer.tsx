import { useEffect, useState } from 'react'
import { FlashMessage, useUiStore } from '@/stores/uiStore'
import { twMerge } from 'tailwind-merge'

function FlashItem({ flash }: { flash: FlashMessage }) {
  const removeFlash = useUiStore((state) => state.removeFlash)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Small delay to allow enter animation
    requestAnimationFrame(() => setIsVisible(true))
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => removeFlash(flash.id), 300) // Wait for exit animation
  }

  const getColors = () => {
    switch (flash.type) {
      case 'success':
        return 'bg-green-50 text-green-800 border-green-200'
      case 'error':
        return 'bg-red-50 text-red-800 border-red-200'
      case 'warning':
        return 'bg-yellow-50 text-yellow-800 border-yellow-200'
      default:
        return 'bg-blue-50 text-blue-800 border-blue-200'
    }
  }

  return (
    <div
      className={twMerge(
        'mb-3 p-4 rounded-lg border shadow-sm flex justify-between items-start transition-all duration-300 transform',
        getColors(),
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      )}
      role="alert"
    >
      <div className="flex-1 text-sm font-medium">{flash.message}</div>
      <button
        onClick={handleClose}
        className="ml-4 inline-flex text-gray-400 hover:text-gray-600 focus:outline-none"
      >
        <span className="sr-only">Close</span>
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

export function FlashContainer() {
  const flashes = useUiStore((state) => state.flashes)

  return (
    <div className="fixed top-4 right-4 z-50 w-80 flex flex-col pointer-events-none">
      <div className="pointer-events-auto">
        {flashes.map((flash) => (
          <FlashItem key={flash.id} flash={flash} />
        ))}
      </div>
    </div>
  )
}
