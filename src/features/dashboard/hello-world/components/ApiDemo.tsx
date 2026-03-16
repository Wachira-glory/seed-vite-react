import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

export function ApiDemo() {
  const queryClient = useQueryClient()
  const [updating, setUpdating] = useState(false)

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['hello-world'],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800))
      return { message: 'Hello from Server State!', timestamp: new Date().toISOString() }
    },
    refetchInterval: 10000 // Refetch every 10s to show updates
  })

  const handleOptimisticUpdate = async () => {
    setUpdating(true)
    // Simulate mutation
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // Optimistically update cache
    queryClient.setQueryData(['hello-world'], (old: any) => ({
      ...old,
      message: 'Optimistically Updated!',
      timestamp: new Date().toISOString()
    }))
    setUpdating(false)
  }

  return (
    <div className="text-center">
      {isLoading ? (
        <div className="flex justify-center p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : isError ? (
        <div className="text-red-500 text-center p-4">
          Error: {(error as Error).message}
        </div>
      ) : (
        <>
          <p className="text-lg font-medium text-gray-800 mb-2">{new String(data?.message || '').trim()}</p>
          <p className="text-xs text-gray-400 mb-6">
            Last fetched: {new Date(data?.timestamp || '').toLocaleTimeString()}
          </p>
          
          <button
            onClick={handleOptimisticUpdate}
            disabled={updating}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
          >
            {updating ? 'Updating...' : 'Optimistic Update'}
          </button>
        </>
      )}
    </div>
  )
}
