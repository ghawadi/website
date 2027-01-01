import { renderToString } from 'react-dom/server';
import { App } from './App';
import { AppProvider } from './context/AppContext';
import type { Lang } from './i18n';

/** Renders the full application markup for a language (used at build time). */
export function render(lang: Lang): string {
  return renderToString(
    <AppProvider initialLang={lang}>
      <App />
    </AppProvider>,
  );
}
