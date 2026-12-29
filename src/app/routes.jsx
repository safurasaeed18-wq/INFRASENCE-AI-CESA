import Analytics from '../pages/Analytics'
import AI from '../pages/AI'
import BridgeMonitoring from '../pages/BridgeMonitoring'
import Dashboard from '../pages/Dashboard'
import Reports from '../pages/Reports'
import Map from '../pages/Map'
import Sensors from '../pages/Sensors'
import Settings from '../pages/Settings'

export const appRoutes = [
  { path: '/', label: 'Dashboard', Component: Dashboard },
  { path: '/bridge-monitoring', label: 'Bridge Monitoring', Component: BridgeMonitoring },
  { path: '/road-monitoring', label: 'Road Monitoring', Component: Sensors },
  { path: '/tunnel-monitoring', label: 'Tunnel Monitoring', Component: Sensors },
  { path: '/building-monitoring', label: 'Building Monitoring', Component: Sensors },
  { path: '/pollution-analyzer', label: 'Pollution Analyzer', Component: Analytics },
  { path: '/ai-crack-detection', label: 'AI Crack Detection', Component: AI },
  { path: '/analytics', label: 'Analytics', Component: Analytics },
  { path: '/india-map', label: 'India Map', Component: Map },
  { path: '/sensors', label: 'Sensors', Component: Sensors },
  { path: '/reports', label: 'Reports', Component: Reports },
  { path: '/settings', label: 'Settings', Component: Settings },
]

export const getRouteByPath = (pathname) => appRoutes.find((route) => route.path === pathname)
export const getRouteByLabel = (label) => appRoutes.find((route) => route.label === label)
