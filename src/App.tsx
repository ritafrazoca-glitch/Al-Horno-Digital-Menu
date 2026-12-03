import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Flame, Home, Mail, MessageCircle, PartyPopper, Plus, Search, Utensils, X } from 'lucide-react';
import {
  ALLERGENS,
  CONTACT,
  DESSERTS,
  DRINKS,
  EMPANADAS,
  EXTRAS,
  Empanada,
  FAQ,
  FaqLink,
  FLAVOUR_GROUPS,
  Language,
  MENUS,
  SOUP,
  SideItem,
  UI_TEXT,
  groupOf,
} from './data';
import { DRINKS_ID, EVENTS_ID, View, pathFor } from './routes';
import { trackEvent } from './analytics';
import { openWhatsApp } from './whatsapp';
import { OpenState, openState, openStateText } from './hours';
import { cn } from './lib/utils';

type Filter = 'all' | 'classicas' | 'premium' | 'veg';

const LANGS: { code: Language; label: string; name: string }[] = [
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
];
export const LANG_KEY = 'alhorno_lang';

const CLASSIC_COUNT = EMPANADAS.filter((e) => !e.premium).length;
const PREMIUM_COUNT = EMPANADAS.length - CLASSIC_COUNT;

/** Largura máxima e margens laterais comuns a todas as secções. */
const WRAP = 'max-w-6xl mx-auto px-5 sm:px-8';

/** Fotos disponíveis em public/img (geradas por scripts/fotos.py). */
const PHOTOS = {
  sabores: { widths: [640, 1024], ratio: [4, 3] },
  'sabores-retrato': { widths: [640, 1024], ratio: [4, 5] },
  menus: { widths: [640, 1024], ratio: [4, 3] },
  bebidas: { widths: [640], ratio: [4, 3] },
  'bebidas-retrato': { widths: [640], ratio: [4, 5] },
  chimichurri: { widths: [640, 1024], ratio: [4, 5] },
  eventos: { widths: [640, 1024, 1600], ratio: [4, 3] },
  tabuleiro: { widths: [640, 1024, 1600], ratio: [16, 9] },
  vapor: { widths: [640, 1024, 1600], ratio: [16, 9] },
  ingredientes: { widths: [640, 1024, 1600], ratio: [16, 9] },
} satisfies Record<string, { widths: number[]; ratio: [number, number] }>;
type PhotoName = keyof typeof PHOTOS;

