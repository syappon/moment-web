// 共有カード（og.jpg）とホーム画面用アイコンを作り直す: node scripts/make-images.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const file = (p) => new URL(p, root).pathname;
const d = fs.readFileSync(file('src/components/NeonLogo.astro'), 'utf8').match(/const d = '([^']+)'/)[1];
const logo = (scale, x, y) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linejoin="round">
  <path d="${d}" fill="#1f8f7c" fill-opacity=".25" stroke="#2fc4a8" stroke-width="14" opacity=".85" filter="url(#b)"/>
  <path d="${d}" fill="#1f8f7c" opacity=".16"/><path d="${d}" fill="none" stroke="#c9fff2" stroke-width="3"/></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><filter id="b" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="16"/></filter></defs>${logo(0.9, 189, 375)}</svg>`;

await sharp(file('src/assets/photos/tokyo-station.jpg'))
  .resize(1200, 1200).extract({ left: 0, top: 350, width: 1200, height: 630 })
  .blur(3).modulate({ brightness: 0.66, saturation: 1.15 })
  .composite([{ input: Buffer.from(svg) }])
  .jpeg({ quality: 86 }).toFile(file('public/og.jpg'));
await sharp(file('public/favicon.svg'), { density: 200 }).resize(180, 180).png().toFile(file('public/apple-touch-icon.png'));
