import { Link, Outlet } from '@tanstack/react-router'

export function StorybookLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-14 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link to="/storybook" className="text-sm font-semibold text-gray-900">
                Storybook
              </Link>
              <nav className="flex items-center gap-4 text-sm">
                <Link
                  to="/storybook"
                  activeProps={{ className: 'text-gray-900' }}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Home
                </Link>
                <Link
                  to="/storybook/ui"
                  activeProps={{ className: 'text-gray-900' }}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  UI Kit
                </Link>
              </nav>
            </div>

            <Link
              to="/"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Back to App
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}
