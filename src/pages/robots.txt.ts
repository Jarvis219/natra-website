import type { APIContext } from 'astro';

// Set NOINDEX=1 for a staging deploy: it then blocks every crawler.
export function GET({ site }: APIContext) {
  const staging = process.env.NOINDEX === '1';
  const body = staging
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /design-system/\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
