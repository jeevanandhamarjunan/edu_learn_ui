import { createContext } from 'react'
import type { UiDensity } from '@/types/ui'

export interface UiConfigContextValue {
  appName: string
  density: UiDensity
  setDensity: (density: UiDensity) => void
}

export const UiConfigContext = createContext<UiConfigContextValue | null>(null)
