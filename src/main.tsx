import { toast } from 'sonner'
import i18n from 'i18next'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n/config'
import App from './App.tsx'
import { ThemeProvider } from './components/theme-provider'
import { Toaster } from './components/ui/sonner'

const documentRoot = document.documentElement
const lightPrimaryColor = import.meta.env.VITE_PRIMARY_COLOR_LIGHT?.trim()
const darkPrimaryColor = import.meta.env.VITE_PRIMARY_COLOR_DARK?.trim()
const borderRadius = import.meta.env.VITE_BORDER_RADIUS?.trim()

const normalizeCssLength = (value?: string) => {
  if (!value) {
    return null
  }

  return /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value
}

if (lightPrimaryColor) {
  documentRoot.style.setProperty('--primary-light', lightPrimaryColor)
}

if (darkPrimaryColor) {
  documentRoot.style.setProperty('--primary-dark', darkPrimaryColor)
}

const normalizedBorderRadius = normalizeCssLength(borderRadius)

if (normalizedBorderRadius) {
  documentRoot.style.setProperty('--radius', normalizedBorderRadius)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <App />
      <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
    </ThemeProvider>
  </StrictMode>,
)

// Pause decorative motion in hidden tabs and report connection changes.
document.addEventListener('visibilitychange', () => document.documentElement.classList.toggle('paused', document.hidden))
window.addEventListener('offline', () => toast.warning(i18n.t('fx.offline')))
window.addEventListener('online', () => toast.success(i18n.t('fx.online')))
