import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const levelsSrc = fs.readFileSync(path.join(root, 'js/levels.js'), 'utf8');
const gameSrc = fs.readFileSync(path.join(root, 'js/game.js'), 'utf8');

const LEVELS = Function(levelsSrc.replace(/^const LEVELS/, 'var LEVELS') + '; return LEVELS;')();
const CROPS = Function(
  gameSrc.match(/const CROPS=\[[\s\S]*?\];/)[0].replace(/^const CROPS/, 'var CROPS') + '; return CROPS;'
)();

const configErrors = [];
LEVELS.forEach((lv, i) => {
  const total = lv.r * lv.c;
  if (total % 3 !== 0) configErrors.push(`${lv.id} board ${lv.r}x${lv.c}=${total}`);
  if (lv.types > CROPS.length) configErrors.push(`${lv.id} types ${lv.types}>${CROPS.length}`);
  ((lv.objective && lv.objective.bonus) || []).forEach((b) => {
    if (b.type === 'match_crop' && b.crop) {
      const idx = CROPS.findIndex((c) => c.id === b.crop);
      if (idx < 0) configErrors.push(`${lv.id} unknown ${b.crop}`);
      else if (idx >= lv.types) configErrors.push(`${lv.id} crop ${b.crop} not in first ${lv.types}`);
    }
  });
});

function genDeck(lv) {
  const typeCount = Math.min(lv.types, CROPS.length);
  const activeCrops = CROPS.slice(0, typeCount);
  const total = lv.r * lv.c;
  const counts = new Array(typeCount).fill(0);
  const base = Math.floor(total / typeCount / 3) * 3;
  for (let i = 0; i < typeCount; i++) counts[i] = base;
  let remain = total - base * typeCount;
  const cropNeed = {};
  ((lv.objective && lv.objective.bonus) || []).forEach((b) => {
    if (b.type === 'match_crop' && b.crop) {
      const idx = activeCrops.findIndex((c) => c.id === b.crop);
      if (idx >= 0) cropNeed[idx] = Math.max(cropNeed[idx] || 0, (b.min || 1) * 3);
    }
  });
  Object.keys(cropNeed).forEach((k) => {
    const idx = +k;
    const need = cropNeed[idx];
    while (counts[idx] < need && remain >= 3) {
      counts[idx] += 3;
      remain -= 3;
    }
    while (counts[idx] < need) {
      let donor = -1,
        donorCnt = -1;
      for (let i = 0; i < typeCount; i++) {
        if (i === idx) continue;
        if (counts[i] >= 6 && counts[i] > donorCnt) {
          donor = i;
          donorCnt = counts[i];
        }
      }
      if (donor < 0) break;
      counts[donor] -= 3;
      counts[idx] += 3;
    }
  });
  while (remain >= 3) {
    counts[Math.floor(Math.random() * typeCount)] += 3;
    remain -= 3;
  }
  let deck = [];
  activeCrops.forEach((crop, i) => {
    const n = counts[i] - (counts[i] % 3);
    for (let k = 0; k < n; k++) deck.push(crop.id);
  });
  while (deck.length + 3 <= total) {
    const crop = activeCrops[Math.floor(Math.random() * activeCrops.length)];
    deck.push(crop.id, crop.id, crop.id);
  }
  if (deck.length > total) deck = deck.slice(0, total - (total % 3));
  return { deck, total, counts, cropNeed };
}

function tallyBad(types) {
  const tally = {};
  types.forEach((t) => {
    tally[t] = (tally[t] || 0) + 1;
  });
  return Object.keys(tally).filter((k) => tally[k] % 3 !== 0).map((k) => `${k}:${tally[k]}`);
}

