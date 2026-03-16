import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { WebSocketClient } from './websocket'
import * as eventBus from './eventBus'

// Mock the eventBus
vi.mock('./eventBus', () => ({
  emit: vi.fn(),
  on: vi.fn(),
  off: vi.fn()
}))

// Mock the global WebSocket object
class MockWebSocket {
  url: string
  readyState: number
  onopen: (() => void) | null = null
  onclose: (() => void) | null = null
  onmessage: ((event: any) => void) | null = null
  onerror: ((error: any) => void) | null = null

  static OPEN = 1 // Add this to fix the test

  constructor(url: string) {
    this.url = url
    this.readyState = 0 // CONNECTING
    
    // Auto-connect after a tiny delay for tests
    setTimeout(() => {
      this.readyState = MockWebSocket.OPEN
      if (this.onopen) this.onopen()
    }, 10)
  }

  send = vi.fn()
  close = vi.fn(() => {
    this.readyState = 3 // CLOSED
    if (this.onclose) this.onclose()
  })
}

describe('WebSocketClient', () => {
  let originalWebSocket: any

  beforeEach(() => {
    vi.clearAllMocks()
    originalWebSocket = global.WebSocket
    global.WebSocket = MockWebSocket as any
  })

  afterEach(() => {
    global.WebSocket = originalWebSocket
  })

  it('should emit connecting event on connect', () => {
    const client = new WebSocketClient('ws://localhost', 'test')
    client.connect()
    
    expect(eventBus.emit).toHaveBeenCalledWith('test.ws.connecting', {})
  })

  it('should emit connected event when socket opens', async () => {
    const client = new WebSocketClient('ws://localhost', 'test')
    client.connect()
    
    // Wait for the mock socket to "open"
    await new Promise(resolve => setTimeout(resolve, 20))
    
    expect(eventBus.emit).toHaveBeenCalledWith('test.ws.connected', {})
  })

  it('should parse and emit structured messages', async () => {
    const client = new WebSocketClient('ws://localhost', 'test')
    client.connect()
    await new Promise(resolve => setTimeout(resolve, 20))

    // Dig into the client to trigger the onmessage handler directly for testing
    const wsInstance = (client as any).socket
    wsInstance.onmessage({
      data: JSON.stringify({ type: 'price_update', payload: { price: 100 } })
    })

    expect(eventBus.emit).toHaveBeenCalledWith('test.price_update', { price: 100 })
  })

  it('should emit raw event for unstructured messages', async () => {
    const client = new WebSocketClient('ws://localhost', 'test')
    client.connect()
    await new Promise(resolve => setTimeout(resolve, 20))

    const wsInstance = (client as any).socket
    const rawData = { some: 'random data' }
    wsInstance.onmessage({
      data: JSON.stringify(rawData)
    })

    expect(eventBus.emit).toHaveBeenCalledWith('test.raw', rawData)
  })

  it('should stringify and send messages if connected', async () => {
    const client = new WebSocketClient('ws://localhost', 'test')
    client.connect()
    await new Promise(resolve => setTimeout(resolve, 20))

    client.send('action', { do: 'something' })
    
    const wsInstance = (client as any).socket
    expect(wsInstance.send).toHaveBeenCalledWith(
      JSON.stringify({ type: 'action', payload: { do: 'something' } })
    )
  })
})
