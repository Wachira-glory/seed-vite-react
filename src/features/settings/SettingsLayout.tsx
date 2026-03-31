import { Outlet, Link } from '@tanstack/react-router'

export function SettingsLayout() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <nav className="flex items-center">
        <Link
          to="/stack-demo"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          Back to Dashboard
        </Link>
      </nav>

      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Settings</h1>
          <p className="mt-1 text-sm text-gray-600">
            Configure your account and payment channels.
          </p>
        </div>

      </header>

      <Outlet />
    </div>
  )
}
