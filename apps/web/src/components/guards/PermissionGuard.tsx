import { Navigate, Outlet } from 'react-router'
import { ROUTES } from '@/constants/routes'
import type { Permission } from '@/constants/permissions'
import { usePermission } from '@/hooks/usePermission'

export function PermissionGuard({ permissions }: { permissions: Permission[] }) {
  const { canAny } = usePermission()
  if (!canAny(permissions)) return <Navigate to={ROUTES.unauthorized} replace />
  return <Outlet />
}
