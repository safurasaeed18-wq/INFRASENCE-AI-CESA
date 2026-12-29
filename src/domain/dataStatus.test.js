import { describe, expect, it } from 'vitest'
import { createDataStatus, DATA_STATUS, isRealData } from './dataStatus'

describe('data status model', () => {
  it.each([
    [DATA_STATUS.DEMO, 'Demo data'],
    [DATA_STATUS.DISCONNECTED, 'Device disconnected'],
    [DATA_STATUS.STALE, 'Data may be outdated'],
    [DATA_STATUS.UNAVAILABLE, 'Data unavailable'],
  ])('labels %s data accurately', (status, label) => {
    expect(createDataStatus({ status }).label).toBe(label)
  })

  it('requires provenance before data can be called real', () => {
    expect(() => createDataStatus({ status: DATA_STATUS.REAL })).toThrow('Real data requires a source')
    const realData = createDataStatus({ status: DATA_STATUS.REAL, source: 'Verified registry', verifiedAt: '2026-12-23T00:00:00Z' })
    expect(isRealData(realData)).toBe(true)
  })
})
