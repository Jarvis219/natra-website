// Post-build SEO and link audit of dist/. Fails the build on broken internal links/assets or invalid JSON-LD;
// prints warnings for meta lengths and the [PLACEHOLDER] text still waiting to be filled in.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p);
  }
})(DIST);

const errors = [], warns = [], placeholders = new Map();
const resolve = (url) => {
  const clean = decodeURI(url.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const p = join(DIST, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};
let site = '';

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const page = '/' + relative(DIST, f).replace(/index\.html$/, '');
  const translated = /^\/(vi|zh|ko|es|ru)\//.test(page);
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const decode = (x) => x.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  // CJK characters count double, roughly what search results show
  const width = (x) => [...decode(x)].reduce((n, c) => n + (/[\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/.test(c) ? 2 : 1), 0);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  site ||= canon ? new URL(canon).origin : '';
  if (!title) errors.push(`${page}: no <title>`);
  if (!noindex && width(title) > 66) warns.push(`${page}: title ${width(title)} chars (keep <= 65)`);
  if (!noindex && (width(desc) < 70 || width(desc) > 175)) warns.push(`${page}: description ${width(desc)} chars (aim 70-170)`);
  if (!canon) errors.push(`${page}: no canonical`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) errors.push(`${page}: ${h1} <h1> elements`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) errors.push(`${page}: <img> without alt: ${m[0].slice(0, 90)}`);
  for (const m of html.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !resolve(m[1])) errors.push(`${page}: broken link ${m[1]}`);
  for (const m of html.matchAll(/url\((\/[^)]+)\)/g)) if (!resolve(m[1])) errors.push(`${page}: broken CSS url ${m[1]}`);
  for (const m of html.matchAll(/<meta property="og:image" content="([^"]*)"/g)) if (!resolve(new URL(m[1]).pathname)) errors.push(`${page}: og:image missing ${m[1]}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { errors.push(`${page}: invalid JSON-LD (${e.message})`); }
  }
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  const ph = [...new Set([...text.matchAll(/\[[A-Z][A-Z0-9 ,.'’\/&:;—–-]{2,}[^\]]*\]/g)].map((m) => m[0]))];
  if (ph.length && !translated) placeholders.set(page, ph); // same placeholders as the English page
}

// translation coverage
for (const lang of ['vi', 'zh', 'ko', 'es', 'ru']) {
  try {
    const d = JSON.parse(readFileSync(`src/i18n/${lang}.json`, 'utf8'));
    const todo = Object.values(d).filter((v) => !v).length;
    if (todo) warns.push(`${lang}: ${todo} of ${Object.keys(d).length} strings untranslated (npm run i18n, then fill src/i18n/${lang}.json)`);
  } catch { warns.push(`${lang}: src/i18n/${lang}.json missing`); }
}
if (site.endsWith('.example')) warns.unshift(`site URL is still the placeholder ${site}: build with SITE_URL=https://your-domain`);
if (placeholders.size) {
  console.log(`\n[check-dist] placeholders still on the pages (${[...placeholders.values()].flat().length}):`);
  for (const [p, list] of placeholders) console.log(`  ${p}  ${list.join('  ')}`);
}
if (warns.length) console.log(`\n[check-dist] warnings:\n  ${warns.join('\n  ')}`);
if (errors.length) {
  console.error(`\n[check-dist] ${errors.length} error(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`\n[check-dist] ${files.length} pages OK`);
