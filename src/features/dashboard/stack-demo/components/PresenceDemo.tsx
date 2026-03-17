import { usePresence } from '../hooks/usePresence'

export function PresenceDemo() {
  const { onlineUsers, myId, status } = usePresence()

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-100'
      case 'connecting': return 'text-yellow-600 bg-yellow-100'
      case 'disconnected': return 'text-gray-600 bg-gray-100'
      case 'error': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor()}`}>
          {status.toUpperCase()}
        </span>
        <span className="text-xs text-gray-500">
          My ID: <span className="font-mono font-bold">{myId}</span>
        </span>
      </div>

      <div className="bg-gray-50 rounded p-4 h-40 overflow-y-auto border border-gray-100">
        <p className="text-xs text-gray-500 mb-2">Online Users ({onlineUsers.length}):</p>
        
        {onlineUsers.length === 0 ? (
          <p className="text-gray-400 italic text-sm">Waiting for users...</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {onlineUsers.map((user) => (
              <div 
                key={user.user_id}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border ${
                  user.user_id === myId 
                    ? 'bg-blue-100 text-blue-800 border-blue-200' 
                    : 'bg-white text-gray-700 border-gray-200'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="font-mono">{user.user_id}</span>
                {user.user_id === myId && <span className="text-[10px] opacity-75">(You)</span>}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="mt-4 text-xs text-gray-500 bg-blue-50 p-2 rounded">
        Open this page in another tab to see a new user appear instantly!
      </div>
    </div>
  )
}
