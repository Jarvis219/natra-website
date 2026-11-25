import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts, postUrl } from '../lib/news';
import { SITE } from '../config';

export async function GET(context: APIContext) {
  const all = await posts();
  return rss({
    title: `${SITE.name} — News`,
    description: 'News, devlogs and updates for Na Tra: Defy Fate.',
    site: context.site!,
    items: all.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: postUrl(p),
      categories: [p.data.category],
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
