
import {
  Activity, BarChart3, Building2, FileText, LayoutDashboard, MapPinned,
  Cpu, Globe2, Radar, Route, Settings, Sparkles, Waves, X,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'
import { appRoutes } from '../app/routes'

const navigationIcons = {
  Dashboard: LayoutDashboard,
  'Bridge Monitoring': Activity,
  'Road Monitoring': Route,
  'Tunnel Monitoring': Waves,
  'Building Monitoring': Building2,
  'Pollution Analyzer': Radar,
  'AI Crack Detection': Sparkles,
  Analytics: BarChart3,
  'India Map': Globe2,
  Sensors: Cpu,
  Reports: FileText,
  Settings,
}

export default function Sidebar({ isOpen, onClose, backendStatus }) {
  const statusText = {
    checking: 'Checking backend...',
    reachable: 'Backend API reachable',
    unavailable: 'Backend API unavailable',
  }

  return (
    <>
      {isOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close menu"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

        <div className="brand-row">
          <div className="brand-mark">
            <MapPinned size={20} />
          </div>

          <span>
            INFRASENCE<span className="brand-ai"> AI</span>
          </span>

          <button
            className="close-menu"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <p className="sidebar-label">MONITORING PLATFORM</p>

        <nav>
          {appRoutes.map(({ label, path }) => {
            const Icon = navigationIcons[label]

            return (
              <NavLink
                key={label}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={onClose}
              >
                {Icon && <Icon size={18} strokeWidth={2} />}
                <span>{label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="sidebar-status">
          <span className="status-dot" />
          {statusText[backendStatus] || 'Backend status not checked'}
        </div>

      </aside>
    </>
  )
}