function simBoard(lv) {
  const rows = lv.r,
    cols = lv.c;
  const { deck } = genDeck(lv);
  const cards = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cards.push({
        type: deck[idx],
        row: r,
        col: c,
        matched: false,
        special: null,
        altType: null,
        growIn: 0,
        flipPairId: null,
        index: idx,
      });
      idx++;
    }
  }
  const neighbors = (card) => {
    const dirs = [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
    ];
    const list = [];
    dirs.forEach(([dr, dc]) => {
      const nr = card.row + dr,
        nc = card.col + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) list.push(cards[nr * cols + nc]);
    });
    return list;
  };
  const canPlaceBlocker = (card) =>
    neighbors(card).some((n) => {
      if (!n || n.matched) return false;
      if (n.special === 'locked' || n.special === 'pest') return false;
      if (n.special === 'seed' && n.growIn > 0) return false;
      return true;
    });
  const pick = (type) => {
    const avail = cards.filter((c) => !c.matched && c.special === null);
    if (!avail.length) return null;
    if (type === 'locked' || type === 'pest') {
      const good = avail.filter(canPlaceBlocker);
      return good.length ? good[Math.floor(Math.random() * good.length)] : null;
    }
    return avail[Math.floor(Math.random() * avail.length)];
  };
  const sc = lv.specialCards || {};
  ['rainbow', 'frozen', 'ghost', 'timer', 'seed', 'chain', 'locked', 'pest'].forEach((type) => {
    for (let i = 0; i < (sc[type] || 0); i++) {
      const c = pick(type);
      if (!c) break;
      c.special = type;
      if (type === 'seed') c.growIn = 3;
    }
  });
  let n = (sc.flip || 0) - ((sc.flip || 0) % 2);
  let pairSeq = 0;
  while (n >= 2) {
    const avail = cards.filter((c) => !c.matched && c.special === null);
    if (avail.length < 2) break;
    const c1 = avail[Math.floor(Math.random() * avail.length)];
    const candidates = avail.filter((c) => c.index !== c1.index && c.type !== c1.type);
    if (!candidates.length) break;
    const c2 = candidates[Math.floor(Math.random() * candidates.length)];
    const pairId = 'fp' + pairSeq++;
    c1.special = 'flip';
    c1.altType = c2.type;
    c1.flipPairId = pairId;
    c2.special = 'flip';
    c2.altType = c1.type;
    c2.flipPairId = pairId;
    n -= 2;
  }

  const bad0 = tallyBad(cards.filter((c) => !c.matched).map((c) => c.type));

  // paired flip preserves multiset of {type} iff each swap exchanges A<->B on both cards
  let flipBreak = false;
  const flips = cards.filter((c) => c.special === 'flip');
  const seen = new Set();
  for (const c1 of flips) {
    if (seen.has(c1.index)) continue;
    const partner = cards.find((c) => c.flipPairId === c1.flipPairId && c.index !== c1.index);
    if (!partner) continue;
    seen.add(c1.index);
    seen.add(partner.index);
    const tmp = c1.type;
    c1.type = c1.altType;
    c1.altType = tmp;
    const tmp2 = partner.type;
    partner.type = partner.altType;
    partner.altType = tmp2;
    const bad = tallyBad(cards.filter((c) => !c.matched).map((c) => c.type));
    if (bad.length) flipBreak = true;
    // flip back
    const t = c1.type;
    c1.type = c1.altType;
    c1.altType = t;
    const t2 = partner.type;
    partner.type = partner.altType;
    partner.altType = t2;
  }

  const clickable = cards.filter((c) => {
    if (c.matched) return false;
    if (c.special === 'locked' || c.special === 'pest') return false;
    if (c.special === 'seed' && c.growIn > 0) return false;
    return true;
  }).length;

  return { deckLen: deck.length, total: rows * cols, bad0, flipBreak, clickable };
}

const TRIES = 250;
const genFails = [];
const stats = { typeBreak: 0, flipBreak: 0, softlockStart: 0, lenMismatch: 0, cropNeedMiss: 0 };

LEVELS.forEach((lv) => {
  for (let t = 0; t < TRIES; t++) {
    const { deck, total } = genDeck(lv);
    if (deck.length !== total) {
      stats.lenMismatch++;
      genFails.push(`${lv.id} len ${deck.length}!=${total}`);
    }
    const bad = tallyBad(deck);
    if (bad.length) {
      stats.typeBreak++;
      genFails.push(`${lv.id} ${bad.join(',')}`);
    }
    ((lv.objective && lv.objective.bonus) || []).forEach((b) => {
      if (b.type === 'match_crop' && b.crop) {
        const need = (b.min || 1) * 3;
        const have = deck.filter((x) => x === b.crop).length;
        if (have < need) {
          stats.cropNeedMiss++;
          genFails.push(`${lv.id} need ${b.crop} ${have}<${need}`);
        }
      }
    });
    const r = simBoard(lv);
    if (r.bad0.length) stats.typeBreak++;
    if (r.flipBreak) stats.flipBreak++;
    if (r.clickable === 0) stats.softlockStart++;
  }
});

console.log(
  JSON.stringify(
    {
      levels: LEVELS.length,
      crops: CROPS.length,
      configErrors,
      uniqueGenFails: [...new Set(genFails)].slice(0, 20),
      stats,
      ok:
        configErrors.length === 0 &&
        stats.typeBreak === 0 &&
        stats.flipBreak === 0 &&
        stats.lenMismatch === 0 &&
        stats.cropNeedMiss === 0,
    },
    null,
    2
  )
);
