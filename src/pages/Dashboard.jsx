
import { Link } from 'react-router-dom'
import {
  Building2,
  Radio,
  AlertTriangle,
  ShieldCheck,
  MapPin,
  Sparkles,
  FileText,
  Activity,
  Route,
  Waves,
  Radar,
  ArrowUpRight,
  Database,
  Wifi,
  Clock,
} from 'lucide-react'

import StatCard from '../components/StatCard'
import DataStatusBadge from '../components/DataStatusBadge'
import {
  createDataStatus,
  DATA_STATUS,
} from '../domain/dataStatus'

const unavailableStatus = createDataStatus({
  status: DATA_STATUS.UNAVAILABLE,
  source: 'No verified data source connected',
})

const disconnectedStatus = createDataStatus({
  status: DATA_STATUS.DISCONNECTED,
  source: 'No registered monitoring device',
})

const metrics = [
  {
    label: 'Infrastructure Assets',
    value: '—',
    detail: 'Verified asset records unavailable',
    icon: Building2,
    tone: 'blue',
    dataStatus: unavailableStatus,
  },
  {
    label: 'Connected Sensors',
    value: '—',
    detail: 'No verified sensor connection',
    icon: Radio,
    tone: 'teal',
    dataStatus: disconnectedStatus,
  },
  {
    label: 'Active Alerts',
    value: '—',
    detail: 'Live alert source unavailable',
    icon: AlertTriangle,
    tone: 'red',
    dataStatus: unavailableStatus,
  },
  {
    label: 'Infrastructure Health',
    value: '—',
    detail: 'Requires verified inspection data',
    icon: ShieldCheck,
    tone: 'green',
    dataStatus: unavailableStatus,
  },
]

const categories = [
  {
    name: 'Bridge Monitoring',
    description: 'Structural inspection and monitoring',
    icon: Building2,
    path: '/bridge-monitoring',
  },
  {
    name: 'Road Monitoring',
    description: 'Road condition and surface inspection',
    icon: Route,
    path: '/road-monitoring',
  },
  {
    name: 'Tunnel Monitoring',
    description: 'Tunnel inspection and monitoring',
    icon: Waves,
    path: '/tunnel-monitoring',
  },
  {
    name: 'Building Monitoring',
    description: 'Building condition assessment',
    icon: Building2,
    path: '/building-monitoring',
  },
  {
    name: 'Pollution Analyzer',
    description: 'Environmental data analysis',
    icon: Radar,
    path: '/pollution-analyzer',
  },
  {
    name: 'AI Crack Detection',
    description: 'Image-based crack analysis',
    icon: Sparkles,
    path: '/ai-crack-detection',
  },
]

function EmptyAnalytics({ icon: Icon, title, description }) {
  return (
    <div className="analytics-empty-state">
      <div className="empty-state-icon">
        <Icon size={26} />
      </div>
      <h4>{title}</h4>
      <p>{description}</p>
      <DataStatusBadge dataStatus={unavailableStatus} />
    </div>
  )
}

