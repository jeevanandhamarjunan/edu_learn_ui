import { Link } from 'react-router'
import { useAuth } from '@/hooks/useAuth'

export function UnauthorizedPage() {
  const { homePath } = useAuth()
  return (
    <div className="content">
      <h1>Unauthorized</h1>
      <p className="muted">You do not have permission to open this page.</p>
      <Link className="btn pri" to={homePath}>
        Go to dashboard
      </Link>
    </div>
  )
}
