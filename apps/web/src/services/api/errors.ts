import axios, { type AxiosError } from 'axios'
import type { ApiErrorResponse, NormalizedApiError } from '@/types/api'

const USER_SAFE_MESSAGES = {
  NETWORK_ERROR:
    'Unable to reach the server. Check your connection and try again.',
  TIMEOUT: 'The request took too long. Please try again.',
  UNAUTHORIZED: 'You need to sign in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'The server encountered a problem. Please try again later.',
  UNKNOWN: 'Something went wrong. Please try again.',
} as const

function getSafeMessage(code: string): string {
  if (code in USER_SAFE_MESSAGES) {
    return USER_SAFE_MESSAGES[code as keyof typeof USER_SAFE_MESSAGES]
  }

  return USER_SAFE_MESSAGES.UNKNOWN
}

export class ApiError extends Error {
  readonly status: number | null
  readonly code: string
  readonly fieldErrors?: Record<string, string[]>

  constructor(normalized: NormalizedApiError) {
    super(normalized.message)
    this.name = 'ApiError'
    this.status = normalized.status
    this.code = normalized.code
    this.fieldErrors = normalized.fieldErrors
  }
}

function mapStatusToCode(status: number | null): string {
  if (status === 401) return 'UNAUTHORIZED'
  if (status === 403) return 'FORBIDDEN'
  if (status === 404) return 'NOT_FOUND'
  if (status !== null && status >= 500) return 'SERVER_ERROR'
  return 'UNKNOWN'
}

export function normalizeApiError(error: unknown): NormalizedApiError {
  if (error instanceof ApiError) {
    return {
      status: error.status,
      code: error.code,
      message: error.message,
      fieldErrors: error.fieldErrors,
    }
  }

  if (axios.isAxiosError(error)) {
    return normalizeAxiosError(error)
  }

  return {
    status: null,
    code: 'UNKNOWN',
    message: getSafeMessage('UNKNOWN'),
  }
}

function normalizeAxiosError(
  error: AxiosError<ApiErrorResponse>,
): NormalizedApiError {
  if (error.code === 'ECONNABORTED') {
    return {
      status: null,
      code: 'TIMEOUT',
      message: getSafeMessage('TIMEOUT'),
    }
  }

  if (!error.response) {
    return {
      status: null,
      code: 'NETWORK_ERROR',
      message: getSafeMessage('NETWORK_ERROR'),
    }
  }

  const status = error.response.status
  const payload = error.response.data
  const code = payload?.code ?? mapStatusToCode(status)
  const fallback = getSafeMessage(code)

  return {
    status,
    code,
    message: fallback,
    fieldErrors: payload?.errors,
  }
}

export function getUserSafeErrorMessage(error: unknown): string {
  return normalizeApiError(error).message
}
