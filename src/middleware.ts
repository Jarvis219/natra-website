import { defineMiddleware } from 'astro:middleware';
import { LANGS, translate } from './i18n/engine.mjs';
import { hiddenPostIds, unlinkHidden } from './lib/news';
import vi from './i18n/vi.json';
import zh from './i18n/zh.json';
import ko from './i18n/ko.json';
import es from './i18n/es.json';
import ru from './i18n/ru.json';

const DICTS: Record<string, Record<string, string>> = { vi, zh, ko, es, ru };
const PREFIX = new RegExp(`^/(${LANGS.join('|')})(/.*)$`);

/** /vi/story/ renders /story/ (see pages/[lang]/[...slug].astro) and is translated here on the way out. */
export const onRequest = defineMiddleware(async (ctx, next) => {
  const m = ctx.url.pathname.match(PREFIX);
  // a rewrite runs the middleware again for the English path: keep the language set by the outer request
  ctx.locals.lang ??= m ? m[1] : 'en';
  const res = await next();
  if (!res.headers.get('content-type')?.includes('text/html')) return res;
  let page = await res.text();
  // a news post may link to a post that is still scheduled: plain text until that post is live
  if (!m) page = unlinkHidden(page, await hiddenPostIds());
  const headers = new Headers(res.headers);
  headers.delete('content-length');
  if (!m) return new Response(page, { status: res.status, headers });
  const lang = m[1];
  const { html, missing } = translate(page, lang, DICTS[lang], m[2]);
  if (missing.length && import.meta.env.DEV) console.warn(`[i18n] ${ctx.url.pathname}: ${missing.length} untranslated`);
  return new Response(html, { status: res.status, headers });
});
