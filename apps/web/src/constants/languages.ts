export const SUPPORTED_LANGUAGES = ['en', 'sw', 'gu', 'ar'] as const

export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number]

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: 'English',
  sw: 'Kiswahili',
  gu: 'Gujarati',
  ar: 'العربية',
}

export const RTL_LANGUAGES: readonly AppLanguage[] = ['ar']

export function isAppLanguage(value: string): value is AppLanguage {
  return SUPPORTED_LANGUAGES.includes(value as AppLanguage)
}

export function isRtlLanguage(language: string): boolean {
  return RTL_LANGUAGES.includes(language as AppLanguage)
}