/** Fotos largas entre os grupos da carta (uma por intervalo, nunca repetidas). */
const INTERLUDES: { photo: PhotoName; alt: { [key in Language]: string } }[] = [
  { photo: 'tabuleiro', alt: { pt: 'Tabuleiro com empanadas', en: 'Tray of empanadas', es: 'Bandeja con empanadas' } },
  { photo: 'vapor', alt: { pt: 'Empanada aberta, ainda quente', en: 'Empanada cut open, still warm', es: 'Empanada abierta, todavía caliente' } },
  { photo: 'ingredientes', alt: { pt: 'Empanada com especiarias e ervas', en: 'Empanada with spices and herbs', es: 'Empanada con especias y hierbas' } },
];

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function App({ lang, view }: { lang: Language; view: View }) {
  // Limpa a cópia local de dados de subscritores que a versão antiga guardava no browser dos visitantes.
  useEffect(() => {
    try {
      localStorage.removeItem('alhorno_subscribers');
    } catch {
      /* ignorar */
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={lang} view={view} />

      <main id="conteudo" tabIndex={-1} className={cn('outline-none flex-1 w-full', view !== 'home' && 'fade-in')}>
        {view === 'home' && <HomeView lang={lang} />}
        {view === 'empanadas' && <EmpanadasView lang={lang} />}
        {view === 'menus' && <MenusView lang={lang} />}
      </main>

      <Footer lang={lang} />
      <BottomNav lang={lang} view={view} />
    </div>
  );
}

/* ---------------------------------- Peças comuns ---------------------------------- */

function Photo({
  name,
  alt,
  sizes,
  eager = false,
  className,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const { widths, ratio } = PHOTOS[name];
  const [w, h] = ratio;
  return (
    <div className={cn('zoom-img overflow-hidden rounded-2xl bg-linho', className)} style={{ aspectRatio: `${w} / ${h}` }}>
      <img
        src={`/img/${name}-${widths[0]}.webp`}
        srcSet={widths.map((width) => `/img/${name}-${width}.webp ${width}w`).join(', ')}
        sizes={sizes}
        width={widths[0]}
        height={Math.round((widths[0] * h) / w)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-xs font-semibold uppercase tracking-[0.18em] text-cinza', className)}>{children}</p>;
}

function NewWindow({ lang }: { lang: Language }) {
  return <span className="sr-only"> {UI_TEXT.nav.newWindow[lang]}</span>;
}

/** Guarda a escolha de idioma, para a página inicial abrir no mesmo idioma da próxima vez. */
function rememberLang(lang: Language) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* ignorar */
  }
}

const BTN_PRIMARY =
  'press inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-bordeaux text-papel font-semibold hover:bg-bordeaux-dark';
const BTN_SECONDARY =
  'press inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full border border-preto/20 text-preto font-semibold hover:border-preto';

/* ---------------------------------- Topo ---------------------------------- */

function Header({ lang, view }: { lang: Language; view: View }) {
  const links: { href: string; label: string; active: boolean }[] = [
    { href: pathFor('empanadas', lang), label: UI_TEXT.sections.empanadas[lang], active: view === 'empanadas' },
    { href: pathFor('menus', lang), label: UI_TEXT.sections.menus[lang], active: view === 'menus' },
    { href: `${pathFor('home', lang)}#${EVENTS_ID}`, label: UI_TEXT.sections.events[lang], active: false },
  ];

  return (
    <header className="sticky top-0 z-40 bg-papel/90 backdrop-blur border-b border-linha">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-mostarda focus:text-preto focus:px-3 focus:py-2 focus:rounded-lg"
      >
        {UI_TEXT.nav.skip[lang]}
      </a>
      <div className={cn(WRAP, 'h-16 flex items-center justify-between gap-4')}>
        <div className="flex items-center gap-1 min-w-0">
          {view !== 'home' && (
            <a
              href={pathFor('home', lang)}
              className="lg:hidden w-11 h-11 -ml-2 flex items-center justify-center rounded-lg text-preto hover:bg-linho"
              aria-label={UI_TEXT.nav.back[lang]}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </a>
          )}
          <a href={pathFor('home', lang)} className="flex items-center rounded-lg py-1">
            <img
              src="/logo-topo.webp"
              alt="Al'Horno Empanadas"
              width={446}
              height={262}
              fetchPriority="high"
              className="h-9 sm:h-10 w-auto"
            />
          </a>
        </div>

        <nav aria-label={UI_TEXT.nav.main[lang]} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.active ? 'page' : undefined}
                  className={cn(
                    'text-sm font-medium py-2 border-b-2 transition-colors',
                    link.active ? 'text-bordeaux border-bordeaux' : 'text-preto border-transparent hover:text-bordeaux',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <ul aria-label={UI_TEXT.languageLabel[lang]} className="flex items-center">
            {LANGS.map((l) => (
              <li key={l.code}>
                <a
                  href={pathFor(view, l.code)}
                  hrefLang={l.code === 'pt' ? 'pt-PT' : l.code}
                  lang={l.code}
                  onClick={() => {
                    rememberLang(l.code);
                    if (l.code !== lang) trackEvent('Mudar idioma', { de: lang, para: l.code });
                  }}
                  aria-current={lang === l.code ? 'true' : undefined}
                  aria-label={l.name}
                  className={cn(
                    'press min-w-10 h-10 px-1.5 rounded-lg text-sm inline-flex items-center justify-center',
                    lang === l.code
                      ? 'text-bordeaux font-bold underline decoration-2 underline-offset-[6px]'
                      : 'text-cinza font-medium hover:text-preto',
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={CONTACT.uberEatsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('Uber Eats', { local: 'topo' })}
            className="press hidden lg:inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-preto text-papel text-sm font-semibold hover:bg-bordeaux"
          >
            Uber Eats
            <ArrowUpRight size={16} aria-hidden="true" />
            <NewWindow lang={lang} />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------- Início ---------------------------------- */

function HomeView({ lang }: { lang: Language }) {
  const cards: { href: string; photo: PhotoName; alt: string; title: string; meta?: string; text: string }[] = [
    {
      href: pathFor('empanadas', lang),
      photo: 'sabores',
      alt: UI_TEXT.photoAlt.empanadas[lang],
      title: UI_TEXT.sections.empanadas[lang],
      meta: UI_TEXT.home.varieties(EMPANADAS.length)[lang],
      text: UI_TEXT.home.empanadasDesc(CLASSIC_COUNT, PREMIUM_COUNT)[lang],
    },
    {
      href: pathFor('menus', lang),
      photo: 'menus',
      alt: UI_TEXT.photoAlt.menus[lang],
      title: UI_TEXT.sections.menus[lang],
      meta: '3 · 6 · 12',
      text: UI_TEXT.home.menusDesc[lang],
    },
    {
      href: `${pathFor('menus', lang)}#${DRINKS_ID}`,
      photo: 'bebidas',
      alt: UI_TEXT.photoAlt.drinks[lang],
      title: UI_TEXT.sections.drinks[lang],
      text: UI_TEXT.home.drinksDesc[lang],
    },
  ];
  return (
    <>
      <HeroComposition lang={lang} />

      {/* O menu */}
      <section aria-labelledby="menu-titulo" className={cn(WRAP, 'pb-16 lg:py-20')}>
        <Eyebrow className="mb-6">
          <span id="menu-titulo">{UI_TEXT.menuEyebrow[lang]}</span>
        </Eyebrow>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8 stagger">
          {cards.map((card) => (
            <li key={card.href}>
              <a href={card.href} className="group block rounded-2xl">
                <Photo name={card.photo} alt={card.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl text-preto group-hover:text-bordeaux transition-colors">{card.title}</h2>
                  {card.meta && <span className="text-sm text-cinza whitespace-nowrap">{card.meta}</span>}
                </div>
                <p className="text-[15px] text-cinza leading-relaxed mt-1.5">{card.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <ChimichurriFeature lang={lang} />
      <SidesShowcase lang={lang} />
      <EventsSection lang={lang} />
      <FaqSection lang={lang} />
    </>
  );
}

/**
 * Hero em forma de capa: título enorme (texto real, h1) com a tábua recortada pousada por cima.
 * A tábua cobre só o terço de baixo da última linha; a animação corre uma vez, só com CSS.
 */
function HeroComposition({ lang }: { lang: Language }) {
  return (
    <section className="hero overflow-hidden">
      <div className={cn(WRAP, 'pt-8 sm:pt-12 lg:pt-14 pb-14 lg:pb-20')}>
        <div className="hero-comp">
          <h1 className="hero-title font-display text-preto">{UI_TEXT.hero.title[lang]}</h1>
          <img
            className="hero-board"
            src="/img/tabua-1024.webp"
            srcSet="/img/tabua-640.webp 640w, /img/tabua-1024.webp 1024w, /img/tabua-1600.webp 1600w"
            sizes="(min-width: 1024px) 640px, 92vw"
            width={1600}
            height={750}
            alt={UI_TEXT.hero.heroAlt[lang]}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero-after mt-6 sm:mt-8 text-center">
          <p className="text-base sm:text-lg text-cinza leading-relaxed">{UI_TEXT.hero.text[lang]}</p>
          <div className="grid grid-cols-2 sm:flex sm:justify-center gap-3 mt-5">
            <a href={pathFor('empanadas', lang)} className={cn(BTN_PRIMARY, 'px-4 sm:px-6')}>
              {UI_TEXT.hero.seeFlavours[lang]}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href={CONTACT.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('Uber Eats', { local: 'inicio' })}
              className={cn(BTN_SECONDARY, 'px-4 sm:px-6')}
            >
              <span className="sm:hidden" aria-hidden="true">
                Uber Eats
              </span>
              <span className="sr-only sm:not-sr-only">{UI_TEXT.ubereats.title[lang]}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
              <NewWindow lang={lang} />
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
            <GoogleRating lang={lang} />
            <OpenStatus lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * "Aberto agora" / "Hoje estamos fechados", na hora de Lisboa (src/hours.ts).
 * O HTML estático mostra "Encerra às quartas-feiras"; no browser passa a mostrar o estado
 * do momento e atualiza-se a cada minuto.
 */
function OpenStatus({ lang }: { lang: Language }) {
  const [state, setState] = useState<OpenState | null>(null);
  useEffect(() => {
    const update = () => setState(openState());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  const open = state?.kind === 'open';
  return (
    <p className={cn('font-medium text-balance', open ? 'text-[#2F6B2F]' : 'text-bordeaux')}>
      <span
        className={cn('inline-block w-2 h-2 rounded-full align-middle mr-1.5 -mt-0.5', open ? 'bg-[#3E8E3E]' : 'bg-mostarda')}
        aria-hidden="true"
      />
      {state ? openStateText(state, lang) : UI_TEXT.closed.short[lang]}
    </p>
  );
}

/** Avaliação no Google com ligação para o perfil (os números estão em CONTACT.googleRating). */
function GoogleRating({ lang }: { lang: Language }) {
  const { rating, count } = CONTACT.googleRating;
  return (
    <a
      href={CONTACT.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('Google Maps', { local: 'opinioes' })}
      aria-label={`${UI_TEXT.googleReviews.aria(rating, count)[lang]} ${UI_TEXT.nav.newWindow[lang]}`}
      className="inline-flex items-center gap-1.5 text-preto font-medium hover:text-bordeaux underline-offset-4 hover:underline"
    >
      <span className="text-mostarda tracking-[0.05em]" aria-hidden="true">
        ★★★★★
      </span>
      <span aria-hidden="true">{UI_TEXT.googleReviews.label(rating, count)[lang]}</span>
    </a>
  );
}

function ChimichurriFeature({ lang }: { lang: Language }) {
  const chimi = EXTRAS.find((e) => e.id === 'chimi');
  if (!chimi) return null;
  return (
    <section aria-labelledby="chimi-titulo" className="on-dark bg-bordeaux text-creme">
      <div className={cn(WRAP, 'py-14 lg:py-20 grid md:grid-cols-2 gap-10 lg:gap-20 items-center')}>
        <Photo
          name="chimichurri"
          alt={UI_TEXT.chimichurri.alt[lang]}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="w-full max-w-md mx-auto md:mx-0 md:justify-self-end"
        />
        <div className="max-w-md">
          <Eyebrow className="text-areia">{UI_TEXT.chimichurri.eyebrow[lang]}</Eyebrow>
          <h2 id="chimi-titulo" className="font-display text-4xl lg:text-5xl leading-tight mt-3">
            {chimi.name[lang]}
          </h2>
          <p className="text-lg leading-relaxed text-creme/90 mt-5">{chimi.description[lang]}</p>
          <p className="text-[15px] text-creme/70 mt-3">{UI_TEXT.chimichurri.note[lang]}</p>
        </div>
      </div>
    </section>
  );
}

/** Mostra um recorte com uma entrada subtil quando chega ao ecrã. Sem JavaScript, fica simplesmente visível. */
function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    el.classList.add('reveal');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Sopa do dia (só no inverno, ver SOUP.disponivel em data.ts) e sobremesas, com recortes sobre o fundo creme. */
function SidesShowcase({ lang }: { lang: Language }) {
  const items: { heading: string; item: SideItem; tag?: string }[] = [
    ...(SOUP.disponivel ? [{ heading: UI_TEXT.soupTitle[lang], item: SOUP, tag: UI_TEXT.winter[lang] }] : []),
    ...DESSERTS.map((item) => ({ heading: UI_TEXT.desserts[lang], item })),
  ];
  if (items.length === 0) return null;
  return (
    <section id="sobremesas" aria-labelledby="extras-titulo" className={cn(WRAP, 'py-16 lg:py-24')}>
      <Eyebrow className="text-center">
        <span id="extras-titulo">{UI_TEXT.alsoEyebrow[lang]}</span>
      </Eyebrow>
      <div className="mt-10 grid gap-16 md:grid-cols-2 md:gap-10">
        {items.map(({ heading, item, tag }) => (
          <article key={item.id} className="text-center">
            {/* mesma altura para os dois recortes: ficam com o mesmo tamanho relativo e as legendas alinhadas */}
            <Reveal className="h-60 sm:h-64 lg:h-72 flex items-end justify-center">
              <img
                className="cutout max-h-full w-auto max-w-[85%]"
                src={`/img/${item.photo}-800.webp`}
                srcSet={`/img/${item.photo}-480.webp 480w, /img/${item.photo}-800.webp 800w, /img/${item.photo}-1200.webp 1200w`}
                sizes="(min-width: 768px) 340px, 85vw"
                width={800}
                height={item.photo === 'sopa' ? 692 : 843}
                alt={item.name[lang]}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <p className="mt-8 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cinza">
              {heading}
              {tag && (
                <span className="px-2 py-0.5 rounded-full border border-azeitona/40 text-azeitona tracking-[0.14em]">{tag}</span>
              )}
            </p>
            <h2 className="font-display text-3xl lg:text-4xl text-preto mt-3 text-balance">{item.name[lang]}</h2>
            <p className="text-cinza mt-2">{item.description[lang]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function EventsSection({ lang }: { lang: Language }) {
  const [copied, setCopied] = useState(false);
  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(UI_TEXT.events.subject[lang])}&body=${encodeURIComponent(UI_TEXT.events.body[lang])}`;

  const copyEmail = async () => {
    try {
      trackEvent('Copiar e-mail', { local: 'eventos' });
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('E-mail:', CONTACT.email);
    }
  };

  return (
    <section id={EVENTS_ID} aria-labelledby="eventos-titulo" className={cn(WRAP, 'py-16 lg:py-24')}>
      <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
        <Photo name="eventos" alt={UI_TEXT.photoAlt.events[lang]} sizes="(min-width: 768px) 50vw, 100vw" className="md:order-last" />
        <div className="max-w-md">
          <Eyebrow>{UI_TEXT.events.eyebrow[lang]}</Eyebrow>
          <h2 id="eventos-titulo" className="font-display text-4xl lg:text-5xl leading-tight text-preto mt-3">
            {UI_TEXT.events.title[lang]}
          </h2>
          <p className="text-lg leading-relaxed text-cinza mt-5">{UI_TEXT.events.text[lang]}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-7">
            {/* Botão (e não link): o número do WhatsApp não fica no HTML, só é montado no clique */}
            <button
              type="button"
              onClick={() => {
                trackEvent('Pedir orçamento', { local: 'whatsapp' });
                openWhatsApp(UI_TEXT.events.whatsappMessage[lang]);
              }}
              className={BTN_PRIMARY}
            >
              <MessageCircle size={18} aria-hidden="true" />
              {UI_TEXT.events.whatsapp[lang]}
              <NewWindow lang={lang} />
            </button>
            <a href={mailto} onClick={() => trackEvent('Pedir orçamento', { local: 'eventos' })} className={BTN_SECONDARY}>
              <Mail size={18} aria-hidden="true" />
              {UI_TEXT.events.byEmail[lang]}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="press inline-flex items-center gap-2 min-h-11 text-sm text-cinza hover:text-preto"
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span className="underline underline-offset-4 decoration-linha">
                {copied ? UI_TEXT.events.copied[lang] : CONTACT.email}
              </span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? UI_TEXT.events.copied[lang] : ''}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Transforma em ligação a primeira ocorrência de cada texto de `links` dentro da resposta. */
function withLinks(text: string, links: FaqLink[] | undefined, lang: Language): React.ReactNode {
  if (!links?.length) return text;
  const parts: React.ReactNode[] = [];
  let rest = text;
  for (const link of links) {
    const label = link.text[lang];
    const at = rest.indexOf(label);
    if (at < 0) continue;
    const href = link.href(lang);
    const event = href.startsWith('mailto:')
      ? ('Pedir orçamento' as const)
      : href.includes('ubereats.com')
        ? ('Uber Eats' as const)
        : href === CONTACT.mapsUrl
          ? ('Google Maps' as const)
          : null;
    parts.push(rest.slice(0, at));
    parts.push(
      <a
        key={label}
        href={href}
        onClick={event ? () => trackEvent(event, { local: 'faq' }) : undefined}
        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="text-preto font-medium underline decoration-bordeaux/40 underline-offset-4 hover:text-bordeaux hover:decoration-bordeaux"
      >
        {label}
        {link.external && <NewWindow lang={lang} />}
      </a>,
    );
    rest = rest.slice(at + label.length);
  }
  parts.push(rest);
  return parts;
}

/** Perguntas frequentes: <details> funciona sem JavaScript e o texto está sempre no HTML. */
function FaqSection({ lang }: { lang: Language }) {
  return (
    <section aria-labelledby="faq-titulo" className="bg-linho/60 border-t border-linha">
      <div className={cn(WRAP, 'py-16 lg:py-24 grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16')}>
        <h2 id="faq-titulo" className="font-display text-4xl lg:text-5xl leading-tight text-preto">
          {UI_TEXT.faqTitle[lang]}
        </h2>
        <div className="border-t border-linha">
          {FAQ.map((item) => (
            <details key={item.q.pt} className="group border-b border-linha">
              <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-base sm:text-lg font-semibold text-preto">{item.q[lang]}</h3>
                <Plus size={20} aria-hidden="true" className="shrink-0 mt-0.5 text-bordeaux transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-6 -mt-1 text-cinza leading-relaxed max-w-2xl">{withLinks(item.a[lang], item.links, lang)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Empanadas ---------------------------------- */

function EmpanadasView({ lang }: { lang: Language }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const list = useMemo(() => {
    const term = normalize(search.trim());
    return EMPANADAS.filter((e) => {
      if (filter === 'classicas' && e.premium) return false;
      if (filter === 'premium' && !e.premium) return false;
      if (filter === 'veg' && !e.vegetarian) return false;
      if (term && !normalize(e.name[lang]).includes(term)) return false;
      return true;
    });
  }, [filter, search, lang]);

  const groups = FLAVOUR_GROUPS.map((g) => ({ ...g, items: list.filter((e) => groupOf(e) === g.id) })).filter(
    (g) => g.items.length > 0,
  );

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: `${UI_TEXT.filters.all[lang]} (${EMPANADAS.length})` },
    { id: 'classicas', label: UI_TEXT.filters.classicas[lang] },
    { id: 'premium', label: UI_TEXT.filters.premium[lang] },
    { id: 'veg', label: UI_TEXT.filters.veg[lang] },
  ];

  return (
    <>
      <div className={cn(WRAP, 'pt-10 lg:pt-16 pb-16')}>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl lg:text-6xl text-preto">{UI_TEXT.sections.empanadas[lang]}</h1>
            <p className="text-cinza text-lg mt-2">{UI_TEXT.prepNote[lang]}</p>
          </div>
          <div className="relative w-full lg:w-80">
            <label htmlFor="pesquisa" className="sr-only">
              {UI_TEXT.search.label[lang]}
            </label>
            <Search size={18} className="absolute left-0 top-1/2 -translate-y-1/2 text-cinza pointer-events-none" aria-hidden="true" />
            <input
              id="pesquisa"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={UI_TEXT.search.placeholder[lang]}
              className="w-full h-12 pl-8 pr-10 bg-transparent border-b border-linha text-base text-preto placeholder:text-cinza focus:border-preto focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label={UI_TEXT.search.clear[lang]}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-lg text-cinza hover:text-preto"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label={UI_TEXT.filters.label[lang]}
          className="mt-8 flex gap-6 sm:gap-8 border-b border-linha overflow-x-auto scrollbar-none -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={cn(
                'h-12 -mb-px border-b-2 text-[15px] whitespace-nowrap transition-colors',
                filter === f.id ? 'border-bordeaux text-bordeaux font-semibold' : 'border-transparent text-cinza hover:text-preto font-medium',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {UI_TEXT.results(list.length)[lang]}
        </p>

        <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px] lg:gap-12 xl:gap-16">
          <div>
            {groups.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <p className="text-lg">
                  {UI_TEXT.search.noResults[lang]} <strong>“{search.trim()}”</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setFilter('all');
                  }}
                  className={BTN_SECONDARY}
                >
                  {UI_TEXT.search.resetFilters[lang]}
                </button>
              </div>
            ) : (
              groups.map((group, i) => {
                const interlude = i < groups.length - 1 ? INTERLUDES[i] : undefined;
                return (
                  <React.Fragment key={group.id}>
                    <section aria-labelledby={`grupo-${group.id}`} className="mb-12">
                      <h2 id={`grupo-${group.id}`} className="font-display text-3xl text-bordeaux flex items-baseline gap-3">
                        {group.title[lang]}
                        <span className="font-sans text-sm text-cinza">{group.items.length}</span>
                      </h2>
                      <ul className="mt-4 grid md:grid-cols-2 md:gap-x-10 border-t border-linha">
                        {group.items.map((emp) => (
                          <FlavourItem key={emp.code} emp={emp} lang={lang} />
                        ))}
                      </ul>
                    </section>
                    {interlude && (
                      <Photo
                        name={interlude.photo}
                        alt={interlude.alt[lang]}
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        className="mb-12"
                      />
                    )}
                  </React.Fragment>
                );
              })
            )}
          </div>

          {/* Foto fixa ao lado da carta, só em ecrãs grandes */}
          <aside className="hidden lg:block" aria-hidden="true">
            <div className="sticky top-24">
              <Photo name="sabores-retrato" alt="" sizes="340px" />
            </div>
          </aside>
        </div>
      </div>

      <ChimichurriFeature lang={lang} />

      {/* Legenda de alergénios e aviso de vestígios */}
      <section aria-labelledby="alergenios-titulo" className={cn(WRAP, 'py-12')}>
        <h2 id="alergenios-titulo" className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-cinza">
          {UI_TEXT.allergensLegend[lang]}
        </h2>
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cinza">
          {ALLERGENS.map((a) => (
            <div key={a.code} className="flex items-baseline gap-1.5">
              <dt className="font-semibold text-preto">{a.code}</dt>
              <dd>{a.name[lang]}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs text-cinza leading-relaxed mt-5 max-w-3xl">{UI_TEXT.allergenWarning[lang]}</p>
      </section>
    </>
  );
}

/**
 * Um sabor da carta. Se um dia houver foto, basta preencher `photo` em data.ts
 * (e gerar a imagem com scripts/fotos.py): aparece uma miniatura ao lado do texto.
 */
function FlavourItem({ emp, lang }: { emp: Empanada; lang: Language; key?: React.Key }) {
  const tags = [
    emp.premium && { label: UI_TEXT.tags.premium[lang], className: 'text-bordeaux' },
    emp.spicy && { label: UI_TEXT.tags.spicy[lang], className: 'text-bordeaux' },
    emp.vegetarian && { label: UI_TEXT.tags.veg[lang], className: 'text-azeitona' },
  ].filter(Boolean) as { label: string; className: string }[];

  return (
    <li className="py-5 border-b border-linha flex gap-4">
      <div className="flex-1 min-w-0">
        <h3 className="font-display text-xl leading-snug text-preto">{emp.name[lang]}</h3>
        {tags.length > 0 && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] mt-1">
            {tags.map((tag, i) => (
              <React.Fragment key={tag.label}>
                {i > 0 && (
                  <span className="text-cinza/50 mx-1.5" aria-hidden="true">
                    ·
                  </span>
                )}
                <span className={tag.className}>{tag.label}</span>
              </React.Fragment>
            ))}
          </p>
        )}
        <p className="text-[15px] leading-relaxed text-cinza mt-1.5">{emp.description[lang]}</p>
        <p className="text-xs text-cinza/80 mt-2">
          {UI_TEXT.allergensLabel[lang]}:{' '}
          {emp.allergens.map((code, i) => {
            const name = ALLERGENS.find((a) => a.code === code)?.name[lang] ?? code;
            return (
              <React.Fragment key={code}>
                {i > 0 && ', '}
                <abbr title={name} className="no-underline font-semibold">
                  {code}
                </abbr>
                <span className="sr-only"> ({name})</span>
              </React.Fragment>
            );
          })}
        </p>
      </div>
      {emp.photo && (
        <img
          src={`/img/${emp.photo}-320.webp`}
          srcSet={`/img/${emp.photo}-320.webp 1x, /img/${emp.photo}-640.webp 2x`}
          width={96}
          height={72}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-24 h-18 rounded-lg object-cover shrink-0 mt-1"
        />
      )}
    </li>
  );
}

/* ---------------------------------- Bebidas (secção da página Menus) ---------------------------------- */

function DrinksSection({ lang }: { lang: Language }) {
  return (
    <section id={DRINKS_ID} aria-labelledby="bebidas-titulo" className="border-t border-linha">
      <div className={cn(WRAP, 'py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start')}>
        <Photo
          name="bebidas-retrato"
          alt={UI_TEXT.photoAlt.drinks[lang]}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="lg:sticky lg:top-24 w-full max-w-md mx-auto lg:max-w-none"
        />
        <div>
          <h2 id="bebidas-titulo" className="font-display text-4xl lg:text-5xl text-preto">
            {UI_TEXT.sections.drinks[lang]}
          </h2>
          <div className="mt-8 space-y-10">
            {DRINKS.map((category) => (
              <div key={category.title.pt}>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-cinza">{category.title[lang]}</h3>
                <ul className="mt-3 border-t border-linha divide-y divide-linha">
                  {category.items.map((drink) => (
                    <li key={drink.id} className="py-3.5 flex items-baseline justify-between gap-4 text-base">
                      <span>{drink.name[lang]}</span>
                      {drink.premium && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bordeaux shrink-0">
                          {UI_TEXT.tags.special[lang]}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="font-display text-2xl text-preto">{UI_TEXT.wineNote.title[lang]}</h3>
              <p className="text-cinza leading-relaxed mt-2">{UI_TEXT.wineNote.description[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Menus ---------------------------------- */

function MenusView({ lang }: { lang: Language }) {
  return (
    <>
      <div className={cn(WRAP, 'pt-10 lg:pt-16 pb-16 lg:pb-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center')}>
        <Photo name="menus" alt={UI_TEXT.photoAlt.menus[lang]} sizes="(min-width: 1024px) 50vw, 100vw" className="lg:order-last" />
        <div>
          <h1 className="font-display text-4xl lg:text-6xl text-preto">{UI_TEXT.sections.menus[lang]}</h1>
          <p className="text-cinza text-lg mt-2">{UI_TEXT.menusIntro[lang]}</p>
          <ul className="mt-8 border-t border-linha divide-y divide-linha stagger">
            {MENUS.map((menu) => (
              <li key={menu.id} className="py-6 flex items-center gap-6">
                <span className="font-display text-5xl text-bordeaux w-14 text-center shrink-0" aria-hidden="true">
                  {menu.capacity}
                </span>
                <div>
                  <h2 className="font-sans text-lg font-semibold text-preto">{menu.title[lang]}</h2>
                  <p className="text-cinza">{menu.details[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={CONTACT.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('Uber Eats', { local: 'menus' })}
              className={BTN_PRIMARY}
            >
              {UI_TEXT.ubereats.title[lang]}
              <ArrowUpRight size={18} aria-hidden="true" />
              <NewWindow lang={lang} />
            </a>
            <span className="text-sm text-cinza">{UI_TEXT.ubereats.store[lang]}</span>
          </div>
        </div>
      </div>
      <DrinksSection lang={lang} />
      <SidesShowcase lang={lang} />
    </>
  );
}

/* ---------------------------------- Rodapé ---------------------------------- */

function Footer({ lang }: { lang: Language }) {
  const linkClass = 'inline-flex items-center gap-1.5 min-h-10 text-creme/85 hover:text-mostarda transition-colors break-all';
  const heading = 'font-sans text-xs font-semibold uppercase tracking-[0.18em] text-creme/60';
  return (
    <footer className="on-dark bg-preto text-creme overflow-hidden pb-20 lg:pb-0">
      <div className={cn(WRAP, 'pt-14 pb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4')}>
        <div>
          <p className="font-display text-3xl">{CONTACT.name}</p>
          <p className="text-sm text-creme/70 mt-1">{UI_TEXT.footer.rights[lang]}</p>
        </div>

        <div>
          <h2 className={heading}>{UI_TEXT.hours.address[lang]}</h2>
          <address className="not-italic mt-3 text-creme/85 leading-relaxed">
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('Google Maps', { local: 'rodape' })}
              className="hover:text-mostarda transition-colors"
            >
              {CONTACT.street}
              <br />
              {CONTACT.village}
              <br />
              {CONTACT.postalCode} {CONTACT.town} ({CONTACT.municipality})
              <br />
              {CONTACT.country}
              <NewWindow lang={lang} />
            </a>
          </address>
        </div>

        <div>
          <h2 className={heading}>{UI_TEXT.hours.title[lang]}</h2>
          <p className="mt-3 text-creme/85 leading-relaxed">
            {UI_TEXT.hours.days[lang]}
            <br />
            {CONTACT.opens}–{CONTACT.closes}
          </p>
          <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-mostarda">
            <span className="w-1.5 h-1.5 rounded-full bg-mostarda" aria-hidden="true" />
            {UI_TEXT.closed.short[lang]}
          </p>
        </div>

        <div>
          <h2 className={heading}>{UI_TEXT.footer.contacts[lang]}</h2>
          <ul className="mt-2">
            <li>
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Instagram {CONTACT.instagramHandle}
                <NewWindow lang={lang} />
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.uberEatsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('Uber Eats', { local: 'rodape' })}
                className={linkClass}
              >
                Uber Eats — {UI_TEXT.ubereats.store[lang]}
                <ArrowUpRight size={15} aria-hidden="true" />
                <NewWindow lang={lang} />
              </a>
            </li>
            <li>
              <a href={`${pathFor('home', lang)}#${EVENTS_ID}`} className={linkClass}>
                {UI_TEXT.events.title[lang]}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p
        className="font-display text-creme/[0.06] leading-[0.8] text-[26vw] lg:text-[15rem] text-center whitespace-nowrap select-none -mb-[0.12em]"
        aria-hidden="true"
      >
        Al'Horno
      </p>
    </footer>
  );
}

/* ---------------------------------- Barra inferior (só telemóvel) ---------------------------------- */

function BottomNav({ lang, view }: { lang: Language; view: View }) {
  const items: { id: string; href: string; label: string; active: boolean; icon: React.ReactNode }[] = [
    { id: 'home', href: pathFor('home', lang), label: UI_TEXT.nav.home[lang], active: view === 'home', icon: <Home size={20} aria-hidden="true" /> },
    {
      id: 'empanadas',
      href: pathFor('empanadas', lang),
      label: UI_TEXT.sections.empanadas[lang],
      active: view === 'empanadas',
      icon: <Flame size={20} aria-hidden="true" />,
    },
    { id: 'menus', href: pathFor('menus', lang), label: UI_TEXT.sections.menus[lang], active: view === 'menus', icon: <Utensils size={20} aria-hidden="true" /> },
    {
      id: 'eventos',
      href: `${pathFor('home', lang)}#${EVENTS_ID}`,
      label: UI_TEXT.sections.events[lang],
      active: false,
      icon: <PartyPopper size={20} aria-hidden="true" />,
    },
  ];
  return (
    <nav
      aria-label={UI_TEXT.nav.main[lang]}
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-papel/95 backdrop-blur border-t border-linha pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-4">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'press flex flex-col items-center justify-center gap-1 h-16 text-xs',
                item.active ? 'text-bordeaux font-semibold' : 'text-cinza hover:text-preto font-medium',
              )}
            >
              {item.icon}
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

