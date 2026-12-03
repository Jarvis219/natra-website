// schema.org nodes (JSON-LD) shared by the pages. Pass them to <Base jsonld={[...]}>.
import { SITE, SITE_URL, STORES, SOCIALS, TRAILER, abs } from '../config';

const hasPlaceholder = (s: string) => /\[[^\]]+\]/.test(s);
const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const ORG_ID = `${SITE_URL}/#org`;
export const SITE_ID = `${SITE_URL}/#website`;
export const GAME_ID = `${SITE_URL}/#game`;

export function organization() {
  const sameAs = SOCIALS.filter((s) => s.url && s.schema).map((s) => s.url);
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: hasPlaceholder(SITE.developer) ? SITE.name : SITE.developer,
    url: `${SITE_URL}/`,
    logo: abs('/android-chrome-512.png'),
    ...(sameAs.length ? { sameAs } : {}),
    ...(hasPlaceholder(SITE.supportEmail)
      ? {}
      : { contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: SITE.supportEmail } }),
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${SITE_URL}/`,
    name: SITE.name,
    alternateName: [SITE.nameVi, 'Nezha: Defy Fate'],
    inLanguage: SITE.lang,
    publisher: { '@id': ORG_ID },
  };
}

export function videoGame(screenshots: string[]) {
  const stores = [STORES.appStore, STORES.googlePlay].filter(Boolean);
  return {
    '@type': ['VideoGame', 'MobileApplication'],
    '@id': GAME_ID,
    name: SITE.name,
    alternateName: [SITE.nameVi, 'Nezha: Defy Fate'],
    url: `${SITE_URL}/`,
    description: SITE.description,
    image: abs('/assets/img/keyart-cover.webp'),
    screenshot: screenshots.map((s) => abs(s)),
    genre: ['Action', 'Adventure', 'Platformer'],
    gamePlatform: ['iOS', 'Android'],
    operatingSystem: 'iOS, Android',
    applicationCategory: 'GameApplication',
    playMode: 'SinglePlayer',
    numberOfPlayers: { '@type': 'QuantitativeValue', value: 1 },
    inLanguage: ['en', 'vi', 'zh', 'ko', 'es', 'ru'],
    keywords: 'Nezha, Na Tra, Ne Zha, Chinese mythology, pixel art, action platformer, mobile game',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    ...(stores.length ? { sameAs: stores } : {}),
    // free to download; the full game is one in-app purchase (US$3.99), which schema.org has no field for
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: stores.length ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder' },
  };
}

/** FAQPage from the page's FAQ data. Questions whose answer still holds a [PLACEHOLDER] are left out. */
export function faqPage(faqs: { q: string; a: string }[]) {
  const ok = faqs.filter((f) => !hasPlaceholder(f.a) && !hasPlaceholder(f.q));
  if (!ok.length) return [];
  return [{
    '@type': 'FAQPage',
    mainEntity: ok.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  }];
}

export function webPage(type: string, name: string, description: string, path: string) {
  return {
    '@type': type,
    '@id': abs(path) + '#page',
    url: abs(path),
    name,
    description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': GAME_ID },
    inLanguage: SITE.lang,
  };
}

/** VideoObject for the trailer, or nothing while it is not published. */
export function trailerVideo() {
  if (!TRAILER.youtubeId) return [];
  return [{
    '@type': 'VideoObject',
    name: TRAILER.title,
    description: SITE.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${TRAILER.youtubeId}/maxresdefault.jpg`],
    embedUrl: `https://www.youtube-nocookie.com/embed/${TRAILER.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${TRAILER.youtubeId}`,
    ...(TRAILER.uploadDate ? { uploadDate: TRAILER.uploadDate } : {}),
    ...(TRAILER.duration ? { duration: TRAILER.duration } : {}),
  }];
}
