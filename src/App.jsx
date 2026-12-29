
import { useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Map from './pages/Map'
import { appRoutes, getRouteByLabel, getRouteByPath } from './app/routes'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [backendStatus, setBackendStatus] = useState('checking')

  const location = useLocation()
  const navigate = useNavigate()
  const currentRoute = getRouteByPath(location.pathname)

  useEffect(() => {
    let isMounted = true

    async function checkBackend() {
      try {
        const response = await fetch('http://localhost:8000/api/v1/health')

        if (!response.ok) {
          throw new Error('Backend health check failed')
        }

        const data = await response.json()

        if (isMounted) {
          setBackendStatus(data.status === 'ok' ? 'reachable' : 'unavailable')
        }
      } catch {
        if (isMounted) {
          setBackendStatus('unavailable')
        }
      }
    }

    checkBackend()

    return () => {
      isMounted = false
    }
  }, [])

  const navigateToPage = (label) => {
    const route = getRouteByLabel(label)
    if (route) navigate(route.path)
  }

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        backendStatus={backendStatus}
      />

      <main className="main-content">
        <Navbar
          title={currentRoute?.label || 'Map'}
          onMenuClick={() => setMenuOpen(true)}
        />

        <Routes>
          {appRoutes.map(({ path, label, Component }) => (
            <Route
              key={path}
              path={path}
              element={
                <Component
                  title={label}
                  onNavigate={navigateToPage}
                />
              }
            />
          ))}

          <Route path="*" element={<Map title="Map" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
