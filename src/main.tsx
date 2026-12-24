import { registerSW } from 'virtual:pwa-register';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

registerSW({
  onNeedRefresh: () => {
    /* app updates are handled by the PWA auto-update logic */
  },
  onOfflineReady: () => {
    /* cached shell is available offline */
  },
});

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Failed to find root element');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
