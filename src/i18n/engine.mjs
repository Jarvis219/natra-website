// Page translation by dictionary. The pages are written in English; every other language is the same HTML with
// its text swapped through src/i18n/<lang>.json, so the markup from the design stays in one place.
//
// A "unit" is the text of one element whose children are only text and inline tags (a, strong, span…): the whole
// sentence is translated at once, with the inline tags written as numbered placeholders <0>…</0>, <1/>.
// The same function lists the units of the English pages (scripts/i18n-extract.mjs) and translates them, so the
// keys always match.
import { parse, NodeType } from 'node-html-parser';

export const LANGS = ['vi', 'zh', 'ko', 'es', 'ru'];
export const OG_LOCALE = { en: 'en_US', vi: 'vi_VN', zh: 'zh_CN', ko: 'ko_KR', es: 'es_ES', ru: 'ru_RU' };

const INLINE = new Set(['a', 'strong', 'em', 'b', 'i', 'span', 'br', 'time', 'small', 'sup', 'sub', 'kbd', 'abbr', 'code', 'mark', 'u', 's']);
const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'template']);
const ATTRS = ['alt', 'aria-label', 'title', 'placeholder', 'data-caption'];
const META = /^(description|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt)$/;
/** Internal paths that are files, not pages: never prefixed with the language. */
const FILE_PATH = /^\/(assets|og|press-kit|_astro|favicon|android-chrome|apple-touch|site\.webmanifest|sitemap|rss\.xml|robots\.txt)/;

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const hasWords = (s) => /\p{L}{2,}/u.test(s);

const tagName = (n) => (n.rawTagName || '').toLowerCase();
const isInlineOnly = (el) =>
  el.childNodes.every((c) => c.nodeType === NodeType.TEXT_NODE || (c.nodeType === NodeType.ELEMENT_NODE && INLINE.has(tagName(c)) && !c.getAttribute('translate') && isInlineOnly(c)));
const ownText = (el) => el.childNodes.some((c) => c.nodeType === NodeType.TEXT_NODE && c.rawText.trim());

/** Unit key with placeholders, plus the tag pairs to put back. */
function encode(el) {
  const tags = [];
  const walk = (node) =>
    node.childNodes
      .map((c) => {
        if (c.nodeType === NodeType.TEXT_NODE) return c.rawText;
        if (c.nodeType !== NodeType.ELEMENT_NODE) return '';
        const i = tags.length;
        const open = `<${c.rawTagName}${c.rawAttrs ? ' ' + c.rawAttrs : ''}>`;
        if (tagName(c) === 'br' || c.isVoidElement) {
          tags.push([open, '']);
          return `<${i}/>`;
        }
        tags.push([open, `</${c.rawTagName}>`]);
        return `<${i}>${walk(c)}</${i}>`;
      })
      .join('');
  return { key: norm(walk(el)), tags };
}

function decode(text, tags) {
  return text
    .replace(/<(\d+)\/>/g, (_, i) => tags[+i]?.[0] ?? '')
    .replace(/<(\d+)>/g, (_, i) => tags[+i]?.[0] ?? '')
    .replace(/<\/(\d+)>/g, (_, i) => tags[+i]?.[1] ?? '');
}

/**
 * Walks a document and calls `visit(key, apply)` for every translatable string; `apply(text)` writes a translation
 * back (escaped for plain strings, placeholder-decoded for units).
 */
function walkDoc(root, visit) {
  // Content keys are raw HTML (entities kept, e.g. "Help &amp; Support"); attribute keys are decoded values.
  const title = root.querySelector('title');
  if (title && hasWords(title.innerHTML)) visit(norm(title.innerHTML), (t) => title.set_content(t));
  for (const m of root.querySelectorAll('meta')) {
    const k = m.getAttribute('name') || m.getAttribute('property') || '';
    const c = m.getAttribute('content');
    if (META.test(k) && c && hasWords(c)) visit(norm(c), (t) => m.setAttribute('content', t));
  }
  const body = root.querySelector('body');
  if (!body) return;
  const rec = (el) => {
    if (SKIP.has(tagName(el)) || el.getAttribute?.('translate') === 'no') return;
    for (const a of ATTRS) {
      const v = el.getAttribute?.(a);
      if (v && hasWords(v)) visit(norm(v), (t) => el.setAttribute(a, t));
    }
    if (tagName(el) !== 'body' && ownText(el) && isInlineOnly(el)) {
      const { key, tags } = encode(el);
      if (hasWords(key)) visit(key, (t) => el.set_content(decode(t, tags)));
      // attributes inside inline children still need a pass
      for (const c of el.querySelectorAll('*')) for (const a of ATTRS) {
        const v = c.getAttribute(a);
        if (v && hasWords(v)) visit(norm(v), (t) => c.setAttribute(a, t));
      }
      return;
    }
    for (const c of el.childNodes) {
      if (c.nodeType === NodeType.ELEMENT_NODE) rec(c);
      else if (c.nodeType === NodeType.TEXT_NODE && hasWords(c.rawText)) {
        const key = norm(c.rawText);
        const lead = c.rawText.match(/^\s*/)[0], trail = c.rawText.match(/\s*$/)[0];
        visit(key, (t) => { c.rawText = lead + t + trail; });
      }
    }
  };
  rec(body);
}

/** Every translatable string of an English page, in reading order. */
export function extract(html) {
  const out = [];
  walkDoc(parse(html, { comment: true }), (k) => out.push(k));
  return out;
}

/**
 * Translates a rendered English page into `lang`. Internal page links get the /<lang> prefix, canonical/og:url
 * point at the translated URL, <html lang> and og:locale follow. Returns { html, missing }.
 */
export function translate(html, lang, dict, path) {
  const root = parse(html, { comment: true });
  const missing = [];
  walkDoc(root, (key, apply) => {
    const t = dict[key];
    if (t) apply(t);
    else missing.push(key);
  });
  root.querySelector('html')?.setAttribute('lang', lang);
  for (const a of root.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href');
    if (h.startsWith('/') && !h.startsWith('//') && !FILE_PATH.test(h) && !a.hasAttribute('hreflang')) a.setAttribute('href', `/${lang}${h}`);
  }
  for (const f of root.querySelectorAll('form[action^="/"]')) f.setAttribute('action', `/${lang}${f.getAttribute('action')}`);
  const canon = root.querySelector('link[rel="canonical"]');
  const url = canon ? new URL(canon.getAttribute('href')) : null;
  if (url) {
    const translated = `${url.origin}/${lang}${path}`;
    canon.setAttribute('href', translated);
    root.querySelector('meta[property="og:url"]')?.setAttribute('content', translated);
  }
  root.querySelector('meta[property="og:locale"]')?.setAttribute('content', OG_LOCALE[lang] ?? lang);
  if (lang === 'vi') {
    for (const img of root.querySelectorAll('img[src="/assets/brand/wordmark-en.svg"]')) img.setAttribute('src', '/assets/brand/wordmark-vi.svg');
    for (const img of root.querySelectorAll('img[src="/assets/brand/wordmark-compact.svg"]')) img.setAttribute('src', '/assets/brand/wordmark-compact-vi.svg');
  }
  return { html: '<!DOCTYPE html>' + root.toString().replace(/^<!DOCTYPE html>/i, ''), missing };
}
