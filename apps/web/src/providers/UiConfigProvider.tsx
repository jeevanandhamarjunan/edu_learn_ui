import { useMemo, useState, type ReactNode } from 'react'
import { appConfig } from '@/config/app'
import {
  UiConfigContext,
  type UiConfigContextValue,
} from '@/providers/uiConfigContext'
import type { UiDensity } from '@/types/ui'

export function UiConfigProvider({ children }: { children: ReactNode }) {
  const [density, setDensity] = useState<UiDensity>('comfortable')

  const value = useMemo<UiConfigContextValue>(
    () => ({
      appName: appConfig.name,
      density,
      setDensity,
    }),
    [density],
  )

  return (
    <UiConfigContext.Provider value={value}>
      {children}
    </UiConfigContext.Provider>
  )
}
