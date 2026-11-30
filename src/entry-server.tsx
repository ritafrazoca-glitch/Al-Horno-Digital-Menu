/** Entrada usada só na geração do HTML estático (scripts/prerender.mjs). */
import { renderToString } from 'react-dom/server';
import App from './App';
import type { Language } from './data';
import type { View } from './routes';

export { ALL_ROUTES } from './routes';
export { buildHead, buildLlmsTxt, buildSitemap, HTML_LANG } from './seo';

export function render(lang: Language, view: View): string {
  return renderToString(<App lang={lang} view={view} />);
}
