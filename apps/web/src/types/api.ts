export interface ApiSuccessResponse<T> {
  data: T
  message?: string
}

export interface ApiErrorResponse {
  message?: string
  code?: string
  errors?: Record<string, string[]>
}

export interface ApiRequestConfig {
  signal?: AbortSignal
  timeoutMs?: number
}

export interface HealthCheckResponse {
  status: string
  timestamp?: string
  service?: string
}

export type ApiResult<T> =
  { ok: true; data: T } | { ok: false; error: NormalizedApiError }

export interface NormalizedApiError {
  status: number | null
  code: string
  message: string
  fieldErrors?: Record<string, string[]>
}
