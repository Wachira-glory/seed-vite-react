import { Skeleton } from '@/components/ui/Skeleton'

export function ApiDemoSkeleton() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-blue-600">
        1. API & TanStack Query
      </h3>
      
      <div className="space-y-4">
        <div className="p-4 bg-gray-50 rounded border border-gray-100">
          <Skeleton className="h-4 w-16 mb-2" />
          <Skeleton className="h-6 w-3/4 mb-4" />
          <div className="flex items-center mt-2">
            <Skeleton className="h-4 w-12 mr-2" />
            <Skeleton className="h-5 w-20 rounded" />
          </div>
        </div>
        
        <Skeleton className="h-10 w-full rounded" />
        <Skeleton className="h-3 w-5/6 mt-2" />
      </div>
    </div>
  )
}
