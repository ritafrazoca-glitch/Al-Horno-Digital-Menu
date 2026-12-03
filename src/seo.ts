/**
 * Metadados, dados estruturados (JSON-LD), sitemap e llms.txt.
 * Tudo é gerado a partir de data.ts, para o nome, a morada, o horário e os contactos
 * serem sempre iguais no site, no JSON-LD e no llms.txt.
 */
import { CONTACT, DESSERTS, DRINKS, EMPANADAS, EXTRAS, FAQ, FLAVOUR_GROUPS, Language, MENUS, SOUP, UI_TEXT, groupOf } from './data';
import { ALL_ROUTES, DRINKS_ID, LANGUAGES, View, pathFor } from './routes';

const SITE = CONTACT.siteUrl;
const N = EMPANADAS.length;
const OG_IMAGE = `${SITE}/og-image.jpg`;
const UBER_URL = CONTACT.uberEatsUrl.split('?')[0];

export const HTML_LANG: Record<Language, string> = { pt: 'pt-PT', en: 'en', es: 'es' };
const OG_LOCALE: Record<Language, string> = { pt: 'pt_PT', en: 'en_GB', es: 'es_ES' };

type L = Record<Language, string>;

const META: Record<View, { title: L; description: L }> = {
  home: {
    title: {
      pt: "Al'Horno — Empanadas argentinas na Aldeia da Praia, Sintra",
      en: "Al'Horno — Argentinian empanadas in Aldeia da Praia, Sintra",
      es: "Al'Horno — Empanadas argentinas en Aldeia da Praia, Sintra",
    },
    description: {
      pt: `O teu espaço de Empanadas favorito, na Aldeia da Praia (Sintra). ${N} sabores de empanadas argentinas, para comer cá, levar ou pedir no Uber Eats.`,
      en: `Your favourite Empanada spot, in Aldeia da Praia (Sintra). ${N} flavours of Argentinian empanadas, to eat in, take away or order on Uber Eats.`,
      es: `Tu lugar de Empanadas favorito, en Aldeia da Praia (Sintra). ${N} sabores de empanadas argentinas, para comer aquí, llevar o pedir en Uber Eats.`,
    },
  },
  empanadas: {
    title: {
      pt: `Empanadas: os ${N} sabores | Al'Horno, Aldeia da Praia (Sintra)`,
      en: `Empanadas: all ${N} flavours | Al'Horno, Aldeia da Praia (Sintra)`,
      es: `Empanadas: los ${N} sabores | Al'Horno, Aldeia da Praia (Sintra)`,
    },
    description: {
      pt: "Carta de empanadas argentinas do Al'Horno na Aldeia da Praia, Sintra: sabores de carne, peixe, vegetarianos e premium, com os alergénios de cada empanada e molho chimichurri da casa.",
      en: "Al'Horno's Argentinian empanada menu in Aldeia da Praia, Sintra: meat, fish, vegetarian and premium flavours, with the allergens of each empanada and house chimichurri sauce.",
      es: 'Carta de empanadas argentinas de Al\'Horno en Aldeia da Praia, Sintra: sabores de carne, pescado, vegetarianos y premium, con los alérgenos de cada empanada y salsa chimichurri de la casa.',
    },
  },
  menus: {
    title: {
      pt: "Menus de 3, 6 e 12 empanadas e bebidas | Al'Horno, Sintra",
      en: "Combos of 3, 6 and 12 empanadas and drinks | Al'Horno, Sintra",
      es: "Menús de 3, 6 y 12 empanadas y bebidas | Al'Horno, Sintra",
    },
    description: {
      pt: `Menus para partilhar no Al'Horno, na Aldeia da Praia (Sintra): 3, 6 ou 12 empanadas com bebidas. Sumos naturais, cervejas e carta de vinhos, crepe com gelado${SOUP.disponivel ? ' e, no inverno, sopa do dia' : ''}. Também no Uber Eats.`,
      en: `Combos to share at Al'Horno in Aldeia da Praia (Sintra): 3, 6 or 12 empanadas with drinks. Fresh juices, beers and a wine list, crêpe with ice cream${SOUP.disponivel ? ' and, in winter, soup of the day' : ''}. Also on Uber Eats.`,
      es: `Menús para compartir en Al'Horno, en Aldeia da Praia (Sintra): 3, 6 o 12 empanadas con bebidas. Zumos naturales, cervezas y carta de vinos, crepe con helado${SOUP.disponivel ? ' y, en invierno, sopa del día' : ''}. También en Uber Eats.`,
    },
  },
};

const CUISINE: Record<Language, string[]> = {
  pt: ['Argentina', 'Empanadas argentinas'],
  en: ['Argentinian', 'Argentinian empanadas'],
  es: ['Argentina', 'Empanadas argentinas'],
};

