import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Exports the brand identity sources in /brand into web-ready assets in /public.
 *
 * Usage: npm run icons
 */
const root = process.cwd();
const brandDir = path.join(root, 'brand');
const publicDir = path.join(root, 'public');

fs.mkdirSync(publicDir, { recursive: true });

const tileSource = path.join(brandDir, 'favicon.svg');
fs.copyFileSync(tileSource, path.join(publicDir, 'favicon.svg'));

const pngTargets = [
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['apple-touch-icon.png', 180],
];

for (const [name, size] of pngTargets) {
  await sharp(tileSource, { density: 384 }).resize(size, size).png().toFile(path.join(publicDir, name));
  console.log(`wrote public/${name} (${size}x${size})`);
}

console.log('wrote public/favicon.svg');
