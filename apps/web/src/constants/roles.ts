export const UserRole = {
  PLATFORM_ADMIN: 'PLATFORM_ADMIN',
  SCHOOL_ADMIN: 'SCHOOL_ADMIN',
  PRINCIPAL: 'PRINCIPAL',
  TEACHER: 'TEACHER',
  CONTENT_AUTHOR: 'CONTENT_AUTHOR',
  CONTENT_REVIEWER: 'CONTENT_REVIEWER',
} as const

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

export const ROLE_LABELS: Record<UserRole, string> = {
  PLATFORM_ADMIN: 'Platform Admin',
  SCHOOL_ADMIN: 'School Admin',
  PRINCIPAL: 'Principal / Head Teacher',
  TEACHER: 'Teacher / Lab Instructor',
  CONTENT_AUTHOR: 'Content Author',
  CONTENT_REVIEWER: 'Content Reviewer',
}
