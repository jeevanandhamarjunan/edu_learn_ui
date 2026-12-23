const SESSION_KEY = 'edulearn.mock.session'

export function readSessionId(): string | null {
  return sessionStorage.getItem(SESSION_KEY)
}

export function writeSessionId(userId: string): void {
  sessionStorage.setItem(SESSION_KEY, userId)
}

export function clearSessionId(): void {
  sessionStorage.removeItem(SESSION_KEY)
}
