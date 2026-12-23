import { useTranslation } from 'react-i18next'
import styles from './Loader.module.css'

export interface LoaderProps {
  label?: string
}

export function Loader({ label }: LoaderProps) {
  const { t } = useTranslation()
  const text = label ?? t('common.loading')

  return (
    <div className={styles.loader} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}
