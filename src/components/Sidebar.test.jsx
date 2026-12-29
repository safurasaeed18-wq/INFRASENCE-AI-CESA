import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Sidebar from './Sidebar'

describe('sidebar navigation', () => {
  it('exposes the required dashboard, bridge, map, sensor, report, and settings routes', () => {
    render(<MemoryRouter><Sidebar isOpen={false} onClose={() => {}} /></MemoryRouter>)

    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Bridge Monitoring' })).toHaveAttribute('href', '/bridge-monitoring')
    expect(screen.getByRole('link', { name: 'India Map' })).toHaveAttribute('href', '/india-map')
    expect(screen.getByRole('link', { name: 'Sensors' })).toHaveAttribute('href', '/sensors')
    expect(screen.getByRole('link', { name: 'Reports' })).toHaveAttribute('href', '/reports')
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '/settings')
  })
})
