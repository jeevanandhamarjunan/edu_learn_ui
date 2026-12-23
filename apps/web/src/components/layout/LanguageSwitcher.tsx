import { useTranslation } from 'react-i18next'
import {
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
  isAppLanguage,
} from '@/constants/languages'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './LanguageSwitcher.module.css'

export function LanguageSwitcher() {
  const { t } = useTranslation()
  const { language, setLanguage } = useLanguage()

  return (
    <label className={styles.switcher}>
      <span className={styles.label}>{t('language.label')}</span>
      <select
        className={styles.select}
        value={language}
        onChange={(event) => {
          const nextLanguage = event.target.value
          if (isAppLanguage(nextLanguage)) {
            setLanguage(nextLanguage)
          }
        }}
        aria-label={t('language.label')}
      >
        {SUPPORTED_LANGUAGES.map((code) => (
          <option key={code} value={code}>
            {LANGUAGE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  )
}
