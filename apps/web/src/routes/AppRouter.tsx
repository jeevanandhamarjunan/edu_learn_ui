import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'
import { Permission } from '@/constants/permissions'
import { PermissionGuard } from '@/components/guards/PermissionGuard'
import { ProtectedRoute } from '@/components/guards/ProtectedRoute'
import { PublicRoute } from '@/components/guards/PublicRoute'
import { AuthLayout } from '@/layouts/AuthLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { UnauthorizedPage } from '@/pages/UnauthorizedPage'

const SignInPage = lazy(() => import('@/features/auth/pages/SignInPage').then((m) => ({ default: m.SignInPage })))
const ForgotPasswordPage = lazy(() => import('@/features/auth/pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage })))
const ResetPasswordPage = lazy(() => import('@/features/auth/pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage })))
const DashboardPage = lazy(() => import('@/features/shared/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const ResourcePage = lazy(() => import('@/features/shared/ResourcePage').then((m) => ({ default: m.ResourcePage })))
const ContentWorkflowPage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.ContentWorkflowPage })))
const ApprovalsPage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.ApprovalsPage })))
const AttendancePage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.AttendancePage })))
const ClassroomPage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.ClassroomPage })))
const SettingsPage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.SettingsPage })))
const NotificationsPage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.NotificationsPage })))
const ProfilePage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.ProfilePage })))
const ReportsPage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.ReportsPage })))
const AiGovernancePage = lazy(() => import('@/features/shared/WorkflowPages').then((m) => ({ default: m.AiGovernancePage })))
const SearchPage = lazy(() => import('@/features/shared/SearchPage').then((m) => ({ default: m.SearchPage })))

function Fallback() {
  return <div className="content">Loading…</div>
}

function guarded(path: string, permissions: Permission[], element: ReactNode) {
  return {
    path,
    element: <PermissionGuard permissions={permissions} />,
    children: [{ index: true, element: <Suspense fallback={<Fallback />}>{element}</Suspense> }],
  }
}

