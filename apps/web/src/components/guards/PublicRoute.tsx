import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/hooks/useAuth'

export function PublicRoute() {
  const { isAuthenticated, homePath, status } = useAuth()
  if (status === 'unknown') return <div className="content">Checking session…</div>
  if (isAuthenticated) return <Navigate to={homePath} replace />
  return <Outlet />
}
