/**
 * Generate farm-themed season cardbacks as WebP.
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../img/vag');

function card(bg, pattern, center, corners) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs><clipPath id="r"><rect width="512" height="512" rx="48"/></clipPath></defs>
  <g clip-path="url(#r)">
    <rect width="512" height="512" fill="${bg}"/>
    ${pattern}
    <rect x="28" y="28" width="456" height="456" rx="36" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="6"/>
    <circle cx="256" cy="256" r="118" fill="rgba(255,255,255,.22)"/>
    <circle cx="256" cy="256" r="102" fill="rgba(0,0,0,.08)"/>
    <circle cx="256" cy="256" r="96" fill="rgba(255,255,255,.92)"/>
    ${center}
    ${corners}
  </g>
</svg>`;
}

function cornerIcons(inner) {
  return [[56, 56], [456, 56], [56, 456], [456, 456]]
    .map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="34" fill="rgba(255,255,255,.85)"/>${inner}</g>`)
    .join('');
}

const spring = card(
  '#7CB342',
  Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 58} 0 V512" stroke="rgba(46,125,50,.18)" stroke-width="10"/>`).join('') +
    Array.from({ length: 42 }, (_, i) => {
      const c = i % 7, r = Math.floor(i / 7);
      return `<ellipse cx="${55 + c * 70}" cy="${70 + r * 75}" rx="10" ry="16" fill="rgba(255,255,255,.12)"/>`;
    }).join(''),
  `<g transform="translate(256 268)">
    <ellipse cx="0" cy="38" rx="48" ry="14" fill="#8D6E63"/>
    <rect x="-42" y="8" width="84" height="28" rx="6" fill="#A1887F"/>
    <path d="M-18 8 C-18 -20,-6 -48,0 -58 C6 -48,18 -20,18 8Z" fill="#8BC34A"/>
    <path d="M-8 8 C-10 -10,-2 -30,4 -38 C8 -28,12 -10,10 8Z" fill="#AED581"/>
    <circle cx="-22" cy="-8" r="7" fill="#FF7043"/>
    <circle cx="20" cy="-2" r="6" fill="#FFA726"/>
    <circle cx="2" cy="10" r="5" fill="#EF5350"/>
  </g>`,
  cornerIcons(`<path d="M0 10 C0 -8,8 -22,0 -28 C-8 -22,0 -8,0 10Z" fill="#8BC34A"/><circle cx="0" cy="12" r="6" fill="#FF7043"/>`)
);

const summer = card(
  '#26A69A',
  Array.from({ length: 9 }, (_, i) => `<path d="M0 ${40 + i * 55} H512" stroke="rgba(0,77,64,.15)" stroke-width="14"/>`).join(''),
  `<g transform="translate(256 250)">
    <circle cx="0" cy="-58" r="28" fill="#FFD54F"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 -86 L6 -62 L-6 -62Z" fill="#FFCA28" transform="rotate(${a})"/>`).join('')}
    <rect x="-6" y="-20" width="12" height="70" rx="4" fill="#7CB342"/>
    <ellipse cx="-22" cy="10" rx="18" ry="10" fill="#FF7043" transform="rotate(-25 -22 10)"/>
    <ellipse cx="24" cy="18" rx="16" ry="9" fill="#EF5350" transform="rotate(28 24 18)"/>
    <ellipse cx="0" cy="42" rx="20" ry="11" fill="#FFA726"/>
    <path d="M-30 -5 Q-40 20 -18 35" fill="none" stroke="#558B2F" stroke-width="4"/>
    <path d="M28 0 Q42 22 14 38" fill="none" stroke="#558B2F" stroke-width="4"/>
  </g>`,
  cornerIcons(`<rect x="-4" y="-6" width="8" height="28" rx="3" fill="#7CB342"/><ellipse cx="0" cy="-14" rx="12" ry="8" fill="#FFD54F"/>${[0, 60, 120, 180, 240, 300].map((a) => `<path d="M0 -26 L3 -16 L-3 -16Z" fill="#FFCA28" transform="rotate(${a})"/>`).join('')}`)
);

const autumn = card(
  '#EF6C00',
  Array.from({ length: 40 }, (_, i) => {
    const x = 20 + (i % 8) * 62, y = 30 + Math.floor(i / 8) * 95;
    return `<path d="M${x} ${y} l6 28 l-6 28" fill="none" stroke="rgba(255,236,179,.22)" stroke-width="5"/>`;
  }).join(''),
  `<g transform="translate(256 256)">
    <rect x="-55" y="10" width="110" height="55" rx="8" fill="#8D6E63"/>
    <rect x="-50" y="16" width="100" height="18" rx="4" fill="#A1887F"/>
    <ellipse cx="-22" cy="-8" rx="26" ry="22" fill="#FF8F00"/>
    <path d="M-22 -30 C-10 -48,10 -48,18 -28" fill="none" stroke="#7CB342" stroke-width="4"/>
    <ellipse cx="28" cy="0" rx="18" ry="14" fill="#FFB300"/>
    <ellipse cx="8" cy="18" rx="14" ry="10" fill="#FF6F00"/>
    <path d="M40 -40 l4 22 l-4 22" fill="none" stroke="#FFD54F" stroke-width="5"/>
    <path d="M52 -36 l4 20 l-4 20" fill="none" stroke="#FFE082" stroke-width="4"/>
  </g>`,
  cornerIcons(`<ellipse cx="0" cy="4" rx="16" ry="13" fill="#FF8F00"/><path d="M0 -12 C6 -22,14 -18,10 -8" fill="none" stroke="#8BC34A" stroke-width="3"/>`)
);

const winter = card(
  '#607D8B',
  Array.from({ length: 24 }, (_, i) => {
    const x = 40 + (i * 73) % 460, y = 50 + (i * 97) % 420, r = 3 + (i % 3);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,${0.15 + (i % 4) * 0.05})"/>`;
  }).join(''),
  `<g transform="translate(256 256)">
    <rect x="-70" y="-35" width="140" height="90" rx="10" fill="#B0BEC5"/>
    <rect x="-60" y="-25" width="120" height="55" rx="6" fill="#E3F2FD"/>
    <path d="M-78 -20 L0 -70 L78 -20" fill="#90A4AE"/>
    <rect x="-8" y="20" width="16" height="35" fill="#78909C"/>
    <ellipse cx="-28" cy="5" rx="10" ry="8" fill="#FF7043"/>
    <ellipse cx="0" cy="8" rx="9" ry="7" fill="#FFA726"/>
    <ellipse cx="28" cy="4" rx="10" ry="8" fill="#66BB6A"/>
    <rect x="-55" y="45" width="110" height="12" rx="3" fill="#ECEFF1"/>
  </g>`,
  cornerIcons(`<rect x="-14" y="-6" width="28" height="20" rx="3" fill="#B0BEC5"/><path d="M-16 -4 L0 -16 L16 -4" fill="#90A4AE"/><rect x="-4" y="4" width="8" height="10" fill="#78909C"/>`)
);

const skins = { spring, summer, autumn, winter };
for (const [id, svg] of Object.entries(skins)) {
  const out = path.join(outDir, `cardback_${id}.webp`);
  await sharp(Buffer.from(svg)).resize(256, 256).webp({ quality: 82, effort: 6 }).toFile(out);
  console.log(path.basename(out), (fs.statSync(out).size / 1024).toFixed(1) + 'KB');
}
