import { Navigate, useLocation } from 'react-router-dom'

const STORAGE_KEY = 'mw_admin'

export function setAdminDemoEnabled(enabled) {
  window.localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false')
}

export function isAdminDemoEnabled() {
  return window.localStorage.getItem(STORAGE_KEY) === 'true'
}

export default function ProtectedRoute({ children }) {
  const location = useLocation()

  if (!isAdminDemoEnabled()) {
    return <Navigate to="/" replace state={{ from: location.pathname, adminDenied: true }} />
  }

  return children
}
