// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import sitemapNoindex from './integrations/sitemap-noindex.mjs';

// Production origin. Set SITE_URL when building for the real domain (see README).
const site = (process.env.SITE_URL ?? 'https://natra.example').replace(/\/$/, '');

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // One HTML request paints the page: no render-blocking stylesheet round trip.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !/\/(design-system|404)\/?$/.test(new URL(page).pathname),
      i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi', zh: 'zh', ko: 'ko', es: 'es', ru: 'ru' } },
    }),
    sitemapNoindex(),
  ],
});
