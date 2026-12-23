import { useTranslation } from 'react-i18next'
import { Card } from '@/components/common/Card'
import { EmptyState } from '@/components/common/EmptyState'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function WorkspacePage() {
  const { t } = useTranslation()
  useDocumentTitle(t('workspace.title'))

  return (
    <div className="page-stack">
      <Card title={t('workspace.title')}>{t('workspace.body')}</Card>
      <EmptyState />
    </div>
  )
}
