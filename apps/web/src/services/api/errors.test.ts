import { describe, expect, it } from 'vitest'
import { ApiError, getUserSafeErrorMessage } from '@/services/api/errors'

describe('API error handling', () => {
  it('returns a user-safe message for unknown errors', () => {
    expect(getUserSafeErrorMessage(new Error('ECONNRESET stack trace'))).toBe(
      'Something went wrong. Please try again.',
    )
  })

  it('preserves normalized API error messages', () => {
    const error = new ApiError({
      status: null,
      code: 'NETWORK_ERROR',
      message:
        'Unable to reach the server. Check your connection and try again.',
    })

    expect(getUserSafeErrorMessage(error)).toBe(
      'Unable to reach the server. Check your connection and try again.',
    )
  })
})
