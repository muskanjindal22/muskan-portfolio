// Reproducible, non-destructive processing of the original portrait.
// Source of truth: _assets/IMG_1606.jpg (never modified).
//
// Edits applied (and nothing else — no face/skin/body/hair/clothing changes):
//   1. EXIF auto-orient, strip metadata.
//   2. Very light global tone correction: +2% brightness, +4% linear contrast.
//   3. Gentle unsharp mask (sigma 0.6) to counter resize softening.
//   4. Crops only (no warping): a full landscape master, a tighter head-and-shoulders
//      crop for the About section, and a 1200×630 Open Graph crop.
// Responsive AVIF/WebP/JPEG sizes are generated at build time by astro:assets.
//
// Run: node scripts/process-portrait.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = '_assets/IMG_1606.jpg';
await mkdir('src/assets', { recursive: true });
await mkdir('public/images', { recursive: true });

const base = () =>
  sharp(SRC)
    .rotate()
    .modulate({ brightness: 1.02 })
    .linear(1.04, -5)
    .sharpen({ sigma: 0.6 });

const meta = await sharp(SRC).metadata();
console.log(`source: ${meta.width}×${meta.height}`);

// 1. Master (full frame) — used by astro:assets for the hero.
await base().jpeg({ quality: 92, mozjpeg: true }).toFile('src/assets/portrait.jpg');

// 2. Head-and-shoulders crop for About (portrait orientation, 4:5).
await base()
  .extract({ left: 640, top: 60, width: 880, height: 1100 })
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile('src/assets/portrait-crop.jpg');

// 3. Open Graph image 1200×630: crop keeps the empty left wall for the name.
const ogW = 2000;
const ogH = Math.round((ogW * 630) / 1200); // 1050
const ogBuf = await base()
  .extract({ left: 0, top: 40, width: ogW, height: ogH })
  .resize(1200, 630)
  .toBuffer();
const svg = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <style>
    .n { font-family: Georgia, 'DejaVu Serif', serif; font-size: 96px; font-weight: 700; fill: #2a0d1e; }
    .t { font-family: 'DejaVu Sans', Arial, sans-serif; font-size: 22px; fill: #5f4552; letter-spacing: 1px; }
  </style>
  <text x="60" y="250" class="n">Muskan</text>
  <text x="60" y="350" class="n">Jindal</text>
  <text x="62" y="410" class="t">WordPress Developer</text>
  <text x="62" y="442" class="t">Customer Success Manager</text>
  <text x="62" y="474" class="t">AI-Powered Web Creator</text>
</svg>`);
await sharp(ogBuf)
  .composite([{ input: svg, top: 0, left: 0 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/images/og-portrait.jpg');

// 4. Small square for apple-touch-icon / favicon-ish use (face crop).
await base()
  .extract({ left: 820, top: 150, width: 620, height: 620 })
  .resize(180, 180)
  .png()
  .toFile('public/images/apple-touch-icon.png');

console.log('done');
