import { env } from '@/config/env'

export const appConfig = {
  name: env.VITE_APP_NAME,
  apiBaseUrl: env.VITE_API_BASE_URL,
  apiTimeoutMs: 15_000,
  defaultLanguage: 'en',
  supportedLanguages: ['en', 'sw', 'gu', 'ar'] as const,
} as const
