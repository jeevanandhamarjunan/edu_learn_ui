import { useTranslation } from 'react-i18next'
import { cn } from '@/utils/cn'
import styles from './ErrorMessage.module.css'

export interface ErrorMessageProps {
  title?: string
  message?: string
  className?: string
}

export function ErrorMessage({ title, message, className }: ErrorMessageProps) {
  const { t } = useTranslation()

  return (
    <div className={cn(styles.error, className)} role="alert">
      {title ? <strong className={styles.title}>{title}</strong> : null}
      <p>{message ?? t('errors.generic')}</p>
    </div>
  )
}
