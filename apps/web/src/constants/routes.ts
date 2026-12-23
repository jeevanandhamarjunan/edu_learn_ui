export const ROUTES = {
  signIn: '/auth/sign-in',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
  unauthorized: '/unauthorized',
  profile: '/profile',
  notifications: '/notifications',
  platformDashboard: '/platform-admin/dashboard',
  schools: '/platform-admin/schools',
  schoolDashboard: '/school-admin/dashboard',
  principalDashboard: '/principal/dashboard',
  teacherDashboard: '/teacher/dashboard',
  contentDashboard: '/content-management/dashboard',
} as const

export const ROLE_HOME: Record<string, string> = {
  PLATFORM_ADMIN: ROUTES.platformDashboard,
  SCHOOL_ADMIN: ROUTES.schoolDashboard,
  PRINCIPAL: ROUTES.principalDashboard,
  TEACHER: ROUTES.teacherDashboard,
  CONTENT_AUTHOR: ROUTES.contentDashboard,
  CONTENT_REVIEWER: ROUTES.contentDashboard,
}
