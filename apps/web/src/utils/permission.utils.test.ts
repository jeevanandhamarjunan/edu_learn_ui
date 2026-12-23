import { describe, expect, it } from 'vitest'
import { Permission } from '@/constants/permissions'
import { hasAllPermissions, hasAnyPermission, hasPermission } from '@/utils/permission.utils'

describe('permission helpers', () => {
  const granted = [Permission.VIEW_DASHBOARD, Permission.VIEW_SCHOOLS]

  it('checks a single permission', () => {
    expect(hasPermission(granted, Permission.VIEW_SCHOOLS)).toBe(true)
    expect(hasPermission(granted, Permission.CREATE_SCHOOL)).toBe(false)
  })

  it('checks any and all permissions', () => {
    expect(hasAnyPermission(granted, [Permission.CREATE_SCHOOL, Permission.VIEW_SCHOOLS])).toBe(true)
    expect(hasAllPermissions(granted, [Permission.VIEW_DASHBOARD, Permission.VIEW_SCHOOLS])).toBe(true)
  })
})
