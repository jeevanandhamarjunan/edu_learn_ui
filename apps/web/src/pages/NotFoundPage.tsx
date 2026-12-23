import { Link } from 'react-router'
import { useAuth } from '@/hooks/useAuth'

export function NotFoundPage() {
  const { homePath, isAuthenticated } = useAuth()
  return (
    <div className="content">
      <h1>Page not found</h1>
      <p className="muted">The page you requested does not exist.</p>
      <Link className="btn pri" to={isAuthenticated ? homePath : '/auth/sign-in'}>
        Continue
      </Link>
    </div>
  )
}
