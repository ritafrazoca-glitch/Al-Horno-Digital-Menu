import type { Language } from './data';

export type View = 'home' | 'empanadas' | 'menus';

export const LANGUAGES: Language[] = ['pt', 'en', 'es'];
export const VIEWS: View[] = ['home', 'empanadas', 'menus'];

/** Endereço de cada página em cada idioma. O português fica na raiz; inglês e espanhol em /en e /es. */
const SLUGS: Record<View, Record<Language, string>> = {
  home: { pt: '', en: '', es: '' },
  empanadas: { pt: 'empanadas', en: 'empanadas', es: 'empanadas' },
  menus: { pt: 'menus', en: 'menus', es: 'menus' },
};

export const EVENTS_ID = 'eventos';
/** As bebidas são uma secção da página Menus (as antigas /bebidas redirecionam para aqui, ver vercel.json). */
export const DRINKS_ID = 'bebidas';

export function pathFor(view: View, lang: Language): string {
  const parts = [lang === 'pt' ? '' : lang, SLUGS[view][lang]].filter(Boolean);
  return '/' + parts.join('/');
}

export function parsePath(pathname: string): { view: View; lang: Language } {
  const parts = pathname.replace(/\.html$/, '').split('/').filter(Boolean);
  let lang: Language = 'pt';
  if (parts[0] === 'en' || parts[0] === 'es') lang = parts.shift() as Language;
  const slug = parts[0] ?? '';
  const view = VIEWS.find((v) => SLUGS[v][lang] === slug || SLUGS[v].pt === slug) ?? 'home';
  return { view, lang };
}

/** Todas as páginas que são geradas em HTML estático. */
export const ALL_ROUTES = LANGUAGES.flatMap((lang) => VIEWS.map((view) => ({ lang, view, path: pathFor(view, lang) })));
