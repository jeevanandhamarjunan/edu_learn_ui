import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { HomePage } from '@/pages/HomePage'
import { renderWithProviders } from '@/test/renderWithProviders'

vi.mock('@/services/api/health', () => ({
  getHealthCheck: vi.fn().mockResolvedValue({ status: 'ok' }),
}))

describe('HomePage', () => {
  it('renders the welcome content and foundation cards', async () => {
    renderWithProviders(<HomePage />)

    expect(
      screen.getByRole('heading', { name: 'Welcome to EduLearn' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Routing')).toBeInTheDocument()
    expect(await screen.findByText(/Service is available/)).toBeInTheDocument()
  })
})
