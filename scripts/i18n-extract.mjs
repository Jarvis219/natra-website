// Lists every translatable string of the built English pages (run after `astro build`) and syncs the
// dictionaries: src/i18n/source.json (English keys, in page order, with the pages they appear on) and, for each
// language, src/i18n/<lang>.json with new keys added as "" and keys no page uses any more removed.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { extract, LANGS } from '../src/i18n/engine.mjs';

const DIST = 'dist';
const pages = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (!(d === DIST && LANGS.includes(f))) walk(p); }
    else if (f.endsWith('.html')) pages.push(p);
  }
})(DIST);

const where = new Map();
for (const f of pages.sort()) {
  const page = '/' + relative(DIST, f).replace(/index\.html$/, '');
  if (page.startsWith('/design-system')) continue;
  for (const k of extract(readFileSync(f, 'utf8'))) {
    if (!where.has(k)) where.set(k, new Set());
    where.get(k).add(page);
  }
}
const source = Object.fromEntries([...where].map(([k, v]) => [k, [...v]]));
writeFileSync('src/i18n/source.json', JSON.stringify(source, null, 1) + '\n');

for (const lang of LANGS) {
  const p = `src/i18n/${lang}.json`;
  const old = existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {};
  const next = {};
  for (const k of where.keys()) next[k] = old[k] ?? '';
  writeFileSync(p, JSON.stringify(next, null, 1) + '\n');
  const todo = Object.values(next).filter((v) => !v).length;
  console.log(`${lang}: ${Object.keys(next).length} strings, ${todo} to translate`);
}
