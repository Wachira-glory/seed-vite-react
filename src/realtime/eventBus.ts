type Listener = (payload: any) => void

const listeners: Record<string, Listener[]> = {}

export function on(event: string, callback: Listener) {
  if (!listeners[event]) listeners[event] = []
  listeners[event].push(callback)
  return () => {
    listeners[event] = listeners[event].filter((l) => l !== callback)
  }
}

export function emit(event: string, payload: any) {
  if (!listeners[event]) return
  listeners[event].forEach((l) => l(payload))
}
