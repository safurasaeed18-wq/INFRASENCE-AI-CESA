export const DATA_STATUS = Object.freeze({
  REAL: 'real',
  DEMO: 'demo',
  DISCONNECTED: 'disconnected',
  STALE: 'stale',
  UNAVAILABLE: 'unavailable',
})

const presentations = Object.freeze({
  [DATA_STATUS.REAL]: { label: 'Verified data', description: 'Verified source data is available.' },
  [DATA_STATUS.DEMO]: { label: 'Demo data', description: 'Illustrative data only; it is not a live reading.' },
  [DATA_STATUS.DISCONNECTED]: { label: 'Device disconnected', description: 'The device is not currently connected.' },
  [DATA_STATUS.STALE]: { label: 'Data may be outdated', description: 'The latest available data is older than the configured freshness threshold.' },
  [DATA_STATUS.UNAVAILABLE]: { label: 'Data unavailable', description: 'No data is available from the configured source.' },
})

export function createDataStatus({ status, source, observedAt, verifiedAt } = {}) {
  if (!presentations[status]) throw new Error(`Unsupported data status: ${status}`)
  if (status === DATA_STATUS.REAL && (!source || !verifiedAt)) {
    throw new Error('Real data requires a source and verification timestamp.')
  }

  return Object.freeze({ status, source: source || null, observedAt: observedAt || null, verifiedAt: verifiedAt || null, ...presentations[status] })
}

export function isRealData(dataStatus) {
  return dataStatus?.status === DATA_STATUS.REAL
}
