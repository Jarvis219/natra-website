import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'news'>;

export const CATEGORY_LABEL: Record<Post['data']['category'], string> = {
  update: 'UPDATE',
  devlog: 'DEVLOG',
  guide: 'GUIDE',
  lore: 'LORE',
  event: 'EVENT',
};

/**
 * Scheduled posts: a post whose date is still in the future (UTC) stays out of the build until that day.
 * A GitHub Actions cron (.github/workflows/daily-publish.yml) redeploys the site every morning so it appears.
 * `pnpm i18n` sets NEWS_ALL=1 so scheduled posts are extracted and translated ahead of time.
 */
const SHOW_ALL = import.meta.env.DEV || process.env.NEWS_ALL === '1';
/** NEWS_NOW=2026-12-16 builds the site as it will be on that day (to test the schedule). */
const NOW = process.env.NEWS_NOW ? Date.parse(process.env.NEWS_NOW) : Date.now();
const isLive = (d: Date) => SHOW_ALL || d.getTime() <= NOW;

/** Published posts, newest first. Drafts and scheduled posts show up in dev only. */
export async function posts(): Promise<Post[]> {
  const all = await getCollection('news', ({ data }) => (import.meta.env.DEV || !data.draft) && isLive(data.date));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * Posts that exist but are not live yet (scheduled or draft). An older post may link to one of them: until it goes
 * live the link is shown as plain text (src/middleware.ts), so the build has no broken link and the link
 * comes back by itself on the day the post is published.
 */
export async function hiddenPostIds(): Promise<Set<string>> {
  const live = new Set((await posts()).map((p) => p.id));
  return new Set((await getCollection('news')).map((p) => p.id).filter((id) => !live.has(id)));
}

/** Turns links to hidden posts into <span>s; the tag stays inline, so the i18n unit keys do not change. */
export function unlinkHidden(html: string, hidden: Set<string>): string {
  if (!hidden.size) return html;
  return html.replace(/<a\b([^>]*?)\shref="\/news\/([\w-]+)\/"([^>]*)>([\s\S]*?)<\/a>/g, (all, _a, id, _b, text) =>
    hidden.has(id) ? `<span>${text}</span>` : all);
}

export const postUrl = (p: Post) => `/news/${p.id}/`;

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
