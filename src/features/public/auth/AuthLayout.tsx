import { Outlet, Link } from '@tanstack/react-router'
import { useAuthStore } from './stores/authStore'
import { ArrowLeft } from 'lucide-react'

export function AuthLayout() {
  const { error: storeError } = useAuthStore()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative">
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8">
        <Link 
          to="/"
          className="flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Home
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          NSE Marketplace
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        {storeError && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600 font-medium text-center">{storeError}</p>
          </div>
        )}
        <Outlet />
      </div>
    </div>
  )
}
