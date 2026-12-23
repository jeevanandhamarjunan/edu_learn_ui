import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/common/Button'
import { ROUTES } from '@/constants/routes'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  useDocumentTitle(t('errors.notFoundTitle'))

  return (
    <div className="page-stack">
      <h1>{t('errors.notFoundTitle')}</h1>
      <p className="muted">{t('errors.notFoundBody')}</p>
      <div>
        <Button onClick={() => navigate(ROUTES.home)}>
          {t('errors.goHome')}
        </Button>
      </div>
    </div>
  )
}
