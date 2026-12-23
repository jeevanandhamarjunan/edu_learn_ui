import { Navigate, Outlet, useLocation } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'

export function ProtectedRoute() {
  const { isAuthenticated, status } = useAuth()
  const location = useLocation()

  if (status === 'unknown') {
    return <div className="content">Checking session…</div>
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.signIn} replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
