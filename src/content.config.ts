import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// News posts: one Markdown file per post in src/content/news/. The file name is the URL slug.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string().max(90),
    /** Shown on cards and used as the meta description (aim for 120-160 characters). */
    description: z.string().max(200),
    /** Publish date. A future date schedules the post: it goes live on the first daily build on or after that day (UTC). */
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['update', 'devlog', 'guide', 'lore', 'event']),
    /** Cover image under public/, 16:9 works best. Also the social image for the post. */
    cover: z.string().default('/assets/img/keyart-cover.webp'),
    /** Social share image, 1200×630 JPG or PNG under public/ (WebP covers do not show on Facebook, Zalo or iMessage). Falls back to /og/news.jpg when the cover is not a JPG or PNG. */
    ogImage: z.string().optional(),
    coverAlt: z.string().default('Nezha on a rooftop with his spear, a sea dragon behind him at sunset'),
    author: z.string().default('Jarvis Studio team'),
    /** Version number for patch notes, e.g. "1.0.2". */
    version: z.string().optional(),
    /** Drafts are built in `astro dev` only. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
