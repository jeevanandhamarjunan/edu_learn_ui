import { ROLE_HOME } from '@/constants/routes'
import { useAppSelector } from '@/app/hooks'

export function useAuth() {
  const user = useAppSelector((state) => state.auth.user)
  const status = useAppSelector((state) => state.auth.status)
  return {
    user,
    status,
    isAuthenticated: status === 'authenticated' && Boolean(user),
    homePath: user ? (ROLE_HOME[user.role] ?? '/') : '/',
  }
}
