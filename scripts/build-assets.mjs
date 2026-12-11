// Generates the derived images the site links to, so they stay in step with the art:
//   public/og/*.jpg           1200x630 social cards (art + wordmark), one per section
//   public/press-kit/...      logo PNGs, icon, key art and screenshots, plus one ZIP of everything
// Run after changing the art or the wordmark: `pnpm assets`. The output is committed.
import sharp from 'sharp';
import opentype from 'opentype.js';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, copyFileSync, statSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const PUB = 'public';
const IMG = join(PUB, 'assets/img');
const BRAND = join(PUB, 'assets/brand');

// counts from the chapter data, so the chapters card never drifts from the site
const CH = JSON.parse(readFileSync('src/data/chapters.json', 'utf8'));
const CHAPTERS = CH.filter((c) => /^C\d+$/.test(c.id)).length;
const BOSSES = CH.filter((c) => (typeof c.boss === 'string' ? c.boss : c.boss?.en ?? '').trim()).length;

// ---------- social cards ----------
// default: the key art with the wordmark. Sections: the wordmark, the section's name and one line, on the left;
// art on the right. `crop` = [left, top, width] of the source (height follows 1200x630); `theme` = dark | paper
// (paper for the ink paintings, so the left side fades into the paper instead of into mud).
// The og-*-art sources in assets-src: og-media/guide are clean frames from the trailer capture (no HUD),
// og-chapters four of its chapters as slanted panels.
const OG = {
  default: { src: 'og-default-art.webp', dir: 'assets-src' },
  story: { src: 'paint-pearls.webp', theme: 'paper', title: 'STORY', line: 'Two swapped pearls. One child the town fears.' },
  characters: { src: 'cover-1920x1080.png', dir: 'assets-src', crop: [700, 0, 1220], dim: 0.55, hero: true, title: 'CHARACTERS', line: 'Heroes, rivals and immortals of the myth.' },
  chapters: { src: 'og-chapters-art.webp', dir: 'assets-src', title: `${CHAPTERS} CHAPTERS`, line: `${BOSSES} bosses, from the sea to the Heavenly Tribulation.` },
  media: { src: 'og-media-art.webp', dir: 'assets-src', crop: [0, 150, 1700], title: 'MEDIA', line: 'Screenshots, trailer and art.' },
  news: { src: 'cover-1920x1080.png', dir: 'assets-src', crop: [0, 0, 1700], title: 'NEWS', line: 'Devlogs, updates and launch news.' },
  guide: { src: 'og-guide-art.webp', dir: 'assets-src', crop: [0, 300, 1400], title: 'GUIDE', line: 'Controls, combos, skills and Demon Form.' },
};
const FONT_BOLD = 'assets-src/fonts/BeVietnamPro-800.ttf';
const FONT_SEMI = 'assets-src/fonts/BeVietnamPro-600.ttf';

// opentype.js's toPathData() prints NaN for some numbers: serialise the commands ourselves
const n2 = (v) => (Math.round(v * 100) / 100).toString();
const svgCmd = (c) => (c.type === 'Z' ? 'Z' : c.type === 'Q' ? `Q${n2(c.x1)} ${n2(c.y1)} ${n2(c.x)} ${n2(c.y)}`
  : c.type === 'C' ? `C${n2(c.x1)} ${n2(c.y1)} ${n2(c.x2)} ${n2(c.y2)} ${n2(c.x)} ${n2(c.y)}` : `${c.type}${n2(c.x)} ${n2(c.y)}`);

/** Text as a PNG, drawn as SVG paths from the site's font file (pango ignores font files on macOS).
 *  Wraps on spaces at `width`; returns the PNG buffer. */
