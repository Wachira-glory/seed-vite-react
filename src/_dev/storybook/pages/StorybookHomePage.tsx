import { Link } from '@tanstack/react-router'
import { SeoHead } from '@/components/ui/SeoHead'

export default function StorybookHomePage() {
  return (
    <div className="space-y-6">
      <SeoHead title="Storybook" description="Internal UI development pages." />

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Storybook</h1>
        <p className="mt-2 text-sm text-gray-600">
          Internal pages for quickly previewing UI states and interactions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          to="/storybook/ui"
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="text-sm font-semibold text-gray-900">UI Kit</div>
          <div className="mt-1 text-sm text-gray-600">
            Shared UI building blocks, typical states, and usage examples.
          </div>
        </Link>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">Add Pages</div>
          <div className="mt-1 text-sm text-gray-600">
            Create new pages under <span className="font-mono">src/_dev/storybook/pages</span>.
          </div>
        </div>
      </div>
    </div>
  )
}