const SECTION_NAMES = {
  sauces: { pt: 'Molhos', en: 'Sauces', es: 'Salsas' },
} satisfies Record<string, L>;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** JSON dentro de <script>: impede que um "</script>" no texto feche a tag. */
const jsonScript = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data, null, 2).replace(/</g, '\\u003c')}</script>`;

export const absoluteUrl = (view: View, lang: Language) => SITE + (pathFor(view, lang) === '/' ? '/' : pathFor(view, lang));

/* ---------------------------------- JSON-LD ---------------------------------- */

export function restaurantJsonLd(lang: Language) {
  const menuItem = (name: string, description?: string, extra: Record<string, unknown> = {}) => ({
    '@type': 'MenuItem',
    name,
    ...(description ? { description } : {}),
    ...extra,
  });

  const flavourSections = FLAVOUR_GROUPS.map((g) => ({
    '@type': 'MenuSection',
    name: g.title[lang],
    hasMenuItem: EMPANADAS.filter((e) => groupOf(e) === g.id).map((e) =>
      menuItem(e.name[lang], e.description[lang], e.vegetarian ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
    ),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE}/#restaurant`,
    name: CONTACT.name,
    url: absoluteUrl('home', lang),
    logo: `${SITE}/logo.png`,
    image: [OG_IMAGE, `${SITE}/img/tabua-1600.webp`],
    description: META.home.description[lang],
    slogan: UI_TEXT.hero.title[lang],
    servesCuisine: CUISINE[lang],
    priceRange: CONTACT.priceRange,
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${CONTACT.street}, ${CONTACT.village}`,
      postalCode: CONTACT.postalCode,
      addressLocality: CONTACT.town,
      addressRegion: CONTACT.municipality,
      addressCountry: 'PT',
    },
    ...(CONTACT.geo ? { geo: { '@type': 'GeoCoordinates', ...CONTACT.geo } } : {}),
    hasMap: CONTACT.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: CONTACT.openDays.map((d) => `https://schema.org/${d}`),
        opens: CONTACT.opens,
        closes: CONTACT.closes,
      },
    ],
    sameAs: [CONTACT.instagramUrl, UBER_URL],
    potentialAction: { '@type': 'OrderAction', target: UBER_URL },
    hasMenu: {
      '@type': 'Menu',
      name: `${CONTACT.name} — ${UI_TEXT.menuEyebrow[lang]}`,
      url: absoluteUrl('empanadas', lang),
      inLanguage: HTML_LANG[lang],
      hasMenuSection: [
        ...flavourSections,
        {
          '@type': 'MenuSection',
          name: SECTION_NAMES.sauces[lang],
          hasMenuItem: EXTRAS.map((x) => menuItem(x.name[lang], x.description[lang])),
        },
        {
          '@type': 'MenuSection',
          name: UI_TEXT.sections.menus[lang],
          url: absoluteUrl('menus', lang),
          hasMenuItem: MENUS.map((m) => menuItem(m.title[lang], m.details[lang])),
        },
        {
          '@type': 'MenuSection',
          name: UI_TEXT.sections.drinks[lang],
          url: `${absoluteUrl('menus', lang)}#${DRINKS_ID}`,
          hasMenuSection: DRINKS.map((c) => ({
            '@type': 'MenuSection',
            name: c.title[lang],
            hasMenuItem: c.items.map((d) => menuItem(d.name[lang])),
          })),
        },
        {
          '@type': 'MenuSection',
          name: UI_TEXT.desserts[lang],
          hasMenuItem: DESSERTS.map((d) =>
            menuItem(d.name[lang], d.description[lang], { image: `${SITE}/img/${d.photo}-1200.webp` }),
          ),
        },
        // A sopa só existe no inverno: sai do JSON-LD quando SOUP.disponivel = false
        ...(SOUP.disponivel
          ? [
              {
                '@type': 'MenuSection',
                name: UI_TEXT.soupTitle[lang],
                description: SOUP.description[lang],
                hasMenuItem: [
                  menuItem(SOUP.name[lang], SOUP.description[lang], { image: `${SITE}/img/${SOUP.photo}-1200.webp` }),
                ],
              },
            ]
          : []),
      ],
    },
  };
}

export function faqJsonLd(lang: Language) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: HTML_LANG[lang],
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q[lang],
      acceptedAnswer: { '@type': 'Answer', text: f.a[lang] },
    })),
  };
}

/* ---------------------------------- <head> ---------------------------------- */

