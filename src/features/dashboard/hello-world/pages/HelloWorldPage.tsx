import { ApiDemo } from '../components/ApiDemo'
import { EchoWebSocketDemo } from '../components/EchoWebSocketDemo'
import { BroadcastDemo } from '../components/BroadcastDemo'
import { PresenceDemo } from '../components/PresenceDemo'
import { CdcDemo } from '../components/CdcDemo'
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
              Fetches data from an API and caches it. The "Update" button modifies the cache directly (optimistic update).
            </p>
          </div>
          <div className="p-6">
            <ApiDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">2a. Realtime (Legacy Echo)</h2>
            <p className="mt-2 text-sm text-gray-600">
              Connects to a public WebSocket echo server. Demonstrates raw WebSocket connection handling.
            </p>
          </div>
          <div className="p-6">
            <EchoWebSocketDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">2b. Realtime (Broadcast)</h2>
            <p className="mt-2 text-sm text-gray-600">
              Supabase Broadcast: Sends ephemeral messages to other connected clients without persisting to the database.
            </p>
          </div>
          <div className="p-6">
            <BroadcastDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">2c. Realtime (Presence)</h2>
            <p className="mt-2 text-sm text-gray-600">
              Supabase Presence: Shows who is currently online in the "presence_room".
            </p>
          </div>
          <div className="p-6">
            <PresenceDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">2d. Realtime (CDC)</h2>
            <p className="mt-2 text-sm text-gray-600">
              Supabase Postgres Changes: Listens to INSERT/UPDATE/DELETE events on `realtime_posts`.
            </p>
          </div>
          <div className="p-6">
            <CdcDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">3. Ephemeral State</h2>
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
            <h2 className="text-xl font-bold text-gray-900">4. Persisted State</h2>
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
            <h2 className="text-xl font-bold text-gray-900">5. Error Handling</h2>
            <p className="mt-2 text-sm text-gray-600">
              Demonstrates the global Error Boundary. When a component throws a render error, it's caught at the root.
            </p>
          </div>
          <div className="p-6">
            <ErrorBoundaryDemo />
          </div>
        </section>

        <section className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50">
            <h2 className="text-xl font-bold text-gray-900">6. Global Modal</h2>
            <p className="mt-2 text-sm text-gray-600">
              Demonstrates the global modal system. Using <code>useModal</code>, you can invoke dynamic dialogs.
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
