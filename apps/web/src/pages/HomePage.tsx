import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { ROUTES } from '@/constants/routes'
import { HealthStatusCard } from '@/features/health'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function HomePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  useDocumentTitle(t('nav.home'))

  return (
    <div className="page-stack">
      <section className="hero">
        <h1>{t('home.title')}</h1>
        <p>{t('home.subtitle')}</p>
        <div>
          <Button onClick={() => navigate(ROUTES.workspace)}>
            {t('home.cta')}
          </Button>
        </div>
      </section>

      <section className="page-stack">
        <div>
          <h2>{t('home.foundationTitle')}</h2>
          <p className="muted">{t('home.foundationBody')}</p>
        </div>
        <div className="card-grid">
          <Card title={t('home.routingTitle')}>{t('home.routingBody')}</Card>
          <Card title={t('home.apiTitle')}>{t('home.apiBody')}</Card>
          <Card title={t('home.i18nTitle')}>{t('home.i18nBody')}</Card>
        </div>
      </section>

      <HealthStatusCard />
    </div>
  )
}
