import { z } from 'zod'

const envSchema = z.object({
  VITE_API_BASE_URL: z
    .string()
    .min(1, 'VITE_API_BASE_URL is required')
    .refine(
      (value) => value.startsWith('/') || URL.canParse(value),
      'VITE_API_BASE_URL must be an absolute URL or a path starting with /',
    ),
  VITE_APP_NAME: z.string().min(1, 'VITE_APP_NAME is required'),
  VITE_ENABLE_MOCK_API: z.enum(['true', 'false']).default('false'),
})

export type AppEnv = z.infer<typeof envSchema>

function readEnv(): AppEnv {
  const parsed = envSchema.safeParse({
    VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
    VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
    VITE_ENABLE_MOCK_API: import.meta.env.VITE_ENABLE_MOCK_API ?? 'false',
  })

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ')

    throw new Error(`Invalid environment configuration. ${details}`)
  }

  return parsed.data
}

export const env = readEnv()
