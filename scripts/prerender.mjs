/**
 * Gera o HTML estático de cada página e de cada idioma (pt, en, es), com todo o texto
 * e o JSON-LD já no HTML. Corre depois de `vite build` e `vite build --ssr`.
 * Também gera sitemap.xml e llms.txt a partir dos mesmos dados.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, buildHead, buildSitemap, buildLlmsTxt, ALL_ROUTES, HTML_LANG } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const template = readFileSync(join(dist, 'index.html'), 'utf-8');

for (const { lang, view, path } of ALL_ROUTES) {
  const html = template
    .replace('<html lang="pt-PT">', `<html lang="${HTML_LANG[lang]}">`)
    .replace('<!--app-head-->', buildHead(view, lang))
    .replace('<!--app-html-->', render(lang, view));
  // "/" -> index.html, "/empanadas" -> empanadas.html, "/en" -> en.html, "/en/drinks" -> en/drinks.html
  // (a Vercel serve-os sem ".html" com cleanUrls, ver vercel.json)
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`;
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), html);
  console.log(`  ${path.padEnd(16)} -> dist/${file}`);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, 'sitemap.xml'), buildSitemap(today));
writeFileSync(join(dist, 'llms.txt'), buildLlmsTxt());
console.log('  sitemap.xml, llms.txt');

rmSync(ssrDir, { recursive: true, force: true });
