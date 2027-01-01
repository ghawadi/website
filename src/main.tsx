import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/space-grotesk/index.css';
import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/alexandria/index.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import 'lenis/dist/lenis.css';
import './styles/index.css';
import { App } from './App';
import { AppProvider } from './context/AppContext';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root was not found');

const app = (
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>
);

// Production builds prerender the markup into #root; development serves an empty shell.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
