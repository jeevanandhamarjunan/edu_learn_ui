import { API_ENDPOINTS } from '@/constants/api'
import { apiClient } from '@/services/api/client'
import type { ApiRequestConfig, HealthCheckResponse } from '@/types/api'

function isHealthPayload(value: unknown): value is HealthCheckResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'status' in value &&
    typeof (value as { status: unknown }).status === 'string'
  )
}

export async function getHealthCheck(
  config?: ApiRequestConfig,
): Promise<HealthCheckResponse> {
  const response = await apiClient.get<unknown>(API_ENDPOINTS.health, {
    signal: config?.signal,
    timeout: config?.timeoutMs,
  })

  if (isHealthPayload(response.data)) {
    return response.data
  }

  return {
    status: 'ok',
  }
}
