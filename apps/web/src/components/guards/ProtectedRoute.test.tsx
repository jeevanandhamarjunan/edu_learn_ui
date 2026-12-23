import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router'
import { store } from '@/app/store'
import { setUser } from '@/features/auth/auth.slice'
import { ProtectedRoute } from '@/components/guards/ProtectedRoute'
import { PermissionGuard } from '@/components/guards/PermissionGuard'
import { Permission } from '@/constants/permissions'

describe('route guards', () => {
  it('redirects anonymous users to sign in', () => {
    store.dispatch(setUser(null))
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/platform-admin/dashboard']}>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/platform-admin/dashboard" element={<div>Dashboard</div>} />
            </Route>
            <Route path="/auth/sign-in" element={<div>Sign in page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )
    expect(screen.getByText('Sign in page')).toBeInTheDocument()
  })

  it('blocks pages without the required permission', () => {
    store.dispatch(
      setUser({
        id: 'USR-004',
        name: 'Joseph Kimaro',
        email: 'teacher@example.com',
        role: 'TEACHER',
        schoolId: 'SCH-001',
        status: 'ACTIVE',
        permissions: [Permission.VIEW_DASHBOARD],
      }),
    )
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/platform-admin/schools']}>
          <Routes>
            <Route element={<PermissionGuard permissions={[Permission.VIEW_SCHOOLS]} />}>
              <Route path="/platform-admin/schools" element={<div>Schools</div>} />
            </Route>
            <Route path="/unauthorized" element={<div>Unauthorized page</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )
    expect(screen.getByText('Unauthorized page')).toBeInTheDocument()
  })
})
