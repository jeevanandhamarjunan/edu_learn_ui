import { useState } from 'react'
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import { Bell, Menu, Search, Wifi } from 'lucide-react'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { Sidebar } from '@/components/navigation/Sidebar'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/hooks/useAuth'
import { useAppDispatch } from '@/app/hooks'
import { setUser } from '@/features/auth/auth.slice'
import { useListQuery, useLogoutMutation, useResetDemoMutation } from '@/services/api/baseApi'
import { clearSessionId } from '@/services/session.service'

export function DashboardLayout() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [logout] = useLogoutMutation()
  const [resetDemo] = useResetDemoMutation()
  const notifications = useListQuery({ collection: 'notifications', pageSize: 50 })
  const unread = notifications.data?.items.filter((item) => !item.read).length ?? 0
  const location = useLocation()
  const initials = user?.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
  const rolePrefix: Record<string, string> = {
    PLATFORM_ADMIN: '/platform-admin',
    SCHOOL_ADMIN: '/school-admin',
    PRINCIPAL: '/principal',
    TEACHER: '/teacher',
    CONTENT_AUTHOR: '/content-management',
    CONTENT_REVIEWER: '/content-management',
  }
  const expected = user ? rolePrefix[user.role] : undefined
  const shared =
    location.pathname === '/profile' ||
    location.pathname === '/notifications' ||
    location.pathname === '/unauthorized' ||
    location.pathname === '/search'
  if (user && expected && !shared && !location.pathname.startsWith(expected)) {
    return <Navigate to="/unauthorized" replace />
  }

  return (
    <div className={`app ${open ? 'nav-open' : ''}`}>
      <Sidebar open={open} />
      <div className="main">
        <header className="topbar">
          <button className="hamb" type="button" aria-label="Menu" onClick={() => setOpen((value) => !value)}>
            <Menu />
          </button>
          <form
            className="search"
            onSubmit={(event) => {
              event.preventDefault()
              const next = query.trim()
              if (next.length >= 2) navigate(`/search?q=${encodeURIComponent(next)}`)
            }}
          >
            <Search />
            <input
              placeholder="Search lessons, pupils, classes…"
              aria-label="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter') return
                event.preventDefault()
                const next = query.trim()
                if (next.length >= 2) navigate(`/search?q=${encodeURIComponent(next)}`)
              }}
            />
            <button className="sr-only" type="submit">
              Search
            </button>
          </form>
          <div className="top-actions">
            <LanguageSwitcher />
            <span className="badge b-ok" title="Lab server status">
              <Wifi /> Synced
            </span>
            <Link className="btn ghost sm" to={ROUTES.notifications} aria-label="Notifications">
              <Bell />
              {unread > 0 ? <span className="badge b-bad">{unread}</span> : null}
            </Link>
            <button className="avatar" type="button" onClick={() => setMenuOpen((value) => !value)}>
              {initials}
            </button>
            {menuOpen ? (
              <div className="card user-menu">
                <Link to={ROUTES.profile}>My profile</Link>
                {import.meta.env.DEV ? (
                  <button
                    className="btn sm"
                    type="button"
                    onClick={() => {
                      void resetDemo()
                      window.location.reload()
                    }}
                  >
                    Reset demo data
                  </button>
                ) : null}
                <button
                  className="btn sm"
                  type="button"
                  onClick={() => {
                    void logout()
                    clearSessionId()
                    dispatch(setUser(null))
                    navigate(ROUTES.signIn)
                  }}
                >
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