function textPng(text, { size, color, file, spacing = 0, width = 2000, lineGap = 1.25 }) {
  const b = readFileSync(file);
  const font = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && font.getAdvanceWidth(next, size, { letterSpacing: spacing / size }) > width) { lines.push(cur); cur = w; } else cur = next;
  }
  lines.push(cur);
  const asc = (font.ascender / font.unitsPerEm) * size, desc = (-font.descender / font.unitsPerEm) * size;
  const lh = size * lineGap;
  let maxW = 0;
  const paths = lines.map((l, i) => {
    maxW = Math.max(maxW, font.getAdvanceWidth(l, size, { letterSpacing: spacing / size }));
    return font.getPath(l, 0, asc + i * lh, size, { letterSpacing: spacing / size }).commands.map(svgCmd).join('');
  });
  const W = Math.ceil(maxW) + 2, H = Math.ceil(asc + desc + (lines.length - 1) * lh);
  return sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><path fill="${color}" d="${paths.join(' ')}"/></svg>`)).png().toBuffer();
}

async function ogCard(name, { src, dir = IMG, crop, theme = 'dark', title, line, dim = 0, hero = false }) {
  const W = 1200, H = 630;
  let img = sharp(join(dir, src));
  if (crop) {
    const [left, top, width] = crop;
    img = img.extract({ left, top, width, height: Math.round((width * H) / W) });
  }
  const kernel = src.endsWith('.png') || src.startsWith('og-') || src.startsWith('shot-') ? 'lanczos3' : 'nearest';
  let bg = await img.resize(W, H, { fit: 'cover', position: 'centre', kernel }).toBuffer();
  if (dim) bg = await sharp(bg).blur(6).modulate({ brightness: 1 - dim }).toBuffer();
  const paper = theme === 'paper';
  const fade = paper ? '#F1E7D3' : '#1A1412';
  // without a title only the wordmark sits on the left (default card); with one, the left side is a solid panel
  const stops = title
    ? `<stop offset="0" stop-color="${fade}" stop-opacity="${paper ? 0.97 : 0.96}"/><stop offset=".36" stop-color="${fade}" stop-opacity="${paper ? 0.9 : 0.88}"/><stop offset=".6" stop-color="${fade}" stop-opacity="0"/>`
    : `<stop offset="0" stop-color="${fade}" stop-opacity=".92"/><stop offset=".45" stop-color="${fade}" stop-opacity=".55"/><stop offset=".7" stop-color="${fade}" stop-opacity="0"/>`;
  const scrim = Buffer.from(
    `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1">${stops}</linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><rect y="${H - 8}" width="${W}" height="8" fill="#C8231E"/></svg>`,
  );
  const layers = [{ input: scrim, top: 0, left: 0 }];
  if (hero) {
    // the character cut-out over the dimmed art, standing on the bottom edge
    const cut = await sharp(join(IMG, 'hero-natra-hd.webp')).resize({ height: 600 }).toBuffer();
    const cm = await sharp(cut).metadata();
    layers.push({ input: cut, top: H - 8 - cm.height, left: Math.round(W * 0.74 - cm.width / 2) });
  }
  if (!title) {
    const mark = await sharp(join(BRAND, 'wordmark-en.svg'), { density: 200 }).resize({ width: 520 }).png().toBuffer();
    const meta = await sharp(mark).metadata();
    layers.push({ input: mark, top: Math.round((H - meta.height) / 2), left: 56 });
  } else {
    const mark = await sharp(join(BRAND, paper ? 'wordmark-en-light.svg' : 'wordmark-en.svg'), { density: 200 }).resize({ width: 300 }).png().toBuffer();
    const tl = await textPng(title, { size: title.length > 8 ? 62 : 84, color: paper ? '#1A1412' : '#FFF8EA', file: FONT_BOLD, spacing: 1 });
    const ln = await textPng(line, { size: 30, color: paper ? '#8E1D17' : '#E8B23A', file: FONT_SEMI, width: 520 });
    const [mm, tm, lm] = await Promise.all([mark, tl, ln].map((b) => sharp(b).metadata()));
    const gap1 = 34, gap2 = 14;
    let y = Math.round((H - 8 - (mm.height + gap1 + tm.height + gap2 + lm.height)) / 2);
    layers.push({ input: mark, top: y, left: 50 });
    y += mm.height + gap1;
    layers.push({ input: tl, top: y, left: 58 });
    y += tm.height + gap2;
    layers.push({ input: ln, top: y, left: 60 });
  }
  await sharp(bg).composite(layers).jpeg({ quality: 84, mozjpeg: true }).toFile(join(PUB, 'og', `${name}.jpg`));
}

mkdirSync(join(PUB, 'og'), { recursive: true });

