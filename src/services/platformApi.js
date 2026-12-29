import { environment } from '../config/environment'

export class PlatformApiUnavailableError extends Error {}

function endpoint(path) {
  if (!environment.apiAvailable || !environment.apiBaseUrl) {
    throw new PlatformApiUnavailableError('Backend API is not configured. Demo data must remain labelled as demo.')
  }
  return `${environment.apiBaseUrl.replace(/\/$/, '')}/api/v1${path}`
}

export async function getBackendHealth() {
  const response = await fetch(endpoint('/health'))
  if (!response.ok) throw new Error(`Backend health request failed with ${response.status}.`)
  return response.json()
}
