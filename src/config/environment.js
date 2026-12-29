const configuredMode = import.meta.env.VITE_DATA_MODE || 'demo'

export const environment = Object.freeze({
  dataMode: configuredMode === 'api' ? 'api' : 'demo',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || null,
  apiAvailable: configuredMode === 'api' && Boolean(import.meta.env.VITE_API_BASE_URL),
})
