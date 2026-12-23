import { useAuth } from '@/hooks/useAuth'
import type { Permission } from '@/constants/permissions'
import { hasAllPermissions, hasAnyPermission, hasPermission } from '@/utils/permission.utils'

export function usePermission() {
  const { user } = useAuth()
  const granted = user?.permissions ?? []
  return {
    can: (permission: Permission) => hasPermission(granted as Permission[], permission),
    canAny: (permissions: Permission[]) => hasAnyPermission(granted as Permission[], permissions),
    canAll: (permissions: Permission[]) => hasAllPermissions(granted as Permission[], permissions),
  }
}
