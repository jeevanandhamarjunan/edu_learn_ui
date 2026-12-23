import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { AppProviders } from '@/providers/AppProviders'
import { appRoutes } from '@/routes/routeConfig'

vi.mock('@/services/api/health', () => ({
  getHealthCheck: vi.fn().mockRejectedValue(new Error('offline')),
}))

function renderApp(route = '/') {
  const router = createMemoryRouter(appRoutes, { initialEntries: [route] })

  return render(
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>,
  )
}

describe('application routing', () => {
  it('renders the home page', async () => {
    renderApp('/')

    expect(
      await screen.findByRole('heading', { name: 'Welcome to EduLearn' }),
    ).toBeInTheDocument()
  })

  it('renders the workspace placeholder on the protected route', async () => {
    renderApp('/app')

    expect(
      await screen.findByRole('heading', { name: 'Workspace' }),
    ).toBeInTheDocument()
  })

  it('renders the 404 page for unknown routes', async () => {
    renderApp('/missing-page')

    expect(
      await screen.findByRole('heading', { name: 'Page not found' }),
    ).toBeInTheDocument()
  })
})
