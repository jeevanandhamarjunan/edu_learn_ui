import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '@/constants/queryKeys'
import { getHealthCheck } from '@/services/api/health'

export function useHealthCheck() {
  return useQuery({
    queryKey: queryKeys.health,
    queryFn: ({ signal }) => getHealthCheck({ signal }),
    retry: 0,
  })
}
