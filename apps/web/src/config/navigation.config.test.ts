import { describe, expect, it } from 'vitest'
import { filterNavigation, NAVIGATION_BY_ROLE } from '@/config/navigation.config'
import { ROLE_PERMISSIONS } from '@/config/permissions.config'
import { UserRole } from '@/constants/roles'

describe('navigation filtering', () => {
  it('hides school management from teachers', () => {
    const sections = filterNavigation(
      NAVIGATION_BY_ROLE[UserRole.TEACHER],
      ROLE_PERMISSIONS[UserRole.TEACHER],
    )
    const labels = sections.flatMap((section) => section.items.map((item) => item.label))
    expect(labels).toContain('Attendance')
    expect(labels).not.toContain('Schools & Licences')
  })

  it('shows review queue only when review permission is granted', () => {
    const author = filterNavigation(
      NAVIGATION_BY_ROLE[UserRole.CONTENT_AUTHOR],
      ROLE_PERMISSIONS[UserRole.CONTENT_AUTHOR],
    )
    const reviewer = filterNavigation(
      NAVIGATION_BY_ROLE[UserRole.CONTENT_REVIEWER],
      ROLE_PERMISSIONS[UserRole.CONTENT_REVIEWER],
    )
    expect(author.flatMap((section) => section.items.map((item) => item.label))).not.toContain(
      'Review Queue',
    )
    expect(reviewer.flatMap((section) => section.items.map((item) => item.label))).toContain(
      'Review Queue',
    )
  })
})
