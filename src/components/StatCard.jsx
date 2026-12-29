import DataStatusBadge from './DataStatusBadge'

export default function StatCard({ label, value, detail, icon: Icon, tone = 'blue', dataStatus }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={22} /></div>
      <div className="stat-content"><p>{label}</p><strong>{value}</strong><span className={tone === 'red' ? 'negative' : ''}>{detail}</span>{dataStatus && <DataStatusBadge dataStatus={dataStatus} />}</div>
    </article>
  )
}
