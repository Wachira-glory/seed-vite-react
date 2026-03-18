import { Link, Outlet } from '@tanstack/react-router'
import { Suspense } from 'react'
import { Loader } from '@/components/ui/Loader'
import { UserAvatar } from '@/features/public/auth/components/UserAvatar'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'

export function DashboardLayout() {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white shadow z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-gray-800">Stack Demo</span>
              </div>
              <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link
                  to="/"
                  activeProps={{ className: 'border-blue-500 text-gray-900' }}
                  className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors h-16"
                >
                  Home
                </Link>
                <Link
                  to="/stack-demo"
                  activeProps={{ className: 'border-blue-500 text-gray-900' }}
                  className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors h-16"
                >
                  Stack Demo
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center">
              <UserAvatar />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 relative">
        <div className="max-w-7xl mx-auto w-full">
          <Breadcrumbs />
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
