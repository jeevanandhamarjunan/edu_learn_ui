import { delay, http, HttpResponse } from 'msw'
import {
  createRecord,
  deleteRecord,
  findUserByEmail,
  findUserById,
  loadDatabase,
  resetDatabase,
  saveDatabase,
  scopedRows,
  toSessionUser,
  updateRecord,
} from '@/mocks/repository'
import type { SessionUser } from '@/mocks/types'

const DEMO_PASSWORD = 'Demo@123'
const SESSION_HEADER = 'x-mock-session'

function json(body: unknown, status = 200) {
  return HttpResponse.json((body ?? {}) as Record<string, unknown>, { status })
}

function currentUser(request: Request): SessionUser | null {
  const id = request.headers.get(SESSION_HEADER)
  if (!id) return null
  const user = findUserById(id)
  return user ? toSessionUser(user) : null
}

function requireUser(request: Request) {
  const user = currentUser(request)
  if (!user) return { user: null, error: json({ message: 'Your session has expired. Sign in again.' }, 401) }
  return { user, error: null }
}

function dbHasDuplicateSchool(name: string) {
  const needle = name.trim().toLowerCase()
  if (!needle) return false
  return loadDatabase().schools.some((school) => String(school.name).toLowerCase() === needle)
}

function page<T>(rows: T[], url: URL) {
  const search = url.searchParams.get('search')?.toLowerCase() ?? ''
  const pageNumber = Number(url.searchParams.get('page') ?? 1)
  const pageSize = Number(url.searchParams.get('pageSize') ?? 10)
  const filtered = search
    ? rows.filter((row) => JSON.stringify(row).toLowerCase().includes(search))
    : rows
  const start = (pageNumber - 1) * pageSize
  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page: pageNumber,
    pageSize,
  }
}

async function withLatency() {
  await delay(180)
}

