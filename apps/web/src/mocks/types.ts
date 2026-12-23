export interface MockDatabase {
  users: Record<string, unknown>[]
  schools: Record<string, unknown>[]
  principals: Record<string, unknown>[]
  teachers: Record<string, unknown>[]
  students: Record<string, unknown>[]
  classes: Record<string, unknown>[]
  subjects: Record<string, unknown>[]
  academicYears: Record<string, unknown>[]
  courses: Record<string, unknown>[]
  lessons: Record<string, unknown>[]
  resources: Record<string, unknown>[]
  content: Record<string, unknown>[]
  versions: Record<string, unknown>[]
  assessments: Record<string, unknown>[]
  questions: Record<string, unknown>[]
  results: Record<string, unknown>[]
  assignments: Record<string, unknown>[]
  attendance: Record<string, unknown>[]
  labs: Record<string, unknown>[]
  labActivities: Record<string, unknown>[]
  tickets: Record<string, unknown>[]
  approvals: Record<string, unknown>[]
  messages: Record<string, unknown>[]
  fees: Record<string, unknown>[]
  sponsors: Record<string, unknown>[]
  surveys: Record<string, unknown>[]
  timetable: Record<string, unknown>[]
  notifications: Record<string, unknown>[]
  reports: Record<string, unknown>[]
  settings: Record<string, unknown>
  aiGovernance: Record<string, unknown>
}

export type CollectionName = {
  [K in keyof MockDatabase]: MockDatabase[K] extends unknown[] ? K : never
}[keyof MockDatabase]

export interface SessionUser {
  id: string
  name: string
  email: string
  role: string
  schoolId: string | null
  status: string
  permissions: string[]
  assignedClassIds?: string[]
}
