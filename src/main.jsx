import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/galada/400.css'
import '@fontsource/tiro-bangla/400.css'
import './styles.css'
import App from './App.jsx'

// রিফ্রেশ করলেও কার্ড সবসময় প্রথম থেকে খুলবে
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
