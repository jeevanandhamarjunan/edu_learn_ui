import { getUserSafeErrorMessage } from '@/services/api/errors'

export function useApiError() {
  return {
    getMessage: getUserSafeErrorMessage,
  }
}
