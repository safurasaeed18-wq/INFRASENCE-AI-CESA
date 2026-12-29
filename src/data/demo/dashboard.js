import { createDataStatus, DATA_STATUS } from '../../domain/dataStatus'

export const dashboardDataStatus = createDataStatus({ status: DATA_STATUS.DEMO, source: 'Illustrative portfolio dataset' })
export const crackDetectionDataStatus = createDataStatus({ status: DATA_STATUS.UNAVAILABLE, source: 'AI Crack Detection service is not connected' })

export const dashboardKpis = [
  { id: 'assets', label: 'Total Infrastructure Assets', value: '238', detail: 'Across 6 categories', icon: 'Building2', tone: 'blue' },
  { id: 'sensors', label: 'Connected Sensors', value: '1,248', detail: 'Illustrative device inventory', icon: 'Radio', tone: 'teal' },
  { id: 'alerts', label: 'Active Alerts', value: '06', detail: 'Illustrative monitoring events', icon: 'AlertTriangle', tone: 'red' },
  { id: 'health', label: 'Infrastructure Health', value: '84%', detail: 'Portfolio health score', icon: 'ShieldCheck', tone: 'green' },
]

export const healthTrendData = [
  { label: 'Jul', score: 76 }, { label: 'Aug', score: 78 }, { label: 'Sep', score: 77 },
  { label: 'Oct', score: 81 }, { label: 'Nov', score: 83 }, { label: 'Dec', score: 84 },
]

export const pollutionData = [
  { label: 'Mon', aqi: 42 }, { label: 'Tue', aqi: 48 }, { label: 'Wed', aqi: 36 }, { label: 'Thu', aqi: 51 }, { label: 'Fri', aqi: 45 }, { label: 'Sat', aqi: 31 }, { label: 'Sun', aqi: 38 },
]

export const sensorConnectivityData = [
  { label: 'Reporting', percentage: 68 }, { label: 'Disconnected', percentage: 18 }, { label: 'Stale', percentage: 9 }, { label: 'Unavailable', percentage: 5 },
]

export const categories = [
  { name: 'Bridges', count: 42, color: '#2563eb', tone: 'blue', icon: 'Building2' },
  { name: 'Roads', count: 86, color: '#18a870', tone: 'teal', icon: 'Route' },
  { name: 'Tunnels', count: 18, color: '#9564d7', tone: 'purple', icon: 'Waves' },
  { name: 'Buildings', count: 31, color: '#f29c36', tone: 'orange', icon: 'Building2' },
  { name: 'Pollution Analysis', count: 24, color: '#24a576', tone: 'green', icon: 'Radar' },
  { name: 'AI Crack Detection', count: 37, color: '#de5963', tone: 'red', icon: 'Sparkles' },
]

export const alerts = [
  { title: 'Surface wear review', asset: 'Eastern Bypass', category: 'Road monitoring', timestamp: '18 min ago', severity: 'Medium' },
  { title: 'Vibration threshold review', asset: 'Riverside Bridge', category: 'Bridge monitoring', timestamp: '42 min ago', severity: 'Critical' },
  { title: 'Calibration schedule', asset: 'Metro Tunnel', category: 'Sensor operations', timestamp: '2 hr ago', severity: 'Info' },
]

export const mapLocations = [
  { name: 'Riverside Bridge', type: 'Bridge', className: 'marker-one', color: '#2563eb' },
  { name: 'Eastern Bypass', type: 'Road', className: 'marker-two', color: '#18a870' },
  { name: 'Metro Tunnel', type: 'Tunnel', className: 'marker-three', color: '#f59e0b' },
]
