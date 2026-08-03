/**
 * Farm-themed portrait cardbacks — soft illustrated look, no mirror disc.
 */
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../img/vag');
const W = 320;
const H = 400;

const themes = {
  spring: {
    sky: ['#8BC34A', '#689F38'],
    ground: ['#558B2F', '#33691E'],
    deep: '#1B5E20',
    line: '#C5E1A5',
    accent: '#F9A825',
  },
  summer: {
    sky: ['#26C6DA', '#00897B'],
    ground: ['#00796B', '#004D40'],
    deep: '#003D33',
    line: '#80CBC4',
    accent: '#FFCA28',
  },
  autumn: {
    sky: ['#FF9800', '#F57C00'],
    ground: ['#EF6C00', '#D84315'],
    deep: '#BF360C',
    line: '#FFCC80',
    accent: '#FFE082',
  },
  winter: {
    sky: ['#607D8B', '#455A64'],
    ground: ['#37474F', '#263238'],
    deep: '#1C252B',
    line: '#90A4AE',
    accent: '#CFD8DC',
  },
};

function softHills(t) {
  return `
    <path d="M0 210 Q80 170 160 200 T320 190 L320 400 L0 400Z" fill="${t.ground[0]}" opacity=".95"/>
    <path d="M0 255 Q100 215 200 245 T320 235 L320 400 L0 400Z" fill="${t.ground[1]}" opacity=".98"/>
    <path d="M0 310 Q120 280 220 305 T320 295 L320 400 L0 400Z" fill="${t.deep}" opacity=".7"/>
  `;
}

function sprouts(count, color) {
  let g = '';
  for (let i = 0; i < count; i++) {
    const x = 28 + (i * 37) % 270;
    const y = 300 + ((i * 53) % 70);
    const s = 0.7 + (i % 3) * 0.15;
    g += `<g transform="translate(${x} ${y}) scale(${s})" opacity=".55">
      <path d="M0 0 C1 -10 0 -18 0 -26" stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M0 -8 C-10 -14 -12 -24 -3 -28 C-1 -20 1 -12 0 -8Z" fill="${color}"/>
      <path d="M0 -8 C10 -12 12 -22 4 -28 C2 -20 1 -12 0 -8Z" fill="${color}" opacity=".8"/>
    </g>`;
  }
  return g;
}

function wheat(count, color) {
  let g = '';
  for (let i = 0; i < count; i++) {
    const x = 30 + (i * 41) % 260;
    const y = 280 + ((i * 47) % 90);
    const lean = ((i % 5) - 2) * 4;
    g += `<g transform="translate(${x} ${y}) rotate(${lean})" opacity=".5">
      <line x1="0" y1="0" x2="0" y2="-36" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="0" cy="-40" rx="5" ry="10" fill="${color}"/>
      <ellipse cx="-5" cy="-34" rx="3.5" ry="7" fill="${color}" opacity=".85"/>
      <ellipse cx="5" cy="-34" rx="3.5" ry="7" fill="${color}" opacity=".85"/>
    </g>`;
  }
  return g;
}

function corn(count, stalk, leaf) {
  let g = '';
  for (let i = 0; i < count; i++) {
    const x = 36 + (i * 45) % 250;
    const y = 270 + ((i * 39) % 95);
    g += `<g transform="translate(${x} ${y})" opacity=".45">
      <line x1="0" y1="10" x2="0" y2="-40" stroke="${stalk}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M0 -10 Q-18 -18 -22 -6" stroke="${leaf}" stroke-width="2" fill="none"/>
      <path d="M0 -20 Q18 -28 22 -14" stroke="${leaf}" stroke-width="2" fill="none"/>
      <ellipse cx="0" cy="-44" rx="6" ry="11" fill="${leaf}"/>
    </g>`;
  }
  return g;
}

function snow(count) {
  let g = '';
  for (let i = 0; i < count; i++) {
    const x = 20 + (i * 29) % 280;
    const y = 40 + ((i * 47) % 300);
    const r = 1.2 + (i % 3);
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.22 + (i % 3) * 0.1}"/>`;
  }
  return g;
}

function clouds() {
  return `
    <g fill="#fff" opacity=".14">
      <ellipse cx="70" cy="70" rx="28" ry="14"/>
      <ellipse cx="92" cy="66" rx="18" ry="12"/>
      <ellipse cx="230" cy="90" rx="32" ry="14"/>
      <ellipse cx="255" cy="86" rx="16" ry="10"/>
    </g>`;
}

function sun(cx, cy, color) {
  return `<g transform="translate(${cx} ${cy})" opacity=".75">
    <circle r="18" fill="${color}"/>
    <g stroke="${color}" stroke-width="3" stroke-linecap="round">
      <line x1="0" y1="-32" x2="0" y2="-26"/><line x1="0" y1="26" x2="0" y2="32"/>
      <line x1="-32" y1="0" x2="-26" y2="0"/><line x1="26" y1="0" x2="32" y2="0"/>
      <line x1="-22" y1="-22" x2="-18" y2="-18"/><line x1="18" y1="18" x2="22" y2="22"/>
      <line x1="22" y1="-22" x2="18" y2="-18"/><line x1="-18" y1="18" x2="-22" y2="22"/>
    </g>
  </g>`;
}

function seasonDecor(id, t) {
  if (id === 'spring') return clouds() + softHills(t) + sprouts(14, '#DCEDC8') + sun(250, 72, t.accent);
  if (id === 'summer') return clouds() + softHills(t) + corn(10, t.deep, '#A5D6A7') + sun(255, 64, t.accent);
  if (id === 'autumn') return softHills(t) + wheat(12, '#FFE082') + sun(60, 70, t.accent);
  return softHills(t) + snow(28) + `<g opacity=".25">${sprouts(6, '#ECEFF1')}</g>`;
}

function buildSvg(id, t) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${t.sky[0]}"/>
      <stop offset="42%" stop-color="${t.sky[1]}"/>
      <stop offset="100%" stop-color="${t.ground[0]}"/>
    </linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity=".08"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity=".14"/>
    </linearGradient>
    <clipPath id="card">
      <rect width="${W}" height="${H}" rx="28"/>
    </clipPath>
  </defs>

  <g clip-path="url(#card)">
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    ${seasonDecor(id, t)}
    <rect width="${W}" height="${H}" fill="url(#sheen)"/>
  </g>

  <!-- frame -->
  <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="22"
        fill="none" stroke="${t.line}" stroke-width="4" opacity=".85"/>
  <rect x="18" y="18" width="${W - 36}" height="${H - 36}" rx="18"
        fill="none" stroke="${t.accent}" stroke-width="1.5" opacity=".55"/>

  <!-- tiny corner farm marks (not circles) -->
  <g fill="${t.line}" opacity=".65">
    <circle cx="36" cy="36" r="3"/>
    <circle cx="${W - 36}" cy="36" r="3"/>
    <circle cx="36" cy="${H - 36}" r="3"/>
    <circle cx="${W - 36}" cy="${H - 36}" r="3"/>
  </g>
</svg>`;
}

async function main() {
  for (const [id, theme] of Object.entries(themes)) {
    const svg = Buffer.from(buildSvg(id, theme));
    const out = path.join(outDir, `cardback_${id}.webp`);
    await sharp(svg).webp({ quality: 90, alphaQuality: 100 }).toFile(out);
    console.log(id, `${(fs.statSync(out).size / 1024).toFixed(1)}KB`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
