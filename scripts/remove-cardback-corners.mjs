import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const vag = path.resolve(__dirname, '../img/vag');

async function process(src, out) {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const buf = Buffer.from(data);

  const get = (x, y) => {
    x = Math.max(0, Math.min(w - 1, Math.round(x)));
    y = Math.max(0, Math.min(h - 1, Math.round(y)));
    const i = (y * w + x) * 4;
    return [buf[i], buf[i + 1], buf[i + 2], buf[i + 3]];
  };
  const set = (x, y, c) => {
    const i = (y * w + x) * 4;
    buf[i] = c[0];
    buf[i + 1] = c[1];
    buf[i + 2] = c[2];
    buf[i + 3] = c[3];
  };

  function findCircles() {
    const regions = [
      [0, 0, 70, 70],
      [w - 70, 0, w, 70],
      [0, h - 70, 70, h],
      [w - 70, h - 70, w, h],
    ];
    const circles = [];
    for (const [x0, y0, x1, y1] of regions) {
      let count = 0, sx = 0, sy = 0, minx = 1e9, miny = 1e9, maxx = 0, maxy = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const [r, g, b, a] = get(x, y);
          if (a < 200) continue;
          if (r > 215 && g > 215 && b > 205) {
            count++;
            sx += x;
            sy += y;
            minx = Math.min(minx, x);
            miny = Math.min(miny, y);
            maxx = Math.max(maxx, x);
            maxy = Math.max(maxy, y);
          }
        }
      }
      if (count < 25) continue;
      const cx = sx / count;
      const cy = sy / count;
      const r = Math.max(maxx - minx, maxy - miny) / 2 + 1;
      if (r > 8 && r < 30) circles.push({ cx, cy, r });
    }
    return circles;
  }

  const found = findCircles();
  const targets = (
    found.length === 4
      ? found
      : [
          { cx: 27.5, cy: 27.7, r: 16 },
          { cx: 227.6, cy: 27.7, r: 16 },
          { cx: 27.5, cy: 227.9, r: 16 },
          { cx: 227.6, cy: 227.7, r: 16 },
        ]
  ).map((c) => ({ ...c, r: c.r + 4 }));

  for (const { cx, cy, r } of targets) {
    const tox = w / 2 - cx;
    const toy = h / 2 - cy;
    const len = Math.hypot(tox, toy) || 1;
    const ox = (tox / len) * 32;
    const oy = (toy / len) * 32;
    const R = Math.ceil(r + 2);
    for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) {
      for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) {
        if (x < 0 || y < 0 || x >= w || y >= h) continue;
        const cur = get(x, y);
        if (cur[3] < 8) continue;
        const dist = Math.hypot(x - cx, y - cy);
        if (dist > r + 1.5) continue;
        const t = dist <= r - 0.5 ? 1 : Math.max(0, (r + 1.5 - dist) / 2);
        let sc = get(x + ox, y + oy);
        if (sc[3] < 200 || (sc[0] > 215 && sc[1] > 215 && sc[2] > 205)) {
          sc = get(cx + (tox / len) * 48, cy + (toy / len) * 48);
        }
        if (sc[3] < 200) {
          let sr = 0, sg = 0, sb = 0, n = 0;
          for (let k = 0; k < 24; k++) {
            const ang = (k / 24) * Math.PI * 2;
            const c2 = get(cx + Math.cos(ang) * (r + 8), cy + Math.sin(ang) * (r + 8));
            if (c2[3] > 200 && !(c2[0] > 215 && c2[1] > 215 && c2[2] > 205)) {
              sr += c2[0];
              sg += c2[1];
              sb += c2[2];
              n++;
            }
          }
          if (n) sc = [sr / n, sg / n, sb / n, 255];
        }
        set(x, y, [
          Math.round(cur[0] * (1 - t) + sc[0] * t),
          Math.round(cur[1] * (1 - t) + sc[1] * t),
          Math.round(cur[2] * (1 - t) + sc[2] * t),
          255,
        ]);
      }
    }
  }

  let inset = 14;
  const midY = (h / 2) | 0;
  for (let x = 8; x < 40; x++) {
    const c = get(x, midY);
    if (c[3] > 200) {
      const avg = (c[0] + c[1] + c[2]) / 3;
      const n = get(x + 3, midY);
      const navg = (n[0] + n[1] + n[2]) / 3;
      if (avg > navg + 10 && avg > 150) {
        inset = x;
        break;
      }
    }
  }
  let br = 0, bg = 0, bb = 0, bn = 0;
  for (let y = 50; y < h - 50; y += 2) {
    const c = get(inset, y);
    if (c[3] > 200 && (c[0] + c[1] + c[2]) / 3 > 140) {
      br += c[0];
      bg += c[1];
      bb += c[2];
      bn++;
    }
  }
  const bcol = bn ? [br / bn, bg / bn, bb / bn, 255] : [210, 210, 200, 255];
  const x0 = inset, y0 = inset, x1 = w - 1 - inset, y1 = h - 1 - inset, rad = 11;

  // Redraw full clean inner border
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (get(x, y)[3] < 200) continue;
      let hit = false;
      const inCorner = (x < x0 + rad || x > x1 - rad) && (y < y0 + rad || y > y1 - rad);
      if (inCorner) {
        const acx = x < w / 2 ? x0 + rad : x1 - rad;
        const acy = y < h / 2 ? y0 + rad : y1 - rad;
        if (Math.abs(Math.hypot(x - acx, y - acy) - rad) <= 1.05) hit = true;
      } else if (
        ((Math.abs(y - y0) <= 0.9 || Math.abs(y - y1) <= 0.9) && x >= x0 + rad && x <= x1 - rad) ||
        ((Math.abs(x - x0) <= 0.9 || Math.abs(x - x1) <= 0.9) && y >= y0 + rad && y <= y1 - rad)
      ) {
        hit = true;
      }
      if (hit) set(x, y, bcol);
    }
  }

  await sharp(buf, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 90, alphaQuality: 100 })
    .toFile(out);

  return {
    circles: targets.map((c) => ({ cx: +c.cx.toFixed(1), cy: +c.cy.toFixed(1), r: +c.r.toFixed(1) })),
    inset,
  };
}

for (const s of ['spring', 'summer', 'autumn', 'winter']) {
  const bak = path.join(vag, `cardback_${s}.bak.webp`);
  const out = path.join(vag, `cardback_${s}.webp`);
  const preview = path.join(vag, `_preview_cardback_${s}.png`);
  if (!fs.existsSync(bak)) throw new Error('missing bak ' + s);
  const info = await process(bak, out);
  await sharp(out).png().toFile(preview);
  const { data, info: im } = await sharp(out).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let bright = 0;
  for (let y = 0; y < 50; y++) {
    for (let x = 0; x < 50; x++) {
      const i = (y * im.width + x) * 4;
      if (data[i + 3] > 200 && data[i] > 215 && data[i + 1] > 215 && data[i + 2] > 205) bright++;
    }
  }
  console.log(s, JSON.stringify(info), 'TL-bright', bright, 'cornerA', data[3]);
}
