import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { isAppLanguage, type AppLanguage } from '@/constants/languages'

export function useLanguage() {
  const { i18n } = useTranslation()
  const resolved = i18n.resolvedLanguage ?? 'en'
  const language: AppLanguage = isAppLanguage(resolved) ? resolved : 'en'

  const setLanguage = useCallback(
    (nextLanguage: AppLanguage) => {
      void i18n.changeLanguage(nextLanguage)
    },
    [i18n],
  )

  return { language, setLanguage }
}
