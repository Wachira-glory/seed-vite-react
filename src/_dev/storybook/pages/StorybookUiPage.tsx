import { Skeleton } from '@/components/ui/Skeleton'
import { Loader } from '@/components/ui/Loader'
import { SeoHead } from '@/components/ui/SeoHead'
import { ModalDemo } from '../components/ModalDemo'

export default function StorybookUiPage() {
  return (
    <div className="space-y-8">
      <SeoHead title="UI Kit" description="Shared UI building blocks and example states." />

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">UI Kit</h1>
        <p className="mt-2 text-sm text-gray-600">
          Quick previews of shared UI components and common states.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">Loader</div>
          <div className="mt-4 flex items-center justify-center">
            <Loader />
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">Skeleton</div>
          <div className="mt-4 space-y-3">
            <Skeleton className="h-4 w-2/3 bg-slate-200" />
            <Skeleton className="h-4 w-full bg-slate-100" />
            <Skeleton className="h-4 w-5/6 bg-slate-100" />
            <Skeleton className="h-10 w-32 bg-slate-200 rounded-lg" />
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:col-span-2">
          <div className="text-sm font-semibold text-gray-900">Global Modal</div>
          <p className="mt-2 text-sm text-gray-600">
            Uses the global modal system via <code>useModal</code>.
          </p>
          <div className="mt-4">
            <ModalDemo />
          </div>
        </section>
      </div>
    </div>
  )
}
