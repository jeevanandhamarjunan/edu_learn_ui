import { isRtlLanguage } from '@/constants/languages'

export function applyDocumentDirection(language: string): void {
  const direction = isRtlLanguage(language) ? 'rtl' : 'ltr'
  document.documentElement.lang = language
  document.documentElement.dir = direction
}
