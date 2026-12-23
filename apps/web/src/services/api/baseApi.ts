import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQuery } from '@/services/api/baseQuery'
import type { SessionUser } from '@/mocks/types'

export interface Paged<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export interface DashboardStats {
  schools: number
  activeSchools: number
  students: number
  teachers: number
  classes: number
  publishedLessons: number
  pendingReviews: number
  attendanceRate: number
  averageScore: number
  schoolsTable: Record<string, unknown>[]
  classesBehind: Record<string, unknown>[]
  atRisk: Record<string, unknown>[]
  usage: { day: string; value: number }[]
  drafts: number
  rejected: number
  atRiskCount: number
  classesBehindCount: number
  lessonsToday: number
  pendingApprovals: number
  contentTable: Record<string, unknown>[]
  timetableToday: Record<string, unknown>[]
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['Collection', 'Dashboard', 'Auth', 'Notifications', 'Settings'],
  endpoints: (builder) => ({
    login: builder.mutation<{ user: SessionUser }, { email: string; password: string }>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    forgotPassword: builder.mutation<{ message: string }, { email: string }>({
      query: (body) => ({ url: '/auth/forgot-password', method: 'POST', body }),
    }),
    resetPassword: builder.mutation<{ message: string }, { email: string; password: string }>({
      query: (body) => ({ url: '/auth/reset-password', method: 'POST', body }),
    }),
    me: builder.query<{ user: SessionUser }, void>({
      query: () => '/auth/me',
      providesTags: ['Auth'],
    }),
    logout: builder.mutation<{ ok: boolean }, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),
    list: builder.query<
      Paged<Record<string, unknown>>,
      { collection: string; search?: string; page?: number; pageSize?: number }
    >({
      query: ({ collection, search = '', page = 1, pageSize = 8 }) =>
        `/${collection}?search=${encodeURIComponent(search)}&page=${page}&pageSize=${pageSize}`,
      providesTags: (_result, _error, arg) => [{ type: 'Collection', id: arg.collection }],
    }),
    createRecord: builder.mutation<
      Record<string, unknown>,
      { collection: string; body: Record<string, unknown> }
    >({
      query: ({ collection, body }) => ({ url: `/${collection}`, method: 'POST', body }),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Collection', id: arg.collection },
        'Dashboard',
      ],
    }),
    updateRecord: builder.mutation<
      Record<string, unknown>,
      { collection: string; id: string; body: Record<string, unknown> }
    >({
      query: ({ collection, id, body }) => ({ url: `/${collection}/${id}`, method: 'PUT', body }),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Collection', id: arg.collection },
        'Dashboard',
      ],
    }),
    deleteRecord: builder.mutation<{ ok: boolean }, { collection: string; id: string }>({
      query: ({ collection, id }) => ({ url: `/${collection}/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Collection', id: arg.collection },
        'Dashboard',
      ],
    }),
    dashboard: builder.query<DashboardStats, string>({
      query: (role) => `/dashboards/${role}`,
      providesTags: ['Dashboard'],
    }),
    settings: builder.query<Record<string, unknown>, void>({
      query: () => '/settings',
      providesTags: ['Settings'],
    }),
    saveSettings: builder.mutation<Record<string, unknown>, Record<string, unknown>>({
      query: (body) => ({ url: '/settings', method: 'PUT', body }),
      invalidatesTags: ['Settings'],
    }),
    aiGovernance: builder.query<Record<string, unknown>, void>({
      query: () => '/ai-governance',
    }),
    contentAction: builder.mutation<
      Record<string, unknown>,
      { id: string; action: 'submit' | 'approve' | 'reject' | 'publish'; comments?: string }
    >({
      query: ({ id, action, comments }) => ({
        url: `/content/${id}/${action}`,
        method: 'POST',
        body: { comments },
      }),
      invalidatesTags: [{ type: 'Collection', id: 'content' }, 'Dashboard'],
    }),
    decideApproval: builder.mutation<
      Record<string, unknown>,
      { id: string; decision: 'approve' | 'reject' }
    >({
      query: ({ id, decision }) => ({ url: `/approvals/${id}/${decision}`, method: 'POST' }),
      invalidatesTags: [{ type: 'Collection', id: 'approvals' }, 'Dashboard'],
    }),
    markNotificationRead: builder.mutation<Record<string, unknown>, string>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: 'PATCH' }),
      invalidatesTags: [{ type: 'Collection', id: 'notifications' }],
    }),
    updateProfile: builder.mutation<{ user: SessionUser }, { name: string }>({
      query: (body) => ({ url: '/profile', method: 'PUT', body }),
      invalidatesTags: ['Auth'],
    }),
    resetDemo: builder.mutation<{ ok: boolean }, void>({
      query: () => ({ url: '/dev/reset', method: 'POST' }),
      invalidatesTags: ['Collection', 'Dashboard', 'Settings'],
    }),
    search: builder.query<
      { items: { id: string; label: string; type: string; path: string }[] },
      string
    >({
      query: (q) => `/search?q=${encodeURIComponent(q)}`,
    }),
    saveAttendance: builder.mutation<
      { ok: boolean; saved: number },
      { records: { studentId: string; classId: string; status: string }[] }
    >({
      query: (body) => ({ url: '/attendance/save', method: 'POST', body }),
      invalidatesTags: [{ type: 'Collection', id: 'attendance' }, 'Dashboard'],
    }),
  }),
})

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useMeQuery,
  useLogoutMutation,
  useListQuery,
  useCreateRecordMutation,
  useUpdateRecordMutation,
  useDeleteRecordMutation,
  useDashboardQuery,
  useSettingsQuery,
  useSaveSettingsMutation,
  useAiGovernanceQuery,
  useContentActionMutation,
  useDecideApprovalMutation,
  useMarkNotificationReadMutation,
  useUpdateProfileMutation,
  useResetDemoMutation,
  useSearchQuery,
  useSaveAttendanceMutation,
} = baseApi
