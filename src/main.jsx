import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import './i18n/index.js'
import './styles/global.css'
import App from './App.jsx'
import './styles/motion.css'
import './styles/colors.css'
import './styles/typography.css'
import { consumeSsoHandoff } from './services/ssoHandoff.js'

consumeSsoHandoff()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Toaster richColors position="top-right" />
  </StrictMode>,
)
