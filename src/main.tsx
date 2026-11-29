import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/baloo-2/latin-500.css';
import '@fontsource/baloo-2/latin-700.css';
import '@fontsource/baloo-2/latin-800.css';
import './styles.css';
import { App } from './App';
import { requestPersistentStorage } from './lib/storage';
import { registerSW } from 'virtual:pwa-register';

// Updates: check for a new version on every open and when the app comes back to the screen.
// When one is ready, the app reloads itself so the new version shows right away.
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    const check = () => { if (navigator.onLine) reg.update().catch(() => {}); };
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
    setInterval(check, 30 * 60 * 1000);
  },
});

requestPersistentStorage();
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
