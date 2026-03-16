import { WebSocketClient } from '@/realtime/websocket'

// Reverting to echo.websocket.org for stability.
// While this only echoes back to the sender (not broadcast), it is the most
// reliable public test server that doesn't require API keys or complex handshake protocols (like MQTT).
const wsUrl = import.meta.env.VITE_WS_URL || 'wss://echo.websocket.org'

export const helloSocket = new WebSocketClient(wsUrl, 'hello')
