import { DATA_STATUS } from '../domain/dataStatus'

export default function DataStatusBadge({ dataStatus }) {
  if (!dataStatus) return null

  return <span className={`data-status-badge ${dataStatus.status}`} title={dataStatus.description}>{dataStatus.label}</span>
}

export const statusTone = (status) => ({
  [DATA_STATUS.REAL]: 'green',
  [DATA_STATUS.DEMO]: 'blue',
  [DATA_STATUS.DISCONNECTED]: 'red',
  [DATA_STATUS.STALE]: 'orange',
  [DATA_STATUS.UNAVAILABLE]: 'slate',
}[status] || 'slate')
