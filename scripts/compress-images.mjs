/**
 * Resize + convert card/crop PNGs to WebP for faster deploy loads.
 * Cards render at ~30–72px; 256px covers 3x retina.
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const vagDir = path.join(root, 'img', 'vag');
const outDir = path.join(root, 'img', 'vag');
const SIZE = 256;
const WEBP_QUALITY = 78;

const crops = {
  carrot: 'crop_胡萝卜_1024_1784539792.png',
  tomato: 'crop_番茄_1024_1784539837.png',
  corn: 'crop_玉米_1024_1784539847.png',
  onion: 'crop_洋葱_1024_1784539858.png',
  pepper: 'crop_辣椒_1024_1784539869.png',
  pumpkin: 'crop_南瓜_1024_1784539892.png',
  potato: 'crop_土豆_1024_1784539902.png',
  strawberry: 'crop_草莓_1024_1784539913.png',
  eggplant: 'crop_茄子_1024_1784539924.png',
  watermelon: 'crop_西瓜_1024_1784539945.png',
  cabbage: 'crop_白菜_1024_1784539957.png',
  grape: 'crop_葡萄_1024_1784539968.png',
};

const cardbacks = {
  spring: 'cardback_春_1024_v2_1784540748.png',
  summer: 'cardback_夏_1024_v2_1784540760.png',
  autumn: 'cardback_秋_1024_v2_1784540771.png',
  winter: 'cardback_冬_1024_v2_1784540793.png',
};

function fmt(n) {
  return (n / 1024).toFixed(1) + ' KB';
}

async function convert(srcName, outName) {
  const src = path.join(vagDir, srcName);
  const dest = path.join(outDir, outName);
  if (!fs.existsSync(src)) throw new Error('missing: ' + src);
  const before = fs.statSync(src).size;
  await sharp(src)
    .resize(SIZE, SIZE, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 6 })
    .toFile(dest);
  const after = fs.statSync(dest).size;
  console.log(`${outName}: ${fmt(before)} -> ${fmt(after)} (${((1 - after / before) * 100).toFixed(1)}% smaller)`);
  return { before, after };
}

let totalBefore = 0;
let totalAfter = 0;

for (const [id, file] of Object.entries(crops)) {
  const r = await convert(file, `crop_${id}.webp`);
  totalBefore += r.before;
  totalAfter += r.after;
}
for (const [id, file] of Object.entries(cardbacks)) {
  const r = await convert(file, `cardback_${id}.webp`);
  totalBefore += r.before;
  totalAfter += r.after;
}

console.log('---');
console.log(`Total: ${fmt(totalBefore)} -> ${fmt(totalAfter)} (${((1 - totalAfter / totalBefore) * 100).toFixed(1)}% smaller)`);
