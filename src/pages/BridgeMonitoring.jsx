import { Activity, AlertTriangle, ArrowRight, Building2, CalendarCheck, CheckCircle2, ClipboardCheck, Gauge, ShieldCheck, Thermometer, Truck } from 'lucide-react'
import StatCard from '../components/StatCard'
import { BridgeTrendChart } from '../components/BridgeCharts'
import { bridgeMonitoringDataStatus } from '../data/demo/status'

const healthData = [{ label: 'Jul', value: 88 }, { label: 'Aug', value: 89 }, { label: 'Sep', value: 87 }, { label: 'Oct', value: 90 }, { label: 'Nov', value: 91 }, { label: 'Dec', value: 92 }]
const vibrationData = [{ label: 'Mon', value: 2.1 }, { label: 'Tue', value: 2.4 }, { label: 'Wed', value: 1.9 }, { label: 'Thu', value: 2.8 }, { label: 'Fri', value: 2.2 }, { label: 'Sat', value: 1.8 }]
const loadData = [{ label: 'Mon', value: 61 }, { label: 'Tue', value: 72 }, { label: 'Wed', value: 68 }, { label: 'Thu', value: 76 }, { label: 'Fri', value: 64 }, { label: 'Sat', value: 58 }]
const temperatureData = [{ label: 'Mon', value: 24 }, { label: 'Tue', value: 26 }, { label: 'Wed', value: 25 }, { label: 'Thu', value: 28 }, { label: 'Fri', value: 27 }, { label: 'Sat', value: 25 }]

const monitoringCards = [
  { title: 'Structural Health Score', value: '92%', note: 'Stable trend · demo data', icon: ShieldCheck, color: '#2563eb', data: healthData, type: 'area', name: 'Health score' },
  { title: 'Vibration Monitoring', value: '2.2 mm/s', note: 'Within baseline · demo data', icon: Activity, color: '#18a870', data: vibrationData, type: 'area', name: 'Vibration (mm/s)' },
  { title: 'Load Monitoring', value: '64%', note: 'Of rated capacity · demo data', icon: Truck, color: '#9564d7', data: loadData, type: 'bar', name: 'Load (%)' },
  { title: 'Temperature Monitoring', value: '25°C', note: 'Ambient average · demo data', icon: Thermometer, color: '#f29c36', data: temperatureData, type: 'area', name: 'Temperature (°C)' },
]

const inspections = [
  { title: 'Visual deck inspection', date: '16 Dec 2026', status: 'Completed' },
  { title: 'Bearing and joint review', date: '04 Dec 2026', status: 'Scheduled' },
  { title: 'Pier foundation assessment', date: '22 Nov 2026', status: 'Completed' },
]

const maintenance = [
  { title: 'Expansion joint cleaning', detail: 'Completed · 05 Nov 2026' },
  { title: 'Protective coating touch-up', detail: 'Completed · 12 Oct 2026' },
  { title: 'Drainage channel service', detail: 'Completed · 18 Sep 2026' },
]

export default function BridgeMonitoring({ onNavigate }) {
  return <section className="bridge-page page-content">
    <div className="dashboard-intro"><div><h2>Bridge overview</h2><p>{bridgeMonitoringDataStatus.label} · illustrative monitoring status as of 18 Dec 2026</p></div><button className="outline-button">Last 6 months</button></div>

    <div className="stats-grid bridge-stats">
      <StatCard label="Total Bridges Monitored" value="42" detail="Portfolio total · demo" icon={Building2} tone="blue" />
      <StatCard label="Healthy Bridges" value="36" detail="86% of portfolio · demo" icon={CheckCircle2} tone="green" />
      <StatCard label="Requiring Inspection" value="05" detail="Review planned · demo" icon={ClipboardCheck} tone="teal" />
      <StatCard label="Critical Alerts" value="01" detail="Requires attention · demo" icon={AlertTriangle} tone="red" />
    </div>

    <div className="bridge-section-heading"><div><h3>Structural monitoring</h3><p>Illustrative trends only — not live sensor readings</p></div></div>
    <div className="bridge-monitoring-grid">
      {monitoringCards.map(({ title, value, note, icon: Icon, color, data, type, name }) => <article className="panel bridge-monitoring-card" key={title}><div className="bridge-card-heading"><div><span className="bridge-metric-icon" style={{ color, backgroundColor: `${color}16` }}><Icon size={18} /></span><div><h3>{title}</h3><strong>{value}</strong></div></div><p>{note}</p></div><BridgeTrendChart data={data} dataKey="value" name={name} color={color} type={type} /></article>)}
    </div>

    <div className="bridge-detail-grid">
      <article className="panel bridge-info-panel"><div className="panel-heading"><div><h3>Bridge information</h3><p>Selected bridge · demo data</p></div></div><dl className="bridge-info-list"><div><dt>Bridge name</dt><dd>Riverside Bridge</dd></div><div><dt>Bridge ID</dt><dd>BRG-042-RV</dd></div><div><dt>Location</dt><dd>Riverside Corridor, Pier 04</dd></div><div><dt>Bridge type</dt><dd>Steel girder</dd></div><div><dt>Construction year</dt><dd>2014</dd></div><div><dt>Current condition</dt><dd><span className="condition-pill">Good</span></dd></div></dl></article>
      <article className="panel bridge-inspections-panel"><div className="panel-heading"><div><h3>Recent bridge inspections</h3><p>Inspection schedule · demo data</p></div><button className="text-button">View all</button></div><div className="inspection-list">{inspections.map((inspection) => <div className="inspection-row" key={inspection.title}><CalendarCheck size={17} /><div><strong>{inspection.title}</strong><p>{inspection.date}</p></div><span className={`inspection-status ${inspection.status.toLowerCase()}`}>{inspection.status}</span></div>)}</div></article>
      <article className="panel bridge-maintenance-panel"><div className="panel-heading"><div><h3>Maintenance history</h3><p>Recent activity · demo data</p></div></div><div className="maintenance-list">{maintenance.map((item) => <div className="maintenance-row" key={item.title}><span className="maintenance-dot" /><div><strong>{item.title}</strong><p>{item.detail}</p></div></div>)}</div></article>
      <article className="panel bridge-alert-panel"><div className="bridge-alert-heading"><span className="bridge-alert-icon"><AlertTriangle size={19} /></span><div><h3>Critical alert</h3><p>Demo alert · not a live reading</p></div></div><strong>Vibration threshold review required</strong><p>Illustrative event at Riverside Bridge, Pier 04. Schedule an inspection before the next maintenance window.</p><button className="text-button">Review alert</button></article>
    </div>

    <article className="panel crack-integration"><div className="crack-integration-icon"><Gauge size={22} /></div><div><h3>AI Crack Detection</h3><p>Review demo crack-analysis records in the existing AI Crack Detection module. No AI model is run on this page.</p></div><button className="outline-button" onClick={() => onNavigate('AI Crack Detection')}>Open module <ArrowRight size={15} /></button></article>
  </section>
}
