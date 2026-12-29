import { describe, expect, it } from 'vitest'
import { appRoutes, getRouteByLabel, getRouteByPath } from './routes'

describe('application routes', () => {
  it('provides a unique path for every sidebar page', () => {
    expect(new Set(appRoutes.map((route) => route.path)).size).toBe(appRoutes.length)
  })

  it('resolves the bridge monitoring route in both directions', () => {
    expect(getRouteByPath('/')?.label).toBe('Dashboard')
    expect(getRouteByPath('/bridge-monitoring')?.label).toBe('Bridge Monitoring')
    expect(getRouteByLabel('Bridge Monitoring')?.path).toBe('/bridge-monitoring')
  })
})
