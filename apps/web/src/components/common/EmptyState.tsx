import { useTranslation } from 'react-i18next'
import styles from './EmptyState.module.css'

export interface EmptyStateProps {
  title?: string
  description?: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  const { t } = useTranslation()

  return (
    <div className={styles.empty}>
      <h3>{title ?? t('common.empty')}</h3>
      {description ? <p>{description}</p> : null}
    </div>
  )
}
