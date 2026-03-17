import { useBroadcast } from '../hooks/useBroadcast'

export function BroadcastDemo() {
  const {
    message,
    setMessage,
    received,
    status,
    lastError,
    sendMessage,
    toggleConnection,
    handleTyping,
    typingUsers
  } = useBroadcast()

  const handleSend = () => {
    sendMessage(message)
    setMessage('')
  }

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
      </div>
      
      <div className="flex gap-2 mb-4">
        <button
          onClick={toggleConnection}
          className={`font-medium py-2 px-4 rounded transition-colors w-full ${
            status === 'connected' 
              ? 'bg-red-100 text-red-700 hover:bg-red-200' 
              : 'bg-green-100 text-green-700 hover:bg-green-200'
          }`}
        >
          {status === 'connected' ? 'Disconnect' : 'Connect'}
        </button>
      </div>

      {lastError && (
        <div className="mb-4 p-2 bg-red-50 text-red-600 text-sm rounded border border-red-100">
          Error: {lastError}
        </div>
      )}
      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value)
            handleTyping()
          }}
          placeholder="Type a message..."
          disabled={status !== 'connected'}
          className="flex-1 border rounded px-3 py-2 disabled:bg-gray-100 disabled:text-gray-400"
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          disabled={status !== 'connected'}
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded transition-colors disabled:bg-green-300 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </div>

      {typingUsers.length > 0 && (
        <div className="text-xs text-gray-500 italic mb-2 h-4">
          {typingUsers.length === 1
            ? `${typingUsers[0]} is typing...`
            : `${typingUsers.length} users are typing...`}
        </div>
      )}

      <div className="bg-gray-50 rounded p-4 h-40 overflow-y-auto border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs text-gray-500">Recent Messages (Supabase Broadcast):</p>
          <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded border border-blue-200">
            Open in multiple tabs to see real-time broadcast!
          </span>
        </div>
        {received.length === 0 ? (
          <p className="text-gray-400 italic text-sm">No messages yet...</p>
        ) : (
          <ul className="space-y-1">
            {received.map((msg, idx) => (
              <li key={idx} className="text-sm text-gray-700 font-mono">
                {msg}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
