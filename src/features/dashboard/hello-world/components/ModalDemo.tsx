import { useModal } from '@/hooks/useModal'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const demoSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
})

type DemoFormData = z.infer<typeof demoSchema>

export function ModalDemo() {
  const { openModal, closeModal } = useModal()

  const handleOpenSimpleModal = () => {
    openModal({
      title: 'Simple Modal',
      content: (
        <div className="space-y-4">
          <p className="text-gray-600">
            This is a simple modal dialog invoked using the global <code>useModal</code> hook.
          </p>
          <p className="text-gray-600">
            It renders whatever content you pass to it.
          </p>
        </div>
      ),
      footer: (
        <button
          onClick={closeModal}
          className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
        >
          Close
        </button>
      )
    })
  }

  const handleOpenFormModal = () => {
    openModal({
      title: 'Form Modal with Validation',
      size: 'lg',
      content: <DemoFormWrapper closeModal={closeModal} />
    })
  }

  const handleOpenRichModal = () => {
    openModal({
      size: 'md',
      // No default title, we'll build a custom header
      content: (
        <div className="text-center">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 h-32 rounded-t-lg -mt-6 -mx-6 mb-6 flex items-center justify-center">
            <svg className="w-16 h-16 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Unlock Pro Features</h3>
          <p className="text-gray-500 mb-6">
            Get access to advanced analytics, unlimited projects, and priority support.
          </p>
          
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <span className="text-purple-600 mr-3">✓</span>
              <span className="text-sm text-purple-900 font-medium">Unlimited Data History</span>
            </div>
            <div className="flex items-center p-3 bg-purple-50 rounded-lg">
              <span className="text-purple-600 mr-3">✓</span>
              <span className="text-sm text-purple-900 font-medium">Custom Reports</span>
            </div>
          </div>
        </div>
      ),
      footer: (
        <button
          onClick={closeModal}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
        >
          Upgrade Now
        </button>
      )
    })
  }

  const handleOpenForcedModal = () => {
    openModal({
      title: 'Important Action Required',
      closeOnOverlayClick: false, // User must interact with buttons
      content: (
        <div>
          <p className="text-gray-600 mb-4">
            This modal <strong>cannot be closed</strong> by clicking the background overlay. You must explicitly click a button.
          </p>
          <p className="text-sm text-red-500 bg-red-50 p-3 rounded border border-red-100">
            Use this for critical confirmations where accidental dismissal would be bad.
          </p>
        </div>
      ),
      footer: (
        <div className="flex justify-end space-x-3 w-full">
          <button
            onClick={closeModal}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={closeModal}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            I Understand
          </button>
        </div>
      )
    })
  }

  return (
    <div>
      
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <button
          onClick={handleOpenSimpleModal}
          className="col-span-1 py-2 px-4 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg text-sm font-medium transition-colors"
        >
          Simple
        </button>
        <button
          onClick={handleOpenFormModal}
          className="col-span-1 py-2 px-4 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg text-sm font-medium transition-colors"
        >
          Form
        </button>
        <button
          onClick={handleOpenRichModal}
          className="col-span-1 py-2 px-4 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors"
        >
          Rich UI
        </button>
        <button
          onClick={handleOpenForcedModal}
          className="col-span-1 py-2 px-4 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors"
        >
          Forced
        </button>
      </div>
    </div>
  )
}

function DemoFormWrapper({ closeModal }: { closeModal: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DemoFormData>({
    resolver: zodResolver(demoSchema),
  })

  const onSubmit = (data: DemoFormData) => {
    alert(`Form Validated & Saved: ${JSON.stringify(data)}`)
    closeModal()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <p className="text-sm text-gray-500 mb-4">
        This modal uses <code>react-hook-form</code> and <code>zod</code> for validation.
      </p>
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          {...register('name')}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="John Doe"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          {...register('email')}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="bg-gray-50 -mx-6 -mb-6 px-6 py-3 mt-6 flex flex-col sm:flex-row-reverse gap-2 rounded-b-lg">
        <button
          type="submit"
          className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
        >
          Save Changes
        </button>
        <button
          type="button"
          onClick={closeModal}
          className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
