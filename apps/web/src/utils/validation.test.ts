import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { getFieldError } from '@/utils/validation'

describe('form validation foundation', () => {
  it('reads a field error message from React Hook Form errors', () => {
    const schema = z.object({
      email: z.string().min(1, 'Email is required'),
    })
    const result = schema.safeParse({ email: '' })

    expect(result.success).toBe(false)

    const message = getFieldError(
      {
        email: { type: 'too_small', message: 'Email is required' },
      },
      'email',
    )

    expect(message).toBe('Email is required')
  })
})
