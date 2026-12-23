import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { appConfig } from '@/config/app'
import { SUPPORTED_LANGUAGES } from '@/constants/languages'
import { applyDocumentDirection } from '@/utils/rtl'
import ar from '@/localization/locales/ar/common.json'
import en from '@/localization/locales/en/common.json'
import gu from '@/localization/locales/gu/common.json'
import sw from '@/localization/locales/sw/common.json'

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: en },
      sw: { common: sw },
      gu: { common: gu },
      ar: { common: ar },
    },
    fallbackLng: appConfig.defaultLanguage,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    defaultNS: 'common',
    ns: ['common'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

applyDocumentDirection(i18n.resolvedLanguage ?? appConfig.defaultLanguage)

i18n.on('languageChanged', (language) => {
  applyDocumentDirection(language)
})

export default i18n
