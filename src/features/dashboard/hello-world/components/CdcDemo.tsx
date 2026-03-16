import { useState } from 'react'
import { useCdc } from '../hooks/useCdc'
import { RefreshCw, Trash2, Edit2, Check, X } from 'lucide-react'

export function CdcDemo() {
  const { posts, status, addPost, deletePost, updatePost, refresh } = useCdc()
  const [newPost, setNewPost] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editContent, setEditContent] = useState('')

  const handleAdd = async () => {
    if (!newPost.trim()) return
    await addPost(newPost)
    setNewPost('')
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      await deletePost(id)
    }
  }

  const startEdit = (id: number, content: string) => {
    setEditingId(id)
    setEditContent(content)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditContent('')
  }

  const saveEdit = async (id: number) => {
    if (!editContent.trim()) return
    await updatePost(id, editContent)
    setEditingId(null)
    setEditContent('')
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
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor()}`}>
            {status.toUpperCase()}
          </span>
          <button 
            onClick={refresh} 
            className="p-1 text-gray-400 hover:text-blue-600 transition-colors rounded-full hover:bg-gray-100"
            title="Refresh List"
          >
            <RefreshCw size={14} />
          </button>
        </div>
        <span className="text-xs text-gray-500">
          Table: <span className="font-mono font-bold">realtime_posts</span>
        </span>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="Add a new post..."
          className="flex-1 border rounded px-3 py-2"
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors"
        >
          Add
        </button>
      </div>

      <div className="bg-gray-50 rounded p-4 h-40 overflow-y-auto border border-gray-100">
        <p className="text-xs text-gray-500 mb-2">Live Feed (Last 10):</p>
        
        {posts.length === 0 ? (
          <p className="text-gray-400 italic text-sm">No posts yet...</p>
        ) : (
          <ul className="space-y-2">
            {posts.map((post) => (
              <li key={post.id} className="bg-white p-2 rounded shadow-sm text-sm border border-gray-100 animate-in fade-in slide-in-from-top-1 duration-300 group">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>#{post.id}</span>
                  <div className="flex items-center gap-2">
                    <span>{new Date(post.created_at).toLocaleTimeString()}</span>
                    <div className="flex gap-1">
                      {editingId === post.id ? (
                        <>
                          <button onClick={() => saveEdit(post.id)} className="text-green-600 hover:text-green-800"><Check size={14} /></button>
                          <button onClick={cancelEdit} className="text-red-600 hover:text-red-800"><X size={14} /></button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(post.id, post.content)} className="text-blue-600 hover:text-blue-800"><Edit2 size={14} /></button>
                          <button onClick={() => handleDelete(post.id)} className="text-red-600 hover:text-red-800"><Trash2 size={14} /></button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {editingId === post.id ? (
                  <input
                    type="text"
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full border rounded px-2 py-1 text-sm"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(post.id)
                      if (e.key === 'Escape') cancelEdit()
                    }}
                  />
                ) : (
                  <p className="text-gray-800">{post.content}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      
      <div className="mt-4 text-xs text-gray-500 bg-yellow-50 p-2 rounded border border-yellow-100">
        Requires <strong>realtime_posts</strong> table with Realtime enabled!
      </div>
    </div>
  )
}
