import { NavLink } from 'react-router'
import {
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  CircleHelp,
  ClipboardCheck,
  GraduationCap,
  Heart,
  LayoutDashboard,
  Library,
  LifeBuoy,
  MessagesSquare,
  MessageCircleQuestion,
  Monitor,
  Network,
  NotebookPen,
  PenLine,
  PlayCircle,
  Radio,
  School,
  Settings,
  Sparkles,
  Table,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { filterNavigation, NAVIGATION_BY_ROLE } from '@/config/navigation.config'
import type { UserRole } from '@/constants/roles'
import { useAuth } from '@/hooks/useAuth'

const ICONS: Record<string, LucideIcon> = {
  LayoutDashboard,
  School,
  Sparkles,
  LifeBuoy,
  BarChart3,
  Settings,
  UserRound,
  Users,
  Network,
  PenLine,
  PlayCircle,
  Library,
  CalendarDays,
  Table,
  GraduationCap,
  Monitor,
  Wallet,
  Heart,
  MessageCircleQuestion,
  Bell,
  MessagesSquare,
  BadgeCheck,
  Radio,
  BookOpen,
  ClipboardCheck,
  NotebookPen,
  CircleHelp,
  Bot,
  TrendingUp,
}

export function Sidebar({ open }: { open: boolean }) {
  const { user } = useAuth()
  if (!user) return null
  const sections = filterNavigation(
    NAVIGATION_BY_ROLE[user.role as UserRole] ?? [],
    user.permissions,
  )

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="brand">
        <div className="logo">E</div>
        EduLearn
      </div>
      {sections.map((section) => (
        <div key={section.id}>
          <div className="nav-sec">{section.label}</div>
          <nav className="nav" aria-label={section.label}>
            {section.items.map((navItem) => {
              const Icon = ICONS[navItem.icon] ?? LayoutDashboard
              return (
                <NavLink
                  key={navItem.id}
                  to={navItem.path ?? '#'}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  <Icon />
                  <span>{navItem.label}</span>
                </NavLink>
              )
            })}
          </nav>
        </div>
      ))}
    </aside>
  )
}
