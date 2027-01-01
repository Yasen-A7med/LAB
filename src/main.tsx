import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// Register cache-purging v2 service worker and remove any legacy /uv/ workers
if (import.meta.env.PROD && typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const reg of registrations) {
          if (reg.scope.includes('/uv')) {
            void reg.unregister();
          }
        }
      })
      .catch(() => {});

    navigator.serviceWorker
      .register('/sw.js?v=20270101', { updateViaCache: 'none' })
      .then((reg) => reg.update())
      .catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
