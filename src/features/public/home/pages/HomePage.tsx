import { Link } from '@tanstack/react-router'
import { SvgIcon } from '@/components/ui/SvgIcon'
import { SeoHead } from '@/components/ui/SeoHead'

export default function HomePage() {
  const reactLogo = '/assets/react.svg'
  const viteLogo = '/assets/vite.svg'
  const tanstackLogo = '/assets/tanstack.svg'
  const zustandLogo = '/assets/zustand.svg'
  const websocketLogo = '/assets/websocket.svg'

  return (
    <div className="max-w-5xl mx-auto p-8">
      <SeoHead 
        title="Home" 
        description="A modern, scalable frontend architecture demo for realtime applications."
      />
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Welcome to the Stack Demo
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          A reference implementation for a modern, scalable frontend architecture designed for realtime applications.
        </p>
      </div>

      {/* Feature Link */}
      <div className="mb-16 transform hover:-translate-y-1 transition-transform duration-300">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 shadow-xl text-white flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-8">
            <h2 className="text-2xl font-bold mb-2">🚀 Live Architecture Demo</h2>
            <p className="text-blue-100 opacity-90">
              See the components in action: API fetching, WebSocket streaming, and Global State synchronization working together.
            </p>
          </div>
          <Link
            to="/hello-world"
            className="whitespace-nowrap px-8 py-3 bg-white text-blue-700 font-bold rounded-lg shadow-md hover:bg-blue-50 transition-colors"
          >
            Go to Hello World &rarr;
          </Link>
        </div>
      </div>

      {/* Architecture Overview */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Core Technology Stack</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TechCard
            title="Vite + React"
            description="High-performance build tool and component-based UI library."
            color="bg-purple-100 text-purple-700"
            icons={[viteLogo, reactLogo]}
          />
          <TechCard
            title="TanStack Router"
            description="Type-safe routing with built-in search param handling and loaders."
            color="bg-emerald-100 text-emerald-700"
            icons={[tanstackLogo]}
          />
          <TechCard
            title="TanStack Query"
            description="Powerful server state management for fetching, caching, and updating asynchronous data."
            color="bg-red-100 text-red-700"
            icons={[tanstackLogo]}
          />
          <TechCard
            title="Zustand"
            description="Small, fast, and scalable bearbones state-management solution for client state."
            color="bg-orange-100 text-orange-700"
            icons={[zustandLogo]}
          />
          <TechCard
            title="WebSockets"
            description="Real-time bidirectional communication layer for streaming data."
            color="bg-cyan-100 text-cyan-700"
            icons={[websocketLogo]}
          />
          <TechCard
            title="Event Bus"
            description="Decoupled event handling to bridge WebSockets and Application State."
            color="bg-pink-100 text-pink-700"
          />
        </div>
      </div>

      {/* Data Flow Diagram */}
      <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">How it connects</h2>
        <div className="space-y-4 text-slate-700">
          <div className="flex items-start">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold mr-4">1</span>
            <p><strong>Initialization:</strong> The app boots up, initializing the global <code>Event Processor</code> via the <code>Providers</code> component.</p>
          </div>
          <div className="flex items-start">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold mr-4">2</span>
            <p><strong>Realtime Data:</strong> The <code>WebSocket Service</code> connects to the stream and emits events (e.g., <code>ws.connected</code>, <code>market.update</code>) to the global <code>Event Bus</code>.</p>
          </div>
          <div className="flex items-start">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold mr-4">3</span>
            <p><strong>State Sync:</strong> The <code>Event Processor</code> listens for these events and updates the corresponding <code>Zustand Store</code>.</p>
          </div>
          <div className="flex items-start">
            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold mr-4">4</span>
            <p><strong>UI Update:</strong> React components subscribed to the store automatically re-render with the latest data.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function TechCard({ title, description, color, icons = [] }: { title: string; description: string; color: string, icons?: string[] }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${color}`}>
          {title}
        </span>
        {icons.length > 0 && (
          <div className="flex space-x-2">
            {icons.map((icon, idx) => (
              <SvgIcon key={idx} src={icon} alt={`${title} icon`} size="md" />
            ))}
          </div>
        )}
      </div>
      <p className="text-slate-600 text-sm leading-relaxed flex-grow">
        {description}
      </p>
    </div>
  )
}
