import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/common/Button'
import { ErrorMessage } from '@/components/common/ErrorMessage'
import i18n from '@/localization/i18n'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public override state: ErrorBoundaryState = {
    hasError: false,
  }

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('Unhandled UI error', error, info.componentStack)
    }
  }

  private handleReload = (): void => {
    window.location.reload()
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="page-stack" style={{ padding: '2rem' }}>
          <ErrorMessage
            title={i18n.t('errors.boundaryTitle')}
            message={i18n.t('errors.boundaryBody')}
          />
          <Button onClick={this.handleReload}>{i18n.t('errors.reload')}</Button>
        </div>
      )
    }

    return this.props.children
  }
}
