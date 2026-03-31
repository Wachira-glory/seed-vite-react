import { SeoHead } from '@/components/ui/SeoHead'

export default function SettingHomePage() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <SeoHead title="Settings" description="Account settings" />
      <h2 className="text-xl font-bold text-gray-900">Settings Home</h2>
      <p className="mt-2 text-sm text-gray-600">
        Manage your account preferences and configuration.
      </p>
    </div>
  )
}
