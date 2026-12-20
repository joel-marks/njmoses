/*
 * Dev-only. Derives the site icon from the "N" in the client's own logo
 * artwork, in white on the purple token (CLAUDE.md D6, D32: the live site has
 * no favicon, and icons are never hand-drawn). `sharp` comes with Astro.
 *
 * Run: npm run make-favicon
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { readToken } from '../src/lib/tokens.mjs';

const root = path.resolve(import.meta.dirname, '..');
const logo = path.join(root, 'src/assets/images/NJMoses-logo.png');
const out = path.join(root, 'public');
const background = readToken(
  await readFile(path.join(root, 'src/styles/tokens.css'), 'utf8'),
  '--color-accent',
);

/** Size the artwork is drawn at, and the N's share of it. */
const CANVAS = 1024;
const SHARE = 0.62;

// The lettering is grey on opaque white, so its inverted brightness, stretched
// to the full range, is its shape. The N is the first unbroken run of columns
// with ink in them.
const { data, info } = await sharp(logo)
  .flatten({ background: 'white' })
  .greyscale()
  .negate()
  .normalise()
  .extractChannel(0)
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const inked = (x, y) => data[y * w + x] > 40;
const columnHasInk = (x) => Array.from({ length: h }, (_, y) => y).some((y) => inked(x, y));

let left = 0;
while (left < w && !columnHasInk(left)) left++;
let right = left;
while (right + 1 < w && columnHasInk(right + 1)) right++;
const rows = Array.from({ length: h }, (_, y) => y).filter((y) => {
  for (let x = left; x <= right; x++) if (inked(x, y)) return true;
  return false;
});
const box = { left, top: rows[0], width: right - left + 1, height: rows.at(-1) - rows[0] + 1 };
console.log('the N in the logo:', box);

// Enlarged, then given a steep contrast curve, so its edges stay clean at 512px.
const size = Math.round(CANVAS * SHARE);
const mask = await sharp(data, { raw: { width: w, height: h, channels: 1 } })
  .extract(box)
  .resize(size, size, { fit: 'contain', background: 'black', kernel: 'cubic' })
  .blur(3)
  .linear(5, -2 * 255)
  .toColourspace('b-w')
  .raw()
  .toBuffer();
const letter = await sharp({
  create: { width: size, height: size, channels: 3, background: 'white' },
})
  .joinChannel(mask, { raw: { width: size, height: size, channels: 1 } })
  .png()
  .toBuffer();

const icon = await sharp({
  create: { width: CANVAS, height: CANVAS, channels: 3, background },
})
  .composite([{ input: letter, gravity: 'centre' }])
  .png()
  .toBuffer();

const files = { 'apple-touch-icon': 180 };
for (const s of [16, 32, 48, 192, 512]) files[`favicon-${s}`] = s;
for (const [name, s] of Object.entries(files))
  await sharp(icon).resize(s, s).png().toFile(path.join(out, `${name}.png`));
console.log('wrote', Object.keys(files).join(', '));
