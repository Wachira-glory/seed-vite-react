import { Link, Outlet } from '@tanstack/react-router'
import { Suspense, useEffect } from 'react'
import { Loader } from '@/components/ui/Loader'
import { UserAvatar } from '@/features/public/auth/components/UserAvatar'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { useHelloStore } from '@/features/dashboard/hello-world/stores/helloStore'
import { setupHelloEventProcessor } from '@/features/dashboard/hello-world/services/eventProcessor'

export function DashboardLayout() {
  const { status, count } = useHelloStore()

  // Initialize feature-specific event processor when layout mounts
  useEffect(() => {
    setupHelloEventProcessor()
  }, [])

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return 'bg-green-500'
      case 'connecting': return 'bg-yellow-500'
      case 'disconnected': return 'bg-gray-400'
      case 'error': return 'bg-red-500'
      default: return 'bg-gray-400'
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white shadow z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-gray-800">Hello World</span>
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
                  to="/hello-world"
                  activeProps={{ className: 'border-blue-500 text-gray-900' }}
                  className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors h-16"
                >
                  Hello World
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Status Indicators from HelloLayout */}
              <div className="hidden md:flex items-center space-x-6 text-sm mr-4">
                <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-md">
                  <span className="text-slate-500 font-medium">Global Count:</span>
                  <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded shadow-sm">
                    {count}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-slate-500">Socket:</span>
                  <div className="flex items-center space-x-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor()}`} />
                    <span className="font-medium text-slate-700 capitalize">{status}</span>
                  </div>
                </div>
              </div>
              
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
