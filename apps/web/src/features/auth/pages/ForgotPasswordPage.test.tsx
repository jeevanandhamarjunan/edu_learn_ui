import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import { store } from '@/app/store'
import { ForgotPasswordPage } from '@/features/auth/pages/ForgotPasswordPage'

describe('Forgot password', () => {
  it('validates the email address', async () => {
    const user = userEvent.setup()
    render(
      <Provider store={store}>
        <MemoryRouter>
          <ForgotPasswordPage />
        </MemoryRouter>
      </Provider>,
    )

    await user.click(screen.getByRole('button', { name: 'Send reset link' }))
    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
  })
})
