// Site-wide facts. Fill the "[...]" values before launch: they are printed on the pages as they are,
// and `pnpm build` lists every bracket placeholder still left in the output (scripts/check-dist.mjs).

/** Production origin, no trailing slash. Set SITE_URL in the deploy environment, or change the fallback here. */
export const SITE_URL = (import.meta.env.SITE_URL ?? process.env.SITE_URL ?? 'https://natra.example').replace(/\/$/, '');

export const SITE = {
  name: 'Nezha: Defy Fate',
  /** Vietnamese title of the game, used as alternateName in structured data. */
  nameVi: 'Na Tra: Nghịch Mệnh',
  shortName: 'Nezha',
  tagline: 'Pixel-Art Mythic Action Adventure',
  description:
    'A 2D pixel-art action adventure based on the Chinese myth of Nezha. Fight sea demons with spear, sash and fire wheels across 20 chapters. Out now on iPhone and iPad.',
  locale: 'en_US',
  lang: 'en',
  themeColor: '#1A1412',
  developer: 'Jarvis Studio',
  year: '2026',
  supportEmail: 'jarvis.219.studio@gmail.com',
  contactEmail: 'jarvis.219.studio@gmail.com',
  pressEmail: 'jarvis.219.studio@gmail.com',
  responseTime: '2 business days',
  /** Default social image (1200x630), relative to the site root. */
  ogImage: '/og/default.jpg',
  /** X/Twitter handle without @, or '' if none. */
  twitter: '',
  /** Newsletter form POST target (Mailchimp, Buttondown, Formspree…). The form is hidden while this is ''. */
  newsletterAction: '',
  /**
   * Bug-report form POST target that accepts multipart form data (Formspree, Basin, your own endpoint…).
   * While '' the form opens the visitor's mail app addressed to supportEmail instead (no screenshot upload).
   */
  supportFormAction: '',
};

/**
 * Gameplay trailer on YouTube. The trailer blocks (landing, media page, footer link) stay hidden while youtubeId is ''.
 * duration is ISO 8601 (PT1M30S) for the VideoObject schema; length is what the page shows ("1:30").
 */
export const TRAILER = {
  youtubeId: 'pRFFMIvHkfM',
  title: 'Nezha: Defy Fate — Official Trailer',
  length: '0:50',
  duration: 'PT50S',
  uploadDate: '2026-12-23',
};

/**
 * More videos on the Media page (under the trailer). Each loads its YouTube player only on click; the poster is a
 * frame of the video kept in public/assets/img (no request to YouTube before that).
 */
export const VIDEOS: { youtubeId: string; kind: string; name: string; length: string; poster: string; alt: string }[] = [
  { youtubeId: 'ot16ZRvsA_A', kind: 'The journey', name: '20 chapters', length: '0:30', poster: 'video-chapters', alt: 'Nezha fights through a chapter of the game, its title on screen' },
  { youtubeId: 'jFcBL0kRCD4', kind: 'Story', name: 'Nezha and Ao Bing', length: '0:24', poster: 'video-rivals', alt: 'Nezha in fire and Ao Bing in ice face each other on a frozen sea' },
  { youtubeId: '9qd8bN-EJ84', kind: 'Boss', name: 'Stone Guardian of the Sea Shrine', length: '0:15', poster: 'video-boss-c01', alt: 'The Stone Guardian of the Sea Shrine stands in a storm' },
  { youtubeId: 'VRvXRWEQRLs', kind: 'Boss', name: 'Vengeful Ancient Tree', length: '0:15', poster: 'video-boss-c02', alt: 'The Vengeful Ancient Tree stands in a storm' },
  { youtubeId: 'vztRkrGIe4c', kind: 'Boss', name: 'Sea Yaksha', length: '0:15', poster: 'video-boss-c03', alt: 'The Sea Yaksha stands in a storm with its trident' },
  { youtubeId: 'j-O1CVwTVMA', kind: 'Boss', name: 'Warden Beast of the Sea Prison', length: '0:15', poster: 'video-boss-c06', alt: 'The Warden Beast of the Sea Prison stands in a storm' },
];

/** Store pages. Leave '' until the listing is live: the badge then points at the download section. */
export const STORES = {
  appStore: 'https://apps.apple.com/us/app/nezha-defy-fate/id6844444262',
  googlePlay: '',
};

/** Social profiles. Only the ones with a URL are shown (footer column, Social rows, schema sameAs);
 *  with none, those blocks are hidden. */
export const SOCIALS: { label: string; url: string; schema: boolean }[] = [
  { label: '[YOUTUBE]', url: '', schema: true },
  { label: '[TIKTOK]', url: '', schema: true },
  { label: '[FACEBOOK]', url: '', schema: true },
];

/**
 * Site languages. Only `ready` ones get hreflang tags and a link in the language menu; the menu is hidden
 * while English is the only one. A translated page lives under /<code>/ with the same path as the English one.
 */
export const LANGUAGES: { code: string; label: string; ready: boolean }[] = [
  { code: 'en', label: 'English', ready: true },
  { code: 'vi', label: 'Tiếng Việt', ready: true },
  { code: 'zh', label: '中文', ready: true },
  { code: 'ko', label: '한국어', ready: true },
  { code: 'es', label: 'Español', ready: true },
  { code: 'ru', label: 'Русский', ready: true },
];

export const NAV = [
  { href: '/story/', label: 'Story', key: 'story' },
  { href: '/characters/', label: 'Characters', key: 'characters' },
  { href: '/chapters/', label: 'Chapters', key: 'chapters' },
  { href: '/media/', label: 'Media', key: 'media' },
  { href: '/news/', label: 'News', key: 'news' },
  { href: '/guide/', label: 'Guide', key: 'guide' },
  { href: '/support/', label: 'Support', key: 'support' },
];

export const abs = (path: string) => new URL(path, SITE_URL + '/').href;

/** The social profiles that are live (have a URL). */
export const LIVE_SOCIALS = SOCIALS.filter((s) => s.url);
