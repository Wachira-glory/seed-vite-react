import { ApiDemo } from '../components/ApiDemo'
import { WebSocketDemo } from '../components/WebSocketDemo'
import { ZustandEphemeralDemo, ZustandPersistedDemo } from '../components/ZustandDemo'
import { ErrorBoundaryDemo } from '../components/ErrorBoundaryDemo'
import { ModalDemo } from '../components/ModalDemo'
import { SeoHead } from '@/components/ui/SeoHead'

export default function HelloWorldPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <SeoHead 
        title="Hello World" 
        description="Interactive demo of the frontend architecture components."
        keywords="react, architecture, demo, api, websocket, zustand"
      />
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Frontend Architecture Demo
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          This page demonstrates how different architectural components work together in our application.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">1. Server State (TanStack Query)</h2>
            <p className="mt-2 text-sm text-gray-600">
              Fetches data from an API and caches it. The "Update" button modifies the cache directly (optimistic update), showing how we can mutate server state without refetching immediately.
            </p>
          </div>
          <div className="p-6">
            <ApiDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">2. Realtime (WebSocket)</h2>
            <p className="mt-2 text-sm text-gray-600">
              Connects to a WebSocket server. Messages are sent via the socket and received messages are dispatched through a global Event Bus, which components can subscribe to.
            </p>
          </div>
          <div className="p-6">
            <WebSocketDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">3a. Ephemeral State</h2>
            <p className="mt-2 text-sm text-gray-600">
              Manages global client-side state. This counter persists across navigation but resets on refresh.
            </p>
          </div>
          <div className="p-6">
            <ZustandEphemeralDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">3b. Persisted State</h2>
            <p className="mt-2 text-sm text-gray-600">
              State synced with LocalStorage via middleware. Survives page refreshes.
            </p>
          </div>
          <div className="p-6">
            <ZustandPersistedDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">4. Error Handling</h2>
            <p className="mt-2 text-sm text-gray-600">
              Demonstrates the global Error Boundary. When a component throws a render error, it's caught at the root, preventing the whole app from crashing.
            </p>
          </div>
          <div className="p-6">
            <ErrorBoundaryDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">5. Global Modal</h2>
            <p className="mt-2 text-sm text-gray-600">
              Demonstrates the global modal system. Using <code>useModal</code>, you can invoke dynamic dialogs from anywhere without local state.
            </p>
          </div>
          <div className="p-6">
            <ModalDemo />
          </div>
        </section>
      </div>
    </div>
  )
}
