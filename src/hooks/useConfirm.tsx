import { useUiStore } from '@/stores/uiStore'
import { ConfirmationContent } from '@/components/ui/Modal'
import { ReactNode } from 'react'

// Type for the confirm function arguments
interface ConfirmOptions {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
}

export function useConfirm() {
  const openDialog = useUiStore((state) => state.openDialog)
  const closeDialog = useUiStore((state) => state.closeDialog)

  const confirm = (options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      const handleConfirm = () => {
        resolve(true)
        closeDialog()
      }

      const handleCancel = () => {
        resolve(false)
        closeDialog()
      }

      const { title, message, confirmText, cancelText, variant = 'info' } = options

      openDialog({
        title,
        size: 'md',
        content: (
          <ConfirmationContent 
            message={message} 
            onConfirm={handleConfirm} 
            onCancel={handleCancel}
            confirmText={confirmText}
            cancelText={cancelText}
            variant={variant}
          />
        ),
        footer: (
          <div className="flex w-full sm:justify-end gap-3">
            <button
              type="button"
              className={`inline-flex w-full justify-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm ${
                variant === 'danger' 
                  ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' 
                  : variant === 'warning'
                    ? 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500'
                    : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
              }`}
              onClick={handleConfirm}
            >
              {confirmText || 'Confirm'}
            </button>
            <button
              type="button"
              className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={handleCancel}
            >
              {cancelText || 'Cancel'}
            </button>
          </div>
        ) as ReactNode,
        onClose: () => resolve(false)
      })
    })
  }

  return { confirm }
}
