import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { registerSW } from 'virtual:pwa-register'

registerSW({
  onNeedRefresh: () => {
    /* app updates are handled by the PWA auto-update logic */
  },
  onOfflineReady: () => {
    /* cached shell is available offline */
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
