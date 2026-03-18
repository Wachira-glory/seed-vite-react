import type { ConnectionStatus } from '@/features/dashboard/stack-demo/stores/helloStore'

export function StatusWidget({
  status,
  count,
  lastError
}: {
  status: ConnectionStatus
  count: number
  lastError: string | null
}) {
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
    <div className="fixed bottom-6 right-6 z-50 w-[280px] rounded-xl border border-gray-200 bg-white shadow-lg">
      <div className="p-3 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</span>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor()}`} />
            <span className="text-xs font-medium text-gray-700 capitalize">{status}</span>
          </div>
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 font-medium">Global Count</span>
          <span className="font-bold text-slate-900 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
            {count}
          </span>
        </div>
        {status === 'error' && lastError && (
          <div className="mt-2 text-xs text-red-600 bg-red-50 border border-red-100 rounded px-2 py-1">
            {lastError}
          </div>
        )}
      </div>
    </div>
  )
}