export default function Dashboard({ onNavigate }) {
  return (
    <section className="dashboard page-content">

      {/* Dashboard introduction */}
      <div className="dashboard-intro">
        <div>
          <span className="eyebrow">CESA | INFRASTRUCTURE INTELLIGENCE</span>
          <h2>Infrastructure Overview</h2>
          <p>
            Monitor infrastructure assets, inspect structural
            conditions and analyze verified engineering data
            from one platform.
          </p>
        </div>

        <div className="dashboard-live-status">
          <span className="status-indicator unavailable" />
          <span>Live monitoring not connected</span>
        </div>
      </div>

      {/* KPI cards */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Infrastructure Summary</h3>
            <p>Verified platform information</p>
          </div>
          <DataStatusBadge dataStatus={unavailableStatus} />
        </div>

        <div className="stats-grid dashboard-kpi-grid">
          {metrics.map((item) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              detail={item.detail}
              icon={item.icon}
              tone={item.tone}
              dataStatus={item.dataStatus}
            />
          ))}
        </div>
      </section>

      {/* Analytics */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Monitoring & Analytics</h3>
            <p>Charts will display information after verified data integration.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <article className="panel analytics-panel">
            <div className="panel-heading">
              <div>
                <h3>Infrastructure Health Trend</h3>
                <p>Inspection-based condition history</p>
              </div>
              <Activity size={21} />
            </div>
            <EmptyAnalytics
              icon={Activity}
              title="Health data unavailable"
              description="Verified inspection records are required to generate this graph."
            />
          </article>

          <article className="panel analytics-panel">
            <div className="panel-heading">
              <div>
                <h3>Pollution Analysis</h3>
                <p>Environmental monitoring data</p>
              </div>
              <Radar size={21} />
            </div>
            <EmptyAnalytics
              icon={Radar}
              title="Pollution data unavailable"
              description="A verified environmental data source is required."
            />
          </article>
        </div>
      </section>

      {/* Infrastructure categories */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Infrastructure Modules</h3>
            <p>Explore the available monitoring and analysis modules.</p>
          </div>
        </div>

        <div className="category-card-grid">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <Link
                to={category.path}
                className="category-card"
                key={category.name}
              >
                <div className="category-icon">
                  <Icon size={22} />
                </div>
                <div className="category-content">
                  <h4>{category.name}</h4>
                  <p>{category.description}</p>
                  <span className="category-status">
                    Data integration pending
                  </span>
                </div>
                <ArrowUpRight size={18} />
              </Link>
            )
          })}
        </div>
      </section>

      {/* India map */}
      <section className="dashboard-section">
        <article className="panel dashboard-location-panel">
          <div className="panel-heading">
            <div>
              <h3>Infrastructure Locations – India</h3>
              <p>Geographical view of registered infrastructure assets</p>
            </div>
            <Link className="text-button" to="/india-map">
              Open India Map <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="map-placeholder dashboard-map">
            <MapPin size={38} />
            <h3>Verified locations not available</h3>
            <p>
              Asset markers will appear when verified GPS
              coordinates are registered in the platform.
            </p>
            <DataStatusBadge dataStatus={unavailableStatus} />
          </div>
        </article>
      </section>

      {/* Operations */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Inspection & Operations</h3>
            <p>Image analysis, inspection records and reports</p>
          </div>
        </div>

        <div className="operations-grid">
          <article className="panel operation-card">
            <div className="operation-icon">
              <Sparkles size={24} />
            </div>
            <h3>AI Crack Detection</h3>
            <p>
              Upload-based image analysis will be available
              after the validated AI model is integrated.
            </p>
            <DataStatusBadge dataStatus={unavailableStatus} />
            <button
              className="outline-button"
              onClick={() => onNavigate?.('AI Crack Detection')}
            >
              Open AI Module <ArrowUpRight size={16} />
            </button>
          </article>

          <article className="panel operation-card">
            <div className="operation-icon">
              <FileText size={24} />
            </div>
            <h3>Inspection Reports</h3>
            <p>
              Inspection reports can be generated after
              verified inspection information is recorded.
            </p>
            <DataStatusBadge dataStatus={unavailableStatus} />
            <Link className="outline-button" to="/reports">
              Open Reports <ArrowUpRight size={16} />
            </Link>
          </article>
        </div>
      </section>

      {/* System status */}
      <section className="dashboard-section">
        <article className="panel system-status-panel">
          <div className="panel-heading">
            <div>
              <h3>Platform Data Status</h3>
              <p>Current data-source availability</p>
            </div>
            <Database size={22} />
          </div>

          <div className="system-status-grid">
            <div className="system-status-item">
              <Database size={19} />
              <div>
                <strong>Database</strong>
                <span>Connection not verified</span>
              </div>
              <DataStatusBadge dataStatus={unavailableStatus} />
            </div>

            <div className="system-status-item">
              <Wifi size={19} />
              <div>
                <strong>Live Sensors</strong>
                <span>No registered device connection</span>
              </div>
              <DataStatusBadge dataStatus={disconnectedStatus} />
            </div>

            <div className="system-status-item">
              <MapPin size={19} />
              <div>
                <strong>GPS Locations</strong>
                <span>Verified coordinates unavailable</span>
              </div>
              <DataStatusBadge dataStatus={unavailableStatus} />
            </div>

            <div className="system-status-item">
              <Clock size={19} />
              <div>
                <strong>AI Analysis</strong>
                <span>Validated model not connected</span>
              </div>
              <DataStatusBadge dataStatus={unavailableStatus} />
            </div>
          </div>
        </article>
      </section>

    </section>
  )
}
