import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'

interface Todo {
  userId: number
  id: number
  title: string
  completed: boolean
}

export function useTodoQuery(todoId: number) {
  const queryClient = useQueryClient()
  const queryKey = ['todo', todoId]

  const { data: todo, isLoading, isError } = useQuery({
    queryKey,
    queryFn: () => api(`/todos/${todoId}`),
  })

  const updateTitle = () => {
    // Optimistically update the cache
    queryClient.setQueryData(queryKey, (old: Todo | undefined) => {
      if (!old) return old
      return {
        ...old,
        title: `Updated at ${new Date().toLocaleTimeString()}`,
      }
    })
  }

  return { todo, isLoading, isError, updateTitle }
}
