import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SignInPage } from '@/features/auth/pages/SignInPage'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router'
import { store } from '@/app/store'

describe('Sign in', () => {
  it('validates required fields', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <SignInPage />
        </MemoryRouter>
      </Provider>,
    )

    screen.getByRole('button', { name: 'Sign in' }).click()
    expect(await screen.findByText('Email or username is required')).toBeInTheDocument()
  })
})
