import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://freimoser.de',

  build: {
    format: 'directory',
  },

  // Deutsch ohne Präfix unter /, Englisch unter /en/.
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: { prefixDefaultLocale: false },
  },

  // hreflang steht im HTML jeder Seite (die Pfade unterscheiden sich je Sprache,
  // z. B. /projekte/ und /en/projects/, das kann die Sitemap-Integration nicht paaren).
  integrations: [sitemap()],
});
