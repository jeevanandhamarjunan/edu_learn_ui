import { Permission } from '@/constants/permissions'
import type { UserRole } from '@/constants/roles'

export interface NavigationItem {
  id: string
  label: string
  path?: string
  icon: string
  permissions: Permission[]
  children?: NavigationItem[]
}

export interface NavigationSection {
  id: string
  label: string
  items: NavigationItem[]
}

function item(
  id: string,
  label: string,
  path: string,
  icon: string,
  permissions: Permission[],
): NavigationItem {
  return { id, label, path, icon, permissions }
}

export const NAVIGATION_BY_ROLE: Record<UserRole, NavigationSection[]> = {
  PLATFORM_ADMIN: [
    {
      id: 'platform',
      label: 'Platform',
      items: [
        item('dashboard', 'Dashboard', '/platform-admin/dashboard', 'LayoutDashboard', [Permission.VIEW_DASHBOARD]),
        item('schools', 'Schools & Licences', '/platform-admin/schools', 'School', [Permission.VIEW_SCHOOLS]),
        item('ai', 'AI Governance', '/platform-admin/ai-governance', 'Sparkles', [Permission.MANAGE_SETTINGS]),
        item('helpdesk', 'Helpdesk', '/platform-admin/helpdesk', 'LifeBuoy', [Permission.MANAGE_HELPDESK]),
      ],
    },
    {
      id: 'insights',
      label: 'Insights',
      items: [
        item('reports', 'Reports', '/platform-admin/reports', 'BarChart3', [Permission.VIEW_REPORTS]),
        item('settings', 'Settings', '/platform-admin/settings', 'Settings', [Permission.MANAGE_SETTINGS]),
      ],
    },
  ],
  SCHOOL_ADMIN: [
    {
      id: 'overview',
      label: 'Overview',
      items: [
        item('dashboard', 'Dashboard', '/school-admin/dashboard', 'LayoutDashboard', [Permission.VIEW_DASHBOARD]),
        item('classes', 'Schools & Classes', '/school-admin/classes', 'School', [Permission.VIEW_CLASSES]),
        item('pupils', 'Pupil Profile', '/school-admin/students', 'UserRound', [Permission.VIEW_STUDENTS]),
        item('users', 'Users & Roles', '/school-admin/users', 'Users', [Permission.VIEW_USERS]),
      ],
    },
    {
      id: 'lms',
      label: 'Learning (LMS)',
      items: [
        item('curriculum', 'Curriculum', '/school-admin/curriculum', 'Network', [Permission.VIEW_CURRICULUM]),
        item('studio', 'Content Studio', '/school-admin/content-studio', 'PenLine', [Permission.EDIT_CONTENT]),
        item('ai-studio', 'AI Studio', '/school-admin/ai-studio', 'Sparkles', [Permission.EDIT_CONTENT]),
        item('media', 'Media Library', '/school-admin/media', 'PlayCircle', [Permission.VIEW_CURRICULUM]),
        item('catalog', 'Course Catalogue', '/school-admin/catalog', 'Library', [Permission.VIEW_CURRICULUM]),
      ],
    },
    {
      id: 'tms',
      label: 'Operations (TMS)',
      items: [
        item('calendar', 'Academic Calendar', '/school-admin/calendar', 'CalendarDays', [Permission.VIEW_CLASSES]),
        item('timetable', 'Timetable', '/school-admin/timetable', 'Table', [Permission.VIEW_CLASSES]),
        item('teachers', 'Teachers', '/school-admin/teachers', 'GraduationCap', [Permission.VIEW_TEACHERS]),
        item('labs', 'Lab & Devices', '/school-admin/labs', 'Monitor', [Permission.MANAGE_LABS]),
        item('fees', 'Fees & Payments', '/school-admin/fees', 'Wallet', [Permission.MANAGE_FINANCE]),
        item('sponsors', 'Sponsors', '/school-admin/sponsors', 'Heart', [Permission.MANAGE_FINANCE]),
        item('surveys', 'Surveys & Feedback', '/school-admin/surveys', 'MessageCircleQuestion', [Permission.VIEW_REPORTS]),
      ],
    },
    {
      id: 'comms',
      label: 'Communication',
      items: [
        item('notifications', 'Notifications', '/school-admin/notifications', 'Bell', [Permission.MANAGE_NOTIFICATIONS]),
        item('messages', 'Messages', '/school-admin/messages', 'MessagesSquare', [Permission.MANAGE_NOTIFICATIONS]),
        item('helpdesk', 'Helpdesk', '/school-admin/helpdesk', 'LifeBuoy', [Permission.MANAGE_HELPDESK]),
      ],
    },
    {
      id: 'insights',
      label: 'Insights',
      items: [
        item('reports', 'Reports', '/school-admin/reports', 'BarChart3', [Permission.VIEW_REPORTS]),
        item('settings', 'Settings', '/school-admin/settings', 'Settings', [Permission.MANAGE_SETTINGS]),
      ],
    },
  ],
  PRINCIPAL: [
    {
      id: 'school',
      label: 'School',
      items: [
        item('dashboard', 'Dashboard', '/principal/dashboard', 'LayoutDashboard', [Permission.VIEW_DASHBOARD]),
        item('class-detail', 'Class Detail', '/principal/classes', 'School', [Permission.VIEW_CLASSES]),
        item('approvals', 'Approvals', '/principal/approvals', 'BadgeCheck', [Permission.MANAGE_APPROVALS]),
        item('teachers', 'Teachers', '/principal/teachers', 'GraduationCap', [Permission.VIEW_TEACHERS]),
        item('timetable', 'Timetable', '/principal/timetable', 'Table', [Permission.VIEW_CLASSES]),
      ],
    },
    {
      id: 'insights',
      label: 'Insights',
      items: [
        item('reports', 'Reports', '/principal/reports', 'BarChart3', [Permission.VIEW_REPORTS]),
        item('surveys', 'Surveys & Feedback', '/principal/surveys', 'MessageCircleQuestion', [Permission.VIEW_REPORTS]),
      ],
    },
  ],
  TEACHER: [
    {
      id: 'teaching',
      label: 'Teaching',
      items: [
        item('dashboard', 'Dashboard', '/teacher/dashboard', 'LayoutDashboard', [Permission.VIEW_DASHBOARD]),
        item('classroom', 'Classroom Mode', '/teacher/classroom', 'Radio', [Permission.VIEW_CLASSES]),
        item('guide', 'Lesson Guide', '/teacher/lesson-guide', 'BookOpen', [Permission.VIEW_CURRICULUM]),
        item('attendance', 'Attendance', '/teacher/attendance', 'ClipboardCheck', [Permission.MANAGE_ATTENDANCE]),
        item('assignments', 'Assignments', '/teacher/assignments', 'NotebookPen', [Permission.MANAGE_ASSESSMENTS]),
        item('assessments', 'Assessments', '/teacher/assessments', 'CircleHelp', [Permission.MANAGE_ASSESSMENTS]),
        item('grading', 'AI Grading', '/teacher/grading', 'Bot', [Permission.MANAGE_ASSESSMENTS]),
        item('gradebook', 'Gradebook', '/teacher/gradebook', 'Table', [Permission.MANAGE_ASSESSMENTS]),
        item('progress', 'Class Progress', '/teacher/progress', 'TrendingUp', [Permission.VIEW_STUDENTS]),
      ],
    },
    {
      id: 'more',
      label: 'More',
      items: [
        item('messages', 'Messages', '/teacher/messages', 'MessagesSquare', [Permission.MANAGE_NOTIFICATIONS]),
        item('timetable', 'Timetable', '/teacher/timetable', 'CalendarDays', [Permission.VIEW_CLASSES]),
        item('profile', 'My Profile', '/profile', 'UserRound', [Permission.MANAGE_PROFILE]),
      ],
    },
  ],
  CONTENT_AUTHOR: [
    {
      id: 'content',
      label: 'Content',
      items: [
        item('dashboard', 'Dashboard', '/content-management/dashboard', 'LayoutDashboard', [Permission.VIEW_DASHBOARD]),
        item('studio', 'Content Studio', '/content-management/studio', 'PenLine', [Permission.CREATE_CONTENT]),
        item('ai-studio', 'AI Studio', '/content-management/ai-studio', 'Sparkles', [Permission.CREATE_CONTENT]),
        item('library', 'Content Library', '/content-management/library', 'Library', [Permission.EDIT_CONTENT]),
        item('media', 'Media Library', '/content-management/media', 'PlayCircle', [Permission.VIEW_CURRICULUM]),
        item('curriculum', 'Curriculum', '/content-management/curriculum', 'Network', [Permission.VIEW_CURRICULUM]),
      ],
    },
  ],
  CONTENT_REVIEWER: [
    {
      id: 'content',
      label: 'Content',
      items: [
        item('dashboard', 'Dashboard', '/content-management/dashboard', 'LayoutDashboard', [Permission.VIEW_DASHBOARD]),
        item('reviews', 'Review Queue', '/content-management/reviews', 'BadgeCheck', [Permission.REVIEW_CONTENT]),
        item('library', 'Content Library', '/content-management/library', 'Library', [Permission.REVIEW_CONTENT]),
        item('media', 'Media Library', '/content-management/media', 'PlayCircle', [Permission.VIEW_CURRICULUM]),
        item('curriculum', 'Curriculum', '/content-management/curriculum', 'Network', [Permission.VIEW_CURRICULUM]),
      ],
    },
  ],
}

export function filterNavigation(
  sections: NavigationSection[],
  granted: string[],
): NavigationSection[] {
  return sections
    .map((section) => ({
      ...section,
      items: section.items.filter((navItem) =>
        navItem.permissions.some((permission) => granted.includes(permission)),
      ),
    }))
    .filter((section) => section.items.length > 0)
}
