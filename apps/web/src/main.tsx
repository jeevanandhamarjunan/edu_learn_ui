import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import { env } from '@/config/env'
import '@/localization/i18n'
import '@/styles/reference.css'
import '@/styles/app.css'

async function enableMocking() {
  if (!import.meta.env.DEV || env.VITE_ENABLE_MOCK_API !== 'true') return
  const { worker } = await import('@/mocks/browser')
  await worker.start()
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element #root was not found')

void enableMocking().then(() => {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
