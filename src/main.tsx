import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import '@fontsource-variable/nunito';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/space-grotesk';
import './themes.css';
import { applyTheme } from './theme';
import { ErrorBoundary } from './components/ErrorBoundary';
import { receiveTransfer } from './move';

applyTheme();

// Prima il trasloco dei dati (se l'URL ha ?c=...), poi l'app: lo store legge il localStorage quando viene importato.
void receiveTransfer().finally(async () => {
  const [{ default: App }, { registerServiceWorker }] = await Promise.all([import('./App'), import('./pwa')]);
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
});
