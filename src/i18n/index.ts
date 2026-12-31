// Zweisprachigkeit: Deutsch ist Standard und liegt ohne Präfix unter /,
// Englisch liegt unter /en/. Jede Seite kennt ihr Gegenstück, damit
// hreflang, Sprachumschalter und Sitemap immer auf dieselbe URL zeigen.

export type Lang = 'de' | 'en';
export const LANGS: Lang[] = ['de', 'en'];

export type PageKey = 'home' | 'projects' | 'about' | 'contact' | 'impressum' | 'datenschutz';

const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { de: '', en: 'en/' },
  projects: { de: 'projekte/', en: 'en/projects/' },
  about: { de: 'ueber-mich/', en: 'en/about/' },
  contact: { de: 'kontakt/', en: 'en/contact/' },
  // Rechtstexte gibt es nur auf Deutsch, beide Sprachen verlinken dorthin.
  impressum: { de: 'impressum/', en: 'impressum/' },
  datenschutz: { de: 'datenschutz/', en: 'datenschutz/' },
};

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Root-relativer Pfad einer Seite in einer Sprache, z. B. "/en/projects/". */
export const path = (page: PageKey, lang: Lang) => `${BASE}${ROUTES[page][lang]}`;

/** Pfad zu einer Datei in public/. */
export const asset = (file: string) => `${BASE}${file.replace(/^\//, '')}`;

/** Hat die Seite eine eigene Übersetzung (für hreflang)? */
export const isTranslated = (page: PageKey) => ROUTES[page].de !== ROUTES[page].en;

export const SITE = 'https://freimoser.de';
export const CALENDLY = 'https://calendly.com/thomas_freimoser/30min';

export const SOCIAL = {
  github: 'https://github.com/freimoser',
  linkedin: 'https://www.linkedin.com/in/thomas-freimoser/',
  x: 'https://x.com/freimoser',
};

export const ui = {
  de: {
    htmlLang: 'de',
    ogLocale: 'de_DE',
    inLanguage: 'de-DE',
    nav: { home: 'Start', projects: 'Projekte', about: 'Über mich', contact: 'Kontakt' },
    navToggle: 'Navigation umschalten',
    skip: 'Zum Inhalt springen',
    switchLabel: 'English version',
    switchShort: 'EN',
    book: 'Gespräch buchen',
    footerTagline: 'Operations · Digital Health · KI · München',
    updated: 'Zuletzt aktualisiert',
    impressum: 'Impressum',
    datenschutz: 'Datenschutz',
    dateLocale: 'de-DE',
    visit: 'Projekt öffnen',
    screenshotOf: (name: string) => `Startseite von ${name}`,
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    inLanguage: 'en',
    nav: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact' },
    navToggle: 'Toggle navigation',
    skip: 'Skip to content',
    switchLabel: 'Deutsche Version',
    switchShort: 'DE',
    book: 'Book a call',
    footerTagline: 'Operations · Digital health · AI · Munich',
    updated: 'Last updated',
    impressum: 'Legal notice',
    datenschutz: 'Privacy',
    dateLocale: 'en-GB',
    visit: 'Open project',
    screenshotOf: (name: string) => `Home page of ${name}`,
  },
} as const;

export const t = (lang: Lang) => ui[lang];
