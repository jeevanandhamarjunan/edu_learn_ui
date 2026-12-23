import { useContext } from 'react'
import { UiConfigContext } from '@/providers/uiConfigContext'

export function useUiConfig() {
  const context = useContext(UiConfigContext)

  if (!context) {
    throw new Error('useUiConfig must be used within UiConfigProvider')
  }

  return context
}
