import { ROLE_PERMISSIONS } from '@/config/permissions.config'
import { createSeedDatabase } from '@/mocks/seed'
import type { CollectionName, MockDatabase, SessionUser } from '@/mocks/types'
import type { UserRole } from '@/constants/roles'

const DB_KEY = 'edulearn.mock.db.v1'

function clone<T>(value: T): T {
  return structuredClone(value)
}

export function loadDatabase(): MockDatabase {
  const stored = localStorage.getItem(DB_KEY)
  if (stored) {
    return JSON.parse(stored) as MockDatabase
  }
  const seed = createSeedDatabase()
  localStorage.setItem(DB_KEY, JSON.stringify(seed))
  return seed
}

export function saveDatabase(db: MockDatabase): void {
  localStorage.setItem(DB_KEY, JSON.stringify(db))
}

export function resetDatabase(): MockDatabase {
  const seed = createSeedDatabase()
  saveDatabase(seed)
  return seed
}

export function listCollection<T extends CollectionName>(name: T): MockDatabase[T] {
  return clone(loadDatabase()[name])
}

function nextId(prefix: string, rows: { id?: unknown }[]): string {
  const numbers = rows
    .map((row) => String(row.id ?? ''))
    .map((id) => Number(id.replace(/\D/g, '')))
    .filter((value) => Number.isFinite(value))
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1
  return `${prefix}-${String(next).padStart(3, '0')}`
}

export function createRecord<T extends CollectionName>(
  name: T,
  record: Record<string, unknown>,
  prefix: string,
): Record<string, unknown> {
  const db = loadDatabase()
  const rows = db[name] as Record<string, unknown>[]
  const created = {
    ...record,
    id: record.id ?? nextId(prefix, rows),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  rows.unshift(created)
  saveDatabase(db)
  return created
}

export function updateRecord<T extends CollectionName>(
  name: T,
  id: string,
  patch: Record<string, unknown>,
): Record<string, unknown> | null {
  const db = loadDatabase()
  const rows = db[name] as Record<string, unknown>[]
  const index = rows.findIndex((row) => row.id === id)
  if (index < 0) return null
  rows[index] = { ...rows[index], ...patch, id, updatedAt: new Date().toISOString() }
  saveDatabase(db)
  return rows[index]
}

export function deleteRecord<T extends CollectionName>(name: T, id: string): boolean {
  const db = loadDatabase()
  const rows = db[name] as Record<string, unknown>[]
  const next = rows.filter((row) => row.id !== id)
  if (next.length === rows.length) return false
  db[name] = next as MockDatabase[T]
  saveDatabase(db)
  return true
}

export function toSessionUser(user: Record<string, unknown>): SessionUser {
  const role = String(user.role) as UserRole
  return {
    id: String(user.id),
    name: String(user.name),
    email: String(user.email),
    role,
    schoolId: (user.schoolId as string | null) ?? null,
    status: String(user.status ?? 'ACTIVE'),
    permissions: ROLE_PERMISSIONS[role] ?? [],
    assignedClassIds: Array.isArray(user.assignedClassIds)
      ? user.assignedClassIds.map(String)
      : [],
  }
}

export function findUserByEmail(email: string): Record<string, unknown> | undefined {
  return loadDatabase().users.find(
    (user) => String(user.email).toLowerCase() === email.toLowerCase(),
  )
}

export function findUserById(id: string): Record<string, unknown> | undefined {
  return loadDatabase().users.find((user) => user.id === id)
}

export function scopedRows(
  rows: Record<string, unknown>[],
  user: SessionUser,
  schoolField = 'schoolId',
): Record<string, unknown>[] {
  if (user.role === 'PLATFORM_ADMIN' || user.role === 'CONTENT_AUTHOR' || user.role === 'CONTENT_REVIEWER') {
    return rows
  }
  if (!user.schoolId) return rows
  return rows.filter((row) => !row[schoolField] || row[schoolField] === user.schoolId)
}
