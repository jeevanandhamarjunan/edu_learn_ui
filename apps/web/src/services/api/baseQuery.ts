import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { env } from '@/config/env'
import { clearSessionId, readSessionId } from '@/services/session.service'

const rawBaseQuery = fetchBaseQuery({
  baseUrl: env.VITE_API_BASE_URL,
  prepareHeaders: (headers) => {
    const sessionId = readSessionId()
    if (sessionId && import.meta.env.DEV) {
      headers.set('X-Mock-Session', sessionId)
    }
    return headers
  },
})

export const baseQuery: typeof rawBaseQuery = async (args, api, extra) => {
  const result = await rawBaseQuery(args, api, extra)
  if (result.error && result.error.status === 401) {
    clearSessionId()
  }
  return result
}
