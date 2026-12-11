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
const isLive = (d: Date) => SHOW_ALL || d.getTime() <= Date.now();

/** Published posts, newest first. Drafts and scheduled posts show up in dev only. */
export async function posts(): Promise<Post[]> {
  const all = await getCollection('news', ({ data }) => (import.meta.env.DEV || !data.draft) && isLive(data.date));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postUrl = (p: Post) => `/news/${p.id}/`;

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
