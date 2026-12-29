import { describe, expect, it } from 'vitest'
import { categories, crackDetectionDataStatus, dashboardDataStatus, dashboardKpis } from './dashboard'
import { DATA_STATUS } from '../../domain/dataStatus'

describe('dashboard demo data', () => {
  it('keeps all dashboard KPIs clearly marked as demo data', () => {
    expect(dashboardKpis).toHaveLength(4)
    expect(dashboardDataStatus.status).toBe(DATA_STATUS.DEMO)
    expect(dashboardDataStatus.label).toBe('Demo data')
  })

  it('lists all six requested categories as illustrative records', () => {
    expect(categories.map(({ name }) => name)).toEqual(['Bridges', 'Roads', 'Tunnels', 'Buildings', 'Pollution Analysis', 'AI Crack Detection'])
  })

  it('keeps crack detection unavailable until a service is connected', () => {
    expect(crackDetectionDataStatus.status).toBe(DATA_STATUS.UNAVAILABLE)
  })
})
