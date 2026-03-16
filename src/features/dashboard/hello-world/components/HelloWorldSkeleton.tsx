import { Skeleton } from '@/components/ui/Skeleton'

export function HelloWorldSkeleton() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header Skeleton */}
      <header className="mb-12 text-center flex flex-col items-center">
        <Skeleton className="h-10 w-64 mb-4 bg-slate-200" />
        <Skeleton className="h-6 w-96 bg-slate-200" />
      </header>

      {/* Cards Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-96 flex flex-col">
            <div className="p-6 border-b border-gray-100 bg-gray-50/50">
              <Skeleton className="h-6 w-48 mb-2 bg-slate-200" />
              <Skeleton className="h-4 w-full bg-slate-100" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-center space-y-4">
              <Skeleton className="h-8 w-3/4 mx-auto bg-slate-100" />
              <Skeleton className="h-20 w-full bg-slate-50" />
              <Skeleton className="h-10 w-1/2 mx-auto bg-slate-200" />
            </div>
          </div>
        ))}
      </div>

      {/* Info Section Skeleton */}
      <div className="mt-16 bg-blue-50 p-8 rounded-xl border border-blue-100">
        <Skeleton className="h-8 w-48 mb-4 bg-blue-200/50" />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Skeleton className="h-5 w-40 bg-blue-200/50" />
            <Skeleton className="h-16 w-full bg-blue-100/50" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-40 bg-blue-200/50" />
            <Skeleton className="h-16 w-full bg-blue-100/50" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-5 w-40 bg-blue-200/50" />
            <Skeleton className="h-16 w-full bg-blue-100/50" />
          </div>
        </div>
      </div>
    </div>
  )
}