function resource(
  path: string,
  permissions: Permission[],
  props: {
    crumb: string
    title: string
    badge?: string
    collection: string
    columns: { key: string; label: string }[]
    createPermission?: Permission
    createFields?: { name: string; label: string }[]
    defaults?: Record<string, string>
  },
) {
  return {
    path,
    element: <PermissionGuard permissions={permissions} />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Fallback />}>
            <ResourcePage {...props} />
          </Suspense>
        ),
      },
    ],
  }
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/auth/sign-in" replace /> },
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: '/auth/sign-in', element: <Suspense fallback={<Fallback />}><SignInPage /></Suspense> },
          { path: '/auth/forgot-password', element: <Suspense fallback={<Fallback />}><ForgotPasswordPage /></Suspense> },
          { path: '/auth/reset-password', element: <Suspense fallback={<Fallback />}><ResetPasswordPage /></Suspense> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          guarded('/platform-admin/dashboard', [Permission.VIEW_DASHBOARD], <DashboardPage crumb="Platform" title="Platform Dashboard" badge="SH-01 · SH-06" action={{ label: 'Add school', to: '/platform-admin/schools' }} />),
          resource('/platform-admin/schools', [Permission.VIEW_SCHOOLS], {
            crumb: 'Platform',
            title: 'Schools & Licences',
            badge: 'SH-01',
            collection: 'schools',
            createPermission: Permission.CREATE_SCHOOL,
            createFields: [
              { name: 'name', label: 'School name' },
              { name: 'edition', label: 'Edition' },
              { name: 'defaultLanguage', label: 'Default language' },
            ],
            defaults: { name: '', edition: 'Starter', defaultLanguage: 'Kiswahili', status: 'ACTIVE' },
            columns: [
              { key: 'name', label: 'School' },
              { key: 'domain', label: 'Domain' },
              { key: 'edition', label: 'Edition' },
              { key: 'seats', label: 'Seats' },
              { key: 'status', label: 'Status' },
            ],
          }),
          guarded('/platform-admin/ai-governance', [Permission.MANAGE_SETTINGS], <AiGovernancePage />),
          resource('/platform-admin/helpdesk', [Permission.MANAGE_HELPDESK], {
            crumb: 'Platform', title: 'Helpdesk', badge: 'SH-06', collection: 'tickets',
            createPermission: Permission.MANAGE_HELPDESK,
            createFields: [{ name: 'title', label: 'Ticket title' }, { name: 'priority', label: 'Priority' }],
            defaults: { title: '', priority: 'MEDIUM', status: 'OPEN' },
            columns: [{ key: 'title', label: 'Ticket' }, { key: 'requester', label: 'Requester' }, { key: 'priority', label: 'Priority' }, { key: 'status', label: 'Status' }],
          }),
          guarded('/platform-admin/reports', [Permission.VIEW_REPORTS], <ReportsPage />),
          guarded('/platform-admin/settings', [Permission.MANAGE_SETTINGS], <SettingsPage />),

          guarded('/school-admin/dashboard', [Permission.VIEW_DASHBOARD], <DashboardPage crumb="Overview" title="School Dashboard" badge="SH-04 · SH-05" action={{ label: 'Enrol pupils', to: '/school-admin/classes' }} />),
          resource('/school-admin/classes', [Permission.VIEW_CLASSES], {
            crumb: 'Overview', title: 'Schools, Classes & Enrolment', badge: 'TMS-01', collection: 'classes',
            createPermission: Permission.MANAGE_CLASSES,
            createFields: [{ name: 'name', label: 'Class name' }, { name: 'grade', label: 'Grade' }, { name: 'language', label: 'Language' }],
            defaults: { name: '', grade: 'Grade 1A', language: 'Kiswahili', status: 'ACTIVE' },
            columns: [{ key: 'name', label: 'Class' }, { key: 'grade', label: 'Grade' }, { key: 'teacherName', label: 'Class teacher' }, { key: 'pupilCount', label: 'Pupils' }, { key: 'status', label: 'Status' }],
          }),
          resource('/school-admin/students', [Permission.VIEW_STUDENTS], {
            crumb: 'Overview', title: 'Pupils', badge: 'TMS-01', collection: 'students',
            createPermission: Permission.MANAGE_STUDENTS,
            createFields: [{ name: 'firstName', label: 'First name' }, { name: 'lastName', label: 'Last name' }, { name: 'classId', label: 'Class ID' }],
            defaults: { firstName: '', lastName: '', classId: 'CLS-001', status: 'ACTIVE' },
            columns: [{ key: 'admissionNumber', label: 'Pupil ID' }, { key: 'firstName', label: 'First name' }, { key: 'lastName', label: 'Last name' }, { key: 'classId', label: 'Class' }, { key: 'consent', label: 'Consent' }],
          }),
          resource('/school-admin/users', [Permission.VIEW_USERS], {
            crumb: 'Overview', title: 'Users & Roles', badge: 'SH-01 · SH-06', collection: 'users',
            createPermission: Permission.MANAGE_USERS,
            createFields: [{ name: 'name', label: 'Name' }, { name: 'email', label: 'Email' }, { name: 'role', label: 'Role' }],
            defaults: { name: '', email: '', role: 'TEACHER', status: 'ACTIVE' },
            columns: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }, { key: 'email', label: 'Login' }, { key: 'status', label: 'Status' }],
          }),
          resource('/school-admin/curriculum', [Permission.VIEW_CURRICULUM], { crumb: 'Learning', title: 'Curriculum Map', badge: 'LMS-01', collection: 'courses', columns: [{ key: 'title', label: 'Course' }, { key: 'track', label: 'Track' }, { key: 'grade', label: 'Grade' }, { key: 'status', label: 'Status' }] }),
          guarded('/school-admin/content-studio', [Permission.EDIT_CONTENT], <ContentWorkflowPage mode="studio" />),
          guarded('/school-admin/ai-studio', [Permission.EDIT_CONTENT], <ContentWorkflowPage mode="studio" />),
          resource('/school-admin/media', [Permission.VIEW_CURRICULUM], { crumb: 'Learning', title: 'Media Library', badge: 'LMS-02', collection: 'resources', columns: [{ key: 'title', label: 'Resource' }, { key: 'type', label: 'Type' }, { key: 'language', label: 'Language' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/catalog', [Permission.VIEW_CURRICULUM], { crumb: 'Learning', title: 'Course Catalogue', badge: 'LMS-01', collection: 'courses', columns: [{ key: 'title', label: 'Course' }, { key: 'track', label: 'Track' }, { key: 'lessons', label: 'Lessons' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/calendar', [Permission.VIEW_CLASSES], { crumb: 'Operations', title: 'Academic Calendar & Daily Syllabus', badge: 'TMS-02', collection: 'academicYears', columns: [{ key: 'name', label: 'Year' }, { key: 'startDate', label: 'Start' }, { key: 'endDate', label: 'End' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/timetable', [Permission.VIEW_CLASSES], { crumb: 'Operations', title: 'Timetable & Lab Scheduling', badge: 'TMS-03', collection: 'timetable', columns: [{ key: 'day', label: 'Day' }, { key: 'time', label: 'Time' }, { key: 'className', label: 'Class' }, { key: 'subject', label: 'Subject' }, { key: 'room', label: 'Room' }] }),
          resource('/school-admin/teachers', [Permission.VIEW_TEACHERS], { crumb: 'Operations', title: 'Teachers & Instructors', badge: 'TMS-04', collection: 'teachers', columns: [{ key: 'name', label: 'Teacher' }, { key: 'subjects', label: 'Subjects' }, { key: 'periods', label: 'Periods' }, { key: 'rating', label: 'Rating' }] }),
          resource('/school-admin/labs', [Permission.MANAGE_LABS], { crumb: 'Operations', title: 'Lab, Rooms & Devices', badge: 'TMS-05', collection: 'labs', columns: [{ key: 'name', label: 'Lab' }, { key: 'devices', label: 'Devices' }, { key: 'offline', label: 'Offline' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/fees', [Permission.MANAGE_FINANCE], { crumb: 'Operations', title: 'Fees & Payments', badge: 'TMS-07', collection: 'fees', columns: [{ key: 'studentId', label: 'Student' }, { key: 'amount', label: 'Amount' }, { key: 'dueDate', label: 'Due' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/sponsors', [Permission.MANAGE_FINANCE], { crumb: 'Operations', title: 'Sponsors & Impact', badge: 'TMS-07', collection: 'sponsors', columns: [{ key: 'name', label: 'Sponsor' }, { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/surveys', [Permission.VIEW_REPORTS], { crumb: 'Operations', title: 'Surveys & Feedback', badge: 'TMS-08', collection: 'surveys', columns: [{ key: 'title', label: 'Survey' }, { key: 'responses', label: 'Responses' }, { key: 'rating', label: 'Rating' }, { key: 'status', label: 'Status' }] }),
          guarded('/school-admin/notifications', [Permission.MANAGE_NOTIFICATIONS], <NotificationsPage />),
          resource('/school-admin/messages', [Permission.MANAGE_NOTIFICATIONS], { crumb: 'Communication', title: 'Messages & Moderation', badge: 'SH-03', collection: 'messages', columns: [{ key: 'from', label: 'From' }, { key: 'subject', label: 'Subject' }, { key: 'status', label: 'Status' }] }),
          resource('/school-admin/helpdesk', [Permission.MANAGE_HELPDESK], { crumb: 'Communication', title: 'Helpdesk', badge: 'SH-06', collection: 'tickets', columns: [{ key: 'title', label: 'Ticket' }, { key: 'priority', label: 'Priority' }, { key: 'status', label: 'Status' }] }),
          guarded('/school-admin/reports', [Permission.VIEW_REPORTS], <ReportsPage />),
          guarded('/school-admin/settings', [Permission.MANAGE_SETTINGS], <SettingsPage />),

          guarded('/principal/dashboard', [Permission.VIEW_DASHBOARD], <DashboardPage crumb="School" title="Principal Dashboard" badge="SH-04 · SH-05" action={{ label: 'Reports', to: '/principal/reports' }} />),
          resource('/principal/classes', [Permission.VIEW_CLASSES], { crumb: 'School', title: 'Class Detail', badge: 'TMS-01', collection: 'classes', columns: [{ key: 'name', label: 'Class' }, { key: 'teacherName', label: 'Teacher' }, { key: 'pupilCount', label: 'Pupils' }, { key: 'behindLessons', label: 'Behind' }] }),
          guarded('/principal/approvals', [Permission.MANAGE_APPROVALS], <ApprovalsPage />),
          resource('/principal/teachers', [Permission.VIEW_TEACHERS], { crumb: 'School', title: 'Teachers', badge: 'TMS-04', collection: 'teachers', columns: [{ key: 'name', label: 'Teacher' }, { key: 'periods', label: 'Periods' }, { key: 'onTime', label: 'On time' }, { key: 'rating', label: 'Rating' }] }),
          resource('/principal/timetable', [Permission.VIEW_CLASSES], { crumb: 'School', title: 'Timetable', badge: 'TMS-03', collection: 'timetable', columns: [{ key: 'day', label: 'Day' }, { key: 'time', label: 'Time' }, { key: 'className', label: 'Class' }, { key: 'subject', label: 'Subject' }] }),
          guarded('/principal/reports', [Permission.VIEW_REPORTS], <ReportsPage />),
          resource('/principal/surveys', [Permission.VIEW_REPORTS], { crumb: 'Insights', title: 'Surveys & Feedback', badge: 'TMS-08', collection: 'surveys', columns: [{ key: 'title', label: 'Survey' }, { key: 'rating', label: 'Rating' }, { key: 'status', label: 'Status' }] }),

          guarded('/teacher/dashboard', [Permission.VIEW_DASHBOARD], <DashboardPage crumb="Teaching" title="Teacher Dashboard" badge="LMS-05 · TMS-02" action={{ label: 'Start class session', to: '/teacher/classroom' }} />),
          guarded('/teacher/classroom', [Permission.VIEW_CLASSES], <ClassroomPage />),
          resource('/teacher/lesson-guide', [Permission.VIEW_CURRICULUM], { crumb: 'Teaching', title: 'Teacher Lesson Guide', badge: 'LMS-02', collection: 'lessons', columns: [{ key: 'title', label: 'Lesson' }, { key: 'grade', label: 'Grade' }, { key: 'track', label: 'Track' }, { key: 'status', label: 'Status' }] }),
          guarded('/teacher/attendance', [Permission.MANAGE_ATTENDANCE], <AttendancePage />),
          resource('/teacher/assignments', [Permission.MANAGE_ASSESSMENTS], { crumb: 'Teaching', title: 'Assignments', badge: 'LMS-06', collection: 'assignments', createPermission: Permission.MANAGE_ASSESSMENTS, createFields: [{ name: 'title', label: 'Title' }, { name: 'classId', label: 'Class ID' }], defaults: { title: '', classId: 'CLS-001', status: 'OPEN' }, columns: [{ key: 'title', label: 'Assignment' }, { key: 'classId', label: 'Class' }, { key: 'dueDate', label: 'Due' }, { key: 'status', label: 'Status' }] }),
          resource('/teacher/assessments', [Permission.MANAGE_ASSESSMENTS], { crumb: 'Teaching', title: 'Assessments', badge: 'LMS-06', collection: 'assessments', columns: [{ key: 'title', label: 'Assessment' }, { key: 'questionCount', label: 'Questions' }, { key: 'averageScore', label: 'Average' }, { key: 'status', label: 'Status' }] }),
          resource('/teacher/grading', [Permission.MANAGE_ASSESSMENTS], { crumb: 'Teaching', title: 'AI-Assisted Grading', badge: 'LMS-07', collection: 'results', columns: [{ key: 'studentId', label: 'Student' }, { key: 'assessmentId', label: 'Assessment' }, { key: 'score', label: 'Score' }, { key: 'status', label: 'Status' }] }),
          resource('/teacher/gradebook', [Permission.MANAGE_ASSESSMENTS], { crumb: 'Teaching', title: 'Gradebook', badge: 'LMS-06', collection: 'results', columns: [{ key: 'studentId', label: 'Student' }, { key: 'score', label: 'Score' }, { key: 'status', label: 'Status' }] }),
          resource('/teacher/progress', [Permission.VIEW_STUDENTS], { crumb: 'Teaching', title: 'Class Progress', badge: 'LMS-09', collection: 'students', columns: [{ key: 'firstName', label: 'First name' }, { key: 'lastName', label: 'Last name' }, { key: 'quizAverage', label: 'Quiz' }, { key: 'attendanceRate', label: 'Attendance' }] }),
          resource('/teacher/messages', [Permission.MANAGE_NOTIFICATIONS], { crumb: 'More', title: 'Messages', badge: 'SH-03', collection: 'messages', columns: [{ key: 'from', label: 'From' }, { key: 'subject', label: 'Subject' }, { key: 'status', label: 'Status' }] }),
          resource('/teacher/timetable', [Permission.VIEW_CLASSES], { crumb: 'More', title: 'Timetable', badge: 'TMS-03', collection: 'timetable', columns: [{ key: 'day', label: 'Day' }, { key: 'time', label: 'Time' }, { key: 'className', label: 'Class' }, { key: 'subject', label: 'Subject' }] }),

          guarded('/content-management/dashboard', [Permission.VIEW_DASHBOARD], <DashboardPage crumb="Content" title="Content Dashboard" badge="LMS-02 · LMS-03" action={{ label: 'New lesson', to: '/content-management/studio' }} />),
          guarded('/content-management/studio', [Permission.CREATE_CONTENT], <ContentWorkflowPage mode="studio" />),
          guarded('/content-management/ai-studio', [Permission.CREATE_CONTENT], <ContentWorkflowPage mode="studio" />),
          guarded('/content-management/library', [Permission.VIEW_CURRICULUM], <ContentWorkflowPage mode="library" />),
          guarded('/content-management/reviews', [Permission.REVIEW_CONTENT], <ContentWorkflowPage mode="reviews" />),
          resource('/content-management/media', [Permission.VIEW_CURRICULUM], { crumb: 'Content', title: 'Media Library', badge: 'LMS-02', collection: 'resources', columns: [{ key: 'title', label: 'Resource' }, { key: 'type', label: 'Type' }, { key: 'language', label: 'Language' }] }),
          resource('/content-management/curriculum', [Permission.VIEW_CURRICULUM], { crumb: 'Content', title: 'Curriculum Map', badge: 'LMS-01', collection: 'courses', columns: [{ key: 'title', label: 'Course' }, { key: 'track', label: 'Track' }, { key: 'grade', label: 'Grade' }] }),

          guarded('/profile', [Permission.MANAGE_PROFILE], <ProfilePage />),
          guarded('/notifications', [Permission.VIEW_DASHBOARD], <NotificationsPage />),
          { path: '/search', element: <Suspense fallback={<Fallback />}><SearchPage /></Suspense> },
          { path: '/unauthorized', element: <UnauthorizedPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
