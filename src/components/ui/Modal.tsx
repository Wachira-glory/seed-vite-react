import { useUiStore, DialogOptions } from '@/stores/uiStore'
import { Fragment } from 'react'

export function Modal() {
  const { dialog, closeDialog } = useUiStore()

  if (!dialog) return null

  const {
    title,
    content,
    footer,
    size = 'md',
    closeOnOverlayClick = true,
    onClose,
  } = dialog

  const handleClose = () => {
    closeDialog()
  }

  const handleOverlayClick = (e: React.MouseEvent) => {
    // Only close if the clicked element is the overlay (fixed inset-0 wrapper)
    // AND closeOnOverlayClick is true
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      handleClose()
    }
  }

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'sm:max-w-sm'
      case 'lg': return 'sm:max-w-xl'
      case 'xl': return 'sm:max-w-2xl'
      case 'full': return 'sm:max-w-5xl'
      case 'md':
      default: return 'sm:max-w-lg'
    }
  }

  return (
    <div className="relative z-[100]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-900/75 transition-opacity backdrop-blur-sm" 
        aria-hidden="true"
      />

      <div 
        className="fixed inset-0 z-[100] overflow-y-auto"
        onClick={handleOverlayClick} // This handler receives clicks from the overlay space
      >
        <div 
          className="flex min-h-full items-center justify-center p-4 text-center pointer-events-none" // pointer-events-none ensures clicks pass through flex container if needed, but we handle it via target check
        >
          
          {/* Modal Panel */}
          <div 
            className={`relative transform overflow-hidden rounded-lg bg-white text-left shadow-2xl transition-all sm:w-full border border-gray-100 ${getSizeClasses()} pointer-events-auto`} // Re-enable pointer events for the modal content
          >
            
            {/* Header */}
            {title && (
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    {title}
                  </h3>
                  <button
                    onClick={handleClose}
                    className="text-gray-400 hover:text-gray-500 focus:outline-none"
                  >
                    <span className="sr-only">Close</span>
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* Content */}
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6">
              {content}
            </div>

            {/* Footer */}
            {footer && (
              <div className="bg-gray-50 px-4 py-3 sm:px-6 flex flex-col sm:flex-row-reverse gap-2">
                {footer}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper component for standard confirmation usage
export function ConfirmationContent({ 
  message, 
  onConfirm, 
  onCancel, 
  confirmText = 'Confirm', 
  cancelText = 'Cancel',
  variant = 'info' 
}: { 
  message: string
  onConfirm: () => void
  onCancel: () => void
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
}) {
  const getIcon = () => {
    switch (variant) {
      case 'danger':
        return (
          <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
            <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        )
      case 'warning':
        return (
          <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-yellow-100 sm:mx-0 sm:h-10 sm:w-10">
            <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        )
      default:
        return (
          <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
            <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        )
    }
  }

  const getButtonClass = () => {
    switch (variant) {
      case 'danger': return 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
      case 'warning': return 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500'
      default: return 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
    }
  }

  return (
    <div className="sm:flex sm:items-start">
      {getIcon()}
      <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
        <div className="mt-2">
          <p className="text-sm text-gray-500">{message}</p>
        </div>
      </div>
    </div>
  )
}
