import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/baloo-2/latin-500.css';
import '@fontsource/baloo-2/latin-700.css';
import '@fontsource/baloo-2/latin-800.css';
import './styles.css';
import { App } from './App';
import { requestPersistentStorage } from './lib/storage';

requestPersistentStorage();
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