// News cards: every post whose front matter sets `ogImage: /og/news-<slug>.jpg` and whose card does not exist
// yet gets one: its cover on the right, the category and the post title on the left.
// `pnpm assets news` makes only these (quick, for a new post); a full run also makes the section cards below.
const NEWS = 'src/content/news';
const front = (f) => Object.fromEntries([...readFileSync(join(NEWS, f), 'utf8').split('---')[1].matchAll(/^(\w+):\s*(.*)$/gm)]
  .map(([, k, v]) => [k, v.trim().replace(/^(['"])(.*)\1$/, '$2').replace(/''/g, "'")]));
let newsCards = 0;
for (const f of readdirSync(NEWS).filter((x) => x.endsWith('.md'))) {
  const d = front(f);
  const m = d.ogImage?.match(/^\/og\/(news-[\w-]+)\.jpg$/);
  if (!m || !d.cover?.startsWith('/assets/img/')) continue;
  try { statSync(join(PUB, 'og', `${m[1]}.jpg`)); continue; } catch {}
  const label = { update: 'UPDATE', devlog: 'DEVLOG', guide: 'GUIDE', lore: 'LORE', event: 'EVENT' }[d.category] ?? 'NEWS';
  await ogCard(m[1], { src: d.cover.replace('/assets/img/', ''), title: label, line: d.title });
  newsCards++;
}
console.log('news cards:', newsCards);
if (process.argv[2] === 'news') process.exit(0);

for (const [name, cfg] of Object.entries(OG)) await ogCard(name, cfg);
console.log('og cards:', Object.keys(OG).length);

// ---------- responsive copies ----------
// public/assets/img/w960/*.webp: a 960 px wide copy of every large picture, for srcset on the galleries
// (a gallery tile is ~400 px; phones and the grid load these, the lightbox opens the full file).
// 1920 px game captures are the 960x540 game at 2x, so halving them with nearest keeps every pixel crisp.
mkdirSync(join(IMG, 'w960'), { recursive: true });
let w960 = 0;
for (const f of readdirSync(IMG)) {
  if (!f.endsWith('.webp') || f.startsWith('hero-')) continue;   // hero-* are the landing's parallax strips
  const { width } = await sharp(join(IMG, f)).metadata();
  if (width < 1500) continue;
  await sharp(join(IMG, f)).resize({ width: 960, kernel: width === 1920 ? 'nearest' : 'lanczos3' }).webp({ quality: 82 }).toFile(join(IMG, 'w960', f));
  w960++;
}
console.log('w960 copies:', w960);

// ---------- press kit ----------
const KIT = join(PUB, 'press-kit');
rmSync(KIT, { recursive: true, force: true });
mkdirSync(join(KIT, 'logos'), { recursive: true });
mkdirSync(join(KIT, 'art'), { recursive: true });
mkdirSync(join(KIT, 'screenshots'), { recursive: true });

const LOGOS = ['wordmark-en', 'wordmark-en-light', 'wordmark-vi', 'wordmark-vi-light', 'wordmark-en-mono-parchment', 'wordmark-en-mono-ink'];
for (const l of LOGOS) {
  copyFileSync(join(BRAND, `${l}.svg`), join(KIT, 'logos', `${l}.svg`));
  await sharp(join(BRAND, `${l}.svg`), { density: 300 }).resize({ width: 2000 }).png().toFile(join(KIT, 'logos', `${l}.png`));
}
// pixel art: scale up with nearest neighbour only
const emblem = await sharp('assets-src/emblem.png').metadata();
await sharp('assets-src/emblem.png').resize({ width: emblem.width * 4, kernel: 'nearest' }).png().toFile(join(KIT, 'logos', 'emblem.png'));
copyFileSync('assets-src/app-icon-1024.png', join(KIT, 'logos', 'app-icon-1024.png'));
copyFileSync('assets-src/cover-1920x1080.png', join(KIT, 'art', 'cover-1920x1080.png'));
copyFileSync('assets-src/feature-graphic-1024x500.png', join(KIT, 'art', 'feature-graphic-1024x500.png'));

const SHOTS = [
  'shot-boss-haidaxoa-intro', 'shot-skill-fire-palm-seek', 'shot-c04-ink-painting', 'shot-c09-nightroofs-fireworks',
  'shot-c12-tribulation-vortex', 'shot-mahoa-burst', 'shot-skill-sash', 'shot-prologue-rooftops',
];
for (const s of SHOTS) await sharp(join(IMG, `${s}.webp`)).png().toFile(join(KIT, 'screenshots', `${s.replace('shot-', '')}.png`));

const ZIP = 'na-tra-defy-fate-press-kit.zip';
execFileSync('zip', ['-qr', ZIP, 'logos', 'art', 'screenshots'], { cwd: KIT });
// the page links the logos and art one by one; screenshots ship only inside the ZIP
rmSync(join(KIT, 'screenshots'), { recursive: true, force: true });
const mb = (statSync(join(KIT, ZIP)).size / 1024 / 1024).toFixed(1);
writeFileSync(join('src', 'data', 'press-kit.json'), JSON.stringify({ zip: `/press-kit/${ZIP}`, sizeMb: mb }, null, 1) + '\n');
console.log(`press kit: ${ZIP} ${mb} MB`);
