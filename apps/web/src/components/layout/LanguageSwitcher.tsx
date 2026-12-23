import {
  LANGUAGE_LABELS,
  SUPPORTED_LANGUAGES,
  isAppLanguage,
} from '@/constants/languages'
import { useLanguage } from '@/hooks/useLanguage'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <select
      className="in lang"
      style={{ width: 'auto', padding: '6px 8px' }}
      value={language}
      onChange={(event) => {
        const nextLanguage = event.target.value
        if (isAppLanguage(nextLanguage)) {
          setLanguage(nextLanguage)
        }
      }}
      aria-label="Language"
    >
      {SUPPORTED_LANGUAGES.map((code) => (
        <option key={code} value={code}>
          {LANGUAGE_LABELS[code]}
        </option>
      ))}
    </select>
  )
}
