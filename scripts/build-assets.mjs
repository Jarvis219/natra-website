// Generates the derived images the site links to, so they stay in step with the art:
//   public/og/*.jpg           1200x630 social cards (art + wordmark), one per section
//   public/press-kit/...      logo PNGs, icon, key art and screenshots, plus one ZIP of everything
// Run after changing the art or the wordmark: `npm run assets`. The output is committed.
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, copyFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PUB = 'public';
const IMG = join(PUB, 'assets/img');
const BRAND = join(PUB, 'assets/brand');

// ---------- social cards ----------
const OG = {
  default: { src: 'keyart-cover.webp', pos: 'centre' },
  story: { src: 'paint-pearls.webp', pos: 'centre' },
  characters: { src: 'keyart-wheels.webp', pos: 'centre' },
  chapters: { src: 'paint-tribulation.webp', pos: 'centre' },
  media: { src: 'shot-c09-nightroofs-fireworks.webp', pos: 'centre' },
  news: { src: 'paint-prologue.webp', pos: 'centre' },
  guide: { src: 'shot-skill-fire-palm-seek.webp', pos: 'centre' },
};

async function ogCard(name, { src, pos }) {
  const W = 1200, H = 630;
  const bg = await sharp(join(IMG, src)).resize(W, H, { fit: 'cover', position: pos, kernel: 'nearest' }).toBuffer();
  // dark scrim on the left third so the wordmark reads on any art
  const scrim = Buffer.from(
    `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#1A1412" stop-opacity=".92"/><stop offset=".45" stop-color="#1A1412" stop-opacity=".55"/><stop offset=".7" stop-color="#1A1412" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><rect y="${H - 8}" width="${W}" height="8" fill="#C8231E"/></svg>`,
  );
  const mark = await sharp(join(BRAND, 'wordmark-en.svg'), { density: 200 }).resize({ width: 520 }).png().toBuffer();
  const meta = await sharp(mark).metadata();
  await sharp(bg)
    .composite([
      { input: scrim, top: 0, left: 0 },
      { input: mark, top: Math.round((H - meta.height) / 2), left: 56 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(PUB, 'og', `${name}.jpg`));
}

mkdirSync(join(PUB, 'og'), { recursive: true });
for (const [name, cfg] of Object.entries(OG)) await ogCard(name, cfg);
console.log('og cards:', Object.keys(OG).length);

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
