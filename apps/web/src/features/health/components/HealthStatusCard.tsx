import { useTranslation } from 'react-i18next'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import { Loader } from '@/components/common/Loader'
import { useHealthCheck } from '@/features/health/hooks/useHealthCheck'
import { useApiError } from '@/hooks/useApiError'

export function HealthStatusCard() {
  const { t } = useTranslation()
  const { getMessage } = useApiError()
  const healthQuery = useHealthCheck()

  return (
    <Card title={t('health.title')}>
      {healthQuery.isPending ? <Loader label={t('health.checking')} /> : null}

      {healthQuery.isError ? (
        <div className="page-stack">
          <ErrorMessage
            title={t('health.unavailable')}
            message={getMessage(healthQuery.error)}
          />
          <div>
            <Button
              variant="secondary"
              onClick={() => {
                void healthQuery.refetch()
              }}
            >
              {t('health.retry')}
            </Button>
          </div>
        </div>
      ) : null}

      {healthQuery.isSuccess ? (
        <p>
          {t('health.available')} ({t('health.statusLabel')}:{' '}
          {healthQuery.data.status})
        </p>
      ) : null}
    </Card>
  )
}
