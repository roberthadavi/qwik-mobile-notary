import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// keep in step with SITE.lastUpdated (src/data/site.ts); read from there so there is one place to change
import fs from 'node:fs';
const LAST_UPDATED = (fs.readFileSync(new URL('./src/data/site.ts', import.meta.url), 'utf8').match(/lastUpdated: '(\d{4}-\d{2}-\d{2})'/) || [])[1] || new Date().toISOString().slice(0, 10);

export default defineConfig({
  site: 'https://mobilepublicnotaryelpaso.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', es: 'es-US' } },
      lastmod: new Date(LAST_UPDATED), // SITE.lastUpdated in src/data/site.ts — bump it when content changes
      filter: (page) => !page.includes('/404') && !/\/photos\d*\//.test(page), // /photos/, /photos2/ … = unlisted staff galleries
    }),
  ],
});
