import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'news'>;

export const CATEGORY_LABEL: Record<Post['data']['category'], string> = {
  update: 'UPDATE',
  devlog: 'DEVLOG',
  event: 'EVENT',
};

/** Published posts, newest first. Drafts show up in dev only. */
export async function posts(): Promise<Post[]> {
  const all = await getCollection('news', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const postUrl = (p: Post) => `/news/${p.id}/`;

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
