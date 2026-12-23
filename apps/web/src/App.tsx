import { Provider } from 'react-redux'
import { RouterProvider } from 'react-router'
import { store } from '@/app/store'
import { AuthBootstrap } from '@/features/auth/AuthBootstrap'
import { ErrorBoundary } from '@/providers/ErrorBoundary'
import { router } from '@/routes/AppRouter'

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AuthBootstrap>
          <RouterProvider router={router} />
        </AuthBootstrap>
      </Provider>
    </ErrorBoundary>
  )
}
