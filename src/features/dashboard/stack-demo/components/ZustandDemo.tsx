import { useHelloStore } from '../stores/helloStore'

export function ZustandEphemeralDemo() {
  const { count, increment, decrement } = useHelloStore()

  return (
    <div>
        <div className="bg-gray-50 rounded-lg p-6 text-center mb-4">
          <div className="text-4xl font-bold text-gray-800 mb-6">{count}</div>
          <div className="flex justify-center gap-4">
            <button
              onClick={decrement}
              className="w-12 h-12 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
            </button>
            <button
              onClick={increment}
              className="w-12 h-12 flex items-center justify-center bg-blue-600 rounded-full shadow-sm text-white hover:bg-blue-700 transition-all active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            </button>
          </div>
        </div>
        <p className="text-xs text-center text-gray-400 italic">
          Use for: UI state, filters, ephemeral forms, temporary data.
        </p>
      </div>
    )
}

export function ZustandPersistedDemo() {
  const { persistedCount, incrementPersisted, resetPersisted } = useHelloStore()

  return (
    <div>
        <div className="bg-purple-50 rounded-lg p-6 text-center border border-purple-100 mb-4">
          <div className="text-4xl font-bold text-purple-900 mb-6">{persistedCount}</div>
          <div className="flex justify-center gap-3">
            <button
              onClick={resetPersisted}
              className="px-4 py-2 bg-white border border-purple-200 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-50 transition-colors"
            >
              Reset
            </button>
            <button
              onClick={incrementPersisted}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 shadow-sm transition-all active:scale-95"
            >
              Increment
            </button>
          </div>
        </div>
        <p className="text-xs text-center text-gray-400 italic">
          Use for: User preferences, themes, shopping carts, drafts.
        </p>
      </div>
    )
}
