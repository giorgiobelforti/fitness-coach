import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { registerServiceWorker } from './pwa';

registerServiceWorker();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      standalone
      onHome={() => {
        location.hash = '#today';
        location.reload();
      }}
    >
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