export const handlers = [
  http.post('/api/auth/login', async ({ request }) => {
    await withLatency()
    const body = (await request.json()) as { email?: string; password?: string }
    const user = body.email ? findUserByEmail(body.email) : undefined
    if (!user || body.password !== DEMO_PASSWORD || user.status !== 'ACTIVE') {
      return json({ message: 'Invalid email or password.' }, 401)
    }
    return json({ user: toSessionUser(user) })
  }),

  http.post('/api/auth/forgot-password', async () => {
    await withLatency()
    return json({
      message: 'If an account exists for that address, a reset link has been sent.',
    })
  }),

  http.post('/api/auth/reset-password', async ({ request }) => {
    await withLatency()
    const body = (await request.json()) as { email?: string; password?: string }
    if (!body.email || !body.password || body.password.length < 8) {
      return json({ message: 'Enter a valid email and a password of at least 8 characters.' }, 400)
    }
    return json({ message: 'Password updated for the demonstration account.' })
  }),

  http.get('/api/auth/me', ({ request }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    return json({ user })
  }),

  http.post('/api/auth/logout', () => json({ ok: true })),

  http.post('/api/dev/reset', () => {
    resetDatabase()
    return json({ ok: true })
  }),

  http.get('/api/dashboards/:role', ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const db = loadDatabase()
    let schoolStudents = scopedRows(db.students, user)
    let schoolClasses = scopedRows(db.classes, user)
    let attendance = scopedRows(db.attendance, user)
    if (user.role === 'TEACHER') {
      const allowed = new Set(user.assignedClassIds ?? [])
      schoolStudents = schoolStudents.filter((row) => allowed.has(String(row.classId)))
      schoolClasses = schoolClasses.filter((row) => allowed.has(String(row.id)))
      attendance = attendance.filter((row) => allowed.has(String(row.classId)))
    }
    const scopedContent =
      user.role === 'CONTENT_AUTHOR'
        ? db.content.filter((item) => item.authorId === user.id)
        : db.content
    const published = scopedContent.filter((item) => item.status === 'PUBLISHED').length
    const pending = scopedContent.filter((item) => item.status === 'PENDING_REVIEW').length
    const drafts = scopedContent.filter((item) => item.status === 'DRAFT').length
    const rejected = scopedContent.filter((item) => item.status === 'REJECTED').length
    const present = attendance.filter((row) => row.status === 'PRESENT').length
    const attendanceRate = attendance.length ? Math.round((present / attendance.length) * 100) : 0
    const scopedResults = db.results.filter((row) =>
      schoolStudents.some((student) => student.id === row.studentId),
    )
    const usageDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    const usage = usageDays.map((day) => ({
      day,
      value: db.timetable.filter((row) => {
        if (row.day !== day) return false
        if (user.role === 'TEACHER') {
          return (user.assignedClassIds ?? []).includes(String(row.classId))
        }
        if (user.schoolId) {
          const cls = db.classes.find((item) => item.id === row.classId)
          return !cls || cls.schoolId === user.schoolId
        }
        return true
      }).length,
    }))
    return json({
      role: params.role,
      schools: db.schools.length,
      activeSchools: db.schools.filter((school) => school.status === 'ACTIVE').length,
      students: schoolStudents.length,
      teachers: scopedRows(db.teachers, user).length,
      classes: schoolClasses.length,
      publishedLessons: published,
      pendingReviews: pending,
      drafts,
      rejected,
      attendanceRate,
      averageScore: Math.round(
        scopedResults.reduce((sum, row) => sum + Number(row.score ?? 0), 0) /
          Math.max(scopedResults.length, 1),
      ),
      schoolsTable: db.schools.slice(0, 8),
      classesBehind: schoolClasses.filter((item) => Number(item.behindLessons) > 0).slice(0, 6),
      classesBehindCount: schoolClasses.filter((item) => Number(item.behindLessons) > 0).length,
      atRisk: schoolStudents.filter((item) => item.atRisk).slice(0, 6),
      atRiskCount: schoolStudents.filter((item) => item.atRisk).length,
      lessonsToday: db.timetable.filter((row) => {
        if (user.role === 'TEACHER') {
          return (user.assignedClassIds ?? []).includes(String(row.classId))
        }
        return true
      }).length,
      pendingApprovals: scopedRows(db.approvals, user).filter((row) => row.status === 'PENDING' || row.status === 'OPEN').length,
      contentTable: scopedContent.slice(0, 8),
      timetableToday: db.timetable
        .filter((row) =>
          user.role === 'TEACHER'
            ? (user.assignedClassIds ?? []).includes(String(row.classId))
            : !user.schoolId || db.classes.find((item) => item.id === row.classId)?.schoolId === user.schoolId,
        )
        .slice(0, 6),
      usage,
    })
  }),

  http.get('/api/search', ({ request }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const q = new URL(request.url).searchParams.get('q')?.trim().toLowerCase() ?? ''
    if (!q) return json({ items: [] })
    const db = loadDatabase()
    const home =
      user.role === 'PLATFORM_ADMIN'
        ? '/platform-admin'
        : user.role === 'SCHOOL_ADMIN'
          ? '/school-admin'
          : user.role === 'PRINCIPAL'
            ? '/principal'
            : user.role === 'TEACHER'
              ? '/teacher'
              : '/content-management'
    const items = [
      ...scopedRows(db.students, user)
        .filter((row) => `${row.firstName} ${row.lastName} ${row.admissionNumber}`.toLowerCase().includes(q))
        .slice(0, 5)
        .map((row) => ({
          id: String(row.id),
          label: `${row.firstName} ${row.lastName}`,
          type: 'Pupil',
          path: user.role === 'TEACHER' ? '/teacher/progress' : `${home}/students`.replace('/principal/students', '/principal/classes').replace('/content-management/students', '/content-management/library'),
        })),
      ...scopedRows(db.classes, user)
        .filter((row) => String(row.name).toLowerCase().includes(q))
        .slice(0, 5)
        .map((row) => ({
          id: String(row.id),
          label: String(row.name),
          type: 'Class',
          path: user.role === 'TEACHER' ? '/teacher/classroom' : user.role === 'PRINCIPAL' ? '/principal/classes' : `${home}/classes`.replace('/platform-admin/classes', '/platform-admin/schools').replace('/content-management/classes', '/content-management/curriculum'),
        })),
      ...db.lessons
        .filter((row) => String(row.title).toLowerCase().includes(q))
        .slice(0, 5)
        .map((row) => ({
          id: String(row.id),
          label: String(row.title),
          type: 'Lesson',
          path: user.role === 'TEACHER' ? '/teacher/lesson-guide' : user.role === 'CONTENT_AUTHOR' || user.role === 'CONTENT_REVIEWER' ? '/content-management/library' : user.role === 'SCHOOL_ADMIN' ? '/school-admin/catalog' : '/platform-admin/reports',
        })),
      ...db.schools
        .filter((row) => user.role === 'PLATFORM_ADMIN' && String(row.name).toLowerCase().includes(q))
        .slice(0, 5)
        .map((row) => ({
          id: String(row.id),
          label: String(row.name),
          type: 'School',
          path: '/platform-admin/schools',
        })),
    ]
    return json({ items })
  }),

  http.get('/api/settings', ({ request }) => {
    const { error } = requireUser(request)
    if (error) return error
    return json(loadDatabase().settings)
  }),

  http.get('/api/ai-governance', ({ request }) => {
    const { error } = requireUser(request)
    if (error) return error
    return json(loadDatabase().aiGovernance)
  }),

  http.get('/api/:collection', ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const name = String(params.collection)
    const db = loadDatabase()
    const value = db[name as keyof typeof db]
    if (!Array.isArray(value)) return json({ message: 'Collection not found.' }, 404)
    let rows = value as Record<string, unknown>[]
    if (name === 'students' || name === 'classes' || name === 'teachers' || name === 'fees' || name === 'labs' || name === 'tickets' || name === 'approvals' || name === 'messages') {
      rows = scopedRows(rows, user)
    }
    if (user.role === 'TEACHER' && (name === 'students' || name === 'classes' || name === 'attendance' || name === 'assignments')) {
      const allowed = new Set(user.assignedClassIds ?? [])
      rows = rows.filter((row) => allowed.has(String(row.classId ?? row.id)))
    }
    if (user.role === 'CONTENT_AUTHOR' && name === 'content') {
      rows = rows.filter((row) => row.authorId === user.id)
    }
    if (user.role === 'CONTENT_REVIEWER' && name === 'content') {
      rows = rows.filter(
        (row) =>
          row.reviewerId === user.id ||
          row.status === 'PENDING_REVIEW' ||
          row.status === 'APPROVED' ||
          row.status === 'PUBLISHED',
      )
    }
    return json(page(rows, new URL(request.url)))
  }),

  http.post('/api/:collection', async ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const name = String(params.collection) as 'schools' | 'students' | 'content' | 'tickets' | 'classes'
    const body = (await request.json()) as Record<string, unknown>
    if (name === 'schools' && user.role !== 'PLATFORM_ADMIN') return json({ message: 'Forbidden.' }, 403)
    if (name === 'students' && !user.permissions.includes('students:manage')) {
      return json({ message: 'Forbidden.' }, 403)
    }
    if (name === 'content' && !user.permissions.includes('content:create')) {
      return json({ message: 'Forbidden.' }, 403)
    }
    if (name === 'schools' && dbHasDuplicateSchool(String(body.name ?? ''))) {
      return json({ message: 'A school with that name already exists.' }, 409)
    }
    const created = createRecord(
      name,
      {
        ...body,
        schoolId: body.schoolId ?? user.schoolId,
        authorId: name === 'content' ? user.id : body.authorId,
        status: name === 'content' ? (body.status ?? 'DRAFT') : body.status,
      },
      name.slice(0, 3).toUpperCase(),
    )
    return json(created, 201)
  }),

  http.post('/api/attendance/save', async ({ request }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    if (!user.permissions.includes('attendance:manage')) return json({ message: 'Forbidden.' }, 403)
    const body = (await request.json()) as {
      records?: { studentId: string; classId: string; status: string }[]
    }
    const today = new Date().toISOString().slice(0, 10)
    let saved = 0
    for (const record of body.records ?? []) {
      if (user.role === 'TEACHER' && !(user.assignedClassIds ?? []).includes(record.classId)) {
        return json({ message: 'Forbidden.' }, 403)
      }
      const existing = loadDatabase().attendance.find(
        (row) => row.studentId === record.studentId && row.date === today,
      )
      if (existing) {
        updateRecord('attendance', String(existing.id), { status: record.status })
      } else {
        createRecord(
          'attendance',
          { ...record, date: today, schoolId: user.schoolId },
          'ATT',
        )
      }
      saved += 1
    }
    return json({ ok: true, saved })
  }),

  http.put('/api/:collection/:id', async ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const updated = updateRecord(String(params.collection) as 'schools', String(params.id), (await request.json()) as Record<string, unknown>)
    if (!updated) return json({ message: 'Record not found.' }, 404)
    return json(updated)
  }),

  http.delete('/api/:collection/:id', ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const removed = deleteRecord(String(params.collection) as 'schools', String(params.id))
    if (!removed) return json({ message: 'Record not found.' }, 404)
    return json({ ok: true })
  }),

  http.post('/api/content/:id/submit', ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const item = loadDatabase().content.find((row) => row.id === params.id)
    if (!item) return json({ message: 'Record not found.' }, 404)
    if (item.authorId !== user.id && user.role !== 'SCHOOL_ADMIN') return json({ message: 'Forbidden.' }, 403)
    const updated = updateRecord('content', String(params.id), { status: 'PENDING_REVIEW' })
    updateRecord('lessons', String(item.lessonId), { status: 'PENDING_REVIEW' })
    return json(updated)
  }),

  http.post('/api/content/:id/approve', async ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    if (!user.permissions.includes('content:approve')) return json({ message: 'Forbidden.' }, 403)
    const item = loadDatabase().content.find((row) => row.id === params.id)
    if (!item) return json({ message: 'Record not found.' }, 404)
    if (item.authorId === user.id) return json({ message: 'Authors cannot approve their own content.' }, 403)
    const updated = updateRecord('content', String(params.id), { status: 'APPROVED', reviewerId: user.id })
    return json(updated)
  }),

  http.post('/api/content/:id/reject', async ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const body = (await request.json()) as { comments?: string }
    if (!body.comments?.trim()) return json({ message: 'Rejection comments are required.' }, 400)
    const item = loadDatabase().content.find((row) => row.id === params.id)
    if (!item) return json({ message: 'Record not found.' }, 404)
    if (item.authorId === user.id) return json({ message: 'Authors cannot reject their own content.' }, 403)
    return json(updateRecord('content', String(params.id), { status: 'REJECTED', comments: body.comments, reviewerId: user.id }))
  }),

  http.post('/api/content/:id/publish', ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    if (!user.permissions.includes('content:publish')) return json({ message: 'Forbidden.' }, 403)
    const item = loadDatabase().content.find((row) => row.id === params.id)
    if (!item || item.status !== 'APPROVED') return json({ message: 'Only approved content can be published.' }, 409)
    updateRecord('lessons', String(item.lessonId), { status: 'PUBLISHED' })
    return json(updateRecord('content', String(params.id), { status: 'PUBLISHED' }))
  }),

  http.post('/api/approvals/:id/:decision', ({ request, params }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const status = params.decision === 'approve' ? 'APPROVED' : 'REJECTED'
    const updated = updateRecord('approvals', String(params.id), { status })
    if (!updated) return json({ message: 'Record not found.' }, 404)
    return json(updated)
  }),

  http.put('/api/settings', async ({ request }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const db = loadDatabase()
    db.settings = { ...db.settings, ...((await request.json()) as Record<string, unknown>) }
    saveDatabase(db)
    return json(db.settings)
  }),

  http.patch('/api/notifications/:id/read', ({ request, params }) => {
    const { error } = requireUser(request)
    if (error) return error
    return json(updateRecord('notifications', String(params.id), { read: true }))
  }),

  http.put('/api/profile', async ({ request }) => {
    const { user, error } = requireUser(request)
    if (error || !user) return error
    const body = (await request.json()) as { name?: string }
    const updated = updateRecord('users', user.id, { name: body.name })
    return json({ user: updated ? toSessionUser(updated) : user })
  }),
]
