import { emit } from './eventBus'

export class WebSocketClient {
  private socket: WebSocket | null = null
  private reconnectTimer: NodeJS.Timeout | null = null
  private shouldReconnect = true
  private url: string
  private channel: string

  constructor(url: string, channel: string = 'global') {
    this.url = url
    this.channel = channel
    this.connect = this.connect.bind(this)
  }

  public connect() {
    if (this.socket) return

    this.shouldReconnect = true
    emit(`${this.channel}.ws.connecting`, {})

    try {
      this.socket = new WebSocket(this.url)

      this.socket.onopen = () => {
        console.log(`[${this.channel}] WebSocket connected`)
        emit(`${this.channel}.ws.connected`, {})
        if (this.reconnectTimer) {
          clearTimeout(this.reconnectTimer)
          this.reconnectTimer = null
        }
      }

      this.socket.onmessage = (event) => {
        let data;
        try {
          data = JSON.parse(event.data)
        } catch (e) {
          // If it's not JSON, treat it as a raw string message
          data = event.data
        }

        if (data && typeof data === 'object' && data.type && data.payload) {
          emit(`${this.channel}.${data.type}`, data.payload)
        } else {
          // If it doesn't match our structure or is a string, emit as raw
          emit(`${this.channel}.raw`, data)
        }
      }

      this.socket.onclose = () => {
        console.log(`[${this.channel}] WebSocket disconnected`)
        this.socket = null
        emit(`${this.channel}.ws.disconnected`, {})

        if (this.shouldReconnect) {
          this.reconnectTimer = setTimeout(this.connect, 5000)
        }
      }

      this.socket.onerror = (error) => {
        console.error(`[${this.channel}] WebSocket error`, error)
        emit(`${this.channel}.ws.error`, { error })
        this.socket?.close()
      }
    } catch (error) {
      console.error(`[${this.channel}] WebSocket connection failed`, error)
      emit(`${this.channel}.ws.error`, { error })
    }
  }

  public disconnect() {
    this.shouldReconnect = false
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
    if (this.socket) {
      this.socket.close()
      this.socket = null
    }
  }

  public send(type: string, payload: any) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type, payload }))
    } else {
      console.warn(`[${this.channel}] WebSocket not connected`)
      emit(`${this.channel}.ws.error`, { error: 'WebSocket not connected' })
    }
  }
}
