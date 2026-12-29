import { environment } from '../config/environment'

export function connectTelemetryStatus(onMessage) {
  if (!environment.apiAvailable || !environment.apiBaseUrl) return null
  const websocketUrl = environment.apiBaseUrl.replace(/^http/, 'ws').replace(/\/$/, '')
  const socket = new WebSocket(`${websocketUrl}/api/v1/ws/telemetry`)
  socket.addEventListener('message', (event) => onMessage(JSON.parse(event.data)))
  return socket
}
