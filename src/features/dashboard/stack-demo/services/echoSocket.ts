import { WebSocketClient } from '@/realtime/websocket'

// Use echo.websocket.org for the legacy demo
const wsUrl = 'wss://echo.websocket.org'

export const echoSocket = new WebSocketClient(wsUrl, 'echo')