export function buildHead(view: View, lang: Language): string {
  const url = absoluteUrl(view, lang);
  const title = META[view].title[lang];
  const description = META[view].description[lang];
  const alternates = LANGUAGES.map(
    (l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${absoluteUrl(view, l)}" />`,
  ).join('\n    ');
  const ogAlternates = LANGUAGES.filter((l) => l !== lang)
    .map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}" />`)
    .join('\n    ');
  const preloadHero =
    view === 'home'
      ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="/img/tabua-640.webp 640w, /img/tabua-1024.webp 1024w, /img/tabua-1600.webp 1600w" imagesizes="(min-width: 1024px) 640px, 92vw" />`
      : '';

  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    alternates,
    `<link rel="alternate" hreflang="x-default" href="${absoluteUrl(view, 'pt')}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(CONTACT.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(UI_TEXT.hero.heroAlt[lang])}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}" />`,
    ogAlternates,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    preloadHero,
    jsonScript(restaurantJsonLd(lang)),
    view === 'home' ? jsonScript(faqJsonLd(lang)) : '',
  ]
    .filter(Boolean)
    .join('\n    ');
}

/* ---------------------------------- sitemap.xml ---------------------------------- */

export function buildSitemap(lastmod: string): string {
  const urls = ALL_ROUTES.map(({ view, lang }) => {
    const alts = LANGUAGES.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${absoluteUrl(view, l)}" />`,
    ).join('\n');
    return `  <url>\n    <loc>${absoluteUrl(view, lang)}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(view, 'pt')}" />\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}

/* ---------------------------------- llms.txt ---------------------------------- */

export function buildLlmsTxt(): string {
  const pt = 'pt' as const;
  const flavours = FLAVOUR_GROUPS.map((g) => {
    const items = EMPANADAS.filter((e) => groupOf(e) === g.id)
      .map((e) => {
        const tags = [e.premium && 'premium', e.spicy && 'picante', e.vegetarian && 'vegetariana'].filter(Boolean).join(', ');
        return `- ${e.name[pt]}${tags ? ` (${tags})` : ''}: ${e.description[pt].replace(/\.$/, '')}.`;
      })
      .join('\n');
    return `### ${g.title[pt]}\n${items}`;
  }).join('\n\n');

  return `# ${CONTACT.name}

> ${UI_TEXT.hero.title[pt]} ${CONTACT.name} serve ${N} sabores de empanadas argentinas na ${CONTACT.village}, em ${CONTACT.town} (${CONTACT.municipality}), Portugal. Também entrega pelo Uber Eats e aceita encomendas para festas, eventos e empresas.

## Factos
- Nome: ${CONTACT.name}
- Tipo: restaurante argentino / empanadas
- Morada: ${CONTACT.address}
- Horário: segunda, terça, quinta, sexta, sábado e domingo, das ${CONTACT.opens} às ${CONTACT.closes}
- Encerrado: quarta-feira
- Preço por pessoa: ${CONTACT.priceRange}
- E-mail: ${CONTACT.email}
- Instagram: ${CONTACT.instagramHandle} (${CONTACT.instagramUrl})
- Entregas: Uber Eats, loja "${CONTACT.uberEatsStore}" (${UBER_URL})
- Google Maps: ${CONTACT.mapsUrl}
- Plus Code: ${CONTACT.plusCode}${CONTACT.geo ? ` (${CONTACT.geo.latitude}, ${CONTACT.geo.longitude})` : ''}
- Encomendas para eventos: pedido de orçamento por e-mail (${CONTACT.email}), indicando data, número de pessoas e local
- Cães: permitidos no interior
- Avaliação no Google: ${CONTACT.googleRating.rating.toLocaleString('pt-PT')} em 5 (${CONTACT.googleRating.count} opiniões, verificado a ${CONTACT.googleRating.checked})
- Telefone: não há telefone público

## Páginas
- [Início](${absoluteUrl('home', pt)}): apresentação, chimichurri, eventos e perguntas frequentes
- [Empanadas](${absoluteUrl('empanadas', pt)}): os ${N} sabores, com descrição e alergénios
- [Menus e bebidas](${absoluteUrl('menus', pt)}): menus de 3, 6 e 12 empanadas com bebidas; sumos naturais, águas, refrigerantes, cervejas, sidra e carta de vinhos; sobremesas${SOUP.disponivel ? ' e sopa do dia (inverno)' : ''}
- English: ${absoluteUrl('home', 'en')}
- Español: ${absoluteUrl('home', 'es')}

## Sabores
${flavours}

### Molho
${EXTRAS.map((x) => `- ${x.name[pt]}: ${x.description[pt]}`).join('\n')}

## Menus
${MENUS.map((m) => `- ${m.title[pt]}: ${m.details[pt]}`).join('\n')}

## Bebidas
${DRINKS.flatMap((c) => c.items.map((d) => `- ${d.name[pt]}`)).join('\n')}
- Carta de vinhos: perguntar ao balcão

## Sobremesas
${DESSERTS.map((d) => `- ${d.name[pt]}: ${d.description[pt]}`).join('\n')}
${SOUP.disponivel ? `\n## Sopa (só no inverno)\n- ${SOUP.name[pt]}. Disponível apenas no inverno.\n` : ''}
## Perguntas frequentes
${FAQ.map((f) => `### ${f.q[pt]}\n${f.a[pt]}`).join('\n\n')}
`;
}
