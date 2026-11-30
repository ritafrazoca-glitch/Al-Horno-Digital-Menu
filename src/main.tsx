import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { LANG_KEY } from './App.tsx';
import { DRINKS_ID, pathFor, parsePath, VIEWS, View } from './routes';
import { inject } from '@vercel/analytics';
import './index.css';

const { lang, view } = parsePath(window.location.pathname);

/** Links antigos (#empanadas, ?lang=en) e a preferência de idioma guardada levam à página certa. */
function legacyRedirect(): string | null {
  const oldHash = window.location.hash.slice(1);
  const hashView: View | undefined =
    oldHash === 'empanadas' ? 'empanadas' : oldHash === 'menus' || oldHash === 'drinks' ? 'menus' : undefined;
  const langParam = new URLSearchParams(window.location.search).get('lang');
  const wanted = langParam === 'pt' || langParam === 'en' || langParam === 'es' ? langParam : null;
  if (hashView || wanted) {
    return pathFor(hashView ?? view, wanted ?? lang) + (oldHash === 'drinks' ? `#${DRINKS_ID}` : '');
  }

  if (window.location.pathname === '/' && !window.location.hash) {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if ((saved === 'en' || saved === 'es') && document.referrer.indexOf(window.location.origin) !== 0) {
        return pathFor('home', saved);
      }
    } catch {
      /* ignorar */
    }
  }
  return null;
}

const target = legacyRedirect();
if (target && target !== window.location.pathname + window.location.hash) {
  window.location.replace(target);
} else {
  // Vercel Web Analytics: visitas às páginas, sem cookies (só conta no site publicado).
  inject();

  const root = document.getElementById('root')!;
  const app = (
    <StrictMode>
      <App lang={lang} view={VIEWS.includes(view) ? view : 'home'} />
    </StrictMode>
  );
  // Páginas geradas com HTML estático: o React "acorda" o HTML que já lá está.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
