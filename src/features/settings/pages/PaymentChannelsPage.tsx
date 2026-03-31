import { SeoHead } from '@/components/ui/SeoHead'

export default function PaymentChannelsPage() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <SeoHead title="Payment Channels" description="Payment channel configuration" />
      <h2 className="text-xl font-bold text-gray-900">Payment Channels</h2>
      <p className="mt-2 text-sm text-gray-600">
        Configure payment providers and channels.
      </p>
    </div>
  )
}
