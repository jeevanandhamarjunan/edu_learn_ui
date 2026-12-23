import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios'
import { ApiError, normalizeApiError } from '@/services/api/errors'

export function attachInterceptors(client: AxiosInstance): void {
  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    config.headers.set('Accept', 'application/json')

    if (!config.headers.has('Content-Type') && config.data !== undefined) {
      config.headers.set('Content-Type', 'application/json')
    }

    config.headers.set('X-Request-Id', crypto.randomUUID())
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const normalized = normalizeApiError(error)
      return Promise.reject(new ApiError(normalized))
    },
  )
}
