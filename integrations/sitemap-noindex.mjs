// Drops every page that renders <meta name="robots" content="noindex…"> from the sitemap @astrojs/sitemap wrote,
// so draft legal pages, an empty news index or a NOINDEX=1 staging build never get submitted.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export default function sitemapNoindex() {
  return {
    name: 'sitemap-noindex',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const maps = readdirSync(out).filter((f) => /^sitemap-\d+\.xml$/.test(f));
        let dropped = 0;
        for (const m of maps) {
          const p = join(out, m);
          const xml = readFileSync(p, 'utf8').replace(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (block, loc) => {
            const path = new URL(loc).pathname;
            const html = join(out, path, path.endsWith('/') ? 'index.html' : '');
            if (existsSync(html) && /<meta name="robots" content="noindex/.test(readFileSync(html, 'utf8'))) {
              dropped++;
              return '';
            }
            return block;
          });
          writeFileSync(p, xml);
        }
        logger.info(`removed ${dropped} noindex page(s) from the sitemap`);
      },
    },
  };
}
