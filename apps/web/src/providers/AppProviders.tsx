import type { ReactNode } from 'react'
import { ErrorBoundary } from '@/providers/ErrorBoundary'
import { QueryProvider } from '@/providers/QueryProvider'
import { UiConfigProvider } from '@/providers/UiConfigProvider'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <UiConfigProvider>{children}</UiConfigProvider>
      </QueryProvider>
    </ErrorBoundary>
  )
}
