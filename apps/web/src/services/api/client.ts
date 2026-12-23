import axios, { type AxiosInstance } from 'axios'
import { appConfig } from '@/config/app'
import { REQUEST_TIMEOUT_MS } from '@/constants/api'
import { attachInterceptors } from '@/services/api/interceptors'

export function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL: appConfig.apiBaseUrl,
    timeout: REQUEST_TIMEOUT_MS,
    headers: {
      Accept: 'application/json',
    },
  })

  attachInterceptors(client)
  return client
}

export const apiClient = createApiClient()
