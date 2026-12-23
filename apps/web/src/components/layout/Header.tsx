import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'
import { ROUTES } from '@/constants/routes'
import { useUiConfig } from '@/hooks/useUiConfig'
import { cn } from '@/utils/cn'
import styles from './Header.module.css'

export function Header() {
  const { t } = useTranslation()
  const { appName } = useUiConfig()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to={ROUTES.home} className={styles.brand}>
          {appName}
        </NavLink>
        <nav className={styles.nav} aria-label={t('app.name')}>
          <NavLink
            to={ROUTES.home}
            className={({ isActive }) =>
              cn(styles.link, isActive && styles.active)
            }
            end
          >
            {t('nav.home')}
          </NavLink>
          <NavLink
            to={ROUTES.workspace}
            className={({ isActive }) =>
              cn(styles.link, isActive && styles.active)
            }
          >
            {t('nav.workspace')}
          </NavLink>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
