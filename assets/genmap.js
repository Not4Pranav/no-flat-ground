// Generated second course: Castelletto (Genova urban downhill).
// Route follows the real Genova Cerro Abajo storyline: Righi terrace start,
// Mura Nuove, Spianata Castelletto, Corso Carbonara, Vico dell'Incarnazione
// and the Largo della Zecca finish. Physics stations of the engine are kept;
// every jump, stair set and banked turn gets a real structure around it.

export const CASTELLETTO = {
  id: 'castelletto',
  label: 'Castelletto',
  splits: ['Mura Nuove', 'Spianata Castelletto', "Vico dell'Incarnazione"]
};

// Castelletto-only CC0 skin (Poly Haven sources prepared by
// tools/build-castelletto-assets.sh). Centro keeps its original assets.
export const CASTELLETTO_SKIN = {
  pano: 'gen/sky-castelletto.webp',
  goldenPano: 'gen/sky-castelletto-golden.webp',
  tex: {
    1: ['gen/tex/stone.webp', 'gen/tex/stone-n.webp', 'gen/tex/stone-orm.webp', 'gen/tex/stone-h.webp'],
    2: ['gen/tex/plaster.webp', 'gen/tex/plaster-n.webp', 'gen/tex/plaster-ormh.webp'],
    5: ['gen/tex/wood.webp', 'gen/tex/wood-n.webp', 'gen/tex/wood-orm.webp', 'gen/tex/wood-h.webp'],
    14: ['gen/tex/road.webp', 'gen/tex/road-n.webp', 'gen/tex/road-ormh.webp'],
    15: ['gen/tex/roof.webp', 'gen/tex/roof-n.webp', 'gen/tex/roof-ormh.webp'],
    16: ['gen/tex/cobble.webp', 'gen/tex/cobble-n.webp', 'gen/tex/cobble-orm.webp', 'gen/tex/cobble-h.webp']
  },
  worn: {
    14: ['gen/tex/road-aged.webp', 'gen/tex/road-aged-n.webp', 'gen/tex/road-aged-ormh.webp'],
    15: ['gen/tex/roof-aged.webp', 'gen/tex/roof-aged-n.webp', 'gen/tex/roof-aged-ormh.webp']
  }
};

const ROWS_PER_M = 4;
const STEP = 0.25;
const BLOCK_MAX = 20;

export const COURSE = {
  id: 'castelletto',
  length: 500,
  drop: 72,
  finishLine: 438,
  runoutEnd: 500,
  splits: [
    { s: 88, name: 'Mura Nuove' },
    { s: 196, name: 'Spianata Castelletto' },
    { s: 330, name: "Vico dell'Incarnazione" }
  ],
  startDeck: [5.2, 24],
  startRamp: [8, 20],
  bends: [
    [64, 80, 1.05], [82, 96, -1.0], [96, 108, 0.95],
    [138, 154, -0.75], [154, 168, 0.35],
    [188, 206, 0.55], [208, 226, -0.55],
    [280, 296, -0.95],
    [348, 376, 2.05],
    [380, 390, -0.65], [390, 400, 0.65]
  ],
  banks: [
    [0, 6.4, 2, 1], [64, 80, 1, 0.9], [82, 96, 1, 0.86], [96, 108, 1, 0.84],
    [138, 154, 1, 0.82], [154, 168, 1, 0.78], [188, 206, 1, 0.82], [208, 226, 1, 0.8],
    [280, 296, 1, 0.88], [348, 376, 2, 0.95], [380, 390, 1, 0.86], [390, 400, 1, 0.86],
    [410, 438, 2, 1]
  ],
  stairs: [[30, 62, 0.215], [228, 250, 0.21], [292, 344, 0.25]],
  cobbles: [154, 226],
  bridge: [316, 328],
  wallride: [348, 376],
  piazza: [154, 226],
  jumps: [
    { id: 'j1', start: 112, lip: 118.5, landing: 125.5, end: 138, takeWidth: 0.84, receiveWidth: 1.62, speed: 16.05, designSpeed: 15.2, roll: true, deck: 1.1 },
    { id: 'j3', start: 170, lip: 174.5, landing: 179, end: 184, takeWidth: 1.0, receiveWidth: 1.25, speed: 13.5, designSpeed: 13.0, roll: true, deck: 0.55 },
    { id: 'j2', start: 252, lip: 260, landing: 268.5, end: 280, takeWidth: 1.37, receiveWidth: 1.45, speed: 13.45, designSpeed: 13.45, roll: true, deck: 1.4 },
    { id: 'jr', start: 22.2, lip: 24.6, landing: 27.2, end: 29.4, takeWidth: 1.05, receiveWidth: 1.28, speed: 10.8, designSpeed: 10.4, roll: true, deck: 0.42 }
  ],
  finishFeature: {
    start: 402, lip: 408, crest: 408.5, end: 426, halfWidth: 1.3,
    open: 0.82, openStart: 411, openEnd: 418,
    shift: -0.58, shiftStart: 411, shiftEnd: 418, deck: 0.62
  },
  assistBrakes: [
    [20, 10.4, 29.6], [29.6, 9.4, 34], [58, 11.1, 68], [64, 10.5, 80], [82, 10, 96], [98, 10.4, 121],
    [138, 10.5, 156], [156, 9.8, 176], [184, 9.8, 206], [208, 10, 226],
    [229, 11, 247], [252, 12, 266], [280, 11.8, 302], [302, 10.8, 318], [318, 10.3, 330],
    [332, 9.8, 350], [350, 10.4, 377], [380, 10, 402], [402, 10.2, 426], [426, 9.8, 438]
  ],
  heightNodes: [
    [0, 0], [8, -0.14], [20, -6.14], [30, -8.64], [62, -15.52], [112, -22.52],
    [138, -26.16], [154, -28.08], [226, -37.44], [250, -42.48], [280, -47.28],
    [292, -48.96], [344, -61.96], [348, -62.44], [376, -65.24], [402, -68.36],
    [426, -71.48], [438, -72], [500, -74.67]
  ]
};

const BENDS = COURSE.bends;
const RAMP_ZONES = COURSE.jumps.map(function (j) { return [j.start, j.end]; })
  .concat([[COURSE.finishFeature.start, COURSE.finishFeature.end]])
  .sort(function (a, b) { return a[0] - b[0]; });
const STAIR_ZONES = COURSE.stairs.map(function (s) { return [s[0], s[1]]; });
const COBBLE_ZONE = COURSE.cobbles;
const START_DECK = COURSE.startDeck;
const START_RAMP = COURSE.startRamp;
const PIAZZA = COURSE.piazza;
const BRIDGE = COURSE.bridge;
const WALLRIDE_S = COURSE.wallride;
const FINISH = COURSE.finishLine;
function jumpSpec(j) {
  return { start: j.start, lip: j.lip, landing: j.landing, end: j.end, take: j.takeWidth, recv: j.receiveWidth };
}
const J1 = jumpSpec(COURSE.jumps[0]);
const J3 = jumpSpec(COURSE.jumps[1]);
const J2 = jumpSpec(COURSE.jumps[2]);
const JR = jumpSpec(COURSE.jumps[3]);
const FJ = {
  start: COURSE.finishFeature.start, lip: COURSE.finishFeature.lip,
  crest: COURSE.finishFeature.crest, end: COURSE.finishFeature.end,
  half: COURSE.finishFeature.halfWidth, openA: COURSE.finishFeature.openStart, openB: COURSE.finishFeature.openEnd,
  shift: COURSE.finishFeature.shift
};
export const EXTRA_JUMPS = [Object.assign({ ramp: COURSE.jumps[1].deck }, COURSE.jumps[1])];
if (globalThis.NFG && globalThis.NFG.gen) {
  globalThis.NFG.genCourse = COURSE;
  globalThis.NFG.genJumps = EXTRA_JUMPS;
  globalThis.NFG.genNoSpec = RAMP_ZONES;
}

// Building rows skipped because a custom set piece owns that frontage.
const SKIPS = {
  '-1': [[-6, 62], [BRIDGE[0], BRIDGE[1]], [340, 382]],
  '1': [[-6, 26], [154, 224], [250, 291], [BRIDGE[0], BRIDGE[1]], [380, 400], [454, 496]]
};

const PALETTE = [
  [204, 154, 90], [184, 106, 72], [172, 84, 66], [216, 200, 166],
  [214, 186, 118], [200, 150, 132], [146, 160, 118], [162, 148, 126],
  [202, 130, 84], [174, 190, 158], [190, 144, 102], [214, 178, 130]
];
const ROOF_PALETTE = [
  [180, 96, 72], [166, 88, 66], [192, 112, 82], [158, 86, 70],
  [188, 118, 88], [118, 130, 146], [102, 114, 132]
];
const FAR_PALETTE = [[150, 140, 124], [142, 132, 118], [160, 150, 134], [132, 124, 112]];
const SHUTTERS = [[58, 78, 62], [82, 62, 44], [90, 98, 104], [116, 54, 44], [66, 84, 58]];
const STONE_GROUND = [[94, 90, 84], [106, 100, 92], [86, 82, 76], [116, 110, 98]];
const SPONSOR = [[218, 212, 198], [182, 50, 40], [220, 176, 64], [56, 84, 122], [228, 224, 214], [66, 108, 80]];
const TREE_KINDS = [0, 1, 2];
const TREE_CELLS = [0, 1, 4];

const LINE_STATIONS = [70, 82, 94, 106, 142, 148, 230, 242, 300, 310, 332, 410, 426, 444];
const BUNTING_STATIONS = [20, 78, 110, 124, 142, 150, 160, 178, 194, 210, 222, 236, 264, 296, 312, 330, 344, 350, 388, 404, 434, 444, 450, 457, 464, 472, 480, 488, 494];
const LIFE_BUNTING = [78, 194, 350, 457];
const LIFE_LAUNDRY = [70, 106, 142, 444];

function smoothstep(e0, e1, x) {
  if (e0 === e1) return x < e0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function env(s, a, b, c, d) {
  return smoothstep(a, b, s) * (1 - smoothstep(c, d, s));
}

// Modest corridor widening only: the Spianata square, jump landing aprons and
// the finish festival square. Everything else keeps the base corridor width.
function widenExtra(s) {
  let e = 0;
  e = Math.max(e, env(s, 148, 158, 216, 228) * 2.6);
  e = Math.max(e, env(s, 63, 66, 94, 99) * 0.16);
  e = Math.max(e, env(s, 126, 128, 138, 142) * 0.7);
  e = Math.max(e, env(s, 269, 271, 281, 286) * 0.7);
  e = Math.max(e, env(s, 346, 350, 374, 378) * 0.22);
  e = Math.max(e, env(s, 379, 382, 397, 400) * 0.12);
  e = Math.max(e, env(s, 442, 448, 494, 499) * 0.6);
  return e;
}

function widenWidth(s, base) {
  return base + widenExtra(s);
}

// Shared feature bounds: used by the physical corridor walls, the painted
// deck guides and the barriers so every visible edge is also the real limit.
function jumpSideHalf(s, edge, j, a0, a1) {
  if (s <= a0 || s >= a1) return Math.max(0.3, edge);
  const takeH = j.take + 0.10, recvH = j.recv + 0.12;
  if (s <= j.lip) {
    return Math.max(0.3, edge + (takeH - edge) * smoothstep(a0, j.lip - 0.2, s));
  }
  if (s <= j.landing) {
    return Math.max(0.3, takeH + (recvH - takeH) * smoothstep(j.lip, j.landing, s));
  }
  return Math.max(0.3, recvH + (edge - recvH) * smoothstep(j.landing, a1, s));
}
function finishShift(s) {
  return FJ.shift * smoothstep(FJ.openA, FJ.openB, s);
}
function finishHalf(s) {
  return FJ.half + 0.82 * smoothstep(FJ.openA, FJ.openB, s);
}
function finishSideHalf(s, edge, side, a0, a1) {
  if (s <= a0 || s >= a1) return Math.max(0.3, edge);
  if (s < FJ.start) {
    const t = smoothstep(a0, FJ.start, s);
    const hw = FJ.half + 0.10;
    return Math.max(0.3, edge + (hw - edge) * t);
  }
  if (s > FJ.end) {
    const t = smoothstep(FJ.end, a1, s);
    const hw = finishHalf(FJ.end) + 0.10, sh = finishShift(FJ.end);
    const L = hw - sh, R = hw + sh;
    return Math.max(0.3, side < 0 ? L + (edge - L) * t : R + (edge - R) * t);
  }
  const hw = finishHalf(s) + 0.10, sh = finishShift(s);
  return Math.max(0.3, side < 0 ? hw - sh : hw + sh);
}
function slalomSideHalf(s, edge, side) {
  let h = edge;
  if (side > 0) {
    if (s > 138.2 && s < 142.4) {
      const tgt = Math.min(edge, 0.62);
      h = Math.min(h, edge + (tgt - edge) * env(s, 138.5, 139.6, 140.9, 142.0));
    }
    if (s > 281 && s < 286.4) {
      const tgt = Math.min(edge, 0.98);
      h = Math.min(h, edge + (tgt - edge) * env(s, 281.4, 282.2, 284.8, 285.8));
    }
  } else {
    if (s > 142.4 && s < 147.6) {
      const tgt = Math.min(edge, 0.62);
      h = Math.min(h, edge + (tgt - edge) * env(s, 142.7, 143.8, 145.1, 146.4));
    }
    if (s > 286.6 && s < 291.4) {
      const tgt = Math.min(edge, 0.98);
      h = Math.min(h, edge + (tgt - edge) * env(s, 287.0, 287.8, 289.8, 290.8));
    }
  }
  return Math.max(0.5, h);
}
function deckHeightAt(s) {
  for (const j of COURSE.jumps) {
    if (s > j.start && s < j.lip) return j.deck * smoothstep(j.start, j.lip, s);
    if (s >= j.lip && s <= j.landing) return j.deck;
    if (s > j.landing && s < j.end) return j.deck * (1 - smoothstep(j.landing, j.end, s));
  }
  const f = COURSE.finishFeature;
  if (s > f.start && s < f.lip) {
    const t = (s - f.start) / (f.lip - f.start);
    return f.deck * t * t;
  }
  if (s >= f.lip && s < f.crest) {
    const t = (s - f.lip) / (f.crest - f.lip);
    return f.deck + 0.02 * t;
  }
  if (s >= f.crest && s < f.end) {
    const t = (s - f.crest) / (f.end - f.crest);
    return (f.deck + 0.02) * (1 - smoothstep(0, 1, t));
  }
  return 0;
}
function buildCourseProfile(n) {
  const nodes = COURSE.heightNodes;
  const k = nodes.length;
  const xs = nodes.map(function (p) { return p[0]; });
  const ys = nodes.map(function (p) { return p[1]; });
  const h = [], d = [];
  for (let i = 0; i < k - 1; i++) {
    h[i] = xs[i + 1] - xs[i];
    d[i] = (ys[i + 1] - ys[i]) / h[i];
  }
  const m = new Array(k).fill(0);
  m[0] = d[0];
  m[k - 1] = d[k - 2];
  for (let i = 1; i < k - 1; i++) {
    if (d[i - 1] * d[i] <= 0) { m[i] = 0; continue; }
    const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
    m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
  }
  function evalAt(s) {
    if (s <= xs[0]) return ys[0] + m[0] * (s - xs[0]);
    if (s >= xs[k - 1]) return ys[k - 1] + m[k - 1] * (s - xs[k - 1]);
    let lo = 0, hi = k - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] <= s) lo = mid; else hi = mid;
    }
    const t = (s - xs[lo]) / h[lo], t2 = t * t, t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
    return h00 * ys[lo] + h10 * h[lo] * m[lo] + h01 * ys[lo + 1] + h11 * h[lo] * m[lo + 1];
  }
  const y = new Float64Array(n), grade = new Float64Array(n);
  for (let i = 0; i < n; i++) y[i] = evalAt(i * STEP);
  for (let i = 0; i < n; i++) {
    const ia = Math.max(0, i - 1), ib = Math.min(n - 1, i + 1);
    grade[i] = Math.max(0, -(y[ib] - y[ia]) / ((ib - ia) * STEP));
  }
  return { y: y, grade: grade };
}

// ------------------------------------------------------------ crowd placement
function routeFrame(route, s) {
  const n = route.length;
  const f = Math.max(0, Math.min((n - 1) * 4, s * 4));
  const i = Math.min(n - 2, Math.floor(f));
  const t = f - i;
  const a = route[i], b = route[i + 1];
  let dh = b[3] - a[3];
  if (dh > Math.PI) dh -= 2 * Math.PI;
  if (dh < -Math.PI) dh += 2 * Math.PI;
  return {
    x: a[0] + (b[0] - a[0]) * t,
    z: a[1] + (b[1] - a[1]) * t,
    y: a[2] + (b[2] - a[2]) * t + a[5] + (b[5] - a[5]) * t,
    h: a[3] + dh * t
  };
}

function edgeAt(arr, s, side) {
  const n = arr.length;
  const f = Math.max(0, Math.min((n - 1) * 4, s * 4));
  const i = Math.min(n - 2, Math.floor(f));
  const t = f - i;
  const c = side < 0 ? 0 : 1;
  return arr[i][c] + (arr[i + 1][c] - arr[i][c]) * t;
}

function rectBlocked(rects, s, lat, margin) {
  for (let i = 0; i < rects.length; i++) {
    const r = rects[i];
    if (s >= r.s0 - margin && s <= r.s1 + margin && lat >= r.lat0 - margin && lat <= r.lat1 + margin) return true;
  }
  return false;
}

// Unique standing spots on the pedestrian aprons, clear of set pieces.
export function crowdSlots(route, walls, arch, rects) {
  const slots = [];
  const zones = [[1, 1.2, 24.6], [1, 156, 224.5], [1, 441.5, 496.5], [-1, 441.5, 496.5]];
  const stepS = 0.62, stepL = 0.62;
  for (const z of zones) {
    const side = z[0];
    for (let s = z[1]; s <= z[2] + 1e-6; s += stepS) {
      const ap = apronAt(s, side);
      if (ap < 0.95) continue;
      const ah = edgeAt(arch, s, side);
      const lo = ah + 0.52, hi = ah + ap - 0.42;
      if (hi < lo) continue;
      const rows = Math.max(1, Math.floor((hi - lo) / stepL) + 1);
      const k = Math.round((s - z[1]) / stepS);
      for (let r = 0; r < rows; r++) {
        const lat = lo + (r + (k % 2 ? 0.5 : 0)) * stepL;
        if (lat > hi + 1e-6) continue;
        const slat = side * lat;
        if (rectBlocked(rects || [], s, slat, 0.26)) continue;
        const f = routeFrame(route, s);
        slots.push({
          s: s, side: side, lat: slat, y: f.y,
          x: f.x + Math.cos(f.h) * slat,
          z: -f.z + Math.sin(f.h) * slat
        });
      }
    }
  }
  const rng = makeRng(0x51f15e);
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const t = slots[i]; slots[i] = slots[j]; slots[j] = t;
  }
  return slots;
}

function spectatorLat(route, walls, arch, rects, s, side, frac) {
  if (s < 0 || s > 500) return null;
  const ap = apronAt(s, side);
  const ah = edgeAt(arch, s, side);
  const hh = edgeAt(walls, s, side);
  if (ap >= 1.2) {
    const lo = ah + 0.55, hi = Math.min(ah + 2.3, ah + ap - 0.42);
    if (hi < lo) return null;
    for (let k = 0; k < 7; k++) {
      const cand = lo + ((frac + k * 0.173) % 1) * (hi - lo);
      if (!rectBlocked(rects, s, side * cand, 0.26)) return side * cand;
    }
    return null;
  }
  if (hh + 0.44 <= ah - 0.12) return side * (hh + 0.44);
  return null;
}

// Re-seats spectators on the generated course: above-ground spectators with a
// clear apron or shoulder spot stay at their station; everyone else (the
// original below-deck crowd, spectators on narrowed lane edges) goes to a
// unique apron slot. Every y is the generated ground height, never an offset
// carried over from the Genova underpass.
export function genFixCrowd(list, route, propRects, wallsOpt, archOpt) {
  const ws = wallsOpt || globalThis.NFG?.genWalls;
  const arch = archOpt || globalThis.NFG?.genArch || ws;
  if (!ws || !arch) return list;
  const rects = propRects || globalThis.NFG?.genPropRects || [];
  const slots = crowdSlots(route, ws, arch, rects);
  const usage = new Int32Array(slots.length);
  let slotNext = 0, kept = 0, relocated = 0, inside = 0;
  for (const e of list) {
    const oldF = routeFrame(route, e.s);
    const oldSide = e.side || 1;
    const yTerm = -(e.yaw + oldF.h) / oldSide;
    let ns = e.s, nside = oldSide, nlat = null, stay = false;
    if (!e.below) {
      const frac = ((((e.id || 0) * 0.6180339 + e.s * 0.137 + (e.group || 0) * 0.31) % 1) + 1) % 1;
      nlat = spectatorLat(route, ws, arch, rects, e.s, oldSide, frac);
      if (nlat !== null) stay = true;
    }
    if (stay) {
      kept++;
    } else if (slots.length) {
      const idx = slotNext < slots.length ? slotNext : slotNext % slots.length;
      slotNext++;
      const slot = slots[idx];
      ns = slot.s; nside = slot.side; nlat = slot.lat;
      usage[idx]++;
      relocated++;
      e.section = 'course';
      e.reacts = false;
    }
    const nf = routeFrame(route, ns);
    e.yaw = stay ? e.yaw : -nf.h - nside * yTerm;
    e.s = ns;
    e.side = nside;
    e.x = nf.x + Math.cos(nf.h) * nlat;
    e.z = -nf.z + Math.sin(nf.h) * nlat;
    e.y = nf.y + 0.02;
    e.below = false;
    e.onStep = false;
    e.frontRow = false;
    e.onAsphalt = false;
    e.onRoad = false;
    e.onGardenPath = false;
    if (rectBlocked(rects, e.s, nlat, 0.05)) inside++;
  }
  let maxPerSlot = 0, uniqueSlots = 0;
  for (let i = 0; i < usage.length; i++) {
    if (usage[i] > 0) uniqueSlots++;
    if (usage[i] > maxPerSlot) maxPerSlot = usage[i];
  }
  const stats = {
    total: list.length, kept: kept, relocated: relocated,
    slots: slots.length, uniqueSlots: uniqueSlots, maxPerSlot: maxPerSlot,
    insideProps: inside
  };
  if (globalThis.NFG) {
    globalThis.NFG.genCrowdStats = stats;
    if (globalThis.NFG.genReport) globalThis.NFG.genReport.crowd = stats;
  }
  return list;
}

// Extra pedestrian ground built outside the corridor (never ridable).
export function apronAt(s, side) {
  let a = 0;
  if (side > 0) {
    if (s <= 30) a = Math.max(a, 3.4 * smoothstep(-4, 0, s) * (1 - smoothstep(24, 28, s)));
    a = Math.max(a, 4.6 * env(s, 154, 160, 216, 224));
    a = Math.max(a, 2.4 * env(s, 250, 253, 279, 283));
    a = Math.max(a, 2.2 * env(s, 280, 282, 290, 293));
    a = Math.max(a, 2.45 * env(s, 382, 384, 396, 399));
    a = Math.max(a, 3.4 * env(s, 441, 446, 494, 499));
  } else {
    a = Math.max(a, 2.2 * env(s, 281, 283, 290, 293));
    if (s >= 346 && s <= 378) a = Math.max(a, 2.5 * env(s, 348, 350, 374, 378));
    a = Math.max(a, 3.4 * env(s, 441, 446, 494, 499));
  }
  return a;
}

function headingAt(s) {
  let h = 0;
  for (const [a, b, d] of BENDS) {
    if (s <= a) break;
    h += d * smoothstep(a, b, s);
  }
  return h;
}

function makeRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function inZone(s, zones) {
  for (const z of zones) if (s >= z[0] && s <= z[1]) return true;
  return false;
}

function inRange(s, a, b) {
  return s >= a && s <= b;
}

function inBridge(s) {
  return s >= BRIDGE[0] && s <= BRIDGE[1];
}

function skipAt(side, s) {
  const list = SKIPS[String(side)];
  for (const z of list) if (s >= z[0] && s < z[1]) return z;
  return null;
}

function nextSkipStart(side, s) {
  const list = SKIPS[String(side)];
  let m = Infinity;
  for (const z of list) if (z[0] > s && z[0] < m) m = z[0];
  return m;
}

export function buildCourse(baseRoute, baseCorridor) {
  const n = baseRoute.length;
  if (baseCorridor.length !== n) throw new Error('Corridor length mismatch');
  const profile = buildCourseProfile(n);
  const route = new Array(n);
  const walls = new Array(n);
  const arch = new Array(n);
  let x = 0, z = 0, h = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      h = headingAt(i * STEP);
      const hm = (route[i - 1][3] + h) * 0.5;
      x += Math.sin(hm) * STEP;
      z += Math.cos(hm) * STEP;
    }
    const b = baseRoute[i];
    const s = i * STEP;
    const e = widenExtra(s);
    const w = baseCorridor[i];
    route[i] = [x, z, profile.y[i], h, widenWidth(s, b[4]), deckHeightAt(s), profile.grade[i]];
    const aL = w[0] + e, aR = w[1] + e;
    arch[i] = [aL, aR];
    let L = aL, R = aR;
    if (s > JR.start - 1.2 && s < JR.end + 0.6) {
      L = jumpSideHalf(s, aL, JR, JR.start - 1.2, JR.end + 0.6);
      R = jumpSideHalf(s, aR, JR, JR.start - 1.2, JR.end + 0.6);
    }
    if (s > J1.start - 5 && s < J1.end + 2.2) {
      L = jumpSideHalf(s, aL, J1, J1.start - 5, J1.end + 2.2);
      R = jumpSideHalf(s, aR, J1, J1.start - 5, J1.end + 2.2);
    }
    if (s > J3.start - 1 && s < J3.end + 1.4) {
      L = jumpSideHalf(s, aL, J3, J3.start - 1, J3.end + 1.4);
      R = jumpSideHalf(s, aR, J3, J3.start - 1, J3.end + 1.4);
    }
    if (s > J2.start - 2.6 && s < J2.end + 2.4) {
      L = jumpSideHalf(s, aL, J2, J2.start - 2.6, J2.end + 2.4);
      R = jumpSideHalf(s, aR, J2, J2.start - 2.6, J2.end + 2.4);
    }
    if (s > FJ.start - 4.2 && s < FJ.end + 4.2) {
      L = finishSideHalf(s, aL, -1, FJ.start - 4.2, FJ.end + 4.2);
      R = finishSideHalf(s, aR, 1, FJ.start - 4.2, FJ.end + 4.2);
    }
    L = Math.min(L, slalomSideHalf(s, aL, -1));
    R = Math.min(R, slalomSideHalf(s, aR, 1));
    walls[i] = [L, R];
  }
  return { route: route, walls: walls, arch: arch };
}

const M = {
  road: { id: 14, scale: 0.25, tint: [216, 210, 200] },
  wood: { id: 5, scale: 0.35, tint: [168, 138, 106] },
  deck: { id: 5, scale: 0.28, tint: [172, 160, 142] },
  cobble: { id: 16, scale: 0.3, tint: [212, 204, 190] },
  stone: { id: 1, scale: 0.4, tint: [176, 166, 148] },
  darkStone: { id: 1, scale: 0.4, tint: [118, 112, 102] },
  kerb: { id: 4, scale: 0.5, tint: [124, 120, 112] },
  blocks: { id: 4, scale: 0.48, tint: [148, 140, 126] },
  plaster: { id: 2, scale: 0.26, tint: [204, 190, 168] },
  concrete: { id: 6, scale: 0.3, tint: [148, 144, 134] },
  glass: { id: 13, scale: 0.35, tint: [36, 46, 58] },
  roof: { id: 15, scale: 0.32, tint: [128, 140, 154] },
  banner: { id: 2, scale: 0.3, tint: [214, 208, 194] },
  iron: { id: 6, scale: 0.5, tint: [54, 56, 60] },
  water: { id: 13, scale: 0.25, tint: [62, 102, 112] }
};

// Per-station indirect irradiance field (501 m x 12 direction columns x 3 lanes).
// Layout matches the shader's 12 x 3 x depth Data3DTexture: columns are
// world-axis bands (+/- axis x low/high height), rows are lateral lanes and
// depth is the station in metres. Bytes are written in the order _nfgLeanBake
// permutes into that texture.
function buildLightfield(rows, mood) {
  const N = 501;
  const out = new Uint8Array(N * 144);
  const golden = mood === 'golden';
  const sky = golden ? [88, 78, 72] : [72, 83, 103];
  const warm = golden ? [112, 76, 42] : [92, 66, 42];
  const skyMul = golden ? 0.94 : 1;
  const warmMul = golden ? 1.12 : 1;
  const SUNX = 0.62, SUNZ = 0.78;
  const lanes = [-0.6, 0, 0.6];
  function rowAt(s) {
    const i = Math.max(0, Math.min(rows.length - 1, Math.round(s * 4)));
    return rows[i];
  }
  function heights(s) {
    let hl = 13.5, hr = 13.5;
    if (skipAt(-1, s)) {
      if (s >= 0 && s <= 26) hl = 1.0;
      else if (s >= 10 && s <= 62) hl = 5.5;
      else if (s >= BRIDGE[0] && s <= BRIDGE[1]) hl = 11;
      else if (s >= 340 && s <= 382) hl = 12.5;
      else hl = 11;
    }
    if (skipAt(1, s)) {
      if (s <= 26) hr = 1.0;
      else if (s >= 154 && s <= 224) hr = 1.0;
      else if (s >= 250 && s <= 291) hr = 2.6;
      else if (s >= BRIDGE[0] && s <= BRIDGE[1]) hr = 11;
      else if (s >= 380 && s <= 400) hr = 11.5;
      else if (s >= 454 && s <= 496) hr = 1.0;
      else hr = 11;
    }
    if (s >= BRIDGE[0] && s <= BRIDGE[1]) { hl = 11; hr = 11; }
    return [hl, hr];
  }
  function zoneBoost(s) {
    if (s < 26) return 2.05;
    if (s >= 316 && s <= 328) return 0.24;
    if (s >= 112 && s <= 140) return 1.32;
    if (s >= 252 && s <= 282) return 1.32;
    if (s >= 402 && s <= 428) return 1.25;
    if (s >= 170 && s <= 186) return 1.24;
    if (s >= 154 && s <= 224) return 1.36;
    if (s >= 440) return 1.38;
    if (s >= 292 && s <= 344) return 0.86;
    return 1;
  }
  function zoneWarm(s) {
    let w = 1;
    if (s >= 154 && s <= 224) w = 1.2;
    if (s >= 440) w = 1.22;
    if (s < 26) w = 1.12;
    if (s >= 316 && s <= 328) w = 0.88;
    if (s >= 292 && s <= 344) w = 0.94;
    if (golden) {
      if (s < 26) w = Math.max(w, 1.45);
      if (s >= 154 && s <= 224) w = Math.max(w, 1.5);
      if (s >= 440) w = Math.max(w, 1.55);
    }
    return w;
  }
  for (let st = 0; st < N; st++) {
    const r = rowAt(st);
    const L = r.L, R = r.R;
    const apL = apronAt(st, -1), apR = apronAt(st, 1);
    const hs = heights(st);
    const W = L + R + apL + apR;
    const open = Math.max(0.08, Math.min(0.92, 1 - (hs[0] + hs[1]) / (hs[0] + hs[1] + 2.5 * W + 4)));
    const zb = zoneBoost(st);
    const zw = zoneWarm(st);
    const ch = Math.cos(r.h), sh = Math.sin(r.h);
    for (let laneI = 0; laneI < 3; laneI++) {
      const lane = lanes[laneI];
      const laneSky = 1 - Math.abs(lane) * 0.12 * (0.4 + 0.6 * (1 - open));
      for (let bh = 0; bh < 2; bh++) {
        const hSky = bh ? 1.08 : 0.85;
        const hWarm = bh ? 0.9 : 1.14;
        for (let axis = 0; axis < 3; axis++) {
          for (let sign = 0; sign < 2; sign++) {
            const sgn = sign === 0 ? 1 : -1;
            const nx = axis === 0 ? sgn : 0;
            const nz = axis === 2 ? sgn : 0;
            let rgb;
            const visBase = open * laneSky * zb * hSky;
            if (axis === 1) {
              if (sign === 0) {
                const v = visBase * skyMul;
                const w = warm[0] * zb * zw * hWarm * laneSky * (0.18 + 0.22 * (1 - open)) * warmMul;
                const w2 = warm[1] * zb * zw * hWarm * laneSky * (0.18 + 0.22 * (1 - open)) * warmMul;
                const w3 = warm[2] * zb * zw * hWarm * laneSky * (0.18 + 0.22 * (1 - open)) * warmMul;
                rgb = [sky[0] * v, sky[1] * v, sky[2] * v];
                rgb[0] += w; rgb[1] += w2; rgb[2] += w3;
              } else {
                const w = warm[0] * zb * zw * hWarm * (0.22 + 0.2 * (1 - open)) * warmMul;
                const w2 = warm[1] * zb * zw * hWarm * (0.22 + 0.2 * (1 - open)) * warmMul;
                const w3 = warm[2] * zb * zw * hWarm * (0.22 + 0.2 * (1 - open)) * warmMul;
                rgb = [sky[0] * visBase * 0.16 * skyMul + w, sky[1] * visBase * 0.16 * skyMul + w2, sky[2] * visBase * 0.16 * skyMul + w3];
              }
            } else {
              const al = Math.abs(nx * ch + nz * sh);
              const along = 1 - al;
              const dotSun = nx * SUNX + nz * SUNZ;
              const sunMul = 0.9 + 0.24 * Math.max(0, dotSun) - 0.11 * Math.max(0, -dotSun);
              const v = visBase * (0.2 + 0.58 * along) * sunMul * skyMul;
              const wf = warm[0] * zb * zw * hWarm * sunMul * (0.2 + 0.26 * al + 0.14 * (1 - open)) * warmMul;
              const wf2 = warm[1] * zb * zw * hWarm * sunMul * (0.2 + 0.26 * al + 0.14 * (1 - open)) * warmMul;
              const wf3 = warm[2] * zb * zw * hWarm * sunMul * (0.2 + 0.26 * al + 0.14 * (1 - open)) * warmMul;
              rgb = [sky[0] * v + wf, sky[1] * v + wf2, sky[2] * v + wf3];
            }
            const col = axis * 4 + (sign === 0 ? 0 : 2) + bh;
            const srcCol = (col >> 1) + (col & 1 ? 6 : 0);
            const o = (st * 36 + laneI * 12 + srcCol) * 4;
            out[o] = Math.max(8, Math.min(190, Math.round(rgb[0])));
            out[o + 1] = Math.max(8, Math.min(190, Math.round(rgb[1])));
            out[o + 2] = Math.max(8, Math.min(190, Math.round(rgb[2])));
            out[o + 3] = 255;
          }
        }
      }
    }
  }
  return out.buffer;
}

export function buildGeometry(route, walls, surface, archWalls, opts) {
  const mood = opts && opts.mood === 'golden' ? 'golden' : 'day';
  const golden = mood === 'golden';
  function moodColor(day, gold) { return golden ? gold : day; }
  function goldenHash(s, side, key, salt) {
    let h = (Math.round((s || 0) * 97) * 374761393 + (side > 0 ? 668265263 : 1274126177) + Math.imul(key || 0, 2246822519) + Math.imul(salt || 0, 3266489917)) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  }
  const n = route.length;
  const rows = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = route[i], w = walls[i], aw = (archWalls && archWalls[i]) || walls[i], s = i * STEP;
    rows[i] = {
      s: s,
      cx: a[0],
      cz: -a[1],
      h: a[3],
      L: aw[0],
      R: aw[1],
      pL: w[0],
      pR: w[1],
      y: surface(s)
    };
  }

  function frame(s) {
    const f = Math.max(0, Math.min((n - 1) * ROWS_PER_M, s * ROWS_PER_M));
    const i = Math.min(n - 2, Math.floor(f));
    const t = f - i;
    const a = rows[i], b = rows[i + 1];
    let dh = b.h - a.h;
    if (dh > Math.PI) dh -= 2 * Math.PI;
    if (dh < -Math.PI) dh += 2 * Math.PI;
    const h = a.h + dh * t;
    return {
      cx: a.cx + (b.cx - a.cx) * t,
      cz: a.cz + (b.cz - a.cz) * t,
      y: a.y + (b.y - a.y) * t,
      h: h,
      L: a.L + (b.L - a.L) * t,
      R: a.R + (b.R - a.R) * t,
      pL: a.pL + (b.pL - a.pL) * t,
      pR: a.pR + (b.pR - a.pR) * t
    };
  }

  function point(s, lat, dy) {
    const f = frame(s);
    return [f.cx + Math.cos(f.h) * lat, f.y + (dy || 0), f.cz + Math.sin(f.h) * lat];
  }

  function pAbs(s, lat, yAbs) {
    const sc = Math.max(0, Math.min(500.25, s));
    const f = frame(sc);
    const ds = s - sc;
    return [
      f.cx + Math.cos(f.h) * lat + Math.sin(f.h) * ds,
      yAbs,
      f.cz + Math.sin(f.h) * lat - Math.cos(f.h) * ds
    ];
  }

  function edgeLat(s, side, off) {
    const f = frame(s);
    return side * ((side < 0 ? f.L : f.R) + (off || 0));
  }

  function physEdge(s, side, off) {
    const f = frame(s);
    return side * ((side < 0 ? f.pL : f.pR) + (off || 0));
  }

  function nRoad(f, side) {
    return [-side * Math.cos(f.h), 0, -side * Math.sin(f.h)];
  }

  function nBack(f) {
    return [-Math.sin(f.h), 0, Math.cos(f.h)];
  }

  function nFwd(f) {
    return [Math.sin(f.h), 0, -Math.cos(f.h)];
  }

  function localNormal(s, dlat, ds) {
    const f = frame(s);
    return [Math.cos(f.h) * dlat + Math.sin(f.h) * ds, 0, Math.sin(f.h) * dlat - Math.cos(f.h) * ds];
  }

  function facLat(s, side, off) {
    return side * ((side < 0 ? frame(s).L : frame(s).R) + (off || 0) + apronAt(s, side));
  }

  const faces = [];
  const trees = [];
  const propRects = [];
  const buildStats = { masts: 0, facadeGaps: 0, anchorsMissing: 0 };
  const geoStats = {
    buildings: 0, solidBuildings: 0, windows: 0, roofTypes: [0, 0, 0, 0],
    models: {}, groundSeals: 0, propErrors: 0
  };
  function noteModel(kind) { geoStats.models[kind] = (geoStats.models[kind] || 0) + 1; }
  let faceGroup = null;
  const festivalMeta = new Map();

  function beginFestival(id, pivot, mode, extra) {
    faceGroup = id;
    festivalMeta.set(id, Object.assign({
      id: id,
      pivot: [pivot[0], pivot[1], pivot[2]],
      mode: mode
    }, extra || {}));
  }

  function endFestival() {
    faceGroup = null;
  }

  function addRect(s0, s1, lat0, lat1) {
    propRects.push({
      s0: Math.min(s0, s1), s1: Math.max(s0, s1),
      lat0: Math.min(lat0, lat1), lat1: Math.max(lat0, lat1)
    });
  }

  const landmarkMap = new Map();
  const lifeStats = { seaClearance: 99 };
  const raceStats = {
    splitGantries: 0,
    splitNames: [],
    jumpSigns: 0,
    turnChevrons: 0,
    marshalPosts: 0,
    extraStands: 0,
    finishBoards: 0
  };
  function noteLandmark(id, s, side, kind, clear, head) {
    let e = landmarkMap.get(id);
    if (!e) {
      e = { id: id, s: s, side: side, kind: kind, clear: null, head: null, parts: 0 };
      landmarkMap.set(id, e);
    }
    e.parts++;
    if (s < e.s) e.s = s;
    if (clear !== null && clear !== undefined) e.clear = e.clear === null ? clear : Math.min(e.clear, clear);
    if (head !== null && head !== undefined) e.head = e.head === null ? head : Math.min(e.head, head);
    return e;
  }
  function frameClear(s0, s1, lat0, lat1, side) {
    const a = Math.min(s0, s1), b = Math.max(s0, s1);
    const near = Math.min(Math.abs(lat0), Math.abs(lat1));
    let m = 99;
    for (let k = 0; k <= 12; k++) {
      const ss = a + (b - a) * k / 12;
      const f = frame(ss);
      const e = side < 0 ? f.pL : f.pR;
      m = Math.min(m, near - e);
    }
    return +m.toFixed(3);
  }
  function landmarkRect(id, s0, s1, lat0, lat1, side, kind) {
    addRect(s0, s1, lat0, lat1);
    const c = frameClear(s0, s1, lat0, lat1, side);
    noteLandmark(id, (s0 + s1) * 0.5, side, kind || 'ground', c, null);
    return c;
  }

  function groundRange(s0, s1) {
    let lo = Infinity, hi = -Infinity;
    const a = Math.min(s0, s1), b = Math.max(s0, s1);
    for (let k = 0; k <= 8; k++) {
      const y = surface(a + (b - a) * k / 8);
      if (y < lo) lo = y;
      if (y > hi) hi = y;
    }
    return { lo: lo, hi: hi };
  }

  function hasFacade(side, s) {
    if (side < 0 && s >= 10 && s <= 58) return true;
    return !skipAt(side, s);
  }

  function plinth(s0, s1, lat0, lat1, topY, botY, tint) {
    if (!(topY - botY > 0.02)) return;
    const lo = Math.min(lat0, lat1), hi = Math.max(lat0, lat1);
    const sm = (s0 + s1) * 0.5, fm = frame(sm);
    tint = tint || [136, 130, 120];
    const under = tint.map(function (c) { return Math.round(c * 0.82); });
    const sh = topY - botY;
    addQuad(M.stone.id, sm,
      [pAbs(s0, lo, botY), pAbs(s1, lo, botY), pAbs(s1, lo, topY), pAbs(s0, lo, topY)],
      [[0, 0], [s1 - s0, 0], [s1 - s0, sh], [0, sh]], under, nRoad(fm, 1), 0.85, 1);
    addQuad(M.stone.id, sm,
      [pAbs(s0, hi, botY), pAbs(s1, hi, botY), pAbs(s1, hi, topY), pAbs(s0, hi, topY)],
      [[0, 0], [s1 - s0, 0], [s1 - s0, sh], [0, sh]], under, nRoad(fm, -1), 0.85, 1);
    addQuad(M.stone.id, s0,
      [pAbs(s0, lo, botY), pAbs(s0, hi, botY), pAbs(s0, hi, topY), pAbs(s0, lo, topY)],
      [[0, 0], [hi - lo, 0], [hi - lo, sh], [0, sh]], under, nBack(fm), 0.82, 1);
    addQuad(M.stone.id, s1,
      [pAbs(s1, lo, botY), pAbs(s1, hi, botY), pAbs(s1, hi, topY), pAbs(s1, lo, topY)],
      [[0, 0], [hi - lo, 0], [hi - lo, sh], [0, sh]], under, nFwd(fm), 0.82, 1);
    addQuad(M.stone.id, sm,
      [pAbs(s0, lo, topY), pAbs(s1, lo, topY), pAbs(s1, hi, topY), pAbs(s0, hi, topY)],
      [[0, 0], [s1 - s0, 0], [s1 - s0, hi - lo], [0, hi - lo]], tint, [0, 1, 0], 0.92, 1);
  }

  // ------------------------------------------------- festival mega-props
  const SEA_Y = -82;
  const specStats = { count: 0, clearance: 99 };
  const SPARKLE = [[255, 236, 150], [255, 206, 82], [244, 134, 180], [126, 208, 232], [242, 238, 224]];

  function noteSpec(clear) {
    specStats.count++;
    if (clear !== undefined && clear < specStats.clearance) specStats.clearance = clear;
  }

  function seaLat(s, d, side) {
    side = side || 1;
    const f = frame(s);
    return side * ((side > 0 ? f.R : f.L) + apronAt(s, side) + d);
  }

  function seaPoint(s, d, dy) {
    return pAbs(s, seaLat(s, d, 1), SEA_Y + (dy || 0));
  }

  function boxAt(s, lat, y, halfLat, halfS, h, matId, tint) {
    const f = frame(s);
    const top = y + h;
    addQuad(matId, s,
      [pAbs(s - halfS, lat - halfLat, y), pAbs(s - halfS, lat + halfLat, y), pAbs(s - halfS, lat + halfLat, top), pAbs(s - halfS, lat - halfLat, top)],
      [[0, 0], [1, 0], [1, 1], [0, 1]], tint, nBack(f), 0.92, 1);
    addQuad(matId, s,
      [pAbs(s + halfS, lat - halfLat, y), pAbs(s + halfS, lat + halfLat, y), pAbs(s + halfS, lat + halfLat, top), pAbs(s + halfS, lat - halfLat, top)],
      [[0, 0], [1, 0], [1, 1], [0, 1]], tint, nFwd(f), 0.92, 1);
    addQuad(matId, s,
      [pAbs(s - halfS, lat - halfLat, y), pAbs(s + halfS, lat - halfLat, y), pAbs(s + halfS, lat - halfLat, top), pAbs(s - halfS, lat - halfLat, top)],
      [[0, 0], [1, 0], [1, 1], [0, 1]], tint, nRoad(f, 1), 0.92, 1);
    addQuad(matId, s,
      [pAbs(s - halfS, lat + halfLat, y), pAbs(s + halfS, lat + halfLat, y), pAbs(s + halfS, lat + halfLat, top), pAbs(s - halfS, lat + halfLat, top)],
      [[0, 0], [1, 0], [1, 1], [0, 1]], tint, nRoad(f, -1), 0.92, 1);
    addQuad(matId, s,
      [pAbs(s - halfS, lat - halfLat, top), pAbs(s - halfS, lat + halfLat, top), pAbs(s + halfS, lat + halfLat, top), pAbs(s + halfS, lat - halfLat, top)],
      [[0, 0], [1, 0], [1, 1], [0, 1]], tint.map(function (c) { return Math.round(c * 0.9); }), [0, 1, 0], 0.95, 1);
  }

  // Closed route-aligned box between two stations and lateral bounds.
  function prismBox(s0, s1, lat0, lat1, y0, y1, matId, tint, opt) {
    opt = opt || {};
    if (s1 < s0) { const t = s0; s0 = s1; s1 = t; }
    if (lat1 < lat0) { const t = lat0; lat0 = lat1; lat1 = t; }
    if (y1 < y0) { const t = y0; y0 = y1; y1 = t; }
    if (!(s1 - s0 > 1e-4 && lat1 - lat0 > 1e-4 && y1 - y0 > 1e-4)) return;
    const sm = (s0 + s1) * 0.5, f = frame(sm);
    const amb = opt.amb === undefined ? 0.92 : opt.amb;
    const open = opt.open === undefined ? 1 : opt.open;
    const uS = (s1 - s0) * 0.3, uL = (lat1 - lat0) * 0.3, uH = (y1 - y0) * 0.3;
    const quad = function (pts, uv, nrm, col) {
      addQuad(matId, sm, pts, uv, col || tint, nrm, amb, open);
    };
    const dark = tint.map(function (c) { return Math.round(c * 0.85); });
    quad([pAbs(s0, lat0, y0), pAbs(s0, lat1, y0), pAbs(s0, lat1, y1), pAbs(s0, lat0, y1)],
      [[0, 0], [uL, 0], [uL, uH], [0, uH]], nBack(f), tint);
    quad([pAbs(s1, lat0, y0), pAbs(s1, lat1, y0), pAbs(s1, lat1, y1), pAbs(s1, lat0, y1)],
      [[0, 0], [uL, 0], [uL, uH], [0, uH]], nFwd(f), tint);
    quad([pAbs(s0, lat0, y0), pAbs(s1, lat0, y0), pAbs(s1, lat0, y1), pAbs(s0, lat0, y1)],
      [[0, 0], [uS, 0], [uS, uH], [0, uH]], localNormal(sm, -1, 0), tint);
    quad([pAbs(s0, lat1, y0), pAbs(s1, lat1, y0), pAbs(s1, lat1, y1), pAbs(s0, lat1, y1)],
      [[0, 0], [uS, 0], [uS, uH], [0, uH]], localNormal(sm, 1, 0), tint);
    quad([pAbs(s0, lat0, y1), pAbs(s0, lat1, y1), pAbs(s1, lat1, y1), pAbs(s1, lat0, y1)],
      [[0, 0], [uL, 0], [uL, uS], [0, uS]], [0, 1, 0], dark);
    if (opt.bottom) quad([pAbs(s0, lat0, y0), pAbs(s0, lat1, y0), pAbs(s1, lat1, y0), pAbs(s1, lat0, y0)],
      [[0, 0], [uL, 0], [uL, uS], [0, uS]], [0, -1, 0], dark);
  }

  function tube(pts, radiusFn, sides, matId, tintFn, opt) {
    opt = opt || {};
    const n = pts.length;
    if (n < 2) return;
    const rings = [];
    let prevN = null;
    const scN = opt.scaleN === undefined ? 1 : opt.scaleN;
    const scB = opt.scaleB === undefined ? 1 : opt.scaleB;
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2];
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl; ty /= tl; tz /= tl;
      let nx, ny, nz;
      if (!prevN) {
        let rx = 1, ry = 0, rz = 0;
        if (Math.abs(tx) > Math.abs(ty) && Math.abs(tx) > Math.abs(tz)) { rx = 0; ry = 1; rz = 0; }
        else if (Math.abs(ty) > Math.abs(tz)) { rx = 0; ry = 0; rz = 1; }
        nx = ty * rz - tz * ry; ny = tz * rx - tx * rz; nz = tx * ry - ty * rx;
      } else {
        const d = prevN[0] * tx + prevN[1] * ty + prevN[2] * tz;
        nx = prevN[0] - tx * d; ny = prevN[1] - ty * d; nz = prevN[2] - tz * d;
        if (Math.hypot(nx, ny, nz) < 1e-4) {
          nx = 1; ny = 0; nz = 0;
          const d2 = nx * tx; nx -= tx * d2; ny -= ty * d2; nz -= tz * d2;
        }
      }
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      prevN = [nx, ny, nz];
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      const r = Math.max(0.02, radiusFn(i / (n - 1), i));
      const ring = [];
      for (let j = 0; j < sides; j++) {
        const ang = Math.PI * 2 * j / sides + (opt.twist || 0);
        const cx = Math.cos(ang) * r * scN, cy = Math.sin(ang) * r * scB;
        ring.push([p[0] + nx * cx + bx * cy, p[1] + ny * cx + by * cy, p[2] + nz * cx + bz * cy]);
      }
      rings.push({ p: p, ring: ring });
    }
    const sTag = opt.s === undefined ? 0 : opt.s;
    const amb = opt.amb === undefined ? 1 : opt.amb;
    const open = opt.open === undefined ? 1 : opt.open;
    for (let i = 0; i < n - 1; i++) {
      const A = rings[i], B = rings[i + 1];
      for (let j = 0; j < sides; j++) {
        const j2 = (j + 1) % sides;
        const p0 = A.ring[j], p1 = A.ring[j2], p2 = B.ring[j2], p3 = B.ring[j];
        const tint = typeof tintFn === 'function' ? tintFn(i, j) : tintFn;
        let nx = (p0[0] + p1[0] + p2[0] + p3[0]) * 0.25 - (A.p[0] + B.p[0]) * 0.5;
        let ny = (p0[1] + p1[1] + p2[1] + p3[1]) * 0.25 - (A.p[1] + B.p[1]) * 0.5;
        let nz = (p0[2] + p1[2] + p2[2] + p3[2]) * 0.25 - (A.p[2] + B.p[2]) * 0.5;
        const nlen = Math.hypot(nx, ny, nz) || 1;
        addQuad(matId, sTag, [p0, p1, p2, p3],
          [[j / sides, i * 0.5], [(j + 1) / sides, i * 0.5], [(j + 1) / sides, (i + 1) * 0.5], [j / sides, (i + 1) * 0.5]],
          tint, [nx / nlen, ny / nlen, nz / nlen], amb, open);
      }
    }
  }

  function sphereAlong(pts, R, sides, matId, tintFn, opt) {
    tube(pts, function (t) {
      const q = Math.min(0.999, Math.max(0.001, t));
      return R * Math.pow(Math.sin(Math.PI * q), 0.72);
    }, sides, matId, tintFn, opt);
  }

  function foamRing(s, lat, radius, seed) {
    const rng = makeRng(seed >>> 0);
    const n = 10;
    for (let k = 0; k < n; k++) {
      const a0 = k / n * Math.PI * 2 + rng() * 0.22;
      const a1 = a0 + Math.PI * 2 / n * (0.55 + rng() * 0.25);
      const r0 = radius * (0.6 + rng() * 0.15);
      const r1 = radius * (1.05 + rng() * 0.35);
      const p0 = pAbs(s + Math.sin(a0) * r0, lat + Math.cos(a0) * r0, SEA_Y + 0.12);
      const p1 = pAbs(s + Math.sin(a1) * r0, lat + Math.cos(a1) * r0, SEA_Y + 0.12);
      const p2 = pAbs(s + Math.sin((a0 + a1) * 0.5) * r1, lat + Math.cos((a0 + a1) * 0.5) * r1, SEA_Y + 0.12);
      addTri(M.banner.id, s, [p0, p1, p2], [[0, 0], [0.3, 0], [0.15, 0.25]], k % 2 === 0 ? [232, 242, 242] : [172, 214, 220], [0, 1, 0], 1.08, 1);
    }
  }

  function pixelGlyph(ch) {
    const G = {
      A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
      B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
      C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
      D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
      E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
      F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
      G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
      H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
      I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
      J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
      K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
      L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
      M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
      N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
      O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
      P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
      Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
      R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
      S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
      T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
      U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
      V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
      W: ['10001', '10001', '10001', '10101', '10101', '10101', '01010'],
      X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
      Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
      Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
      '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
      '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
      '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
      '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
      '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
      '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
      '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
      '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
      '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
      '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
      ':': ['00000', '00100', '00100', '00000', '00100', '00100', '00000'],
      "'": ['00100', '00100', '01000', '00000', '00000', '00000', '00000'],
      ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000']
    };
    return G[ch] || G[' '];
  }

  function pixelBannerLine(text, s, latCenter, yBottom, pxW, pxH, matId, tint, planeOffset) {
    const f = frame(s);
    const cols = text.length * 6 - 1;
    const width = cols * pxW;
    const latStart = latCenter - width * 0.5;
    const yTop = yBottom + 7 * pxH;
    const ps = s + (planeOffset || 0);
    for (let c = 0; c < text.length; c++) {
      const glyph = pixelGlyph(text[c]);
      for (let r = 0; r < 7; r++) {
        for (let k = 0; k < 5; k++) {
          if (glyph[r][k] !== '1') continue;
          const col = c * 6 + k;
          const lat0 = latStart + col * pxW;
          const lat1 = lat0 + pxW;
          const y1 = yTop - r * pxH;
          const y0 = y1 - pxH;
          addQuad(matId, s,
            [pAbs(ps, lat0, y0), pAbs(ps, lat1, y0), pAbs(ps, lat1, y1), pAbs(ps, lat0, y1)],
            [[0, 0], [1, 0], [1, 1], [0, 1]], tint, nBack(f), 1.05, 1);
        }
      }
    }
    return width;
  }

  function pixelBannerLines(lines, s, latCenter, yBottom, pxW, pxH, matId, tint, planeOffset) {
    const gap = pxH * 1.7;
    const lineH = 7 * pxH;
    for (let i = 0; i < lines.length; i++) {
      const yb = yBottom + (lines.length - 1 - i) * (lineH + gap);
      pixelBannerLine(lines[i], s, latCenter, yb, pxW, pxH, matId, tint, planeOffset);
    }
    return lineH * lines.length + gap * (lines.length - 1);
  }

  function pixelSideText(text, sCenter, latPlane, yBottom, pxW, pxH, matId, tint, side) {
    const f = frame(sCenter);
    const cols = text.length * 6 - 1;
    const width = cols * pxW;
    const sStart = sCenter - width * 0.5;
    const yTop = yBottom + 7 * pxH;
    for (let c = 0; c < text.length; c++) {
      const glyph = pixelGlyph(text[c]);
      for (let r = 0; r < 7; r++) {
        for (let k = 0; k < 5; k++) {
          if (glyph[r][k] !== '1') continue;
          const col = c * 6 + k;
          const s0 = sStart + col * pxW;
          const s1 = s0 + pxW;
          const y1 = yTop - r * pxH;
          const y0 = y1 - pxH;
          addQuad(matId, sCenter,
            [pAbs(s0, latPlane, y0), pAbs(s1, latPlane, y0), pAbs(s1, latPlane, y1), pAbs(s0, latPlane, y1)],
            [[0, 0], [1, 0], [1, 1], [0, 1]], tint, nRoad(f, side), 1.05, 1);
        }
      }
    }
    return width;
  }

  function splitGantry(s, lines, pxW, label) {
    const f = frame(s), y = f.y;
    const latL = -(f.pL + 0.26), latR = f.pR + 0.26;
    boxAt(s, latL, y - 0.25, 0.13, 0.15, 6.8, M.iron.id, [68, 70, 76]);
    boxAt(s, latR, y - 0.25, 0.13, 0.15, 6.8, M.iron.id, [68, 70, 76]);
    addRect(s - 0.18, s + 0.18, latL - 0.15, latL + 0.15);
    addRect(s - 0.18, s + 0.18, latR - 0.15, latR + 0.15);
    const mid = (latL + latR) * 0.5, halfSpan = (latR - latL) * 0.5 + 0.08;
    boxAt(s, mid, y + 6.22, halfSpan, 0.22, 0.34, M.iron.id, [62, 64, 70]);
    const pLatL = latL + 0.08, pLatR = latR - 0.08;
    const yBot = y + 4.98, yTop = y + 6.2;
    const psF = s - 0.19, psB = s + 0.19;
    const back = nBack(f), fwd = nFwd(f);
    addQuad(M.banner.id, s,
      [pAbs(psF, pLatL, yBot), pAbs(psF, pLatR, yBot), pAbs(psF, pLatR, yTop), pAbs(psF, pLatL, yTop)],
      [[0, 0], [2.2, 0], [2.2, 0.52], [0, 0.52]], [22, 26, 36], back, 0.98, 1);
    addQuad(M.banner.id, s,
      [pAbs(psB, pLatL, yBot), pAbs(psB, pLatR, yBot), pAbs(psB, pLatR, yTop), pAbs(psB, pLatL, yTop)],
      [[0, 0], [2.2, 0], [2.2, 0.52], [0, 0.52]], [28, 32, 44], fwd, 0.96, 1);
    for (const yy of [yBot + 0.02, yTop - 0.13]) {
      addQuad(M.banner.id, s,
        [pAbs(psF - 0.015, pLatL, yy), pAbs(psF - 0.015, pLatR, yy), pAbs(psF - 0.015, pLatR, yy + 0.11), pAbs(psF - 0.015, pLatL, yy + 0.11)],
        [[0, 0], [2.2, 0], [2.2, 0.06], [0, 0.06]], [228, 184, 74], back, 1.04, 1);
    }
    const endW = Math.min(0.55, (pLatR - pLatL) * 0.12);
    for (const e of [[pLatL, pLatL + endW], [pLatR - endW, pLatR]]) {
      for (let k = 0; k < 4; k++) {
        const la = e[0] + (e[1] - e[0]) * (k % 2) / 2;
        const lb = e[0] + (e[1] - e[0]) * ((k % 2) + 1) / 2;
        const ya = yBot + 0.16 + Math.floor(k / 2) * 0.5, yb = ya + 0.48;
        addQuad(M.banner.id, s,
          [pAbs(psF - 0.02, la, ya), pAbs(psF - 0.02, lb, ya), pAbs(psF - 0.02, lb, yb), pAbs(psF - 0.02, la, yb)],
          [[0, 0], [0.3, 0], [0.3, 0.3], [0, 0.3]], (k + (e[0] === pLatL ? 0 : 1)) % 2 ? [232, 228, 216] : [32, 34, 40], back, 1.0, 1);
      }
    }
    for (const lat of [mid - halfSpan * 0.55, mid, mid + halfSpan * 0.55]) {
      addQuad(M.glass.id, s,
        [pAbs(s - 0.235, lat - 0.13, y + 6.28), pAbs(s - 0.235, lat + 0.13, y + 6.28),
         pAbs(s - 0.235, lat + 0.13, y + 6.48), pAbs(s - 0.235, lat - 0.13, y + 6.48)],
        [[0, 0], [0.26, 0], [0.26, 0.2], [0, 0.2]], moodColor([255, 206, 108], [255, 224, 148]), back, 1.15, 1);
    }
    const tH = 7 * pxW * lines.length + pxW * 1.7 * (lines.length - 1);
    const yTxt = yBot + (yTop - yBot - tH) * 0.5;
    pixelBannerLines(lines, s, mid, yTxt, pxW, pxW, M.banner.id, [246, 242, 228], -0.215);
    noteLandmark('splitGantry' + (raceStats.splitGantries + 1), s, -1, 'overhead', null, 4.98);
    raceStats.splitGantries++;
    raceStats.splitNames.push(label);
  }

  function startGateClock() {
    const s = 7.3;
    const f = frame(s), y = f.y;
    const latL = -(f.pL + 0.27), latR = f.pR + 0.27;
    boxAt(s, latL, y - 0.3, 0.14, 0.16, 6.4, M.iron.id, [64, 66, 72]);
    boxAt(s, latR, y - 0.3, 0.14, 0.16, 6.4, M.iron.id, [64, 66, 72]);
    addRect(s - 0.18, s + 0.18, latL - 0.15, latL + 0.15);
    addRect(s - 0.18, s + 0.18, latR - 0.15, latR + 0.15);
    const mid = (latL + latR) * 0.5, half = (latR - latL) * 0.5 + 0.06;
    boxAt(s, mid, y + 5.76, half, 0.24, 0.36, M.iron.id, [58, 60, 66]);
    const pL = latL + 0.09, pR = latR - 0.09;
    const yBot = y + 4.36, yTop = y + 5.78;
    const psF = s - 0.20, back = nBack(f);
    addQuad(M.banner.id, s,
      [pAbs(psF, pL, yBot), pAbs(psF, pR, yBot), pAbs(psF, pR, yTop), pAbs(psF, pL, yTop)],
      [[0, 0], [2.2, 0], [2.2, 1.0], [0, 1.0]], [22, 26, 34], back, 0.98, 1);
    for (const yy of [yBot + 0.02, yTop - 0.13]) {
      addQuad(M.banner.id, s,
        [pAbs(psF - 0.015, pL, yy), pAbs(psF - 0.015, pR, yy), pAbs(psF - 0.015, pR, yy + 0.11), pAbs(psF - 0.015, pL, yy + 0.11)],
        [[0, 0], [2.2, 0], [2.2, 0.06], [0, 0.06]], [228, 184, 74], back, 1.04, 1);
    }
    pixelBannerLines(['START', '0:00'], s, mid, y + 4.62, 0.06, 0.06, M.banner.id, [246, 242, 228], -0.225);
    const lamps = [[214, 64, 52], [238, 190, 72], [92, 186, 116]];
    for (let k = -1; k <= 1; k++) {
      const ll = mid + k * 0.62;
      addQuad(M.glass.id, s,
        [pAbs(s - 0.25, ll - 0.2, y + 5.84), pAbs(s - 0.25, ll + 0.2, y + 5.84),
         pAbs(s - 0.25, ll + 0.2, y + 6.02), pAbs(s - 0.25, ll - 0.2, y + 6.02)],
        [[0, 0], [0.4, 0], [0.4, 0.18], [0, 0.18]], lamps[k + 1], back, 1.16, 1);
    }
    noteLandmark('startGate', s, 1, 'overhead', null, 4.36);
  }

  function finishClockBoard() {
    const s = FINISH;
    const f = frame(s), y = f.y;
    const latL = -(f.L - 0.35), latR = f.R - 0.35;
    const mid = (latL + latR) * 0.5;
    for (const lat of [latL + 0.32, latR - 0.32]) {
      boxAt(s, lat, y + 5.0, 0.10, 0.12, 2.05, M.iron.id, [60, 62, 68]);
    }
    const yBot = y + 5.68, yTop = y + 7.02;
    const psF = s - 0.13, back = nBack(f);
    addQuad(M.banner.id, s,
      [pAbs(psF, latL, yBot), pAbs(psF, latR, yBot), pAbs(psF, latR, yTop), pAbs(psF, latL, yTop)],
      [[0, 0], [3.0, 0], [3.0, 0.8], [0, 0.8]], [20, 24, 32], back, 0.98, 1);
    const cells = 12;
    for (let k = 0; k < cells; k++) {
      const la = latL + (latR - latL) * k / cells, lb = latL + (latR - latL) * (k + 1) / cells;
      const col = k % 2 ? [232, 228, 216] : [26, 28, 34];
      for (const yy of [yBot, yTop - 0.14]) {
        addQuad(M.banner.id, s,
          [pAbs(psF - 0.015, la, yy), pAbs(psF - 0.015, lb, yy), pAbs(psF - 0.015, lb, yy + 0.14), pAbs(psF - 0.015, la, yy + 0.14)],
          [[0, 0], [0.5, 0], [0.5, 0.14], [0, 0.14]], col, back, 1.02, 1);
      }
    }
    pixelBannerLines(['FINISH', '0:00'], s, mid, y + 5.83, 0.075, 0.075, M.banner.id, [246, 242, 226], -0.16);
    for (const lat of [latL + 0.5, latR - 0.5]) {
      addQuad(M.glass.id, s,
        [pAbs(s - 0.17, lat - 0.14, y + 7.06), pAbs(s - 0.17, lat + 0.14, y + 7.06),
         pAbs(s - 0.17, lat + 0.14, y + 7.24), pAbs(s - 0.17, lat - 0.14, y + 7.24)],
        [[0, 0], [0.28, 0], [0.28, 0.18], [0, 0.18]], moodColor([248, 206, 104], [255, 222, 146]), back, 1.12, 1);
    }
    noteLandmark('finishClock', s, 1, 'overhead', null, 5.68);
  }

  function finishCameraTower(s, side, off) {
    const f = frame(s), y = f.y;
    const edge = side < 0 ? f.pL : f.pR;
    const latA = side * (edge + off), latB = side * (edge + off + 0.9);
    const latC = (latA + latB) * 0.5;
    const sA = s - 0.45, sB = s + 0.45;
    landmarkRect('finishCameraTower', sA, sB, Math.min(latA, latB), Math.max(latA, latB), side, 'ground');
    plinth(sA, sB, Math.min(latA, latB), Math.max(latA, latB), y + 0.05, y - 0.6, [126, 122, 114]);
    for (const ds of [-0.34, 0.34]) {
      for (const dl of [-0.34, 0.34]) {
        boxAt(s + ds, latC + dl, y - 0.05, 0.065, 0.065, 4.5, M.iron.id, [58, 60, 66]);
      }
    }
    const nR = nRoad(f, side);
    for (const k of [-1, 1]) {
      const latBrace = side * (edge + off + 0.45);
      addQuad(M.iron.id, s,
        [pAbs(s - 0.30, latBrace, y + 0.35), pAbs(s + 0.30, latBrace, y + 0.35),
         pAbs(s + 0.30, latBrace, y + 4.25), pAbs(s - 0.30, latBrace, y + 4.25)],
        [[0, 0], [0.6, 0], [0.6, 4.2], [0, 4.2]], [82, 84, 90], nR, 0.84, 0.9);
    }
    for (const yy of [y + 1.05, y + 2.2]) {
      addQuad(M.banner.id, s,
        [pAbs(s - 0.42, side * (edge + off + 0.02), yy), pAbs(s + 0.42, side * (edge + off + 0.02), yy),
         pAbs(s + 0.42, side * (edge + off + 0.02), yy + 0.22), pAbs(s - 0.42, side * (edge + off + 0.02), yy + 0.22)],
        [[0, 0], [0.84, 0], [0.84, 0.2], [0, 0.2]], yy > y + 1.5 ? [244, 202, 62] : [32, 34, 40], nR, 0.96, 0.9);
    }
    boxAt(s, latC, y + 4.45, 0.56, 0.52, 0.18, M.iron.id, [64, 66, 72]);
    boxAt(s, latC, y + 4.63, 0.26, 0.32, 0.38, M.iron.id, [42, 44, 50]);
    addQuad(M.glass.id, s,
      [pAbs(s - 0.34, latC - 0.12, y + 4.73), pAbs(s - 0.34, latC + 0.12, y + 4.73),
       pAbs(s - 0.34, latC + 0.12, y + 4.95), pAbs(s - 0.34, latC - 0.12, y + 4.95)],
      [[0, 0], [0.24, 0], [0.24, 0.22], [0, 0.22]], [104, 172, 204], nBack(f), 1.12, 1);
    addQuad(M.glass.id, s,
      [pAbs(s - 0.36, latC - 0.05, y + 4.96), pAbs(s - 0.36, latC + 0.05, y + 4.96),
       pAbs(s - 0.36, latC + 0.05, y + 5.05), pAbs(s - 0.36, latC - 0.05, y + 5.05)],
      [[0, 0], [0.1, 0], [0.1, 0.09], [0, 0.09]], [226, 64, 54], nBack(f), 1.2, 1);
  }

  function finishBoardRun(s0, s1, side) {
    const nPan = Math.max(2, Math.round((s1 - s0) / 1.8));
    for (let k = 0; k < nPan; k++) {
      const sa = s0 + (s1 - s0) * k / nPan, sb = s0 + (s1 - s0) * (k + 1) / nPan, sm = (sa + sb) * 0.5;
      const f = frame(sm), y = f.y, edge = side < 0 ? f.pL : f.pR;
      const lat = side * (edge + 0.045);
      const nR = nRoad(f, side);
      addQuad(M.banner.id, sm,
        [pAbs(sa + 0.04, lat, y + 0.24), pAbs(sb - 0.04, lat, y + 0.24), pAbs(sb - 0.04, lat, y + 1.08), pAbs(sa + 0.04, lat, y + 1.08)],
        [[0, 0], [1.8, 0], [1.8, 0.7], [0, 0.7]], k % 2 ? [188, 52, 42] : [24, 26, 32], nR, 0.98, 1);
      addQuad(M.banner.id, sm,
        [pAbs(sa + 0.12, lat - side * 0.01, y + 0.62), pAbs(sb - 0.12, lat - side * 0.01, y + 0.62),
         pAbs(sb - 0.12, lat - side * 0.01, y + 1.02), pAbs(sa + 0.12, lat - side * 0.01, y + 1.02)],
        [[0, 0], [1.6, 0], [1.6, 0.32], [0, 0.32]], k % 2 ? [238, 232, 216] : [228, 184, 74], nR, 1.0, 1);
      for (let c = 0; c < 4; c++) {
        const a = sa + 0.12 + (sb - sa - 0.24) * c / 4;
        const b = sa + 0.12 + (sb - sa - 0.24) * (c + 1) / 4;
        addQuad(M.banner.id, sm,
          [pAbs(a, lat - side * 0.012, y + 0.3), pAbs(b, lat - side * 0.012, y + 0.3),
           pAbs(b, lat - side * 0.012, y + 0.56), pAbs(a, lat - side * 0.012, y + 0.56)],
          [[0, 0], [0.3, 0], [0.3, 0.24], [0, 0.24]], (c + k) % 2 ? [236, 232, 220] : [26, 28, 34], nR, 1.0, 1);
      }
      addRect(sa, sb, Math.min(side * (edge + 0.01), side * (edge + 0.09)), Math.max(side * (edge + 0.01), side * (edge + 0.09)));
      noteLandmark('finishBoards', sm, side, 'facade', null, null);
      raceStats.finishBoards++;
    }
  }

  function chevronBoard(s, side, mount) {
    const f = frame(s), y = f.y;
    const edge = side < 0 ? f.pL : f.pR;
    const latPlane = mount === 'wall' ? side * (edge + 0.13) : side * (edge + 0.045);
    const botRel = mount === 'wall' ? 0.95 : 0.62;
    const topRel = botRel + 0.86;
    const bpt = function (ss, yy) {
      if (mount === 'wallride') {
        const fss = frame(ss);
        const off = 0.145 + (yy - fss.y - 0.04) * (0.70 / 2.66);
        return pAbs(ss, side * ((side < 0 ? fss.L : fss.R) + off), yy);
      }
      return pAbs(ss, latPlane, yy);
    };
    const yBot = y + botRel, yTop = y + topRel;
    const hw = 0.72;
    const nR = nRoad(f, side);
    addQuad(M.banner.id, s,
      [bpt(s - hw, yBot), bpt(s + hw, yBot), bpt(s + hw, yTop), bpt(s - hw, yTop)],
      [[0, 0], [1.4, 0], [1.4, 0.8], [0, 0.8]], [24, 26, 32], nR, 0.98, 1);
    for (const yy of [yBot + 0.04, yTop - 0.09]) {
      addQuad(M.banner.id, s,
        [bpt(s - hw, yy), bpt(s + hw, yy), bpt(s + hw, yy + 0.05), bpt(s - hw, yy + 0.05)],
        [[0, 0], [1.4, 0], [1.4, 0.06], [0, 0.06]], [246, 240, 224], nR, 1.04, 1);
    }
    const yMid = (yBot + yTop) * 0.5;
    const bar = function (p0s, p0y, p1s, p1y, th) {
      const ds = p1s - p0s, dy = p1y - p0y;
      const len = Math.hypot(ds, dy) || 1;
      const nx = -dy / len * th * 0.5, ny = ds / len * th * 0.5;
      addQuad(M.banner.id, s,
        [bpt(p0s + nx, p0y + ny), bpt(p0s - nx, p0y - ny), bpt(p1s - nx, p1y - ny), bpt(p1s + nx, p1y + ny)],
        [[0, 0], [0.1, 0], [0.1, 0.2], [0, 0.2]], [244, 198, 56], nR, 1.05, 1);
    };
    for (const offs of [-0.38, 0, 0.38]) {
      const sc = s + offs;
      bar(sc - 0.20, yMid + 0.28, sc + 0.12, yMid, 0.13);
      bar(sc - 0.20, yMid - 0.28, sc + 0.12, yMid, 0.13);
    }
    const footOff = mount === 'wallride' ? edge + 0.55 : edge + (mount === 'wall' ? 0.13 : 0.055);
    addRect(s - hw, s + hw, Math.min(side * (footOff - 0.04), side * (footOff + 0.04)), Math.max(side * (footOff - 0.04), side * (footOff + 0.04)));
    noteLandmark('turnChevrons', s, side, 'facade', null, null);
    raceStats.turnChevrons++;
  }

  function jumpSignAt(s, side) {
    const f = frame(s), y = f.y, edge = side < 0 ? f.pL : f.pR;
    const lat = side * (edge + 0.045);
    const sA = s - 0.95, sB = s + 0.95;
    const yBot = y + 0.55, yTop = y + 1.48;
    const nR = nRoad(f, side);
    addQuad(M.banner.id, s,
      [pAbs(sA, lat, yBot), pAbs(sB, lat, yBot), pAbs(sB, lat, yTop), pAbs(sA, lat, yTop)],
      [[0, 0], [1.9, 0], [1.9, 0.95], [0, 0.95]], [238, 196, 56], nR, 0.98, 1);
    for (const yy of [yBot, yTop - 0.06]) {
      addQuad(M.banner.id, s,
        [pAbs(sA, lat - side * 0.01, yy), pAbs(sB, lat - side * 0.01, yy),
         pAbs(sB, lat - side * 0.01, yy + 0.06), pAbs(sA, lat - side * 0.01, yy + 0.06)],
        [[0, 0], [1.9, 0], [1.9, 0.06], [0, 0.06]], [28, 30, 36], nR, 1.0, 1);
    }
    const ts = s - 0.46, tyMid = y + 1.02, lTri = lat - side * 0.012;
    addTri(M.banner.id, s,
      [pAbs(ts - 0.29, lTri, tyMid - 0.28), pAbs(ts + 0.29, lTri, tyMid - 0.28), pAbs(ts, lTri, tyMid + 0.33)],
      [[0, 0], [0.58, 0], [0.29, 0.6]], [28, 30, 36], nR, 1.03, 1);
    addTri(M.banner.id, s,
      [pAbs(ts - 0.19, lat - side * 0.018, tyMid - 0.19), pAbs(ts + 0.19, lat - side * 0.018, tyMid - 0.19), pAbs(ts, lat - side * 0.018, tyMid + 0.20)],
      [[0, 0], [0.38, 0], [0.19, 0.4]], [238, 196, 56], nR, 1.03, 1);
    addQuad(M.banner.id, s,
      [pAbs(ts - 0.035, lat - side * 0.024, tyMid - 0.1), pAbs(ts + 0.035, lat - side * 0.024, tyMid - 0.1),
       pAbs(ts + 0.035, lat - side * 0.024, tyMid + 0.1), pAbs(ts - 0.035, lat - side * 0.024, tyMid + 0.1)],
      [[0, 0], [0.07, 0], [0.07, 0.2], [0, 0.2]], [28, 30, 36], nR, 1.03, 1);
    addQuad(M.banner.id, s,
      [pAbs(ts - 0.035, lat - side * 0.024, tyMid - 0.18), pAbs(ts + 0.035, lat - side * 0.024, tyMid - 0.18),
       pAbs(ts + 0.035, lat - side * 0.024, tyMid - 0.12), pAbs(ts - 0.035, lat - side * 0.024, tyMid - 0.12)],
      [[0, 0], [0.07, 0], [0.07, 0.06], [0, 0.06]], [28, 30, 36], nR, 1.03, 1);
    pixelSideText('JUMP', s + 0.36, lat - side * 0.014, y + 0.842, 0.048, 0.052, M.banner.id, [28, 30, 36], side);
    addRect(sA, sB, Math.min(side * (edge + 0.02), side * (edge + 0.12)), Math.max(side * (edge + 0.02), side * (edge + 0.12)));
    noteLandmark('jumpSigns', s, side, 'facade', null, null);
    raceStats.jumpSigns++;
  }

  function marshalPostAt(s, side, off) {
    const f = frame(s), y = f.y, edge = side < 0 ? f.pL : f.pR;
    const lat = side * (edge + off);
    landmarkRect('marshalPosts', s - 0.16, s + 0.16, lat - 0.15, lat + 0.15, side, 'ground');
    const nR = nRoad(f, side);
    boxAt(s, lat, y - 0.08, 0.13, 0.13, 0.28, M.stone.id, [112, 108, 100]);
    for (let k = 0; k < 4; k++) {
      const ya = y + 0.20 + k * 0.45, yb = ya + 0.45;
      const tint = k % 2 ? [244, 238, 224] : [236, 130, 50];
      addQuad(M.banner.id, s,
        [pAbs(s - 0.055, lat, ya), pAbs(s + 0.055, lat, ya), pAbs(s + 0.055, lat, yb), pAbs(s - 0.055, lat, yb)],
        [[0, 0], [0.11, 0], [0.11, 0.45], [0, 0.45]], tint, nR, 0.96, 1);
      addQuad(M.banner.id, s,
        [pAbs(s, lat - 0.055, ya), pAbs(s, lat + 0.055, ya), pAbs(s, lat + 0.055, yb), pAbs(s, lat - 0.055, yb)],
        [[0, 0], [0.11, 0], [0.11, 0.45], [0, 0.45]], tint, nBack(f), 0.9, 1);
    }
    const top = y + 2.02;
    const flagLat = lat - side * 0.48;
    addQuad(M.iron.id, s,
      [pAbs(s - 0.02, lat, y + 1.82), pAbs(s + 0.02, lat, y + 1.82), pAbs(s + 0.02, lat, top), pAbs(s - 0.02, lat, top)],
      [[0, 0], [0.04, 0], [0.04, 0.2], [0, 0.2]], [70, 70, 76], nBack(f), 0.9, 1);
    addTri(M.banner.id, s,
      [pAbs(s, lat, top), pAbs(s, flagLat, top - 0.12), pAbs(s, lat, top - 0.27)],
      [[0, 0], [0.48, 0], [0, 0.27]], [238, 130, 50], nBack(f), 1.05, 1);
    boxAt(s, lat, y + 1.16, 0.085, 0.075, 0.22, M.iron.id, [48, 50, 56]);
    raceStats.marshalPosts++;
  }

  function standBayAt(s, side, len, depthTarget, rows, tint) {
    const sA = s - len / 2, sB = s + len / 2;
    let maxEdge = 0, minFacade = 99;
    for (let k = 0; k <= 12; k++) {
      const ss = sA + (sB - sA) * k / 12;
      const fs = frame(ss);
      const e = side < 0 ? fs.pL : fs.pR;
      const arch = side < 0 ? fs.L : fs.R;
      maxEdge = Math.max(maxEdge, e);
      minFacade = Math.min(minFacade, arch + apronAt(ss, side) + 0.18);
    }
    const inner = maxEdge + 0.38;
    const outer = Math.min(inner + depthTarget, minFacade - 0.06);
    const depth = Math.max(0.55, outer - inner);
    const outLat = inner + depth;
    const latA = side * inner, latB = side * outLat;
    landmarkRect('extraStands', sA, sB, Math.min(latA, latB), Math.max(latA, latB), side, 'ground');
    const fa = frame(sA), fb = frame(sB), fm = frame(s);
    const yBase = Math.min(fa.y, fb.y);
    plinth(sA, sB, Math.min(latA, latB), Math.max(latA, latB), yBase + 0.04, yBase - 0.55, [130, 124, 112]);
    const rowDepth = depth / rows;
    const nR = nRoad(fm, side);
    for (let r = 0; r < rows; r++) {
      const li = inner + r * rowDepth, lo = li + rowDepth;
      const la = side * li, lb = side * lo;
      const topA = fa.y + 0.42 + r * 0.44, topB = fb.y + 0.42 + r * 0.44;
      addQuad(M.banner.id, s,
        [pAbs(sA, la, fa.y - 0.02), pAbs(sB, la, fb.y - 0.02), pAbs(sB, la, topB), pAbs(sA, la, topA)],
        [[0, 0], [len, 0], [len, 0.38], [0, 0.38]], r % 2 ? [226, 220, 204] : [188, 56, 46], nR, 0.92, 1);
      addQuad(M.wood.id, s,
        [pAbs(sA, la, topA), pAbs(sB, la, topB), pAbs(sB, lb, topB), pAbs(sA, lb, topA)],
        [[0, 0], [len, 0], [len, rowDepth], [0, rowDepth]], [148, 114, 74], [0, 1, 0], 0.9, 1);
    }
    const backA = fa.y + 0.42 + rows * 0.44 + 0.55, backB = fb.y + 0.42 + rows * 0.44 + 0.55;
    addQuad(M.banner.id, s,
      [pAbs(sA, latB, fa.y + 0.08), pAbs(sB, latB, fb.y + 0.08), pAbs(sB, latB, backB), pAbs(sA, latB, backA)],
      [[0, 0], [len, 0], [len, rows * 0.4 + 0.6], [0, rows * 0.4 + 0.6]], tint || [58, 88, 126], nR, 0.96, 1);
    addQuad(M.wood.id, sA,
      [pAbs(sA, latA, fa.y), pAbs(sA, latB, fa.y), pAbs(sA, latB, backA), pAbs(sA, latA, backA)],
      [[0, 0], [depth, 0], [depth, rows * 0.4 + 0.6], [0, rows * 0.4 + 0.6]], [112, 88, 60], nBack(fa), 0.86, 1);
    addQuad(M.wood.id, sB,
      [pAbs(sB, latA, fb.y), pAbs(sB, latB, fb.y), pAbs(sB, latB, backB), pAbs(sB, latA, backB)],
      [[0, 0], [depth, 0], [depth, rows * 0.4 + 0.6], [0, rows * 0.4 + 0.6]], [104, 80, 54], nFwd(fb), 0.84, 1);
    raceStats.extraStands++;
  }

  function fireworkBurst(s, lat, yRel, R, palette, seed, triggerS, id) {
    const c = pAbs(s, lat, surface(s) + yRel);
    beginFestival(id, c, 'burst', { triggerS: triggerS });
    const rng = makeRng(seed >>> 0);
    for (let k = 0; k < 15; k++) {
      const u = rng() * 2 - 1;
      const phi = rng() * Math.PI * 2;
      const rr = Math.sqrt(Math.max(0, 1 - u * u));
      const dx = rr * Math.cos(phi), dy = u, dz = rr * Math.sin(phi);
      let ax = 0, ay = 0, az = 1;
      if (Math.abs(dz) > 0.9) { ax = 1; az = 0; }
      let px = dy * az - dz * ay, py = dz * ax - dx * az, pz = dx * ay - dy * ax;
      const pl = Math.hypot(px, py, pz) || 1;
      px /= pl; py /= pl; pz /= pl;
      const qx = dy * pz - dz * py, qy = dz * px - dx * pz, qz = dx * py - dy * px;
      const len = R * (0.72 + 0.45 * rng());
      const w = 0.16 + 0.13 * rng();
      const col = palette[k % palette.length];
      const r0 = R * 0.16;
      for (const side of [[px, py, pz], [qx, qy, qz]]) {
        const ox = side[0], oy = side[1], oz = side[2];
        addTri(M.banner.id, s,
          [[c[0] + dx * r0 + ox * w, c[1] + dy * r0 + oy * w, c[2] + dz * r0 + oz * w],
           [c[0] + dx * r0 - ox * w, c[1] + dy * r0 - oy * w, c[2] + dz * r0 - oz * w],
           [c[0] + dx * len, c[1] + dy * len, c[2] + dz * len]],
          [[0, 0], [0.25, 0], [0.12, 0.5]], col, null, 1.22, 1);
      }
    }
    addTri(M.banner.id, s, [[c[0] - 0.7, c[1], c[2]], [c[0] + 0.7, c[1], c[2]], [c[0], c[1] + 0.8, c[2]]], [[0, 0], [0.3, 0], [0.15, 0.2]], [255, 248, 222], null, 1.3, 1);
    addTri(M.banner.id, s, [[c[0], c[1] - 0.7, c[2]], [c[0], c[1] + 0.7, c[2]], [c[0] + 0.2, c[1], c[2] + 0.7]], [[0, 0], [0.3, 0], [0.15, 0.2]], [255, 248, 222], null, 1.3, 1);
    endFestival();
    noteSpec();
  }

  function flameCrown(s, latA, latB, yBase, count, scale, id) {
    beginFestival(id, pAbs(s, (latA + latB) * 0.5, yBase), 'flicker', { phase: s * 0.37 });
    const rng = makeRng(((s * 99177) + 17) >>> 0);
    const cols = [[232, 72, 32], [248, 150, 36], [252, 204, 66], [255, 234, 148]];
    for (let k = 0; k < count; k++) {
      const lat = latA + (latB - latA) * (k + 0.5) / count;
      const w = (0.38 + rng() * 0.22) * scale;
      const h = (1.15 + rng() * 0.9) * scale;
      const sway = (rng() - 0.5) * 0.5 * scale;
      addTri(M.banner.id, s,
        [pAbs(s - 0.02, lat - w, yBase), pAbs(s - 0.02, lat + w, yBase), pAbs(s - 0.02, lat + sway, yBase + h)],
        [[0, 0], [0.3, 0], [0.15, 0.6]], cols[k % 2], null, 1.18, 1);
      addTri(M.banner.id, s,
        [pAbs(s - 0.05, lat - w * 0.55, yBase + 0.05), pAbs(s - 0.05, lat + w * 0.55, yBase + 0.05), pAbs(s - 0.05, lat + sway * 0.7, yBase + h * 0.62)],
        [[0, 0], [0.2, 0], [0.1, 0.4]], cols[2 + (k % 2)], null, 1.28, 1);
    }
    endFestival();
    noteSpec();
  }

  function balloonAt(s, lat, yRel, R, colors, opts) {
    opts = opts || {};
    const groupId = opts.group;
    const phase = opts.phase || 0;
    const yC = surface(s) + yRel;
    const H = R * 2.2;
    beginFestival(groupId, pAbs(s, lat, yC), 'bob', { phase: phase });
    const pts = [];
    for (let i = 0; i <= 6; i++) pts.push(pAbs(s, lat, yC - H * 0.5 + H * i / 6));
    sphereAlong(pts, R, 10, M.banner.id, function (i, j) { return colors[j % colors.length]; }, { s: s, amb: 1.02, open: 1 });
    const yBot = yC - H * 0.5;
    boxAt(s, lat, yBot - 2.3, 0.46, 0.46, 0.7, M.wood.id, [136, 102, 62]);
    for (const sl of [-1, 1]) {
      for (const ss of [-1, 1]) {
        tube([pAbs(s + ss * 0.4, lat + sl * 0.4, yBot - 1.65), pAbs(s + sl * 0.55, lat + ss * 0.55, yBot + 0.05)],
          function () { return 0.035; }, 4, M.iron.id, [58, 56, 52], { s: s, amb: 0.85, open: 1 });
      }
    }
    const yD = yBot - 6.6;
    if (opts.disco) {
      tube([pAbs(s, lat, yBot - 2.32), pAbs(s, lat, yD + 2.9)], function () { return 0.055; }, 4, M.iron.id, [58, 56, 52], { s: s, amb: 0.82, open: 1 });
    }
    endFestival();
    noteSpec();
    if (opts.disco) {
      beginFestival('disco', pAbs(s, lat, yD), 'spin', { parent: groupId, phase: phase });
      const dp = [];
      for (let i = 0; i <= 8; i++) dp.push(pAbs(s, lat, yD - 2.9 + 5.8 * i / 8));
      sphereAlong(dp, 2.9, 10, M.glass.id, function (i, j) { return SPARKLE[(i * 3 + j) % SPARKLE.length]; }, { s: s, amb: 1.08, open: 1 });
      const c = pAbs(s, lat, yD);
      for (let k = 0; k < 5; k++) {
        const a = k * Math.PI * 0.4 + 0.3;
        const cx = Math.cos(a) * 4.1, sy = Math.sin(a) * 4.1;
        addTri(M.banner.id, s,
          [[c[0] + cx - 0.25, c[1] + sy, c[2] - 0.4], [c[0] + cx + 0.25, c[1] + sy, c[2] - 0.4], [c[0] + cx, c[1] + sy + 0.2, c[2] + 0.35]],
          [[0, 0], [0.2, 0], [0.1, 0.2]], [255, 246, 196], null, 1.3, 1);
      }
      endFestival();
      noteSpec();
    }
  }

  function blimpAt(s, lat, yRel) {
    const f = frame(s);
    const yC = surface(s) + yRel;
    beginFestival('blimp', pAbs(s, lat, yC), 'blimp', { phase: 0.6 });
    const pts = [];
    for (let i = 0; i <= 8; i++) pts.push(pAbs(s, lat - 11 + 22 * i / 8, yC));
    sphereAlong(pts, 3.5, 10, M.banner.id, function (i, j) {
      if (i === 3 || i === 5) return j % 2 === 0 ? [32, 36, 44] : [238, 232, 218];
      if (i === 1 || i === 7) return [188, 52, 42];
      return [238, 230, 214];
    }, { s: s, amb: 1.02, open: 1 });
    addTri(M.banner.id, s, [pAbs(s, lat + 8.5, yC + 2.1), pAbs(s, lat + 10.6, yC + 2.3), pAbs(s, lat + 10.9, yC + 5.9)], [[0, 0], [0.4, 0], [0.2, 0.6]], [188, 52, 42], null, 1, 1);
    addTri(M.banner.id, s, [pAbs(s, lat + 8.5, yC - 2.1), pAbs(s, lat + 10.6, yC - 2.3), pAbs(s, lat + 10.9, yC - 5.9)], [[0, 0], [0.4, 0], [0.2, 0.6]], [188, 52, 42], null, 1, 1);
    addTri(M.banner.id, s, [pAbs(s + 1.7, lat + 8.7, yC), pAbs(s + 1.9, lat + 10.2, yC + 1.4), pAbs(s + 3.0, lat + 10.4, yC)], [[0, 0], [0.3, 0], [0.15, 0.4]], [188, 52, 42], null, 1, 1);
    addTri(M.banner.id, s, [pAbs(s - 1.7, lat + 8.7, yC), pAbs(s - 1.9, lat + 10.2, yC + 1.4), pAbs(s - 3.0, lat + 10.4, yC)], [[0, 0], [0.3, 0], [0.15, 0.4]], [188, 52, 42], null, 1, 1);
    boxAt(s, lat, yC - 4.9, 2.6, 0.95, 1.18, M.banner.id, [168, 48, 42]);
    for (let k = -2; k <= 2; k++) {
      addQuad(M.glass.id, s,
        [pAbs(s - 0.99, lat + k * 0.85 - 0.3, yC - 4.35), pAbs(s - 0.99, lat + k * 0.85 + 0.3, yC - 4.35),
         pAbs(s - 0.99, lat + k * 0.85 + 0.3, yC - 3.92), pAbs(s - 0.99, lat + k * 0.85 - 0.3, yC - 3.92)],
        [[0, 0], [0.3, 0], [0.3, 0.2], [0, 0.2]], [255, 226, 140], nBack(f), 1.1, 1);
    }
    for (const k of [-1.8, 0, 1.8]) {
      for (const ss of [-0.65, 0.65]) {
        tube([pAbs(s + ss, lat + k, yC - 2.7), pAbs(s + ss * 1.25, lat + k * 1.15, yC - 4.9)],
          function () { return 0.04; }, 4, M.iron.id, [58, 56, 52], { s: s, amb: 0.82, open: 1 });
      }
    }
    endFestival();
    noteSpec();
  }

  function trophyAt(s, side) {
    const f = frame(s), y0 = surface(s);
    const latC = side * ((side > 0 ? f.R : f.L) + 2.35);
    const gold = [240, 196, 70], goldD = [186, 140, 44];
    boxAt(s, latC, y0 + 0.75, 0.72, 0.72, 0.55, M.stone.id, [112, 106, 96]);
    boxAt(s, latC, y0 + 1.3, 0.5, 0.5, 0.28, M.glass.id, goldD);
    const pts = [];
    for (let i = 0; i <= 10; i++) pts.push(pAbs(s, latC, y0 + 1.58 + i * 0.41));
    tube(pts, function (t) {
      if (t < 0.28) return 0.14 + t * 0.25;
      if (t < 0.78) return 0.21 + Math.pow((t - 0.28) / 0.5, 0.8) * 1.0;
      return 1.21 - (t - 0.78) * 0.9;
    }, 8, M.glass.id, function (i, j) {
      return (i + j) % 3 === 0 ? goldD : gold;
    }, { s: s, amb: 0.95, open: 1 });
    for (const sign of [-1, 1]) {
      const hp = [];
      const hs = [0.55, 1.05, 1.35, 1.3, 0.9, 0.45];
      const hy = [4.75, 4.95, 4.55, 3.95, 3.45, 3.15];
      for (let i = 0; i < hs.length; i++) hp.push(pAbs(s + sign * hs[i], latC, y0 + 1.58 + hy[i]));
      tube(hp, function (t) { return 0.11 + 0.04 * Math.sin(Math.PI * t); }, 5, M.glass.id, goldD, { s: s, amb: 0.95, open: 1 });
    }
    const yStar = y0 + 6.15;
    const starC = pAbs(s - 0.04, latC, yStar);
    const sv = [];
    for (let k = 0; k < 16; k++) {
      const a = k * Math.PI / 8;
      const r = k % 2 === 0 ? 0.62 : 0.26;
      sv.push(pAbs(s - 0.04, latC + Math.cos(a) * r, yStar + Math.sin(a) * r));
    }
    for (let k = 0; k < 16; k++) {
      addTri(M.banner.id, s, [starC, sv[k], sv[(k + 1) % 16]],
        [[0.5, 0.5], [0, 0], [1, 0]], [255, 238, 156], nBack(f), 1.25, 1);
    }
    noteSpec();
  }

  function buildSpectacles() {
    let minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
    for (let i = 0; i < n; i++) {
      if (rows[i].cx < minx) minx = rows[i].cx;
      if (rows[i].cx > maxx) maxx = rows[i].cx;
      if (rows[i].cz < minz) minz = rows[i].cz;
      if (rows[i].cz > maxz) maxz = rows[i].cz;
    }
    const seaCell = 36, margin = 120;
    const gx0 = Math.floor((minx - margin) / seaCell) * seaCell;
    const gx1 = Math.ceil((maxx + margin) / seaCell) * seaCell;
    const gz0 = Math.floor((minz - margin) / seaCell) * seaCell;
    const gz1 = Math.ceil((maxz + margin) / seaCell) * seaCell;
    function nearestSeaS(x, z) {
      let bestS = 0, bestD = Infinity;
      for (let k = 0; k < samples.length; k++) {
        const sp = samples[k];
        const dx = sp.x - x, dz = sp.z - z;
        const d = dx * dx + dz * dz;
        if (d < bestD) { bestD = d; bestS = sp.s; }
      }
      return { s: bestS, d: Math.sqrt(bestD) };
    }
    for (let x = gx0; x < gx1; x += seaCell) {
      for (let z = gz0; z < gz1; z += seaCell) {
        const cx = x + seaCell * 0.5, cz = z + seaCell * 0.5;
        const near = nearestSeaS(cx, cz);
        const farT = Math.max(0, Math.min(1, (near.d - 16) / 260));
        const wave = Math.sin(cx * 0.031 + cz * 0.017) * 0.5 + Math.sin(cx * 0.023 - cz * 0.039) * 0.5;
        const tint = [
          Math.max(32, Math.min(132, Math.round(44 + farT * 32 + wave * 2.2))),
          Math.max(54, Math.min(178, Math.round(86 + farT * 40 + wave * 3.2))),
          Math.max(64, Math.min(196, Math.round(104 + farT * 36 + wave * 3.2)))
        ];
        addQuad(M.water.id, near.s,
          [[x, SEA_Y, z], [x + seaCell, SEA_Y, z], [x + seaCell, SEA_Y, z + seaCell], [x, SEA_Y, z + seaCell]],
          [[0, 0], [seaCell * 0.05, 0], [seaCell * 0.05, seaCell * 0.05], [0, seaCell * 0.05]],
          tint, [0, 1, 0], 0.92, 1);
      }
    }
    // Low distant coastal ridges close the horizon beyond the water.
    {
      const layers = [
        { pad: 6, hMin: 6, hMax: 11, tint: [130, 152, 166] },
        { pad: 28, hMin: 11, hMax: 19, tint: [148, 168, 180] }
      ];
      for (const layer of layers) {
        const x0 = gx0 - layer.pad, x1 = gx1 + layer.pad, z0 = gz0 - layer.pad, z1 = gz1 + layer.pad;
        const segs = 8;
        const hAt = function (side, k) {
          const t = k / segs;
          const w = Math.sin((side * 3.1 + t * 9.7) * 1.7) * 0.5 + Math.sin((side * 1.3 + t * 17.3) * 0.9) * 0.5;
          return layer.hMin + (layer.hMax - layer.hMin) * (0.5 + 0.5 * w);
        };
        for (let side = 0; side < 4; side++) {
          for (let k = 0; k < segs; k++) {
            const t0 = k / segs, t1 = (k + 1) / segs;
            const h0 = hAt(side, k), h1 = hAt(side, k + 1);
            let a, b, c2, d2, nrm, midx, midz;
            if (side === 0) {
              const xa = x0 + (x1 - x0) * t0, xb = x0 + (x1 - x0) * t1;
              a = [xa, SEA_Y, z0]; b = [xb, SEA_Y, z0]; c2 = [xb, SEA_Y + h1, z0]; d2 = [xa, SEA_Y + h0, z0];
              nrm = [0, 0, 1]; midx = (xa + xb) * 0.5; midz = z0;
            } else if (side === 1) {
              const xa = x0 + (x1 - x0) * t0, xb = x0 + (x1 - x0) * t1;
              a = [xb, SEA_Y, z1]; b = [xa, SEA_Y, z1]; c2 = [xa, SEA_Y + h0, z1]; d2 = [xb, SEA_Y + h1, z1];
              nrm = [0, 0, -1]; midx = (xa + xb) * 0.5; midz = z1;
            } else if (side === 2) {
              const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
              a = [x0, SEA_Y, zb]; b = [x0, SEA_Y, za]; c2 = [x0, SEA_Y + h0, za]; d2 = [x0, SEA_Y + h1, zb];
              nrm = [1, 0, 0]; midx = x0; midz = (za + zb) * 0.5;
            } else {
              const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
              a = [x1, SEA_Y, za]; b = [x1, SEA_Y, zb]; c2 = [x1, SEA_Y + h1, zb]; d2 = [x1, SEA_Y + h0, za];
              nrm = [-1, 0, 0]; midx = x1; midz = (za + zb) * 0.5;
            }
            const near = nearestSeaS(midx, midz);
            addQuad(M.plaster.id, near.s, [a, b, c2, d2],
              [[0, 0], [0.25, 0], [0.25, 0.02], [0, 0.02]], layer.tint, nrm, 1.16, 1);
          }
        }
      }
    }
    noteSpec();
    const wrng = makeRng(0x5ea51de);
    for (let i = 0; i < 62; i++) {
      const s = 150 + wrng() * 342;
      const d = 5 + wrng() * 34;
      const w = 1.1 + wrng() * 1.7;
      const p0 = seaPoint(s - w, d, 0.1), p1 = seaPoint(s + w, d + (wrng() - 0.5) * 0.6, 0.1), p2 = seaPoint(s, d + 0.42, 0.1);
      addTri(M.banner.id, s, [p0, p1, p2], [[0, 0], [0.2, 0], [0.1, 0.2]], [184, 216, 222], [0, 1, 0], 1.05, 1);
    }
    // Lanterna lighthouse
    {
      const ls = 190, latL = seaLat(ls, 26, 1);
      const rockPts = [];
      for (let i = 0; i <= 2; i++) rockPts.push(pAbs(ls, latL, SEA_Y - 0.4 + i * 2.6));
      tube(rockPts, function (t) { return 5.4 - t * 2.0; }, 7, M.stone.id, function (i) { return i === 0 ? [78, 76, 72] : [102, 98, 90]; }, { s: ls, amb: 0.85, open: 1 });
      const baseY = SEA_Y + 4.8, topY = -14;
      const tw = [];
      for (let i = 0; i <= 10; i++) tw.push(pAbs(ls, latL, baseY + (topY - baseY) * i / 10));
      tube(tw, function (t) { return 2.95 - 1.05 * t; }, 8, M.stone.id, function (i) {
        return Math.floor(i / 2) % 2 === 0 ? [204, 190, 162] : [168, 154, 130];
      }, { s: ls, amb: 0.95, open: 1 });
      tube([pAbs(ls, latL, topY), pAbs(ls, latL, topY + 1.7)], function (t) { return t < 0.45 ? 3.25 : 2.1; }, 8, M.stone.id, [188, 176, 152], { s: ls, amb: 0.95, open: 1 });
      tube([pAbs(ls, latL, topY + 1.7), pAbs(ls, latL, topY + 2.1)], function () { return 1.45; }, 8, M.stone.id, [214, 204, 182], { s: ls, amb: 0.95, open: 1 });
      tube([pAbs(ls, latL, topY + 2.1), pAbs(ls, latL, topY + 5.5)], function () { return 1.35; }, 8, M.glass.id, moodColor([252, 236, 168], [255, 230, 152]), { s: ls, amb: 1.15, open: 1 });
      tube([pAbs(ls, latL, topY + 5.5), pAbs(ls, latL, topY + 8.2)], function (t) { return 1.85 - 1.75 * t; }, 8, M.roof.id, [88, 102, 118], { s: ls, amb: 0.95, open: 1 });
      tube([pAbs(ls, latL, topY + 8.2), pAbs(ls, latL, topY + 9.7)], function (t) { return 0.5 - 0.32 * t; }, 6, M.glass.id, moodColor([255, 216, 92], [255, 226, 124]), { s: ls, amb: 1.2, open: 1 });
      foamRing(ls, latL, 7.4, 0x11a);
      noteSpec();
    }
    // giant rubber duck
    {
      const ds = 203, dC = seaLat(ds, 20, 1);
      const bodyY = SEA_Y + 4.0;
      const bpts = [];
      for (let i = 0; i <= 6; i++) bpts.push(pAbs(ds, dC - 7 + 14 * i / 6, bodyY));
      sphereAlong(bpts, 4.2, 9, M.banner.id, [248, 206, 60], { s: ds, amb: 1.05, open: 1 });
      const hLat = dC - 5.6, hY = SEA_Y + 9.8;
      const hpts = [];
      for (let i = 0; i <= 6; i++) hpts.push(pAbs(ds, hLat, hY - 3.1 + 6.2 * i / 6));
      sphereAlong(hpts, 3.1, 9, M.banner.id, [250, 210, 66], { s: ds, amb: 1.05, open: 1 });
      const bp = [];
      for (let i = 0; i <= 4; i++) bp.push(pAbs(ds, hLat - 2.4 - i * 0.95, hY - 0.5 - i * 0.35));
      tube(bp, function (t) { return 1.35 - 1.05 * t; }, 5, M.banner.id, [238, 130, 36], { s: ds, amb: 1.05, open: 1 });
      const f = frame(ds);
      for (const sd of [-1, 1]) {
        const sL = ds + sd * 1.35;
        addQuad(M.glass.id, ds,
          [pAbs(sL - 1.02, hLat - 3.22, hY + 0.15), pAbs(sL + 1.02, hLat - 3.22, hY + 0.15),
           pAbs(sL + 1.02, hLat - 3.22, hY + 0.95), pAbs(sL - 1.02, hLat - 3.22, hY + 0.95)],
          [[0, 0], [0.4, 0], [0.4, 0.3], [0, 0.3]], [18, 20, 26], nRoad(f, 1), 1.05, 1);
      }
      addQuad(M.glass.id, ds,
        [pAbs(ds - 0.34, hLat - 3.26, hY + 0.42), pAbs(ds + 0.34, hLat - 3.26, hY + 0.42),
         pAbs(ds + 0.34, hLat - 3.26, hY + 0.78), pAbs(ds - 0.34, hLat - 3.26, hY + 0.78)],
        [[0, 0], [0.3, 0], [0.3, 0.1], [0, 0.1]], [18, 20, 26], nRoad(f, 1), 1.05, 1);
      foamRing(ds, dC, 10.5, 0xd0c);
      noteSpec();
    }
    // whale tail
    {
      const ws = 490, wC = seaLat(ws, 20, 1);
      beginFestival('whale', pAbs(ws, wC, SEA_Y), 'sway', { phase: 1.1 });
      const stemRel = [[0, 0, 0], [0.1, 0.05, 3], [0.25, 0.1, 6.8], [0.42, 0.08, 10.5], [0.55, -0.03, 13.8], [0.62, -0.12, 16.4]];
      const stemPts = stemRel.map(function (o) { return pAbs(ws + o[0], wC + o[1], SEA_Y + o[2]); });
      tube(stemPts, function (t) { return 2.25 - 1.15 * t; }, 6, M.banner.id, function (i) {
        return i % 2 === 0 ? [42, 74, 100] : [74, 110, 134];
      }, { s: ws, amb: 0.98, open: 1 });
      for (const sign of [-1, 1]) {
        const lobeRel = [[0, 16.2], [0.75, 17.3], [2.1, 19.1], [3.8, 20.5], [5.5, 21.3], [6.6, 21.8]];
        const lobe = lobeRel.map(function (o) { return pAbs(ws + sign * o[0], wC + sign * o[0] * 0.015, SEA_Y + o[1]); });
        tube(lobe, function (t) { return 0.45 + 1.65 * Math.sin(Math.PI * (0.12 + 0.78 * t)); }, 6, M.banner.id, function (i) {
          return i % 2 === 0 ? [40, 72, 98] : [96, 132, 156];
        }, { s: ws, amb: 0.98, open: 1, scaleN: 0.2, scaleB: 1 });
      }
      endFestival();
      foamRing(ws, wC, 7.2, 0x7a11);
      noteSpec();
    }
    // kraken
    {
      const teal = [30, 100, 104], mint = [152, 214, 196];
      const tentacle = function (s0, dLat, offs, r0, r1, baseCol, bandCol, seed, id) {
        const lat0 = seaLat(s0, dLat, 1);
        const pts = offs.map(function (o) { return pAbs(s0 + o[0], lat0 + o[1], SEA_Y + o[2]); });
        beginFestival(id, pAbs(s0, lat0, SEA_Y), 'sway', { phase: s0 * 0.13 + dLat * 0.04 });
        tube(pts, function (t) { return r0 + (r1 - r0) * t; }, 6, M.banner.id, function (i) {
          return i % 2 === 0 ? baseCol : bandCol;
        }, { s: s0, amb: 0.98, open: 1 });
        endFestival();
        foamRing(s0, lat0, 4.5 + r0 * 1.8, seed);
        return { s0: s0, lat0: lat0, offs: offs, r0: r0, r1: r1 };
      };
      tentacle(454, 10, [[0, 0, 0], [0.1, 0.9, 2.5], [0.3, 1.8, 6], [0.7, 2.4, 9.5], [1.3, 2.2, 12], [2.0, 1.0, 13.6], [2.6, -0.6, 14], [3.0, -2.2, 12.2]], 1.55, 0.22, teal, mint, 0x7e1, 'kraken1');
      const arch = tentacle(462, 8, [[0, 0, 0], [0.2, -0.4, 4.5], [0.5, -1.8, 9.5], [0.8, -4.2, 14.5], [1.1, -7.2, 19.5], [1.35, -10.4, 23.6], [1.55, -13.4, 26], [1.7, -15.6, 25.2], [1.8, -17.2, 22.5]], 1.7, 0.26, [46, 104, 116], [164, 222, 204], 0x7e2, 'kraken2');
      let minClear = 99;
      for (let i = 0; i < arch.offs.length; i++) {
        const o = arch.offs[i];
        const ss = arch.s0 + o[0];
        const lat = arch.lat0 + o[1];
        const fw = frame(ss);
        if (lat <= fw.R + 1.0 && lat >= -(fw.L + 1.0)) {
          const y = SEA_Y + o[2];
          const rad = arch.r0 + (arch.r1 - arch.r0) * (i / (arch.offs.length - 1));
          const clear = y - rad - surface(ss);
          if (clear < minClear) minClear = clear;
        }
      }
      if (minClear === 99) minClear = 16;
      tentacle(474, 22, [[0, 0, 0], [0.2, 0.8, 4], [0.6, 1.4, 9], [1.2, 0.8, 13], [1.8, -0.8, 15.5], [2.4, -2.4, 14.2]], 1.25, 0.2, teal, mint, 0x7e3, 'kraken3');
      tentacle(484, 12, [[0, 0, 0], [0.1, 1.0, 4], [0.4, 1.8, 9], [0.8, 1.4, 13.5], [1.3, 0.2, 16.5], [1.9, -1.4, 17.6], [2.5, -2.8, 15.6]], 1.35, 0.22, [46, 104, 116], [164, 222, 204], 0x7e4, 'kraken4');
      noteSpec(minClear);
    }
    // sky parade
    balloonAt(18, seaLat(18, 7, 1), 28, 4.2, [[56, 128, 82], [240, 236, 224], [194, 54, 46]], { group: 'balloonStart', phase: 0.3 });
    balloonAt(195, seaLat(195, 16, 1), 24, 4.6, [[54, 126, 80], [242, 238, 226], [192, 52, 44]], { group: 'balloonPiazza', phase: 1.7, disco: true });
    balloonAt(492, seaLat(492, 26, 1), 26, 4.4, [[58, 120, 176], [244, 198, 78], [242, 238, 228]], { group: 'balloonFinish', phase: 3.1 });
    blimpAt(466, 0, 40);
    fireworkBurst(88, -6, 44, 5.5, [[255, 90, 140], [255, 214, 86], [255, 255, 240]], 0x921, 88, 'burst0');
    fireworkBurst(124, 16, 46, 6.2, [[92, 220, 255], [255, 214, 86], [180, 255, 150]], 0x922, 118.5, 'burst1');
    fireworkBurst(177, 16, 46, 6.0, [[255, 96, 150], [126, 224, 255], [255, 232, 120]], 0x923, 174.5, 'burst2');
    fireworkBurst(196, 20, 48, 6.8, [[255, 96, 150], [126, 224, 255], [255, 232, 120]], 0x924, 196, 'burst3');
    fireworkBurst(264, 16, 46, 6.4, [[255, 232, 120], [255, 110, 92], [160, 255, 190]], 0x925, 260, 'burst4');
    fireworkBurst(330, -6, 44, 5.8, [[150, 220, 255], [255, 120, 180], [255, 240, 180]], 0x926, 330, 'burst5');
    fireworkBurst(408, 12, 44, 6.0, [[255, 96, 150], [255, 232, 120], [140, 220, 255]], 0x927, 408, 'burst6');
    fireworkBurst(444, -10, 46, 7.0, [[255, 232, 120], [255, 110, 92], [160, 255, 190]], 0x928, 438, 'burst7');
    // force banner and masts
    {
      const bs = FINISH + 12;
      const f = frame(bs), y0 = surface(bs);
      const latL = -(f.L + 2.2), latR = f.R + 2.2;
      const yBot = y0 + 7.2, yTop = y0 + 9.9;
      boxAt(bs, latR, y0, 0.09, 0.09, 10.2, M.iron.id, [64, 62, 58]);
      boxAt(bs, latL, y0, 0.09, 0.09, 10.2, M.iron.id, [64, 62, 58]);
      addRect(bs - 0.18, bs + 0.18, latR - 0.16, latR + 0.16);
      addRect(bs - 0.18, bs + 0.18, latL - 0.16, latL + 0.16);
      const latC = (latL + latR) * 0.5;
      const halfW = (latR - latL) * 0.5 - 0.12;
      addQuad(M.banner.id, bs,
        [pAbs(bs, latC - halfW, yBot), pAbs(bs, latC + halfW, yBot), pAbs(bs, latC + halfW, yTop), pAbs(bs, latC - halfW, yTop)],
        [[0, 0], [2, 0], [2, 0.5], [0, 0.5]], [22, 26, 36], nBack(f), 0.98, 1);
      const nCheck = 18, cw = (halfW * 2) / nCheck;
      for (let k = 0; k < nCheck; k++) {
        const l0 = latC - halfW + k * cw, l1 = l0 + cw;
        const col = k % 2 === 0 ? [238, 234, 224] : [188, 52, 42];
        for (const yy of [yBot + 0.02, yTop - 0.26]) {
          addQuad(M.banner.id, bs,
            [pAbs(bs - 0.01, l0, yy), pAbs(bs - 0.01, l1, yy), pAbs(bs - 0.01, l1, yy + 0.24), pAbs(bs - 0.01, l0, yy + 0.24)],
            [[0, 0], [1, 0], [1, 1], [0, 1]], col, nBack(f), 1.0, 1);
        }
      }
      pixelBannerLine('FORZA', bs, latC, yBot + 0.52, 0.27, 0.27, M.banner.id, [250, 202, 72], -0.04);
      tube([pAbs(bs, latR, y0 + 10.15), pAbs(bs, latC + halfW * 0.92, yTop - 0.05)], function () { return 0.04; }, 4, M.iron.id, [58, 56, 52], { s: bs, amb: 0.85, open: 1 });
      tube([pAbs(bs, latL, y0 + 10.15), pAbs(bs, latC - halfW * 0.92, yTop - 0.05)], function () { return 0.04; }, 4, M.iron.id, [58, 56, 52], { s: bs, amb: 0.85, open: 1 });
      noteSpec(7.2);
    }
    trophyAt(FINISH + 40, 1);
    const sA1 = (COURSE.jumps[0].lip + COURSE.jumps[0].landing) / 2;
    const sA3 = (COURSE.jumps[1].lip + COURSE.jumps[1].landing) / 2;
    const sA2 = (COURSE.jumps[2].lip + COURSE.jumps[2].landing) / 2;
    const fA = frame(sA1); flameCrown(sA1, -(fA.L - 0.05), fA.R - 0.05, fA.y + 5.35 - 0.02, 6, 1.25, 'flame1');
    const fB = frame(sA3); flameCrown(sA3, -(fB.L - 0.05), fB.R - 0.05, fB.y + 5.0 - 0.02, 6, 1.25, 'flame3');
    const fC = frame(sA2); flameCrown(sA2, -(fC.L - 0.05), fC.R - 0.05, fC.y + 6.15 - 0.02, 6, 1.35, 'flame2');
    const fD = frame(FINISH); flameCrown(FINISH, -(fD.L + 0.02), fD.R + 0.02, fD.y + 5.03, 7, 1.45, 'flameF');
  }

  function buildHarbourWorks() {
    function seaP(ss, d, dy) {
      return pAbs(ss, seaLat(ss, d, 1), SEA_Y + dy);
    }
    function arm(sA, sB, d) {
      const step = 8;
      for (let ss = sA; ss < sB - 0.01; ss += step) {
        const se = Math.min(sB, ss + step), sm = (ss + se) * 0.5;
        const f = frame(sm);
        addQuad(M.darkStone.id, sm,
          [seaP(ss, d - 1.6, -1.5), seaP(se, d - 1.6, -1.5), seaP(se, d - 1.2, 4.4), seaP(ss, d - 1.2, 4.4)],
          [[ss * 0.2, 0], [se * 0.2, 0], [se * 0.2, 1.4], [ss * 0.2, 1.4]], [112, 110, 104], nRoad(f, 1), 0.98, 1);
        addQuad(M.stone.id, sm,
          [seaP(ss, d - 1.2, 4.4), seaP(se, d - 1.2, 4.4), seaP(se, d + 1.8, 4.2), seaP(ss, d + 1.8, 4.2)],
          [[ss * 0.2, 0], [se * 0.2, 0], [se * 0.2, 1.2], [ss * 0.2, 1.2]], [142, 138, 128], [0, 1, 0], 1.0, 1);
      }
      for (const bs of [sA + 0.5, sB - 0.5]) {
        const lat = seaLat(bs, d - 0.2, 1);
        boxAt(bs, lat, SEA_Y + 4.3, 0.35, 0.35, 0.9, M.stone.id, [156, 152, 140]);
        boxAt(bs, lat, SEA_Y + 5.2, 0.18, 0.18, 0.5, M.glass.id, moodColor([238, 206, 110], [255, 218, 134]));
      }
    }
    arm(173, 211, 40);
    arm(428, 496, 41);
    noteLandmark('harbourBreakwater', 190, 1, 'sea', 30, null);
    const cranes = [[184, 40, 1.0], [201, 40, 0.92], [468, 41, 0.95]];
    for (const cr of cranes) {
      const cs = cr[0], cd = cr[1], sc = cr[2];
      const lat = seaLat(cs, cd - 0.3, 1);
      const baseY = SEA_Y + 4.2;
      const f = frame(cs);
      boxAt(cs, lat, baseY, 1.5 * sc, 1.7 * sc, 1.15 * sc, M.concrete.id, [118, 114, 104]);
      tube([pAbs(cs, lat, baseY + 1.1 * sc), pAbs(cs, lat, baseY + 29.0 * sc)],
        function () { return 0.48 * sc; }, 4, M.iron.id, [72, 74, 82], { s: cs, amb: 0.95, open: 1 });
      const topY = baseY + 28.3 * sc;
      tube([pAbs(cs, lat - 12 * sc, topY - 1.8 * sc), pAbs(cs, lat, topY + 1.2 * sc), pAbs(cs, lat + 4.4 * sc, topY + 0.8 * sc)],
        function (t) { return (0.30 - 0.16 * t) * sc; }, 4, M.iron.id, [74, 76, 84], { s: cs, amb: 0.95, open: 1 });
      tube([pAbs(cs, lat - 4.2 * sc, topY + 0.7 * sc), pAbs(cs, lat - 12 * sc, topY - 1.8 * sc)],
        function () { return 0.05 * sc; }, 4, M.iron.id, [56, 58, 64], { s: cs, amb: 0.9, open: 1 });
      boxAt(cs, lat - 0.2 * sc, topY - 0.6 * sc, 0.7 * sc, 0.75 * sc, 1.4 * sc, M.banner.id, [226, 188, 74]);
      boxAt(cs, lat - 3.6 * sc, topY - 1.2 * sc, 0.8 * sc, 0.9 * sc, 1.0 * sc, M.concrete.id, [106, 102, 94]);
      addQuad(M.glass.id, cs,
        [pAbs(cs - 0.12, lat + 3.8 * sc, topY + 0.1 * sc), pAbs(cs + 0.12, lat + 3.8 * sc, topY + 0.1 * sc),
         pAbs(cs + 0.12, lat + 3.8 * sc, topY + 0.80 * sc), pAbs(cs - 0.12, lat + 3.8 * sc, topY + 0.80 * sc)],
        [[0, 0], [0.24, 0], [0.24, 0.7], [0, 0.7]], moodColor([255, 232, 160], [255, 236, 174]), nBack(f), 1.12, 1);
    }
    noteLandmark('harbourCranes', 190, 1, 'sea', 30, null);
  }

  function buildLife() {
    function noteLife(clear) {
      if (clear < lifeStats.seaClearance) lifeStats.seaClearance = clear;
    }
    function lifeBox(pAt, sTag, nF, nB, nOut, nIn, cs, cl, y0, hLat, hS, h, matId, tint) {
      const amb = 0.93;
      const uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
      addQuad(matId, sTag,
        [pAt(cs - hS, cl - hLat, y0), pAt(cs - hS, cl + hLat, y0), pAt(cs - hS, cl + hLat, y0 + h), pAt(cs - hS, cl - hLat, y0 + h)],
        uv, tint, nB, amb, 1);
      addQuad(matId, sTag,
        [pAt(cs + hS, cl - hLat, y0), pAt(cs + hS, cl + hLat, y0), pAt(cs + hS, cl + hLat, y0 + h), pAt(cs + hS, cl - hLat, y0 + h)],
        uv, tint, nF, amb, 1);
      addQuad(matId, sTag,
        [pAt(cs - hS, cl - hLat, y0), pAt(cs + hS, cl - hLat, y0), pAt(cs + hS, cl - hLat, y0 + h), pAt(cs - hS, cl - hLat, y0 + h)],
        uv, tint, nIn, amb, 1);
      addQuad(matId, sTag,
        [pAt(cs - hS, cl + hLat, y0), pAt(cs + hS, cl + hLat, y0), pAt(cs + hS, cl + hLat, y0 + h), pAt(cs - hS, cl + hLat, y0 + h)],
        uv, tint, nOut, amb, 1);
      addQuad(matId, sTag,
        [pAt(cs - hS, cl - hLat, y0 + h), pAt(cs - hS, cl + hLat, y0 + h), pAt(cs + hS, cl + hLat, y0 + h), pAt(cs + hS, cl - hLat, y0 + h)],
        uv, tint.map(function (c) { return Math.round(c * 0.9); }), [0, 1, 0], 0.95, 1);
    }
    function boatAt(s, d, idx) {
      const lat0 = seaLat(s, d, 1), f = frame(s);
      const back = nBack(f), fwd = nFwd(f), nOut = nRoad(f, -1), nIn = nRoad(f, 1);
      const pAt = function (ds, dl, dy) { return pAbs(s + ds, lat0 + dl, SEA_Y + dy); };
      beginFestival('boat' + idx, pAbs(s, lat0, SEA_Y + 0.3), 'loop', {
        kind: 'life', phase: idx * 1.9,
        loop: { turn: 0, heave: 0.22, sway: 0.10, roll: 0.06, pitch: 0.035, freq: 0.8 + idx * 0.11, pulse: 0 }
      });
      const hullCol = [[190, 58, 46], [58, 92, 130], [72, 116, 86]][idx % 3];
      const hullDark = hullCol.map(function (c) { return Math.round(c * 0.8); });
      const sec = [[-2.7, 0.78], [-1.4, 0.95], [1.15, 0.88], [2.7, 0.16]];
      const yBot = -0.35, yDeck = 0.78;
      for (let k = 0; k < sec.length - 1; k++) {
        const a0 = sec[k], a1 = sec[k + 1];
        for (const side of [-1, 1]) {
          addQuad(M.banner.id, s,
            [pAt(a0[0], side * a0[1], yBot), pAt(a1[0], side * a1[1], yBot),
             pAt(a1[0], side * a1[1], yDeck), pAt(a0[0], side * a0[1], yDeck)],
            [[0, 0], [0.9, 0], [0.9, 0.45], [0, 0.45]], hullCol, side > 0 ? nOut : nIn, 0.95, 1);
        }
        addQuad(M.wood.id, s,
          [pAt(a0[0], -a0[1], yDeck), pAt(a1[0], -a1[1], yDeck), pAt(a1[0], a1[1], yDeck), pAt(a0[0], a0[1], yDeck)],
          [[0, 0], [0.6, 0], [0.6, 0.4], [0, 0.4]], [154, 118, 78], [0, 1, 0], 0.9, 1);
      }
      addQuad(M.banner.id, s,
        [pAt(-2.7, -0.78, yBot), pAt(-2.7, 0.78, yBot), pAt(-2.7, 0.78, yDeck), pAt(-2.7, -0.78, yDeck)],
        [[0, 0], [0.6, 0], [0.6, 0.5], [0, 0.5]], hullDark, back, 0.9, 1);
      for (const side of [-1, 1]) {
        addQuad(M.banner.id, s,
          [pAt(-1.4, side * 0.96, 0.52), pAt(1.15, side * 0.89, 0.52), pAt(1.15, side * 0.89, yDeck), pAt(-1.4, side * 0.96, yDeck)],
          [[0, 0], [1.2, 0], [1.2, 0.16], [0, 0.16]], [236, 232, 220], side > 0 ? nOut : nIn, 0.98, 1);
      }
      lifeBox(pAt, s, fwd, back, nOut, nIn, -0.55, 0, yDeck, 0.52, 0.72, 0.86, M.banner.id, [232, 228, 214]);
      lifeBox(pAt, s, fwd, back, nOut, nIn, -0.55, 0, yDeck + 0.86, 0.58, 0.78, 0.1, M.banner.id, hullCol);
      for (const side of [-1, 1]) {
        addQuad(M.glass.id, s,
          [pAt(-1.0, side * 1.04, yDeck + 0.34), pAt(-0.1, side * 1.04, yDeck + 0.34),
           pAt(-0.1, side * 1.04, yDeck + 0.66), pAt(-1.0, side * 1.04, yDeck + 0.66)],
          [[0, 0], [0.5, 0], [0.5, 0.22], [0, 0.22]], [26, 34, 44], side > 0 ? nOut : nIn, 0.85, 1);
      }
      lifeBox(pAt, s, fwd, back, nOut, nIn, 0.35, 0, yDeck, 0.045, 0.045, 3.2, M.iron.id, [168, 164, 154]);
      addTri(M.banner.id, s,
        [pAt(0.35, 0, yDeck + 3.12), pAt(1.1, 0, yDeck + 2.86), pAt(0.35, 0, yDeck + 2.68)],
        [[0, 0], [0.4, 0], [0, 0.24]], idx === 1 ? [58, 88, 126] : [190, 52, 42], nOut, 1, 1);
      addTri(M.banner.id, s,
        [pAt(0.35, 0, yDeck + 3.12), pAt(1.1, 0, yDeck + 2.86), pAt(0.35, 0, yDeck + 2.68)],
        [[0, 0], [0.4, 0], [0, 0.24]], idx === 1 ? [58, 88, 126] : [190, 52, 42], nIn, 1, 1);
      endFestival();
      noteLife(d - 1.25);
    }
    function gullFlock(s, d, idx) {
      const latC = seaLat(s, d, 1);
      const yFly = SEA_Y + 16.5 + idx * 1.6;
      const dir = idx % 2 ? -1 : 1;
      beginFestival('gulls' + idx, pAbs(s, latC, yFly), 'loop', {
        kind: 'life', phase: idx * 1.7,
        loop: { turn: dir * (0.22 + idx * 0.03), heave: 0.35, sway: 0.25, roll: 0.03, pitch: 0.025, freq: 0.55, pulse: 0 }
      });
      const pAt = function (ds, dl, dy) { return pAbs(s + ds, latC + dl, yFly + dy); };
      const birdCols = [[242, 242, 236], [226, 228, 224], [250, 246, 234]];
      for (let i = 0; i < 5; i++) {
        const ang = i * Math.PI * 2 / 5 + idx * 0.8;
        const rad = 5.6 + ((i * 3 + idx) % 3) * 1.1;
        const cx = Math.cos(ang) * rad, cz = Math.sin(ang) * rad;
        const tx = -Math.sin(ang) * dir, tz = Math.cos(ang) * dir;
        const rx = Math.cos(ang), rz = Math.sin(ang);
        const cy = ((i * 7 + idx * 3) % 5) * 0.32 - 0.55;
        const nose = pAt(cx + tx * 0.42, cz + tz * 0.42, cy + 0.06);
        const tail = pAt(cx - tx * 0.42, cz - tz * 0.42, cy);
        const wingIn = pAt(cx + rx * 0.78 + tx * 0.02, cz + rz * 0.78 + tz * 0.02, cy + 0.1);
        const wingOut = pAt(cx - rx * 0.78 + tx * 0.02, cz - rz * 0.78 + tz * 0.02, cy + 0.1);
        const col = birdCols[i % birdCols.length];
        for (const sd of [1, -1]) {
          addTri(M.banner.id, s, [nose, wingIn, tail], [[0, 0], [0.5, 0], [0.15, 0.28]], col, [0, sd, 0], 1.08, 1);
          addTri(M.banner.id, s, [nose, tail, wingOut], [[0, 0], [0.15, 0.28], [0.5, 0]], col, [0, sd, 0], 1.08, 1);
        }
      }
      endFestival();
      noteLife(d - 8.8);
    }
    function ferry() {
      const s0 = 120, d0 = 92;
      const lat0 = seaLat(s0, d0, 1);
      const yW = SEA_Y + 0.8;
      const P = pAbs(s0, lat0, yW);
      const pF = pAbs(s0 + 1, lat0, yW), pL = pAbs(s0, lat0 + 1, yW);
      let fx = pF[0] - P[0], fz = pF[2] - P[2];
      const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
      let rx = pL[0] - P[0], rz = pL[2] - P[2];
      const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl;
      const nF = [fx, 0, fz], nB = [-fx, 0, -fz], nOut = [rx, 0, rz], nIn = [-rx, 0, -rz];
      const pts = [];
      const addP = function (ss, dd) { pts.push(pAbs(ss, seaLat(ss, dd, 1), yW)); };
      for (let k = 0; k <= 18; k++) addP(120 + (450 - 120) * k / 18, 92);
      addP(458, 86); addP(466, 74); addP(470, 64);
      for (let k = 1; k <= 18; k++) addP(470 - (470 - 132) * k / 18, 64);
      addP(126, 72); addP(120, 82); addP(120, 92);
      beginFestival('ferry', P, 'path', {
        kind: 'life',
        path: { pts: pts, speed: 5.2, pingPong: false, progress0: 0, align: true, yaw0: Math.atan2(fx, fz) }
      });
      const pAt = function (ds, dl, dy) { return pAbs(s0 + ds, lat0 + dl, yW + dy); };
      const sec = [[-9.0, 2.0], [-6.2, 2.35], [-0.5, 2.45], [4.2, 2.3], [7.4, 1.45], [9.4, 0.12]];
      const yLow = -1.65, yMid = -0.25, yDeck = 0.65;
      const cols = [[32, 56, 84], [236, 232, 220], [188, 52, 42]];
      const ys = [[yLow, yMid], [yMid, yDeck - 0.22], [yDeck - 0.22, yDeck]];
      for (let k = 0; k < sec.length - 1; k++) {
        const a0 = sec[k], a1 = sec[k + 1];
        for (const side of [-1, 1]) {
          const nrm = side > 0 ? nOut : nIn;
          for (let b = 0; b < ys.length; b++) {
            addQuad(M.banner.id, s0,
              [pAt(a0[0], side * a0[1], ys[b][0]), pAt(a1[0], side * a1[1], ys[b][0]),
               pAt(a1[0], side * a1[1], ys[b][1]), pAt(a0[0], side * a0[1], ys[b][1])],
              [[0, 0], [1.4, 0], [1.4, 0.24], [0, 0.24]], cols[b], nrm, 0.96, 1);
          }
        }
        addQuad(M.wood.id, s0,
          [pAt(a0[0], -a0[1], yDeck), pAt(a1[0], -a1[1], yDeck), pAt(a1[0], a1[1], yDeck), pAt(a0[0], a0[1], yDeck)],
          [[0, 0], [1.2, 0], [1.2, 1.2], [0, 1.2]], [142, 136, 120], [0, 1, 0], 0.92, 1);
      }
      for (let b = 0; b < ys.length; b++) {
        addQuad(M.banner.id, s0,
          [pAt(-9.0, -2.0, ys[b][0]), pAt(-9.0, 2.0, ys[b][0]), pAt(-9.0, 2.0, ys[b][1]), pAt(-9.0, -2.0, ys[b][1])],
          [[0, 0], [1.4, 0], [1.4, 0.3], [0, 0.3]], cols[b], nB, 0.94, 1);
      }
      addQuad(M.banner.id, s0,
        [pAt(9.4, -0.12, yLow), pAt(9.4, 0.12, yLow), pAt(9.4, 0.12, yDeck), pAt(9.4, -0.12, yDeck)],
        [[0, 0], [0.12, 0], [0.12, 0.8], [0, 0.8]], [236, 232, 220], nF, 0.98, 1);
      lifeBox(pAt, s0, nF, nB, nOut, nIn, -2.0, 0, yDeck, 1.6, 3.6, 1.55, M.banner.id, [238, 234, 222]);
      lifeBox(pAt, s0, nF, nB, nOut, nIn, 2.6, 0, yDeck + 1.55, 1.78, 1.35, 1.15, M.banner.id, [226, 222, 210]);
      lifeBox(pAt, s0, nF, nB, nOut, nIn, -3.1, 0, yDeck + 1.55, 0.55, 0.72, 1.35, M.banner.id, [196, 56, 44]);
      lifeBox(pAt, s0, nF, nB, nOut, nIn, -3.1, 0, yDeck + 2.78, 0.58, 0.75, 0.32, M.banner.id, [238, 190, 66]);
      lifeBox(pAt, s0, nF, nB, nOut, nIn, -3.1, 0, yDeck + 3.1, 0.48, 0.65, 0.18, M.iron.id, [54, 56, 62]);
      for (const side of [-1, 1]) {
        const nrm = side > 0 ? nOut : nIn;
        for (let k = 0; k < 3; k++) {
          const ds = -4.3 + k * 1.55;
          addQuad(M.glass.id, s0,
            [pAt(ds - 0.45, side * 1.61, yDeck + 0.55), pAt(ds + 0.45, side * 1.61, yDeck + 0.55),
             pAt(ds + 0.45, side * 1.61, yDeck + 1.15), pAt(ds - 0.45, side * 1.61, yDeck + 1.15)],
            [[0, 0], [0.5, 0], [0.5, 0.34], [0, 0.34]], [28, 42, 56], nrm, 0.9, 1);
        }
      }
      for (let k = -1; k <= 1; k++) {
        const dl = k * 0.95;
        addQuad(M.glass.id, s0,
          [pAt(3.97, dl - 0.38, yDeck + 1.95), pAt(3.97, dl + 0.38, yDeck + 1.95),
           pAt(3.97, dl + 0.38, yDeck + 2.45), pAt(3.97, dl - 0.38, yDeck + 2.45)],
          [[0, 0], [0.4, 0], [0.4, 0.28], [0, 0.28]], [26, 44, 58], nF, 0.95, 1);
      }
      lifeBox(pAt, s0, nF, nB, nOut, nIn, 2.2, 0, yDeck + 2.7, 0.05, 0.05, 1.85, M.iron.id, [170, 166, 156]);
      endFestival();
      noteLife(64 - 2.6);
      const wakePivot = pAbs(s0 - 20, lat0, SEA_Y + 0.14);
      beginFestival('ferryWake', wakePivot, 'loop', {
        kind: 'life', parent: 'ferry', phase: 0.4,
        loop: { turn: 0, heave: 0, sway: 0.04, roll: 0, pitch: 0, freq: 1.7, pulse: 0.14 }
      });
      for (let k = 0; k < 7; k++) {
        const ds = -10.5 - k * 3.4;
        for (const sgn of [-1, 1]) {
          const off0 = sgn * (0.7 + k * 0.32);
          const a = pAt(ds + 0.9, off0 * 0.8, -0.67);
          const b = pAt(ds - 0.9, off0 * 1.1, -0.67);
          const c = pAt(ds + 0.1, off0 + sgn * 0.38, -0.67);
          addTri(M.banner.id, s0 + ds,
            [a, b, c], [[0, 0], [0.3, 0], [0.15, 0.2]],
            k % 2 === 0 ? [232, 242, 242] : [172, 214, 220], [0, 1, 0], 1.08, 1);
        }
      }
      endFestival();
    }
    boatAt(138, 33, 0);
    boatAt(252, 36, 1);
    boatAt(372, 34, 2);
    gullFlock(165, 32, 0);
    gullFlock(320, 34, 1);
    ferry();
  }

  function blockOf(s) {
    return Math.max(0, Math.min(BLOCK_MAX, Math.floor(s / 24)));
  }

  function openAt(s) {
    const f = frame(s);
    const hw = (f.L + f.R) * 0.5;
    let o = 0.8 + 0.2 * Math.max(0, Math.min(1, (hw - 1.3) / 2.2));
    if ((s >= 154 && s <= 224) || s >= 442 || (s >= 0 && s <= 26)) o = Math.max(o, 0.95);
    if (s >= 292 && s <= 344) o = Math.min(o, 0.86);
    return Math.max(0.78, Math.min(1, o));
  }

  function addQuad(mat, s, pts, uvs, tint, nrm, amb, open) {
    faces.push({
      m: mat, b: blockOf(s), pts: pts, uvs: uvs, tint: tint,
      nrm: nrm || null, amb: amb === undefined ? 1 : amb,
      open: open === undefined ? openAt(s) : open,
      g: faceGroup, quad: true
    });
  }

  function addTri(mat, s, pts, uvs, tint, nrm, amb, open) {
    faces.push({
      m: mat, b: blockOf(s), pts: pts, uvs: uvs, tint: tint,
      nrm: nrm || null, amb: amb === undefined ? 1 : amb,
      open: open === undefined ? openAt(s) : open,
      g: faceGroup, quad: false
    });
  }

  // ------------------------------------------------------- route distance grid
  const SAMPLE_STEP = 2;
  const samples = [];
  for (let i = 0; i < n; i += SAMPLE_STEP) {
    samples.push({
      x: rows[i].cx, z: rows[i].cz, s: rows[i].s,
      half: Math.max(rows[i].L, rows[i].R)
    });
  }
  const CELL = 10;
  const grid = new Map();
  function gkey(ix, iz) { return (ix + 2048) * 4096 + (iz + 2048); }
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    const k = gkey(Math.floor(p.x / CELL), Math.floor(p.z / CELL));
    let a = grid.get(k);
    if (!a) { a = []; grid.set(k, a); }
    a.push(i);
  }
  function nearestOther(x, z, sEx, window) {
    const ix = Math.floor(x / CELL), iz = Math.floor(z / CELL);
    let best = null;
    for (let dx = -3; dx <= 3; dx++) {
      for (let dz = -3; dz <= 3; dz++) {
        const a = grid.get(gkey(ix + dx, iz + dz));
        if (!a) continue;
        for (let k = 0; k < a.length; k++) {
          const p = samples[a[k]];
          if (Math.abs(p.s - sEx) <= window) continue;
          const d = Math.hypot(p.x - x, p.z - z);
          if (!best || d < best.d) best = { d: d, half: p.half };
        }
      }
    }
    return best;
  }
  function fitsRoute(x, z, sEx, window, margin) {
    const q = nearestOther(x, z, sEx, window);
    return !q || q.d >= q.half + margin;
  }
  function depthCap(side, s, bound) {
    const c = (headingAt(s + 0.8) - headingAt(s - 0.8)) / 1.6;
    if (Math.abs(c) < 0.015) return 99;
    if ((c > 0 ? 1 : -1) !== side) return 99;
    const R = 1 / Math.abs(c);
    return Math.max(2.2, R * 0.62 - bound);
  }
  function depthFits(side, s0, s1, off, depth, jitter) {
    const sm = (s0 + s1) * 0.5;
    for (const s of [s0 + 0.2, sm, s1 - 0.2]) {
      const lat = facLat(s, side, off + jitter) + side * depth;
      const p = pAbs(s, lat, 0);
      if (!fitsRoute(p[0], p[2], s, 14, 0.8)) return false;
    }
    return true;
  }

  // ------------------------------------------------------------- small builders
  function barrierRun(s0, s1, side, latAt, opt) {
    opt = opt || {};
    const step = opt.step || 1.35, h = opt.h || 0.86;
    const cols = opt.cols || [[232, 228, 216], [182, 52, 42]];
    const postEvery = opt.postEvery || 3;
    let k = 0;
    for (let s = s0; s < s1 - 0.02; s += step, k++) {
      const s1b = Math.min(s1, s + step), sm = (s + s1b) * 0.5;
      const fm = frame(sm);
      const l0 = latAt(s), l1 = latAt(s1b);
      const y0 = frame(s).y, y1 = frame(s1b).y;
      const p0 = pAbs(s, l0, y0 + 0.02), p1 = pAbs(s1b, l1, y1 + 0.02);
      const q0 = pAbs(s, l0, y0 + h), q1 = pAbs(s1b, l1, y1 + h);
      const tint = cols[k % cols.length];
      addQuad(M.banner.id, sm, [p0, p1, q1, q0],
        [[s * 0.55, 0], [s1b * 0.55, 0], [s1b * 0.55, h * 0.8], [s * 0.55, h * 0.8]],
        tint, nRoad(fm, side), 0.95);
      if (k % postEvery === 0) {
        const lp = l0 + side * 0.05;
        const a = pAbs(s - 0.04, lp, y0), b = pAbs(s + 0.04, lp, y0);
        addQuad(M.wood.id, s,
          [[a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], y0 + h + 0.12, b[2]], [a[0], y0 + h + 0.12, a[2]]],
          [[0, 0], [0.08, 0], [0.08, 0.9], [0, 0.9]], [62, 54, 44], nRoad(fm, side), 0.85);
      }
    }
  }

  function hoardingRun(s0, s1, side, off, h, cols, step) {
    step = step || 3;
    let k = 0;
    for (let s = s0; s < s1 - 0.02; s += step, k++) {
      const s1b = Math.min(s1, s + step), sm = (s + s1b) * 0.5;
      const fm = frame(sm);
      const l0 = edgeLat(s, side, off), l1 = edgeLat(s1b, side, off);
      const y0 = frame(s).y, y1 = frame(s1b).y;
      const p0 = pAbs(s, l0, y0 + 0.08), p1 = pAbs(s1b, l1, y1 + 0.08);
      const q0 = pAbs(s, l0, y0 + h), q1 = pAbs(s1b, l1, y1 + h);
      const tint = cols[k % cols.length];
      addQuad(M.banner.id, sm, [p0, p1, q1, q0],
        [[0, 0], [(s1b - s) * 0.45, 0], [(s1b - s) * 0.45, h * 0.42], [0, h * 0.42]],
        tint, nRoad(fm, side), 0.96);
      const pl = l0 + side * 0.06;
      const a = pAbs(s - 0.05, pl, y0), b = pAbs(s + 0.05, pl, y0);
      addQuad(M.wood.id, s,
        [[a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], y0 + h + 0.16, b[2]], [a[0], y0 + h + 0.16, a[2]]],
        [[0, 0], [0.16, 0], [0.16, 0.7], [0, 0.7]], [84, 62, 42], nRoad(fm, side), 0.88);
    }
  }

  function balustradeRun(s0, s1, side, offFn, h, tint) {
    const step = 2.2;
    for (let s = s0; s < s1 - 0.01; s += step) {
      const s1b = Math.min(s1, s + step), sm = (s + s1b) * 0.5;
      const fa = frame(s), fb = frame(s1b), fm = frame(sm);
      const la = edgeLat(s, side, offFn(s)), lb = edgeLat(s1b, side, offFn(s1b));
      const n = nRoad(fm, side);
      const bodyTop = h - 0.14;
      const p0 = pAbs(s, la, fa.y), p1 = pAbs(s1b, lb, fb.y);
      addQuad(M.stone.id, sm,
        [p0, p1, pAbs(s1b, lb, fb.y + bodyTop), pAbs(s, la, fa.y + bodyTop)],
        [[s * 0.4, 0], [s1b * 0.4, 0], [s1b * 0.4, bodyTop * 0.4], [s * 0.4, bodyTop * 0.4]],
        tint.map(function (c) { return Math.round(c * 0.9); }), n, 0.9, 1);
      addQuad(M.stone.id, sm,
        [pAbs(s, la, fa.y + bodyTop), pAbs(s1b, lb, fb.y + bodyTop), pAbs(s1b, lb, fb.y + h), pAbs(s, la, fa.y + h)],
        [[s * 0.4, 0], [s1b * 0.4, 0], [s1b * 0.4, 0.1], [s * 0.4, 0.1]], tint, n, 0.96, 1);
      const lp = la + side * 0.03;
      const a = pAbs(s - 0.14, lp, fa.y), b = pAbs(s + 0.14, lp, fa.y);
      addQuad(M.stone.id, s,
        [[a[0], fa.y, a[2]], [b[0], fa.y, b[2]], [b[0], fa.y + h + 0.1, b[2]], [a[0], fa.y + h + 0.1, a[2]]],
        [[0, 0], [0.28, 0], [0.28, 1.1], [0, 1.1]], tint.map(function (c) { return Math.round(c * 1.02); }), n, 0.95, 1);
    }
  }

  function urnAt(s, latC, yBase, scale) {
    const pts = [];
    const hs = [0, 0.16, 0.34, 0.58, 0.78];
    for (let i = 0; i < hs.length; i++) pts.push(pAbs(s, latC, yBase + hs[i] * scale));
    const prof = [0.10, 0.15, 0.23, 0.14, 0.20, 0.15];
    tube(pts, function (t) {
      const x = t * (prof.length - 1);
      const i = Math.min(prof.length - 2, Math.floor(x));
      return (prof[i] + (prof[i + 1] - prof[i]) * (x - i)) * scale;
    }, 5, M.stone.id, function (i, j) {
      return (i + j) % 2 ? [172, 166, 152] : [194, 188, 174];
    }, { s: s, amb: 0.96, open: 1 });
  }

  function sightFrameAt(s) {
    const f0 = frame(s);
    const latB = f0.R + apronAt(s, 1) + 0.08;
    const yB = f0.y + 1.05;
    for (const ds of [-2.8, 2.8]) {
      const ss = s + ds, fs = frame(ss);
      const lat = fs.R + apronAt(ss, 1) + 0.08;
      const y = fs.y + 1.05;
      landmarkRect('spianataSightline', ss - 0.18, ss + 0.18, lat - 0.18, lat + 0.18, 1, 'ground');
      boxAt(ss, lat, y, 0.18, 0.18, 2.1, M.stone.id, [178, 172, 158]);
      boxAt(ss, lat, y + 2.1, 0.24, 0.24, 0.22, M.stone.id, [196, 190, 176]);
    }
    boxAt(s, latB, yB + 2.1, 0.15, 2.98, 0.24, M.stone.id, [184, 178, 164]);
    landmarkRect('spianataSightline', s - 0.2, s + 0.2, latB - 0.18, latB + 0.18, 1, 'ground');
    boxAt(s, latB, yB + 0.02, 0.14, 0.14, 0.56, M.iron.id, [58, 60, 64]);
    tube([pAbs(s, latB - 0.12, yB + 0.62), pAbs(s, latB + 0.36, yB + 0.72)],
      function () { return 0.07; }, 5, M.glass.id, [212, 164, 70], { s: s, amb: 1.08, open: 1 });
    addQuad(M.banner.id, s,
      [pAbs(s - 0.30, latB - 0.035, yB + 0.70), pAbs(s + 0.30, latB - 0.035, yB + 0.70),
       pAbs(s + 0.30, latB - 0.035, yB + 1.08), pAbs(s - 0.30, latB - 0.035, yB + 1.08)],
      [[0, 0], [0.6, 0], [0.6, 0.38], [0, 0.38]], [198, 162, 84], nRoad(f0, 1), 1.02, 1);
  }

  function facadeOff(s, side, off) {
    const f = frame(s);
    return side * ((side < 0 ? f.L : f.R) + apronAt(s, side) + off);
  }

  function porticoRun(s0, s1, side) {
    const bays = 4;
    const posts = [];
    for (let k = 0; k <= bays; k++) posts.push(s0 + (s1 - s0) * k / bays);
    for (const ps of posts) {
      const f = frame(ps);
      const yBot = f.y - 0.12, yTop = f.y + 3.14;
      const latF = facadeOff(ps, side, 0.08), latB = facadeOff(ps, side, 0.42);
      const hs = 0.16;
      addRect(ps - hs, ps + hs, Math.min(latF, latB), Math.max(latF, latB));
      addQuad(M.stone.id, ps,
        [pAbs(ps - hs, latF, yBot), pAbs(ps + hs, latF, yBot), pAbs(ps + hs, latF, yTop), pAbs(ps - hs, latF, yTop)],
        [[0, 0], [0.32, 0], [0.32, 3.0], [0, 3.0]], [166, 160, 146], nRoad(f, side), 0.93, 0.9);
      for (const ss of [ps - hs, ps + hs]) {
        addQuad(M.darkStone.id, ps,
          [pAbs(ss, latF, yBot), pAbs(ss, latB, yBot), pAbs(ss, latB, yTop), pAbs(ss, latF, yTop)],
          [[0, 0], [0.34, 0], [0.34, 3.0], [0, 3.0]], [128, 122, 110], ss < ps ? nBack(f) : nFwd(f), 0.85, 0.88);
      }
      noteLandmark('caruggiPorticoes', ps, side, 'facade', null, null);
    }
    for (let k = 0; k < bays; k++) {
      const sa = posts[k], sb = posts[k + 1], sm = (sa + sb) * 0.5;
      const fa = frame(sa), fb = frame(sb), fm = frame(sm);
      const latA = facadeOff(sa, side, 0.06), latB = facadeOff(sb, side, 0.06);
      const outA = facadeOff(sa, side, 0.44), outB = facadeOff(sb, side, 0.44);
      const yA = fa.y + 3.14, yB = fb.y + 3.14;
      addQuad(M.stone.id, sm,
        [pAbs(sa, latA, yA), pAbs(sb, latB, yB), pAbs(sb, latB, yB + 0.48), pAbs(sa, latA, yA + 0.48)],
        [[0, 0], [1.2, 0], [1.2, 0.22], [0, 0.22]], [158, 152, 138], nRoad(fm, side), 0.93, 0.9);
      addQuad(M.darkStone.id, sm,
        [pAbs(sa, latA, yA), pAbs(sb, latB, yB), pAbs(sb, outB, yB), pAbs(sa, outA, yA)],
        [[0, 0], [1.2, 0], [1.2, 0.36], [0, 0.36]], [96, 92, 84], [0, -1, 0], 0.72, 0.6);
      addQuad(M.stone.id, sm,
        [pAbs(sa, latA, yA + 0.48), pAbs(sb, latB, yB + 0.48), pAbs(sb, outB, yB + 0.48), pAbs(sa, outA, yA + 0.48)],
        [[0, 0], [1.2, 0], [1.2, 0.36], [0, 0.36]], [140, 134, 120], [0, 1, 0], 0.9, 0.9);
    }
  }

  function shrineAt(s, side) {
    const f = frame(s), y = f.y;
    const latF = facadeOff(s, side, 0.13), latPanel = facadeOff(s, side, 0.11);
    const nR = nRoad(f, side);
    addQuad(M.darkStone.id, s,
      [pAbs(s - 0.38, latF, y + 2.40), pAbs(s + 0.38, latF, y + 2.40), pAbs(s + 0.38, latF, y + 3.28), pAbs(s - 0.38, latF, y + 3.28)],
      [[0, 0], [0.76, 0], [0.76, 0.88], [0, 0.88]], [88, 80, 68], nR, 0.95, 0.9);
    addQuad(M.banner.id, s,
      [pAbs(s - 0.24, latPanel, y + 2.50), pAbs(s + 0.24, latPanel, y + 2.50), pAbs(s + 0.24, latPanel, y + 3.13), pAbs(s - 0.24, latPanel, y + 3.13)],
      [[0, 0], [0.48, 0], [0.48, 0.63], [0, 0.63]], [54, 46, 40], nR, 0.9, 0.8);
    addQuad(M.glass.id, s,
      [pAbs(s - 0.085, facadeOff(s, side, 0.095), y + 2.74), pAbs(s + 0.085, facadeOff(s, side, 0.095), y + 2.74),
       pAbs(s + 0.085, facadeOff(s, side, 0.095), y + 3.02), pAbs(s - 0.085, facadeOff(s, side, 0.095), y + 3.02)],
      [[0, 0], [0.17, 0], [0.17, 0.28], [0, 0.28]], moodColor([255, 214, 126], [255, 226, 150]), nR, 1.16, 1);
    for (const ds of [-0.42, 0.42]) {
      addQuad(M.stone.id, s,
        [pAbs(s + ds - 0.055, latF, y + 2.38), pAbs(s + ds + 0.055, latF, y + 2.38),
         pAbs(s + ds + 0.055, latF, y + 3.32), pAbs(s + ds - 0.055, latF, y + 3.32)],
        [[0, 0], [0.11, 0], [0.11, 0.94], [0, 0.94]], [190, 180, 158], nR, 0.96, 0.9);
    }
    addTri(M.stone.id, s,
      [pAbs(s - 0.50, latF, y + 3.30), pAbs(s + 0.50, latF, y + 3.30), pAbs(s, latF, y + 3.64)],
      [[0, 0], [1, 0], [0.5, 0.34]], [188, 178, 156], nR, 0.96, 0.9);
    noteLandmark('caruggiShrines', s, side, 'facade', null, null);
  }

  function muralAt(sA, sB, side, variant) {
    const fa = frame(sA), fb = frame(sB), fm = frame((sA + sB) * 0.5);
    const nR = nRoad(fm, side);
    const yA0 = fa.y + 1.35, yB0 = fb.y + 1.35;
    const yA1 = fa.y + 3.30, yB1 = fb.y + 3.30;
    const sm = (sA + sB) * 0.5;
    const baseCols = [[202, 176, 128], [188, 142, 116], [156, 174, 150], [190, 158, 124]];
    const base = baseCols[variant % baseCols.length];
    addQuad(M.banner.id, sm,
      [pAbs(sA, facadeOff(sA, side, 0.115), yA0), pAbs(sB, facadeOff(sB, side, 0.115), yB0),
       pAbs(sB, facadeOff(sB, side, 0.115), yB1), pAbs(sA, facadeOff(sA, side, 0.115), yA1)],
      [[0, 0], [1.4, 0], [1.4, 1.02], [0, 1.02]], base, nR, 0.96, 0.85);
    addQuad(M.darkStone.id, sm,
      [pAbs(sA, facadeOff(sA, side, 0.10), yA0), pAbs(sB, facadeOff(sB, side, 0.10), yB0),
       pAbs(sB, facadeOff(sB, side, 0.10), yB0 + 0.18), pAbs(sA, facadeOff(sA, side, 0.10), yA0 + 0.18)],
      [[0, 0], [1.4, 0], [1.4, 0.1], [0, 0.1]], base.map(function (c) { return Math.round(c * 0.72); }), nR, 0.9, 0.82);
    addQuad(M.stone.id, sm,
      [pAbs(sA, facadeOff(sA, side, 0.10), yA1 - 0.16), pAbs(sB, facadeOff(sB, side, 0.10), yB1 - 0.16),
       pAbs(sB, facadeOff(sB, side, 0.10), yB1), pAbs(sA, facadeOff(sA, side, 0.10), yA1)],
      [[0, 0], [1.4, 0], [1.4, 0.12], [0, 0.12]], [220, 212, 192], nR, 1.0, 0.88);
    if (variant % 2 === 0) {
      const midA = sA + (sB - sA) * 0.22, midB = sA + (sB - sA) * 0.78;
      const lmA = facadeOff(midA, side, 0.098), lmB = facadeOff(midB, side, 0.098);
      addQuad(M.banner.id, sm,
        [pAbs(midA, lmA, fa.y + 1.62), pAbs(midB, lmB, fb.y + 1.62),
         pAbs(midB, lmB, fb.y + 2.86), pAbs(midA, lmA, fa.y + 2.86)],
        [[0, 0], [1, 0], [1, 0.95], [0, 0.95]], variant === 0 ? [58, 84, 118] : [86, 116, 92], nR, 0.96, 0.85);
      addQuad(M.banner.id, sm,
        [pAbs(midA + 0.22, lmA, fa.y + 1.76), pAbs(midB - 0.22, lmB, fb.y + 1.76),
         pAbs(midB - 0.22, lmB, fb.y + 2.72), pAbs(midA + 0.22, lmA, fa.y + 2.72)],
        [[0, 0], [0.8, 0], [0.8, 0.9], [0, 0.9]], [188, 190, 178], nR, 1.02, 0.85);
      addTri(M.banner.id, sm,
        [pAbs(midA, lmA, fa.y + 2.86), pAbs(midB, lmB, fb.y + 2.86), pAbs((midA + midB) * 0.5, lmA, fa.y + 3.18)],
        [[0, 0], [1, 0], [0.5, 0.32]], [176, 66, 52], nR, 1.0, 0.85);
    } else {
      for (let k = 0; k < 3; k++) {
        const sa = sA + (sB - sA) * (0.16 + k * 0.25), sb = sa + (sB - sA) * 0.17;
        const la2 = facadeOff(sa, side, 0.098), lb2 = facadeOff(sb, side, 0.098);
        addQuad(M.banner.id, (sa + sb) * 0.5,
          [pAbs(sa, la2, fa.y + 1.64 + k * 0.12), pAbs(sb, lb2, fb.y + 1.64 + k * 0.12),
           pAbs(sb, lb2, fb.y + 2.58 + k * 0.12), pAbs(sa, la2, fa.y + 2.58 + k * 0.12)],
          [[0, 0], [0.4, 0], [0.4, 0.7], [0, 0.7]], k % 2 ? [64, 92, 124] : [198, 150, 84], nR, 0.98, 0.85);
      }
    }
    noteLandmark('caruggiMurals', sm, side, 'facade', null, null);
  }

  function shopSignAt(s, side, tint) {
    const f = frame(s), y = f.y;
    const latIn = facadeOff(s, side, 0.10), latOut = facadeOff(s, side, 0.56);
    addQuad(M.iron.id, s,
      [pAbs(s - 0.015, latIn, y + 3.06), pAbs(s + 0.015, latIn, y + 3.06),
       pAbs(s + 0.015, latOut, y + 3.06), pAbs(s - 0.015, latOut, y + 3.06)],
      [[0, 0], [0.04, 0], [0.04, 0.45], [0, 0.45]], [52, 54, 58], [0, 1, 0], 0.9, 0.9);
    for (const ss of [s - 0.025, s + 0.025]) {
      addQuad(M.banner.id, s,
        [pAbs(ss, latIn, y + 2.48), pAbs(ss, latOut, y + 2.48), pAbs(ss, latOut, y + 3.0), pAbs(ss, latIn, y + 3.0)],
        [[0, 0], [0.46, 0], [0.46, 0.52], [0, 0.52]], tint, ss < s ? nBack(f) : nFwd(f), 1.0, 0.95);
    }
    addQuad(M.banner.id, s,
      [pAbs(s - 0.035, latIn + side * 0.04, y + 2.62), pAbs(s - 0.035, latOut - side * 0.04, y + 2.62),
       pAbs(s - 0.035, latOut - side * 0.04, y + 2.86), pAbs(s - 0.035, latIn + side * 0.04, y + 2.86)],
      [[0, 0], [0.5, 0], [0.5, 0.24], [0, 0.24]], [240, 232, 210], nBack(f), 1.04, 0.95);
    noteLandmark('caruggiSigns', s, side, 'facade', null, null);
  }

  function scaffoldAt(sA, sB, side) {
    const sm = (sA + sB) * 0.5;
    const mid = sm;
    const latAt = function (ss, outer) {
      const f = frame(ss);
      const e = (side < 0 ? f.L : f.R);
      const ap = apronAt(ss, side);
      return side * (e + (outer ? ap - 0.12 : Math.max(0.35, ap - 1.0)));
    };
    const poles = [sA, mid, sB];
    for (const ps of poles) {
      const f = frame(ps), y0 = f.y - 0.25, y1 = f.y + 4.35;
      for (const outer of [0, 1]) {
        const lat = latAt(ps, outer);
        addQuad(M.iron.id, ps,
          [pAbs(ps - 0.04, lat, y0), pAbs(ps + 0.04, lat, y0), pAbs(ps + 0.04, lat, y1), pAbs(ps - 0.04, lat, y1)],
          [[0, 0], [0.08, 0], [0.08, 4.4], [0, 4.4]], [92, 88, 82], nRoad(f, side), 0.86, 0.85);
        addQuad(M.iron.id, ps,
          [pAbs(ps, lat - 0.04, y0), pAbs(ps, lat + 0.04, y0), pAbs(ps, lat + 0.04, y1), pAbs(ps, lat - 0.04, y1)],
          [[0, 0], [0.08, 0], [0.08, 4.4], [0, 4.4]], [86, 82, 76], nBack(f), 0.84, 0.85);
      }
    }
    for (const level of [1.95, 3.75]) {
      const fa = frame(sA), fb = frame(sB);
      const inA = latAt(sA, 0), outA = latAt(sA, 1), inB = latAt(sB, 0), outB = latAt(sB, 1);
      const yA = fa.y + level, yB = fb.y + level;
      addQuad(M.wood.id, sm,
        [pAbs(sA, inA, yA), pAbs(sB, inB, yB), pAbs(sB, outB, yB), pAbs(sA, outA, yA)],
        [[0, 0], [sB - sA, 0], [sB - sA, 1.05], [0, 1.05]], [156, 122, 78], [0, 1, 0], 0.92, 0.88);
      addQuad(M.wood.id, sm,
        [pAbs(sA, inA, yA - 0.09), pAbs(sB, inB, yB - 0.09), pAbs(sB, inB, yB), pAbs(sA, inA, yA)],
        [[0, 0], [sB - sA, 0], [sB - sA, 0.1], [0, 0.1]], [118, 88, 54], nRoad(fa, side), 0.9, 0.85);
      addQuad(M.wood.id, sm,
        [pAbs(sA, inA, yA + 0.86), pAbs(sB, inB, yB + 0.86), pAbs(sB, inB, yB + 0.96), pAbs(sA, inA, yA + 0.96)],
        [[0, 0], [sB - sA, 0], [sB - sA, 0.1], [0, 0.1]], [104, 78, 50], nRoad(fa, side), 0.88, 0.85);
    }
    for (const [sa, sb] of [[sA, mid], [mid, sB]]) {
      const fa = frame(sa), fb = frame(sb);
      const inA = latAt(sa, 0), outA = latAt(sa, 1), inB = latAt(sb, 0), outB = latAt(sb, 1);
      addQuad(M.iron.id, (sa + sb) * 0.5,
        [pAbs(sa, inA, fa.y + 0.22), pAbs(sa, outA, fa.y + 3.42), pAbs(sa, outA, fa.y + 3.58), pAbs(sa, inA, fa.y + 0.38)],
        [[0, 0], [1.5, 0], [1.5, 0.1], [0, 0.1]], [84, 82, 78], nFwd(fa), 0.8, 0.82);
      addQuad(M.banner.id, (sa + sb) * 0.5,
        [pAbs(sa, outA, fa.y + 2.05), pAbs(sb, outB, fb.y + 2.05), pAbs(sb, outB, fb.y + 3.72), pAbs(sa, outA, fa.y + 3.72)],
        [[0, 0], [sB - sA, 0], [sB - sA, 1.3], [0, 1.3]], (sa === sA ? [86, 112, 102] : [104, 122, 108]), nRoad(fa, side), 0.88, 0.82);
    }
    landmarkRect('carbonaraScaffold', sA, sB, Math.min(latAt(sA, 0), latAt(sA, 1)), Math.max(latAt(sB, 0), latAt(sB, 1)), side, 'ground');
  }

  function rampFascia(sA, sB, cols) {
    const yA = frame(sA).y, yB = frame(sB).y;
    const nSeg = Math.max(2, Math.ceil((sB - sA) / 1.4));
    for (const side of [-1, 1]) {
      for (let g = 0; g < nSeg; g++) {
        const sa = sA + (sB - sA) * g / nSeg;
        const sb = sA + (sB - sA) * (g + 1) / nSeg;
        const fa = frame(sa), fb = frame(sb);
        const baseA = yA + (yB - yA) * ((sa - sA) / (sB - sA)) - 0.06;
        const baseB = yA + (yB - yA) * ((sb - sA) / (sB - sA)) - 0.06;
        if (fa.y - baseA < 0.04 && fb.y - baseB < 0.04) continue;
        const la = physEdge(sa, side, 0.07), lb = physEdge(sb, side, 0.07);
        const tint = cols[g % cols.length];
        addQuad(M.wood.id, (sa + sb) * 0.5,
          [pAbs(sa, la, baseA), pAbs(sb, lb, baseB), pAbs(sb, lb, fb.y + 0.02), pAbs(sa, la, fa.y + 0.02)],
          [[sa * 0.5, 0], [sb * 0.5, 0], [sb * 0.5, (fa.y - baseA) * 0.55 + 0.25], [sa * 0.5, (fa.y - baseA) * 0.55 + 0.25]],
          tint, nRoad(frame((sa + sb) * 0.5), side), 0.78, 0.55);
        if (g % 2 === 0 && fa.y - baseA > 0.35) {
          const l2 = physEdge(sa, side, 0.04), l2b = physEdge(sb, side, 0.04);
          addQuad(M.wood.id, (sa + sb) * 0.5,
            [pAbs(sa, l2, baseA + 0.04), pAbs(sb, l2b, baseB + 0.04), pAbs(sb, l2b, baseB + 0.16), pAbs(sa, l2, baseA + 0.16)],
            [[0, 0], [0.8, 0], [0.8, 0.08], [0, 0.08]], [86, 68, 48], nRoad(frame((sa + sb) * 0.5), side), 0.75, 0.5);
        }
      }
    }
  }

  function paintFeature(j, a0, a1, finish) {
    const white = [230, 226, 212], amber = [222, 184, 66];
    const end = Math.min(500, a1);
    for (let s = Math.max(0, a0); s < end - 0.05; s += 1) {
      const s1 = Math.min(end, s + 1), sm = (s + s1) * 0.5;
      const fa = frame(s), fb = frame(s1);
      const latOf = function (ss, side) {
        const edge = side < 0 ? frame(ss).L : frame(ss).R;
        const hw = finish ? finishSideHalf(ss, edge, side, a0, a1) : jumpSideHalf(ss, edge, j, a0, a1);
        return side * Math.max(0.22, hw - 0.2);
      };
      for (const side of [-1, 1]) {
        const l0 = latOf(s, side), l1 = latOf(s1, side);
        const y0 = fa.y + 0.02, y1 = fb.y + 0.02;
        addQuad(M.banner.id, sm,
          [pAbs(s, l0 - 0.055, y0), pAbs(s, l0 + 0.055, y0), pAbs(s1, l1 + 0.055, y1), pAbs(s1, l1 - 0.055, y1)],
          [[0, 0], [0.11, 0], [0.11, 1], [0, 1]], white, [0, 1, 0], 1, 1);
      }
      if (Math.floor((s - a0) / 2) % 2 === 0) {
        const cs0 = finish ? finishShift(s) : 0, cs1 = finish ? finishShift(s1) : 0;
        const y0 = fa.y + 0.02, y1 = fb.y + 0.02;
        addQuad(M.banner.id, sm,
          [pAbs(s, cs0 - 0.07, y0), pAbs(s, cs0 + 0.07, y0), pAbs(s1, cs1 + 0.07, y1), pAbs(s1, cs1 - 0.07, y1)],
          [[0, 0], [0.14, 0], [0.14, 1], [0, 1]], amber, [0, 1, 0], 1, 1);
      }
      if (Math.floor((s - a0) / 5) !== Math.floor((s + 1 - a0) / 5)) {
        const cc = finish ? finishShift(s1) : 0;
        const yC = fb.y + 0.025;
        const tip = pAbs(s1 + 0.55, cc, yC);
        const bl = pAbs(s1 - 0.35, cc - 0.42, yC), br = pAbs(s1 - 0.35, cc + 0.42, yC);
        addTri(M.banner.id, s1, [bl, br, tip], [[0, 0], [0.8, 0], [0.4, 0.8]], white, [0, 1, 0], 1, 1);
      }
    }
  }

  function trussArch(s, h, panels) {
    const f = frame(s), y = f.y;
    const outerOf = function (side) {
      const edge = side < 0 ? f.L : f.R;
      const pe = side < 0 ? f.pL : f.pR;
      return Math.max(edge - 0.20, Math.min(edge + 0.02, pe + 0.42));
    };
    const outL = outerOf(-1), outR = outerOf(1);
    const legThick = 0.12;
    const yTop = y + h;
    const beamH = 0.72, beamBot = yTop - beamH;
    const back = nBack(f), fwd = nFwd(f);
    for (const side of [-1, 1]) {
      const out = side < 0 ? outL : outR;
      const latIn = side * (out - legThick);
      const latOut = side * out;
      addQuad(M.iron.id, s,
        [pAbs(s - 0.16, latIn, y), pAbs(s - 0.16, latOut, y), pAbs(s - 0.16, latOut, yTop), pAbs(s - 0.16, latIn, yTop)],
        [[0, 0], [0.12, 0], [0.12, h * 0.8], [0, h * 0.8]], [74, 76, 82], back, 0.9);
      addQuad(M.iron.id, s,
        [pAbs(s - 0.16, latIn, y), pAbs(s + 0.16, latIn, y), pAbs(s + 0.16, latIn, yTop), pAbs(s - 0.16, latIn, yTop)],
        [[0, 0], [0.3, 0], [0.3, h * 0.8], [0, h * 0.8]], [64, 66, 72], nRoad(f, side), 0.85);
      addQuad(M.iron.id, s,
        [pAbs(s + 0.16, latIn, y), pAbs(s + 0.16, latOut, y), pAbs(s + 0.16, latOut, yTop), pAbs(s + 0.16, latIn, yTop)],
        [[0, 0], [0.12, 0], [0.12, h * 0.8], [0, h * 0.8]], [68, 70, 76], fwd, 0.88);
    }
    const xL = -outL, xR = outR;
    for (let i = 0; i < panels; i++) {
      const la0 = xL + (xR - xL) * i / panels, la1 = xL + (xR - xL) * (i + 1) / panels;
      const tint = SPONSOR[i % SPONSOR.length];
      addQuad(M.banner.id, s,
        [pAbs(s - 0.16, la0, beamBot), pAbs(s - 0.16, la1, beamBot), pAbs(s - 0.16, la1, yTop), pAbs(s - 0.16, la0, yTop)],
        [[0, 0], [1.4, 0], [1.4, 0.7], [0, 0.7]], tint, back, 0.95);
      addQuad(M.banner.id, s,
        [pAbs(s + 0.16, la0, beamBot), pAbs(s + 0.16, la1, beamBot), pAbs(s + 0.16, la1, yTop), pAbs(s + 0.16, la0, yTop)],
        [[0, 0], [1.4, 0], [1.4, 0.7], [0, 0.7]], tint, fwd, 0.92);
      // diagonal lattice brace
      const dA = i % 2 === 0 ? la0 : la1, dB = i % 2 === 0 ? la1 : la0;
      addQuad(M.iron.id, s,
        [pAbs(s - 0.175, dA + 0.04, beamBot + 0.06), pAbs(s - 0.175, dB - 0.08, yTop - 0.06),
         pAbs(s - 0.175, dB + 0.04, yTop - 0.06), pAbs(s - 0.175, dA + 0.16, beamBot + 0.06)],
        [[0, 0], [1.2, 0], [1.2, 0.09], [0, 0.09]], [72, 74, 80], back, 0.86);
    }
    addQuad(M.iron.id, s,
      [pAbs(s - 0.16, xL, beamBot), pAbs(s - 0.16, xR, beamBot), pAbs(s + 0.16, xR, beamBot), pAbs(s + 0.16, xL, beamBot)],
      [[0, 0], [2, 0], [2, 0.3], [0, 0.3]], [58, 60, 66], [0, -1, 0], 0.8, 0.6);
    // hanging pennants under the truss
    const colsF = [[214, 60, 48], [238, 206, 86], [70, 128, 186], [236, 232, 222], [86, 156, 102]];
    const count = Math.max(6, Math.round((xR - xL) / 1.1));
    for (let k = 0; k < count; k++) {
      const x0 = xL + (xR - xL) * (k / count), x1 = xL + (xR - xL) * ((k + 0.55) / count);
      const pc = pAbs(s - 0.02, (x0 + x1) / 2, beamBot - 0.45);
      const pa = pAbs(s - 0.02, x0, beamBot), pb = pAbs(s - 0.02, x1, beamBot);
      addTri(M.banner.id, s, [pa, pb, pc], [[0, 0], [0.2, 0], [0.1, 0.22]], colsF[k % colsF.length], back, 0.98);
    }
  }

  function stallAt(s, latC) {
    const f = frame(s);
    const side = latC >= 0 ? 1 : -1;
    const sA = s - 1.35, sB = s + 1.35;
    const gr = groundRange(sA, sB);
    const y = gr.hi;
    addRect(sA, sB, latC - 0.72, latC + 0.72);
    plinth(sA, sB, latC - 0.66, latC + 0.66, y + 0.02, gr.lo - 0.1, [142, 130, 112]);
    const back = nBack(f), nR = nRoad(f, side);
    const frontLat = latC - side * 0.75;
    // closed wooden counter with side panels and top slab
    prismBox(sA + 0.05, sB - 0.05, Math.min(frontLat + side * 0.04, latC + side * 0.42), Math.max(frontLat + side * 0.04, latC + side * 0.42), y, y + 0.92, M.wood.id, [146, 110, 72], { amb: 0.92 });
    prismBox(sA + 0.02, sB - 0.02, Math.min(frontLat - side * 0.04, latC + side * 0.46), Math.max(frontLat - side * 0.04, latC + side * 0.46), y + 0.92, y + 1.0, M.wood.id, [170, 132, 86], { amb: 0.95 });
    // four 3D timber posts
    for (const corner of [[-1.25, -0.62], [-1.25, 0.62], [1.25, -0.62], [1.25, 0.62]]) {
      const cs = s + corner[0], lat = latC + corner[1] - side * 0.02;
      boxAt(cs, lat, y, 0.055, 0.055, 2.35, M.wood.id, [88, 64, 42]);
    }
    // striped canopy, closed underside and rolled front valance
    const stripes = 6;
    for (let k = 0; k < stripes; k++) {
      const sa0 = sA + (sB - sA) * k / stripes, sa1 = sA + (sB - sA) * (k + 1) / stripes;
      const p0 = pAbs(sa0, frontLat - side * 0.02, y + 2.28), p1 = pAbs(sa1, frontLat - side * 0.02, y + 2.28);
      const p2 = pAbs(sa1, latC + side * 0.72, y + 2.68), p3 = pAbs(sa0, latC + side * 0.72, y + 2.68);
      const tint = k % 2 === 0 ? [196, 56, 46] : [232, 226, 208];
      addQuad(M.banner.id, s, [p0, p1, p2, p3], [[0, 0], [0.3, 0], [0.3, 0.7], [0, 0.7]], tint, [0, 1, 0], 1, 1);
      const u0 = pAbs(sa0, frontLat - side * 0.02, y + 2.22), u1 = pAbs(sa1, frontLat - side * 0.02, y + 2.22);
      const u2 = pAbs(sa1, latC + side * 0.72, y + 2.62), u3 = pAbs(sa0, latC + side * 0.72, y + 2.62);
      addQuad(M.banner.id, s, [u1, u0, u3, u2], [[0, 0], [0.3, 0], [0.3, 0.7], [0, 0.7]], tint.map(function (c) { return Math.round(c * 0.72); }), [0, -1, 0], 0.86, 1);
    }
    // produce crates with 3D produce mounds
    for (let k = 0; k < 2; k++) {
      const cs = s - 0.72 + k * 1.2;
      const ct = k ? [202, 160, 84] : [176, 102, 66];
      prismBox(cs - 0.28, cs + 0.28, Math.min(latC - side * 0.52, latC - side * 0.04), Math.max(latC - side * 0.52, latC - side * 0.04), y + 1.0, y + 1.34, M.wood.id, [176, 140, 92], { amb: 0.93 });
      const produce = k ? [222, 182, 66] : [196, 72, 58];
      for (let p = 0; p < 3; p++) {
        const ps = cs - 0.16 + p * 0.16;
        sphereAlong([pAbs(ps, latC - side * 0.28, y + 1.3), pAbs(ps, latC - side * 0.28, y + 1.48)], 0.13, 5, M.banner.id,
          function (i, j) { return i === 0 ? produce : ct; }, { s: s, amb: 1.02, open: 1 });
      }
    }
    addQuad(M.banner.id, s,
      [pAbs(sA, frontLat, y + 2.12), pAbs(sB, frontLat, y + 2.12), pAbs(sB, frontLat, y + 2.28), pAbs(sA, frontLat, y + 2.28)],
      [[0, 0], [1.2, 0], [1.2, 0.12], [0, 0.12]], [196, 56, 46], nRoad(f, side), 0.98, 1);
    beginFestival('awning' + s, pAbs(s, frontLat, y + 2.28), 'flutter', {
      kind: 'life', phase: s * 0.19,
      flutter: { axis: [Math.sin(f.h), 0, -Math.cos(f.h)], amp: 0.12, speed: 1.7, twist: 0.05 }
    });
    for (let k = 0; k < 6; k++) {
      const sa0 = sA + (sB - sA) * k / 6, sa1 = sA + (sB - sA) * (k + 1) / 6;
      const tint = k % 2 === 0 ? [196, 56, 46] : [232, 226, 208];
      addQuad(M.banner.id, s,
        [pAbs(sa0, frontLat, y + 2.26), pAbs(sa1, frontLat, y + 2.26), pAbs(sa1, frontLat, y + 1.82), pAbs(sa0, frontLat, y + 1.82)],
        [[0, 0], [0.24, 0], [0.24, 0.44], [0, 0.44]], tint, nRoad(f, side), 0.96, 1);
    }
    endFestival();
    noteModel('stall');
  }

  function umbrellaAt(s, latC, colA, colB) {
    const f = frame(s);
    const gr = groundRange(s - 0.95, s + 0.95);
    const y = gr.hi + 0.04;
    addRect(s - 0.98, s + 0.98, latC - 0.98, latC + 0.98);
    plinth(s - 0.62, s + 0.62, latC - 0.62, latC + 0.62, y, gr.lo - 0.08, [140, 132, 118]);
    const yb = gr.lo - 0.08;
    tube([pAbs(s, latC, yb), pAbs(s, latC, y + 2.66)], function (t) { return 0.035 + 0.02 * t; }, 6, M.wood.id, [86, 66, 46], { s: s, amb: 0.9, open: 1 });
    prismBox(s - 0.24, s + 0.24, latC - 0.24, latC + 0.24, y + 2.58, y + 2.69, M.iron.id, [56, 58, 62], { amb: 0.9 });
    const apex = pAbs(s, latC, y + 2.9);
    const ring = [];
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      ring.push(pAbs(s + Math.cos(a) * 0.98, latC + Math.sin(a) * 0.98, y + 2.28));
    }
    for (let k = 0; k < 8; k++) {
      const c0 = ring[k], c1 = ring[(k + 1) % 8];
      addTri(M.banner.id, s, [c0, c1, apex], [[0, 0], [0.6, 0], [0.3, 0.5]], k % 2 === 0 ? colA : colB, [0, 1, 0], 1, 1);
      const c0b = ring[k], c1b = ring[(k + 1) % 8];
      addTri(M.banner.id, s, [c1b, c0b, pAbs(s, latC, y + 2.22)], [[0, 0], [0.6, 0], [0.3, 0.4]],
        (k % 2 === 0 ? colA : colB).map(function (c) { return Math.round(c * 0.72); }), [0, -1, 0], 0.86, 1);
    }
    prismBox(s - 0.38, s + 0.38, latC - 0.38, latC + 0.38, y + 0.74, y + 0.8, M.wood.id, [188, 154, 112], { amb: 0.95, bottom: true });
    tube([pAbs(s, latC, y + 0.04), pAbs(s, latC, y + 0.74)], function () { return 0.055; }, 6, M.iron.id, [48, 50, 56], { s: s, amb: 0.86, open: 1 });
    prismBox(s - 0.2, s + 0.2, latC - 0.2, latC + 0.2, y, y + 0.06, M.iron.id, [48, 50, 56], { amb: 0.88 });
    for (const sd of [-1, 1]) {
      const cl = latC + sd * 0.8;
      const la = cl - 0.18, lb = cl + 0.18;
      prismBox(s - 0.19, s + 0.19, la, lb, y + 0.42, y + 0.47, M.wood.id, [176, 132, 84], { amb: 0.92 });
      prismBox(s - 0.19, s + 0.19, Math.min(cl + sd * 0.17, cl + sd * 0.23), Math.max(cl + sd * 0.17, cl + sd * 0.23), y + 0.47, y + 0.86, M.wood.id, colA || [172, 126, 78], { amb: 0.9 });
      for (const ds of [-0.15, 0.15]) {
        prismBox(s + ds - 0.025, s + ds + 0.025, cl - 0.14, cl + 0.14, y, y + 0.42, M.iron.id, [52, 54, 58], { amb: 0.86 });
      }
    }
    noteModel('umbrellaSet');
  }

  function planterAt(s, latC, col) {
    const f = frame(s);
    const gr = groundRange(s - 0.6, s + 0.6);
    const y = gr.hi;
    addRect(s - 0.64, s + 0.64, latC - 0.44, latC + 0.44);
    plinth(s - 0.6, s + 0.6, latC - 0.4, latC + 0.4, y + 0.02, gr.lo - 0.08, [142, 136, 122]);
    prismBox(s - 0.56, s + 0.56, latC - 0.35, latC + 0.35, y + 0.02, y + 0.55, M.stone.id, [156, 150, 136], { amb: 0.92 });
    prismBox(s - 0.48, s + 0.48, latC - 0.27, latC + 0.27, y + 0.5, y + 0.6, M.banner.id, col, { amb: 0.94 });
    const greens = [[68, 106, 62], [92, 128, 70], col || [194, 86, 120]];
    for (let k = 0; k < 5; k++) {
      const ps = s - 0.35 + k * 0.175;
      const pl = latC + (k % 2 ? 0.12 : -0.12);
      const rr = 0.19 + (k % 2) * 0.05;
      sphereAlong([pAbs(ps, pl, y + 0.58), pAbs(ps, pl, y + 0.86 + rr * 0.45)], rr, 5, M.banner.id,
        function (i, j) { return greens[(i + j + k) % greens.length]; }, { s: s, amb: 0.97, open: 1 });
    }
    noteModel('planter');
  }

  function lampAt(s, latC, side) {
    const f = frame(s), y = f.y;
    addRect(s - 0.14, s + 0.14, latC - 0.14, latC + 0.14);
    prismBox(s - 0.15, s + 0.15, latC - 0.15, latC + 0.15, y - 0.12, y + 0.22, M.iron.id, [58, 60, 64], { amb: 0.88 });
    tube([pAbs(s, latC, y + 0.2), pAbs(s, latC, y + 3.42)], function (t) { return 0.045 + 0.02 * t; }, 6, M.iron.id, [58, 60, 64], { s: s, amb: 0.88, open: 1 });
    const armL = latC - side * 0.5;
    tube([pAbs(s, latC, y + 3.42), pAbs(s, latC - side * 0.18, y + 3.58), pAbs(s, armL, y + 3.46)],
      function () { return 0.032; }, 5, M.iron.id, [58, 60, 64], { s: s, amb: 0.86, open: 1 });
    const ll = armL - side * 0.12;
    prismBox(s - 0.12, s + 0.12, ll - 0.12, ll + 0.12, y + 3.06, y + 3.4, M.banner.id,
      moodColor([236, 204, 122], [255, 222, 146]), { amb: 0.98, open: 1 });
    prismBox(s - 0.16, s + 0.16, ll - 0.16, ll + 0.16, y + 3.4, y + 3.47, M.iron.id, [54, 56, 60], { amb: 0.88 });
    noteModel('lamp');
  }

  function benchAt(s, latC, side) {
    const f = frame(s);
    const gr = groundRange(s - 0.75, s + 0.75);
    const y = gr.hi;
    addRect(s - 0.78, s + 0.78, latC - 0.08, latC + 0.38);
    for (let k = 0; k < 3; k++) {
      const l0 = latC - 0.02 + k * 0.12, l1 = l0 + 0.1;
      prismBox(s - 0.75, s + 0.75, l0, l1, y + 0.42, y + 0.47, M.wood.id, [142, 108, 72], { amb: 0.93 });
    }
    for (let k = 0; k < 2; k++) {
      const yy = y + 0.56 + k * 0.18;
      const lb = latC + side * (0.34 - k * 0.025);
      prismBox(s - 0.75, s + 0.75, Math.min(lb, lb + side * 0.05), Math.max(lb, lb + side * 0.05), yy, yy + 0.12, M.wood.id, [130, 98, 66], { amb: 0.9 });
    }
    for (const ds of [-0.62, 0.62]) {
      prismBox(s + ds - 0.055, s + ds + 0.055, latC + 0.02, latC + 0.32, y - 0.04, y + 0.42, M.iron.id, [54, 56, 60], { amb: 0.88 });
    }
    noteModel('bench');
  }

  function cafeTable(s, latC, col) {
    const f = frame(s);
    const gr = groundRange(s - 0.55, s + 0.55);
    const y = gr.hi;
    addRect(s - 0.55, s + 0.55, latC - 0.94, latC + 0.94);
    prismBox(s - 0.34, s + 0.34, latC - 0.34, latC + 0.34, y + 0.74, y + 0.8, M.wood.id, [224, 216, 198], { amb: 0.95 });
    tube([pAbs(s, latC, y + 0.03), pAbs(s, latC, y + 0.74)], function () { return 0.045; }, 5, M.iron.id, [48, 50, 56], { s: s, amb: 0.88, open: 1 });
    prismBox(s - 0.16, s + 0.16, latC - 0.16, latC + 0.16, y, y + 0.05, M.iron.id, [48, 50, 56], { amb: 0.88 });
    for (const sd of [-1, 1]) {
      const cl = latC + sd * 0.72;
      prismBox(s - 0.19, s + 0.19, cl - 0.18, cl + 0.18, y + 0.42, y + 0.47, M.wood.id, [176, 132, 84], { amb: 0.92 });
      prismBox(s - 0.19, s + 0.19, Math.min(cl + sd * 0.17, cl + sd * 0.22), Math.max(cl + sd * 0.17, cl + sd * 0.22), y + 0.47, y + 0.86,
        M.wood.id, col || [172, 126, 78], { amb: 0.89 });
      for (const ds of [-0.15, 0.15]) {
        prismBox(s + ds - 0.025, s + ds + 0.025, cl - 0.14, cl + 0.14, y, y + 0.42, M.iron.id, [52, 54, 58], { amb: 0.86 });
      }
    }
    noteModel('cafeSet');
  }

  function startCanopy(s, baseY) {
    const f = frame(s), y = baseY === undefined ? f.y : baseY;
    const latC = f.R + 2.0;
    const sA = s - 2.5, sB = s + 2.5;
    for (const ss of [sA, sB]) {
      for (const dl of [-0.98, 0.98]) {
        const a = pAbs(ss - 0.07, latC + dl, y), b = pAbs(ss + 0.07, latC + dl, y);
        addQuad(M.wood.id, ss,
          [[a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + 3.0, b[2]], [a[0], y + 3.0, a[2]]],
          [[0, 0], [0.14, 0], [0.14, 1.4], [0, 1.4]], [78, 58, 38], nBack(f), 0.9, 1);
      }
    }
    // pitched canopy roof
    for (const dl of [-1.12, 1.12]) {
      const eA = pAbs(sA, latC + dl, y + 2.92), eB = pAbs(sB, latC + dl, y + 2.92);
      const rA = pAbs(sA, latC + (dl < 0 ? 0.04 : -0.04), y + 3.55), rB = pAbs(sB, latC + (dl < 0 ? 0.04 : -0.04), y + 3.55);
      addQuad(M.roof.id, s, [eA, eB, rB, rA], [[0, 0], [1.6, 0], [1.6, 0.5], [0, 0.5]], dl < 0 ? [124, 136, 150] : [102, 114, 128], [0, 1, 0], 1, 1);
    }
    addQuad(M.banner.id, sA,
      [pAbs(sA, latC - 0.9, y + 2.15), pAbs(sA, latC + 0.9, y + 2.15), pAbs(sA, latC + 0.9, y + 2.85), pAbs(sA, latC - 0.9, y + 2.85)],
      [[0, 0], [1.4, 0], [1.4, 0.45], [0, 0.45]], [226, 220, 206], nBack(f), 0.96, 1);
    addQuad(M.banner.id, sA - 0.02,
      [pAbs(sA - 0.02, latC - 0.72, y + 2.3), pAbs(sA - 0.02, latC + 0.72, y + 2.3), pAbs(sA - 0.02, latC + 0.72, y + 2.7), pAbs(sA - 0.02, latC - 0.72, y + 2.7)],
      [[0, 0], [1.2, 0], [1.2, 0.3], [0, 0.3]], [176, 52, 42], nBack(f), 0.98, 1);
  }

  function bandstandAt(s, latC) {
    const f = frame(s);
    const r = 1.7, h = 2.75;
    const gr = groundRange(s - r, s + r);
    const y = gr.hi;
    addRect(s - r - 0.05, s + r + 0.05, latC - r - 0.05, latC + r + 0.05);
    plinth(s - r - 0.035, s + r + 0.035, latC - r - 0.035, latC + r + 0.035, y + 0.05, gr.lo - 0.12, [158, 152, 140]);
    const sides = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const sd of sides) {
      const n = localNormal(s, sd[0], sd[1]);
      const c = pAbs(s, latC, y);
      const cx = c[0] + n[0] * r, cz = c[2] + n[2] * r;
      const along = sd[0] !== 0 ? [0, 1] : [1, 0];
      const tx = along[0] * Math.cos(f.h) * r + along[1] * Math.sin(f.h) * r;
      const tz = along[0] * Math.sin(f.h) * r - along[1] * Math.cos(f.h) * r;
      const a = [cx - tx, y + 0.04, cz - tz], b = [cx + tx, y + 0.04, cz + tz];
      addQuad(M.stone.id, s,
        [a, b, [b[0], y + 0.42, b[2]], [a[0], y + 0.42, a[2]]],
        [[0, 0], [0.8, 0], [0.8, 0.25], [0, 0.25]], [158, 152, 140], n, 0.92, 1);
      const ra = [cx - tx * 0.86, y + 0.42, cz - tz * 0.86], rb = [cx + tx * 0.86, y + 0.42, cz + tz * 0.86];
      addQuad(M.wood.id, s,
        [ra, rb, [rb[0], y + 1.18, rb[2]], [ra[0], y + 1.18, ra[2]]],
        [[0, 0], [1.0, 0], [1.0, 0.3], [0, 0.3]], [122, 86, 54], n, 0.9, 1);
      addQuad(M.banner.id, s,
        [[cx - tx, y + h, cz - tz], [cx + tx, y + h, cz + tz], [cx + tx * 1.05, y + h + 0.22, cz + tz * 1.05], [cx - tx * 1.05, y + h + 0.22, cz - tz * 1.05]],
        [[0, 0], [1.2, 0], [1.2, 0.16], [0, 0.16]], [206, 196, 176], n, 0.94, 1);
      const apex = [c[0], y + h + 1.62, c[2]];
      const e0 = [cx - tx * 1.05, y + h + 0.2, cz - tz * 1.05], e1 = [cx + tx * 1.05, y + h + 0.2, cz + tz * 1.05];
      addTri(M.roof.id, s, [e0, e1, apex], [[0, 0], [1, 0], [0.5, 0.7]], [110, 122, 136], [n[0] * 0.5, 1, n[2] * 0.5], 1, 1);
    }
    addQuad(M.stone.id, s,
      [pAbs(s - r, latC - r, y + 0.42), pAbs(s - r, latC + r, y + 0.42), pAbs(s + r, latC + r, y + 0.42), pAbs(s + r, latC - r, y + 0.42)],
      [[0, 0], [1, 0], [1, 1], [0, 1]], [170, 164, 150], [0, 1, 0], 0.92, 1);
    for (const ds of [-1, 1]) {
      for (const dl of [-1, 1]) {
        const ps = s + ds * (r - 0.12), pl = latC + dl * (r - 0.12);
        addQuad(M.stone.id, ps,
          [pAbs(ps - 0.1, pl, y + 0.42), pAbs(ps + 0.1, pl, y + 0.42), pAbs(ps + 0.1, pl, y + h), pAbs(ps - 0.1, pl, y + h)],
          [[0, 0], [0.12, 0], [0.12, 1.4], [0, 1.4]], [184, 178, 164], nRoad(f, dl > 0 ? 1 : -1), 0.92, 1);
        addQuad(M.stone.id, ps,
          [pAbs(ps, pl - 0.1, y + 0.42), pAbs(ps, pl + 0.1, y + 0.42), pAbs(ps, pl + 0.1, y + h), pAbs(ps, pl - 0.1, y + h)],
          [[0, 0], [0.12, 0], [0.12, 1.4], [0, 1.4]], [176, 170, 156], nBack(f), 0.9, 1);
      }
    }
  }

  function fountainAt(s, latC) {
    const f = frame(s);
    const r = 1.15, h = 0.62;
    const gr = groundRange(s - r, s + r);
    const y = gr.hi;
    addRect(s - r - 0.04, s + r + 0.04, latC - r - 0.04, latC + r + 0.04);
    plinth(s - r - 0.03, s + r + 0.03, latC - r - 0.03, latC + r + 0.03, y + 0.015, gr.lo - 0.1, [150, 144, 132]);
    for (const sd of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const n = localNormal(s, sd[0], sd[1]);
      const c = pAbs(s, latC, y);
      const cx = c[0] + n[0] * r, cz = c[2] + n[2] * r;
      const along = sd[0] !== 0 ? [0, 1] : [1, 0];
      const tx = along[0] * Math.cos(f.h) * r + along[1] * Math.sin(f.h) * r;
      const tz = along[0] * Math.sin(f.h) * r - along[1] * Math.cos(f.h) * r;
      const a = [cx - tx, y, cz - tz], b = [cx + tx, y, cz + tz];
      addQuad(M.stone.id, s, [a, b, [b[0], y + h, b[2]], [a[0], y + h, a[2]]],
        [[0, 0], [1, 0], [1, 0.35], [0, 0.35]], [150, 144, 132], n, 0.9, 1);
      addQuad(M.stone.id, s, [[a[0], y + h, a[2]], [b[0], y + h, b[2]], [b[0], y + h + 0.1, b[2]], [a[0], y + h + 0.1, a[2]]],
        [[0, 0], [1, 0], [1, 0.08], [0, 0.08]], [186, 180, 166], n, 0.95, 1);
    }
    const w0 = pAbs(s - 0.8, latC - 0.8, y + h - 0.06), w1 = pAbs(s - 0.8, latC + 0.8, y + h - 0.06);
    const w2 = pAbs(s + 0.8, latC + 0.8, y + h - 0.06), w3 = pAbs(s + 0.8, latC - 0.8, y + h - 0.06);
    addQuad(M.water.id, s, [w0, w1, w2, w3], [[0, 0], [1, 0], [1, 1], [0, 1]], [84, 126, 136], [0, 1, 0], 0.9, 1);
    const p0 = pAbs(s - 0.22, latC - 0.22, y + h - 0.06), p1 = pAbs(s - 0.22, latC + 0.22, y + h - 0.06);
    const p2 = pAbs(s + 0.22, latC + 0.22, y + h + 1.25), p3 = pAbs(s + 0.22, latC - 0.22, y + h + 1.25);
    addQuad(M.stone.id, s, [p0, p1, p2, p3], [[0, 0], [0.4, 0], [0.4, 1], [0, 1]], [162, 156, 144], nRoad(f, 1), 0.92, 1);
    const b0 = pAbs(s - 0.66, latC - 0.66, y + h + 1.3), b1 = pAbs(s - 0.66, latC + 0.66, y + h + 1.3);
    const b2 = pAbs(s + 0.66, latC + 0.66, y + h + 1.3), b3 = pAbs(s + 0.66, latC - 0.66, y + h + 1.3);
    addQuad(M.stone.id, s, [b0, b1, b2, b3], [[0, 0], [0.8, 0], [0.8, 0.8], [0, 0.8]], [176, 170, 156], [0, 1, 0], 0.95, 1);
    const f0 = pAbs(s - 0.36, latC - 0.36, y + h + 1.34), f1 = pAbs(s - 0.36, latC + 0.36, y + h + 1.34);
    const f2 = pAbs(s + 0.36, latC + 0.36, y + h + 1.34), f3 = pAbs(s + 0.36, latC - 0.36, y + h + 1.34);
    addQuad(M.water.id, s, [f0, f1, f2, f3], [[0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]], [96, 142, 150], [0, 1, 0], 0.95, 1);
  }

  function standAt(s, side, len) {
    const f = frame(s), y = f.y;
    const sA = s - len / 2, sB = s + len / 2;
    {
      const eb = side < 0 ? f.L : f.R;
      addRect(sA - 0.05, sB + 0.05, side * (eb + 0.55), side * (eb + 3.6));
    }
    const fa = frame(sA), fb = frame(sB);
    const backLatAt = function (ss) { return edgeLat(ss, side, 0.65 + 2.82); };
    const n = nRoad(f, side);
    for (let r = 0; r < 3; r++) {
      const inner = 0.72 + r * 0.78, outer = inner + 0.78;
      const top = 0.42 + r * 0.52;
      const laI = edgeLat(sA, side, inner), lbI = edgeLat(sB, side, inner);
      const laO = edgeLat(sA, side, outer), lbO = edgeLat(sB, side, outer);
      addQuad(M.banner.id, s,
        [pAbs(sA, laI, fa.y), pAbs(sB, lbI, fb.y), pAbs(sB, lbI, fb.y + top), pAbs(sA, laI, fa.y + top)],
        [[0, 0], [2.4, 0], [2.4, 0.4], [0, 0.4]], r % 2 === 0 ? [206, 204, 198] : [172, 170, 164], n, 0.85, 1);
      addQuad(M.wood.id, s,
        [pAbs(sA, laI, fa.y + top), pAbs(sB, lbI, fb.y + top), pAbs(sB, lbO, fb.y + top), pAbs(sA, laO, fa.y + top)],
        [[0, 0], [2.4, 0], [2.4, 0.35], [0, 0.35]], [104, 84, 64], [0, 1, 0], 0.9, 1);
    }
    const laB = backLatAt(sA), lbB = backLatAt(sB);
    addQuad(M.banner.id, s,
      [pAbs(sA, laB, fa.y), pAbs(sB, lbB, fb.y), pAbs(sB, lbB, fb.y + 2.7), pAbs(sA, laB, fa.y + 2.7)],
      [[0, 0], [2.4, 0], [2.4, 1.1], [0, 1.1]], [96, 104, 120], n, 0.88, 1);
    const laF = edgeLat(sA, side, 0.55), lbF = edgeLat(sB, side, 0.55);
    addQuad(M.banner.id, s,
      [pAbs(sA, laF, fa.y + 3.05), pAbs(sB, lbF, fb.y + 3.05), pAbs(sB, lbB, fb.y + 2.65), pAbs(sA, laB, fa.y + 2.65)],
      [[0, 0], [2.4, 0], [2.4, 0.7], [0, 0.7]], [224, 220, 210], [0, 1, 0], 0.95, 1);
    for (const sp of [sA, sB]) {
      const fp = frame(sp), lat = edgeLat(sp, side, 0.55);
      const a = pAbs(sp - 0.06, lat, fp.y), b = pAbs(sp + 0.06, lat, fp.y);
      addQuad(M.wood.id, sp,
        [[a[0], fp.y, a[2]], [b[0], fp.y, b[2]], [b[0], fp.y + 3.05, b[2]], [a[0], fp.y + 3.05, a[2]]],
        [[0, 0], [0.1, 0], [0.1, 1.4], [0, 1.4]], [82, 66, 48], n, 0.85, 1);
    }
    for (let g = 0; g < 4; g++) {
      const sa = sA + (sB - sA) * g / 4, sb = sA + (sB - sA) * (g + 1) / 4;
      const fa2 = frame(sa), fb2 = frame(sb);
      const laI = edgeLat(sa, side, 0.72), lbI = edgeLat(sb, side, 0.72);
      const laO = edgeLat(sa, side, 3.45), lbO = edgeLat(sb, side, 3.45);
      addQuad(M.roof.id, s,
        [pAbs(sa, laI, fa2.y + 3.30), pAbs(sb, lbI, fb2.y + 3.30), pAbs(sb, lbO, fb2.y + 3.52), pAbs(sa, laO, fa2.y + 3.52)],
        [[0, 0], [2.0, 0], [2.0, 0.7], [0, 0.7]], g % 2 ? [188, 56, 46] : [224, 218, 204], [0, 1, 0], 0.98, 1);
    }
    for (const ps of [sA + 1.1, s, sB - 1.1]) {
      const fp = frame(ps), latP = edgeLat(ps, side, 0.55);
      const a = pAbs(ps - 0.035, latP, fp.y + 3.1), b = pAbs(ps + 0.035, latP, fp.y + 3.1);
      addQuad(M.iron.id, ps,
        [[a[0], fp.y + 3.1, a[2]], [b[0], fp.y + 3.1, b[2]], [b[0], fp.y + 5.0, b[2]], [a[0], fp.y + 5.0, a[2]]],
        [[0, 0], [0.07, 0], [0.07, 1.9], [0, 1.9]], [72, 74, 80], n, 0.9, 1);
      const pa = pAbs(ps, latP, fp.y + 4.95), pb = pAbs(ps, latP - side * 0.82, fp.y + 4.64), pc = pAbs(ps, latP, fp.y + 4.33);
      addTri(M.banner.id, ps, [pa, pb, pc], [[0, 0], [0.4, 0], [0, 0.3]], ps === s ? [188, 56, 46] : [58, 88, 126], n, 1.0, 1);
    }
  }

  function tentAt(s, side, colA, colB) {
    const f = frame(s);
    const latC = (side < 0 ? frame(s).L : frame(s).R) + 2.0;
    const sA = s - 1.5, sB = s + 1.5;
    const gr = groundRange(sA, sB);
    const y = gr.hi;
    addRect(sA - 0.05, sB + 0.05, side * latC - 1.05, side * latC + 1.05);
    const c = pAbs(s, side * latC, y);
    const back = nBack(f);
    for (const cs of [sA, sB]) {
      const gy = frame(cs).y - 0.05;
      for (const dl of [-0.95, 0.95]) {
        const a = pAbs(cs - 0.04, side * latC + dl, gy);
        const b = pAbs(cs + 0.04, side * latC + dl, gy);
        addQuad(M.wood.id, cs,
          [[a[0], gy, a[2]], [b[0], gy, b[2]], [b[0], y + 2.35, b[2]], [a[0], y + 2.35, a[2]]],
          [[0, 0], [0.07, 0], [0.07, 1], [0, 1]], [110, 110, 114], nBack(f), 0.88, 1);
      }
    }
    const ridgeA = pAbs(sA, side * latC, y + 2.95), ridgeB = pAbs(sB, side * latC, y + 2.95);
    for (const dl of [-1.05, 1.05]) {
      const eA = pAbs(sA, side * latC + dl, y + 2.25), eB = pAbs(sB, side * latC + dl, y + 2.25);
      const apexSide = side * latC + (dl < 0 ? 0.05 : -0.05);
      const rA = pAbs(sA, apexSide, y + 2.85), rB = pAbs(sB, apexSide, y + 2.85);
      const tint = dl < 0 ? colA : colB;
      addQuad(M.banner.id, s, [eA, eB, rB, rA], [[0, 0], [1.2, 0], [1.2, 0.5], [0, 0.5]], tint, [0, 1, 0], 1, 1);
    }
    const la = side * latC + 0.95;
    const p0 = pAbs(sA, la, frame(sA).y), p1 = pAbs(sB, la, frame(sB).y);
    addQuad(M.banner.id, s, [p0, p1, pAbs(sB, la, y + 2.25), pAbs(sA, la, y + 2.25)],
      [[0, 0], [1.1, 0], [1.1, 0.9], [0, 0.9]], colA, nRoad(f, side), 0.9, 1);
  }

  function podiumAt(s, side) {
    const f = frame(s);
    const latC = (side < 0 ? f.L : f.R) + 1.85;
    const latFront = side * latC;
    const gr = groundRange(s - 2.4, s + 2.4);
    const y = gr.hi;
    addRect(s - 2.4, s + 2.4, side * latC, side * (latC + 1.3));
    plinth(s - 2.4, s + 2.4, side * latC, side * (latC + 1.28), y + 0.02, gr.lo - 0.1, [176, 172, 160]);
    const blocks = [[-1.55, [176, 176, 186], 0.45], [0, [206, 176, 72], 0.75], [1.55, [178, 118, 82], 0.32]];
    const n = nRoad(f, side);
    for (const b of blocks) {
      const c = s + b[0];
      const a = pAbs(c - 0.72, latFront, y), bq = pAbs(c + 0.72, latFront, y);
      addQuad(M.banner.id, c,
        [[a[0], y, a[2]], [bq[0], y, bq[2]], [bq[0], y + b[2], bq[2]], [a[0], y + b[2], a[2]]],
        [[0, 0], [0.7, 0], [0.7, 0.4], [0, 0.4]], b[1], n, 0.96, 1);
      addQuad(M.banner.id, c,
        [pAbs(c - 0.72, latFront, y + b[2]), pAbs(c + 0.72, latFront, y + b[2]),
         pAbs(c + 0.72, side * (latC + 1.1), y + b[2]), pAbs(c - 0.72, side * (latC + 1.1), y + b[2])],
        [[0, 0], [0.7, 0], [0.7, 0.6], [0, 0.6]], b[1].map(function (v) { return Math.round(v * 0.9); }), [0, 1, 0], 0.95, 1);
      for (const se of [c - 0.72, c + 0.72]) {
        addQuad(M.banner.id, c,
          [pAbs(se, latFront, y), pAbs(se, side * (latC + 1.1), y), pAbs(se, side * (latC + 1.1), y + b[2]), pAbs(se, latFront, y + b[2])],
          [[0, 0], [0.6, 0], [0.6, 0.4], [0, 0.4]], b[1].map(function (v) { return Math.round(v * 0.8); }), nBack(f), 0.85, 1);
      }
    }
    const p0 = pAbs(s - 2.5, side * (latC + 1.35), y), p1 = pAbs(s + 2.5, side * (latC + 1.35), y);
    const pL = pAbs(s - 2.5, side * (latC + 1.35), y + 2.7), pR = pAbs(s + 2.5, side * (latC + 1.35), y + 2.7);
    addQuad(M.banner.id, s, [p0, p1, pR, pL],
      [[0, 0], [2, 0], [2, 1.1], [0, 1.1]], [228, 224, 214], n, 0.95, 1);
    const q0 = pAbs(s - 2.5, side * (latC + 1.32), y + 2.05), q1 = pAbs(s + 2.5, side * (latC + 1.32), y + 2.05);
    const q2 = pAbs(s + 2.5, side * (latC + 1.32), y + 2.5), q3 = pAbs(s - 2.5, side * (latC + 1.32), y + 2.5);
    addQuad(M.banner.id, s, [q0, q1, q2, q3],
      [[0, 0], [2, 0], [2, 0.2], [0, 0.2]], [188, 60, 48], n, 0.95, 1);
    for (let k = 0; k < 3; k++) {
      const pss = s - 0.8 + k * 0.8;
      addQuad(M.banner.id, pss,
        [pAbs(pss - 0.22, side * (latC + 1.33), y + 1.42), pAbs(pss + 0.22, side * (latC + 1.33), y + 1.42),
         pAbs(pss + 0.22, side * (latC + 1.33), y + 1.86), pAbs(pss - 0.22, side * (latC + 1.33), y + 1.86)],
        [[0, 0], [0.44, 0], [0.44, 0.44], [0, 0.44]], [230, 188, 78], n, 1.0, 1);
    }
    noteLandmark('finishPergolaPodium', s, side, 'ground', frameClear(s - 2.4, s + 2.4, side * latC, side * (latC + 1.3), side), null);
  }

  function festivalStageAt(s, side) {
    const sA = s - 3.1, sB = s + 3.1;
    const f = frame(s), gr = groundRange(sA, sB);
    const y = gr.hi, yb = y + 0.34;
    const eC = side < 0 ? f.L : f.R;
    const ap = apronAt(s, side);
    const lIn = side * (eC + 1.05), lOut = side * (eC + Math.max(1.85, ap - 0.35));
    landmarkRect('finishStage', sA, sB, Math.min(lIn, lOut), Math.max(lIn, lOut), side, 'ground');
    plinth(sA, sB, lIn, lOut, yb, gr.lo - 0.12, [142, 136, 124]);
    const nR = nRoad(f, side);
    const backLat = lOut - side * 0.04;
    addQuad(M.banner.id, s,
      [pAbs(sA, backLat, yb + 0.12), pAbs(sB, backLat, yb + 0.12), pAbs(sB, backLat, yb + 3.18), pAbs(sA, backLat, yb + 3.18)],
      [[0, 0], [2.0, 0], [2.0, 1.02], [0, 1.02]], [38, 44, 62], nR, 0.95, 0.9);
    const panels = [[-2.1, [188, 56, 46]], [0, [226, 184, 72]], [2.1, [62, 96, 140]]];
    for (const pn of panels) {
      const ps = s + pn[0];
      addQuad(M.banner.id, ps,
        [pAbs(ps - 0.72, backLat - side * 0.015, yb + 0.75), pAbs(ps + 0.72, backLat - side * 0.015, yb + 0.75),
         pAbs(ps + 0.72, backLat - side * 0.015, yb + 2.85), pAbs(ps - 0.72, backLat - side * 0.015, yb + 2.85)],
        [[0, 0], [0.72, 0], [0.72, 0.9], [0, 0.9]], pn[1], nR, 0.98, 0.9);
    }
    for (const ss of [sA + 0.25, sB - 0.25]) {
      boxAt(ss, lIn, yb, 0.08, 0.08, 3.55, M.iron.id, [58, 60, 66]);
    }
    boxAt(s, lIn, yb + 3.55, 0.10, 3.05, 0.26, M.iron.id, [58, 60, 66]);
    const valLat = lIn - side * 0.13;
    addQuad(M.banner.id, s,
      [pAbs(sA + 0.35, valLat, yb + 3.12), pAbs(sB - 0.35, valLat, yb + 3.12), pAbs(sB - 0.35, valLat, yb + 3.52), pAbs(sA + 0.35, valLat, yb + 3.52)],
      [[0, 0], [2.6, 0], [2.6, 0.26], [0, 0.26]], [188, 56, 46], nR, 0.98, 0.92);
    for (let k = 0; k < 4; k++) {
      const ls = s - 1.9 + k * 1.27;
      addQuad(M.glass.id, ls,
        [pAbs(ls - 0.11, valLat - side * 0.02, yb + 3.16), pAbs(ls + 0.11, valLat - side * 0.02, yb + 3.16),
         pAbs(ls + 0.11, valLat - side * 0.02, yb + 3.34), pAbs(ls - 0.11, valLat - side * 0.02, yb + 3.34)],
        [[0, 0], [0.2, 0], [0.2, 0.18], [0, 0.18]], moodColor([255, 228, 150], [255, 234, 168]), nR, 1.18, 1);
    }
    for (const ss of [sA + 0.55, sB - 0.55]) {
      boxAt(ss, lIn - side * 0.42, yb, 0.26, 0.24, 0.96, M.iron.id, [46, 48, 54]);
    }
    addQuad(M.banner.id, s,
      [pAbs(sA + 0.6, lIn - side * 0.04, yb + 0.06), pAbs(sB - 0.6, lIn - side * 0.04, yb + 0.06),
       pAbs(sB - 0.6, lIn - side * 0.04, yb + 0.30), pAbs(sA + 0.6, lIn - side * 0.04, yb + 0.30)],
      [[0, 0], [2.4, 0], [2.4, 0.2], [0, 0.2]], [24, 26, 32], nR, 0.9, 0.85);
  }

  function funicularAt(s, baseY) {
    const f = frame(s), y = baseY === undefined ? f.y : baseY;
    const latC = f.R + 2.0;
    const sA = s - 1.75, sB = s + 1.75;
    const back = nBack(f), fwd = nFwd(f), nR = nRoad(f, 1);
    const latRoad = latC - 0.78, latOut = latC + 0.78;
    // station canopy roof stays fixed over the lower stop
    prismBox(sA - 0.16, sB + 0.16, latRoad - 0.12, latOut + 0.12, y + 2.36, y + 2.48, M.iron.id, [70, 72, 78], { bottom: true, amb: 0.95 });
    for (const ps of [sA, sB]) {
      for (const pl of [latRoad, latOut]) boxAt(ps, pl, y, 0.09, 0.09, 2.36, M.iron.id, [70, 72, 78]);
    }
    for (const rl of [latC - 0.45, latC + 0.45]) {
      prismBox(10.4, 15.6, rl - 0.04, rl + 0.04, y + 0.05, y + 0.12, M.iron.id, [66, 68, 74], { amb: 0.9 });
    }
    // moving cabin waits at the lower stop and shuttles along the rails
    const sC = 12.15;
    const fC = frame(sC);
    const sCA = sC - 1.75, sCB = sC + 1.75;
    const backC = nBack(fC), fwdC = nFwd(fC), nRC = nRoad(fC, 1);
    beginFestival('funicularCabin', pAbs(sC, latC, y + 1.2), 'path', {
      kind: 'life',
      path: {
        pts: [pAbs(12.15, latC, y + 1.2), pAbs(13.85, latC, y + 1.2)],
        speed: 0.55, pingPong: true, progress0: 0, align: false
      }
    });
    addQuad(M.banner.id, sC,
      [pAbs(sCA, latRoad, y + 0.25), pAbs(sCB, latRoad, y + 0.25), pAbs(sCB, latRoad, y + 2.35), pAbs(sCA, latRoad, y + 2.35)],
      [[0, 0], [1.4, 0], [1.4, 1.05], [0, 1.05]], [186, 52, 42], nRC, 0.95, 1);
    addQuad(M.banner.id, sC,
      [pAbs(sCA, latRoad, y + 0.25), pAbs(sCB, latRoad, y + 0.25), pAbs(sCB, latRoad, y + 0.82), pAbs(sCA, latRoad, y + 0.82)],
      [[0, 0], [1.4, 0], [1.4, 0.28], [0, 0.28]], [232, 224, 202], nRC, 0.95, 1);
    for (const ds of [-0.95, 0, 0.95]) {
      const a = pAbs(sC + ds - 0.34, latRoad - 0.012, y + 0.98), b = pAbs(sC + ds + 0.34, latRoad - 0.012, y + 0.98);
      addQuad(M.glass.id, sC,
        [a, b, pAbs(sC + ds + 0.34, latRoad - 0.012, y + 1.9), pAbs(sC + ds - 0.34, latRoad - 0.012, y + 1.9)],
        [[0, 0], [0.5, 0], [0.5, 0.45], [0, 0.45]], [28, 36, 46], nRC, 0.8, 1);
    }
    addQuad(M.banner.id, sC,
      [pAbs(sCA, latOut, y + 0.25), pAbs(sCB, latOut, y + 0.25), pAbs(sCB, latOut, y + 2.35), pAbs(sCA, latOut, y + 2.35)],
      [[0, 0], [1.4, 0], [1.4, 1.05], [0, 1.05]], [160, 44, 36], nRoad(fC, -1), 0.9, 1);
    for (const ss of [sCA, sCB]) {
      const nn = ss === sCA ? backC : fwdC;
      addQuad(M.banner.id, ss,
        [pAbs(ss, latRoad, y + 0.25), pAbs(ss, latOut, y + 0.25), pAbs(ss, latOut, y + 2.3), pAbs(ss, latRoad, y + 2.3)],
        [[0, 0], [1.0, 0], [1.0, 1.1], [0, 1.1]], [186, 52, 42], nn, 0.95, 1);
      addQuad(M.glass.id, ss,
        [pAbs(ss, latC - 0.52, y + 1.25), pAbs(ss, latC + 0.52, y + 1.25), pAbs(ss, latC + 0.52, y + 2.05), pAbs(ss, latC - 0.52, y + 2.05)],
        [[0, 0], [0.6, 0], [0.6, 0.45], [0, 0.45]], [28, 36, 46], nn, 0.8, 1);
      addQuad(M.iron.id, ss,
        [pAbs(ss, latRoad, y), pAbs(ss, latOut, y), pAbs(ss, latOut, y + 0.25), pAbs(ss, latRoad, y + 0.25)],
        [[0, 0], [0.9, 0], [0.9, 0.15], [0, 0.15]], [58, 60, 64], nn, 0.85, 1);
    }
    addQuad(M.banner.id, sC,
      [pAbs(sCA + 0.6, latC - 0.04, y + 0.06), pAbs(sCB - 0.6, latC - 0.04, y + 0.06),
       pAbs(sCB - 0.6, latC - 0.04, y + 0.30), pAbs(sCA + 0.6, latC - 0.04, y + 0.30)],
      [[0, 0], [2.4, 0], [2.4, 0.2], [0, 0.2]], [24, 26, 32], nRC, 0.9, 0.85);
    endFestival();
    for (let ss = 10.55; ss <= 15.5; ss += 0.62) {
      addQuad(M.wood.id, ss,
        [pAbs(ss - 0.07, latC - 0.66, y + 0.025), pAbs(ss + 0.07, latC - 0.66, y + 0.025),
         pAbs(ss + 0.07, latC + 0.66, y + 0.025), pAbs(ss - 0.07, latC + 0.66, y + 0.025)],
        [[0, 0], [0.14, 0], [0.14, 1.1], [0, 1.1]], [92, 68, 46], [0, 1, 0], 0.88, 1);
    }
    for (const dl of [-0.45, 0.45]) {
      const la = latC + dl;
      for (let ss = 10.4; ss < 15.55; ss += 2.6) {
        const se = Math.min(15.6, ss + 2.6);
        addQuad(M.iron.id, ss,
          [pAbs(ss, la - 0.045, y + 0.045), pAbs(se, la - 0.045, y + 0.045),
           pAbs(se, la + 0.045, y + 0.045), pAbs(ss, la + 0.045, y + 0.045)],
          [[0, 0], [1, 0], [1, 0.08], [0, 0.08]], [66, 68, 74], [0, 1, 0], 0.9, 1);
      }
    }
    boxAt(15.56, latC, y + 0.045, 0.72, 0.075, 0.46, M.wood.id, [92, 66, 42]);
    // station bell under the canopy beam
    {
      const bs = sA + 0.18, bl = latC - 0.74;
      const a = pAbs(bs - 0.045, bl, y + 2.66), b = pAbs(bs + 0.045, bl, y + 2.66);
      addQuad(M.iron.id, bs,
        [[a[0], y + 2.52, a[2]], [b[0], y + 2.52, b[2]], [b[0], y + 2.68, b[2]], [a[0], y + 2.68, a[2]]],
        [[0, 0], [0.09, 0], [0.09, 0.16], [0, 0.16]], [58, 58, 62], nBack(f), 0.9, 1);
      tube([pAbs(bs, bl, y + 2.54), pAbs(bs, bl, y + 2.26)],
        function (t) { return 0.11 + t * 0.10; }, 5, M.glass.id, [196, 150, 62], { s: bs, amb: 1.02, open: 1 });
      addTri(M.iron.id, bs, [pAbs(bs - 0.035, bl, y + 2.28), pAbs(bs + 0.035, bl, y + 2.28), pAbs(bs, bl, y + 2.05)],
        [[0, 0], [0.07, 0], [0.035, 0.2]], [52, 52, 56], nBack(f), 0.9, 1);
    }
    pixelBannerLine('RIGHI', sA, latC, y + 2.36, 0.045, 0.045, M.banner.id, [246, 238, 214], -0.06);
    noteModel('funicular');
  }

  function muraWall(s0, s1, side) {
    const step = 2;
    let k = 0;
    for (let s = s0; s < s1 - 0.01; s += step, k++) {
      const s1b = Math.min(s1, s + step), sm = (s + s1b) * 0.5;
      const fa = frame(s), fb = frame(s1b), fm = frame(sm);
      const la = edgeLat(s, side, 0.18), lb = edgeLat(s1b, side, 0.18);
      const n = nRoad(fm, side);
      const topA = fa.y + 6.0, topB = fb.y + 6.0;
      const midA = fa.y + 4.3, midB = fb.y + 4.3;
      const bLatA = edgeLat(s, side, 0.62), bLatB = edgeLat(s1b, side, 0.62);
      addQuad(M.darkStone.id, sm,
        [pAbs(s, bLatA, fa.y - 1.2), pAbs(s1b, bLatB, fb.y - 1.2), pAbs(s1b, lb, fb.y + 1.05), pAbs(s, la, fa.y + 1.05)],
        [[s * 0.34, 0], [s1b * 0.34, 0], [s1b * 0.34, 1.4 * 0.34], [s * 0.34, 1.4 * 0.34]],
        [132, 128, 116], n, 0.82, 0.7);
      addQuad(M.stone.id, sm,
        [pAbs(s, la, fa.y - 1.2), pAbs(s1b, lb, fb.y - 1.2), pAbs(s1b, lb, midB), pAbs(s, la, midA)],
        [[s * 0.34, 0], [s1b * 0.34, 0], [s1b * 0.34, 5.5 * 0.34], [s * 0.34, 5.5 * 0.34]],
        [146, 142, 132], n, 0.86, 0.72);
      addQuad(M.stone.id, sm,
        [pAbs(s, la, midA), pAbs(s1b, lb, midB), pAbs(s1b, lb, topB), pAbs(s, la, topA)],
        [[s * 0.34, 0], [s1b * 0.34, 0], [s1b * 0.34, 1.7 * 0.34], [s * 0.34, 1.7 * 0.34]],
        [160, 156, 146], n, 0.9, 0.78);
      addQuad(M.stone.id, sm,
        [pAbs(s, la, midA - 0.18), pAbs(s1b, lb, midB - 0.18), pAbs(s1b, lb, midB + 0.04), pAbs(s, la, midA + 0.04)],
        [[s * 0.4, 0], [s1b * 0.4, 0], [s1b * 0.4, 0.1], [s * 0.4, 0.1]], [128, 124, 114], n, 0.85, 0.75);
      if (k % 2 === 0) {
        const sB = Math.min(s1b, s + 1.6);
        const topB1 = frame(sB).y + 6.0;
        const ma = pAbs(s + 0.2, la, topA), mb = pAbs(sB, edgeLat(sB, side, 0.18), topB1);
        addQuad(M.stone.id, sm,
          [[ma[0], topA, ma[2]], [mb[0], topB1, mb[2]], [mb[0], topB1 + 0.7, mb[2]], [ma[0], topA + 0.7, ma[2]]],
          [[0, 0], [0.5, 0], [0.5, 0.25], [0, 0.25]], [156, 152, 142], n, 0.95, 0.85);
      }
      if (k % 4 === 1) {
        const vA = pAbs(s + 0.4, la, fa.y + 1.3), vB = pAbs(s + 1.4, edgeLat(s + 1.4, side, 0.18), frame(s + 1.4).y + 1.3);
        const vC = pAbs(s + 1.4, edgeLat(s + 1.4, side, 0.18), frame(s + 1.4).y + 3.1), vD = pAbs(s + 0.4, la, fa.y + 3.1);
        addQuad(M.banner.id, sm, [vA, vB, vC, vD], [[0, 0], [0.5, 0], [0.5, 0.9], [0, 0.9]], [62, 88, 54], n, 0.85, 0.7);
      }
      if (k % 6 === 3) {
        const bA = pAbs(s + 0.4, side * ((side < 0 ? frame(s + 0.4).L : frame(s + 0.4).R) + 0.12), frame(s + 0.4).y - 1.0);
        const bB = pAbs(s + 1.1, side * ((side < 0 ? frame(s + 1.1).L : frame(s + 1.1).R) + 0.12), frame(s + 1.1).y - 1.0);
        addQuad(M.stone.id, sm,
          [[bA[0], bA[1], bA[2]], [bB[0], bB[1], bB[2]], [bB[0], frame(s + 1.1).y + 4.55, bB[2]], [bA[0], frame(s + 0.4).y + 4.55, bA[2]]],
          [[0, 0], [0.35, 0], [0.35, 2.1], [0, 2.1]], [124, 120, 110], n, 0.82, 0.68);
      }
    }
  }

  function muraGate(sg) {
    const f = frame(sg), y = f.y;
    const latL = -(f.pL + 0.10), latR = f.pR + 0.10;
    const sF = sg - 0.30, sB = sg + 0.30;
    const spring = 4.35, rise = 0.72, ring = 0.62, wallH = 5.85;
    const N = 8;
    const back = nBack(f), fwd = nFwd(f);
    for (const side of [-1, 1]) {
      const latIn = side < 0 ? latL : latR;
      const latC = latIn + side * 0.26;
      boxAt(sg, latC, y - 0.5, 0.26, 0.34, spring + 0.5, M.stone.id, [150, 144, 132]);
    }
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const l0 = latL + (latR - latL) * t0, l1 = latL + (latR - latL) * t1;
      const u0 = y + spring + rise * Math.sin(Math.PI * t0);
      const u1 = y + spring + rise * Math.sin(Math.PI * t1);
      const r0 = u0 + ring, r1 = u1 + ring;
      const wallY = y + wallH;
      const tint = i % 2 ? [150, 146, 134] : [166, 160, 148];
      addQuad(M.stone.id, sg,
        [pAbs(sF, l0, u0), pAbs(sF, l1, u1), pAbs(sF, l1, r1), pAbs(sF, l0, r0)],
        [[l0 * 0.4, 0], [l1 * 0.4, 0], [l1 * 0.4, ring * 0.5], [l0 * 0.4, ring * 0.5]], tint, back, 0.92, 0.78);
      addQuad(M.stone.id, sg,
        [pAbs(sB, l0, u0), pAbs(sB, l1, u1), pAbs(sB, l1, r1), pAbs(sB, l0, r0)],
        [[l0 * 0.4, 0], [l1 * 0.4, 0], [l1 * 0.4, ring * 0.5], [l0 * 0.4, ring * 0.5]], tint.map(function (c) { return Math.round(c * 0.95); }), fwd, 0.9, 0.78);
      addQuad(M.stone.id, sg,
        [pAbs(sF, l0, r0), pAbs(sF, l1, r1), pAbs(sF, l1, wallY), pAbs(sF, l0, wallY)],
        [[l0 * 0.35, 0], [l1 * 0.35, 0], [l1 * 0.35, (wallY - r1) * 0.35], [l0 * 0.35, (wallY - r0) * 0.35]], tint.map(function (c) { return Math.round(c * 0.9); }), back, 0.88, 0.76);
      addQuad(M.stone.id, sg,
        [pAbs(sB, l0, r0), pAbs(sB, l1, r1), pAbs(sB, l1, wallY), pAbs(sB, l0, wallY)],
        [[l0 * 0.35, 0], [l1 * 0.35, 0], [l1 * 0.35, (wallY - r1) * 0.35], [l0 * 0.35, (wallY - r0) * 0.35]], tint.map(function (c) { return Math.round(c * 0.86); }), fwd, 0.86, 0.76);
      addQuad(M.darkStone.id, sg,
        [pAbs(sF, l0, u0), pAbs(sB, l0, u0), pAbs(sB, l1, u1), pAbs(sF, l1, u1)],
        [[sF * 0.35, 0], [sB * 0.35, 0], [sB * 0.35, 0.5], [sF * 0.35, 0.5]], [108, 104, 96], [0, -1, 0], 0.68, 0.5);
    }
    const latMid = (latL + latR) * 0.5, halfSpan = (latR - latL) * 0.5;
    boxAt(sg, latMid, y + wallH, halfSpan + 0.52, 0.42, 0.34, M.stone.id, [164, 158, 144]);
    for (const dl of [-0.32, 0, 0.32]) {
      boxAt(sg, latMid + dl * halfSpan, y + wallH + 0.34, 0.30, 0.26, 0.55, M.stone.id, [154, 148, 136]);
    }
    addQuad(M.stone.id, sg,
      [pAbs(sF - 0.025, -0.34, y + spring + rise + 0.04), pAbs(sF - 0.025, 0.34, y + spring + rise + 0.04),
       pAbs(sF - 0.025, 0.34, y + spring + rise + 0.46), pAbs(sF - 0.025, -0.34, y + spring + rise + 0.46)],
      [[0, 0], [0.68, 0], [0.68, 0.42], [0, 0.42]], [212, 202, 176], back, 0.98, 0.82);
    noteLandmark('muraBastion', sg, -1, 'overhead', null, spring);
  }

  function bridgeHouse(s0, s1) {
    const f0 = frame(s0), f1 = frame(s1);
    const y0 = f0.y, y1 = f1.y;
    const yL = y0 + 3.2;
    const topY = yL + 3 * 2.85 + 0.8;
    const wallTint = [214, 188, 142];
    const nSeg = 5;
    for (let g = 0; g < nSeg; g++) {
      const sa = s0 + (s1 - s0) * g / nSeg, sb = s0 + (s1 - s0) * (g + 1) / nSeg;
      const fa = frame(sa), fb = frame(sb), fm = frame((sa + sb) * 0.5);
      for (const side of [-1, 1]) {
        const la = edgeLat(sa, side, 0.05), lb = edgeLat(sb, side, 0.05);
        addQuad(M.darkStone.id, (sa + sb) * 0.5,
          [pAbs(sa, la, fa.y - 0.4), pAbs(sb, lb, fb.y - 0.4), pAbs(sb, lb, yL + 0.12), pAbs(sa, la, yL + 0.12)],
          [[sa * 0.3, 0], [sb * 0.3, 0], [sb * 0.3, (yL - fa.y) * 0.3 + 0.5], [sa * 0.3, (yL - fa.y) * 0.3 + 0.5]],
          [112, 106, 96], nRoad(fm, side), 0.56, 0.34);
      }
      const la0 = edgeLat(sa, -1, 0.05), rb0 = edgeLat(sa, 1, 0.05);
      const la1 = edgeLat(sb, -1, 0.05), rb1 = edgeLat(sb, 1, 0.05);
      addQuad(M.concrete.id, (sa + sb) * 0.5,
        [pAbs(sa, la0, yL), pAbs(sa, rb0, yL), pAbs(sb, rb1, yL), pAbs(sb, la1, yL)],
        [[sa * 0.3, 0], [sa * 0.3, 3], [sb * 0.3, 3], [sb * 0.3, 0]], [96, 92, 84], [0, -1, 0], 0.5, 0.32);
    }
    const latL0 = -(f0.L + 0.18), latR0 = f0.R + 0.18;
    addQuad(M.plaster.id, s0,
      [pAbs(s0, latL0, yL), pAbs(s0, latR0, yL), pAbs(s0, latR0, topY), pAbs(s0, latL0, topY)],
      [[0, 0], [(latR0 - latL0) * 0.22, 0], [(latR0 - latL0) * 0.22, (topY - yL) * 0.22], [0, (topY - yL) * 0.22]],
      wallTint, nBack(f0), 0.95);
    const latL1 = -(f1.L + 0.18), latR1 = f1.R + 0.18;
    addQuad(M.plaster.id, s1,
      [pAbs(s1, latL1, yL), pAbs(s1, latR1, yL), pAbs(s1, latR1, topY), pAbs(s1, latL1, topY)],
      [[0, 0], [(latR1 - latL1) * 0.22, 0], [(latR1 - latL1) * 0.22, (topY - yL) * 0.22], [0, (topY - yL) * 0.22]],
      wallTint, nFwd(f1), 0.92);
    for (const side of [-1, 1]) {
      for (let g = 0; g < 3; g++) {
        const sa = s0 + (s1 - s0) * g / 3, sb = s0 + (s1 - s0) * (g + 1) / 3;
        const fa = frame(sa), fb = frame(sb), fm = frame((sa + sb) * 0.5);
        const la = edgeLat(sa, side, 0.18), lb = edgeLat(sb, side, 0.18);
        addQuad(M.plaster.id, (sa + sb) * 0.5,
          [pAbs(sa, la, yL), pAbs(sb, lb, yL), pAbs(sb, lb, topY), pAbs(sa, la, topY)],
          [[sa * 0.22, 0], [sb * 0.22, 0], [sb * 0.22, (topY - yL) * 0.22], [sa * 0.22, (topY - yL) * 0.22]],
          [184, 160, 122], nRoad(fm, side), 0.86);
      }
    }
    addQuad(M.stone.id, s0,
      [pAbs(s0 - 0.04, latL0, yL - 0.28), pAbs(s0 - 0.04, latR0, yL - 0.28), pAbs(s0 - 0.04, latR0, yL + 0.26), pAbs(s0 - 0.04, latL0, yL + 0.26)],
      [[0, 0], [2.2, 0], [2.2, 0.1], [0, 0.1]], [122, 116, 104], nBack(f0), 0.88);
    const rfA = pAbs(s0, latL0 - 0.15, topY + 0.04), rfB = pAbs(s0, latR0 + 0.15, topY + 0.04);
    const rbA = pAbs(s1, latL1 - 0.15, topY + 1.15), rbB = pAbs(s1, latR1 + 0.15, topY + 1.15);
    addQuad(M.roof.id, (s0 + s1) * 0.5, [rfA, rfB, rbB, rbA],
      [[0, 0], [4, 0], [4, 3.5], [0, 3.5]], [116, 128, 142], [0, 1, 0], 1.02);
    addQuad(M.plaster.id, s1,
      [pAbs(s1, latL1, topY), pAbs(s1, latR1, topY), pAbs(s1, latR1, topY + 1.15), pAbs(s1, latL1, topY + 1.15)],
      [[0, 0], [2.2, 0], [2.2, 0.35], [0, 0.35]], wallTint.map(function (c) { return Math.round(c * 0.86); }), nFwd(f1), 0.9);
    for (const side of [-1, 1]) {
      const la = edgeLat(s0, side, 0.18), lb = edgeLat(s1, side, 0.18);
      addTri(M.plaster.id, s1, [pAbs(s0, la, topY), pAbs(s1, lb, topY), pAbs(s1, lb, topY + 1.15)],
        [[0, 0], [1.2, 0], [1.2, 0.35]], [184, 160, 122], side < 0 ? nBack(f1) : nFwd(f1), 0.86);
    }
    addQuad(M.plaster.id, s0,
      [pAbs(s0 - 0.05, latL0, topY - 0.3), pAbs(s0 - 0.05, latR0, topY - 0.3), pAbs(s0 - 0.05, latR0, topY + 0.02), pAbs(s0 - 0.05, latL0, topY + 0.02)],
      [[0, 0], [2.2, 0], [2.2, 0.08], [0, 0.08]], [154, 134, 106], nBack(f0), 0.9);
    // windows above the passage
    const winW = 0.82, winH = 1.45, bays = 3;
    const paperW = latR0 - latL0;
    for (let fl = 0; fl < 2; fl++) {
      for (let by = 0; by < bays; by++) {
        const latC = latL0 + paperW * (by + 0.5) / bays;
        const yBot = yL + 1.15 + fl * 2.85;
        const yTop = yBot + winH;
        const a = pAbs(s0 - 0.05, latC - winW / 2, yBot), b = pAbs(s0 - 0.05, latC + winW / 2, yBot);
        addQuad(M.glass.id, s0,
          [[a[0], yBot, a[2]], [b[0], yBot, b[2]], [b[0], yTop, b[2]], [a[0], yTop, a[2]]],
          [[0, 0], [0.32, 0], [0.32, 0.4], [0, 0.4]], [30, 40, 52], nBack(f0), 0.74);
        const sa = pAbs(s0 - 0.06, latC - winW / 2 - 0.11, yBot - 0.09);
        const sb = pAbs(s0 - 0.06, latC + winW / 2 + 0.11, yBot - 0.09);
        addQuad(M.plaster.id, s0,
          [[sa[0], yBot - 0.09, sa[2]], [sb[0], yBot - 0.09, sb[2]], [sb[0], yBot, sb[2]], [sa[0], yBot, sa[2]]],
          [[0, 0], [0.5, 0], [0.5, 0.05], [0, 0.05]], [224, 216, 198], nBack(f0), 0.95);
        for (const sd of [-1, 1]) {
          const cx = latC + sd * (winW / 2 + 0.16);
          const ca = pAbs(s0 - 0.06, cx - 0.14, yBot), cb = pAbs(s0 - 0.06, cx + 0.14, yBot);
          addQuad(M.wood.id, s0,
            [[ca[0], yBot, ca[2]], [cb[0], yBot, cb[2]], [cb[0], yTop, cb[2]], [ca[0], yTop, ca[2]]],
            [[0, 0], [0.1, 0], [0.1, 0.8], [0, 0.8]], [64, 82, 66], nBack(f0), 0.84);
        }
      }
    }
  }

  function backdropBlock(s0, s1, side, off, height, wallCol) {
    const step = 4;
    let k = 0;
    for (let s = s0; s < s1 - 0.01; s += step, k++) {
      const s1b = Math.min(s1, s + step), sm = (s + s1b) * 0.5;
      const fa = frame(s), fb = frame(s1b), fm = frame(sm);
      const l0 = edgeLat(s, side, off), l1 = edgeLat(s1b, side, off);
      const base = Math.min(fa.y, fb.y) - 1.2;
      const top = Math.max(fa.y, fb.y) + height;
      const n = nRoad(fm, side);
      addQuad(M.plaster.id, sm,
        [pAbs(s, l0, base), pAbs(s1b, l1, base), pAbs(s1b, l1, top), pAbs(s, l0, top)],
        [[s * 0.22, 0], [s1b * 0.22, 0], [s1b * 0.22, (top - base) * 0.22], [s * 0.22, (top - base) * 0.22]],
        wallCol, n, 0.96);
      addQuad(M.plaster.id, sm,
        [pAbs(s, edgeLat(s, side, off + 3.2), base), pAbs(s1b, edgeLat(s1b, side, off + 3.2), base),
         pAbs(s1b, edgeLat(s1b, side, off + 3.2), top + 1.1), pAbs(s, edgeLat(s, side, off + 3.2), top + 1.1)],
        [[s * 0.22, 0], [s1b * 0.22, 0], [s1b * 0.22, (top + 1.1 - base) * 0.22], [s * 0.22, (top + 1.1 - base) * 0.22]],
        wallCol.map(function (c) { return Math.round(c * 0.78); }), nRoad(fm, -side), 0.86);
      addQuad(M.roof.id, sm,
        [pAbs(s, l0 - side * 0.18, top + 0.02), pAbs(s1b, l1 - side * 0.18, top + 0.02),
         pAbs(s1b, edgeLat(s1b, side, off + 3.2), top + 1.1), pAbs(s, edgeLat(s, side, off + 3.2), top + 1.1)],
        [[0, 0], [1.2, 0], [1.2, 0.9], [0, 0.9]], [118, 130, 144], [0, 1, 0], 1.03);
      for (let w = 0; w < 2; w++) {
        const bs = s + 1 + w * 1.8;
        if (bs > s1b - 0.5) break;
        const fbw = frame(bs);
        const lw = edgeLat(bs, side, off - 0.03);
        for (let fl = 0; fl < 2; fl++) {
          const yT = fbw.y + 3.6 + fl * 2.85, yB = yT - 1.4;
          const a = pAbs(bs - 0.4, lw, yB), b = pAbs(bs + 0.4, lw, yB);
          addQuad(M.glass.id, bs,
            [[a[0], yB, a[2]], [b[0], yB, b[2]], [b[0], yT, b[2]], [a[0], yT, a[2]]],
            [[0, 0], [0.3, 0], [0.3, 0.35], [0, 0.35]], [30, 40, 52], n, 0.74);
        }
      }
    }
    for (const se of [s0, s1]) {
      const fe = frame(se);
      const la = edgeLat(se, side, 0.18), lb = edgeLat(se, side, off);
      const base = fe.y - 1.2, top = fe.y + height;
      const p0 = pAbs(se, la, base), p1 = pAbs(se, lb, base), p2 = pAbs(se, lb, top + 1.1), p3 = pAbs(se, la, top);
      addQuad(M.plaster.id, se, [p0, p1, p2, p3],
        [[0, 0], [(off - 0.18) * 0.25, 0], [(off - 0.18) * 0.25, (top + 1.1 - base) * 0.22], [0, (top - base) * 0.22]],
        wallCol.map(function (c) { return Math.round(c * 0.86); }), [side * Math.sin(fe.h), 0, -side * Math.cos(fe.h)], 0.86);
    }
  }

  function bridgeVaultDetails(s0, s1) {
    const yTop = frame(s0).y + 3.2;
    const ribs = [s0 + 2.6, (s0 + s1) * 0.5, s1 - 2.2];
    for (const rs of ribs) {
      const f = frame(rs);
      const latL = -(f.L + 0.04), latR = f.R + 0.04;
      const nSeg = 5;
      const back = nBack(f), fwd = nFwd(f);
      for (let i = 0; i < nSeg; i++) {
        const t0 = i / nSeg, t1 = (i + 1) / nSeg;
        const l0 = latL + (latR - latL) * t0, l1 = latL + (latR - latL) * t1;
        const y0 = yTop - 0.28 + 0.18 * Math.sin(Math.PI * t0);
        const y1 = yTop - 0.28 + 0.18 * Math.sin(Math.PI * t1);
        addQuad(M.darkStone.id, rs,
          [pAbs(rs - 0.18, l0, y0), pAbs(rs - 0.18, l1, y1), pAbs(rs - 0.18, l1, yTop + 0.02), pAbs(rs - 0.18, l0, yTop + 0.02)],
          [[l0 * 0.35, 0], [l1 * 0.35, 0], [l1 * 0.35, 0.34], [l0 * 0.35, 0.34]], [134, 128, 116], back, 0.8, 0.6);
        addQuad(M.darkStone.id, rs,
          [pAbs(rs + 0.18, l0, y0), pAbs(rs + 0.18, l1, y1), pAbs(rs + 0.18, l1, yTop + 0.02), pAbs(rs + 0.18, l0, yTop + 0.02)],
          [[l0 * 0.35, 0], [l1 * 0.35, 0], [l1 * 0.35, 0.34], [l0 * 0.35, 0.34]], [120, 114, 102], fwd, 0.78, 0.58);
        addQuad(M.stone.id, rs,
          [pAbs(rs - 0.18, l0, y0), pAbs(rs + 0.18, l0, y0), pAbs(rs + 0.18, l1, y1), pAbs(rs - 0.18, l1, y1)],
          [[0, 0], [0.36, 0], [0.36, 1.2], [0, 1.2]], [104, 98, 88], [0, -1, 0], 0.62, 0.45);
      }
      const fs = frame(rs);
      for (const side of [-1, 1]) {
        const ls = side * ((side < 0 ? fs.L : fs.R) + 0.02);
        const yb = fs.y + 2.12;
        addQuad(M.iron.id, rs,
          [pAbs(rs - 0.03, ls, yb), pAbs(rs + 0.03, ls, yb), pAbs(rs + 0.03, ls, yb + 0.26), pAbs(rs - 0.03, ls, yb + 0.26)],
          [[0, 0], [0.06, 0], [0.06, 0.26], [0, 0.26]], [54, 54, 58], nBack(fs), 0.86, 0.8);
      }
    }
    for (const ls of [s0 + 4.1, (s0 + s1) * 0.5 + 1.1, s1 - 2.7]) {
      const f = frame(ls);
      const side = ls < (s0 + s1) * 0.5 + 0.3 ? -1 : 1;
      const lat = side * ((side < 0 ? f.L : f.R) + 0.03);
      const yl = f.y + 2.34;
      addQuad(M.glass.id, ls,
        [pAbs(ls - 0.13, lat, yl), pAbs(ls + 0.13, lat, yl), pAbs(ls + 0.13, lat, yl + 0.34), pAbs(ls - 0.13, lat, yl + 0.34)],
        [[0, 0], [0.26, 0], [0.26, 0.34], [0, 0.34]], [255, 212, 124], nRoad(f, side), 1.16, 1);
    }
    {
      const ps = s0 - 0.6, f = frame(ps), lat = -(f.L + 0.04), y = f.y + 2.2;
      addQuad(M.stone.id, ps,
        [pAbs(ps - 0.45, lat, y), pAbs(ps + 0.45, lat, y), pAbs(ps + 0.45, lat, y + 0.42), pAbs(ps - 0.45, lat, y + 0.42)],
        [[0, 0], [0.9, 0], [0.9, 0.32], [0, 0.32]], [202, 192, 170], nRoad(f, -1), 0.96, 0.86);
      addQuad(M.banner.id, ps,
        [pAbs(ps - 0.30, lat + 0.025, y + 0.10), pAbs(ps + 0.30, lat + 0.025, y + 0.10), pAbs(ps + 0.30, lat + 0.025, y + 0.30), pAbs(ps - 0.30, lat + 0.025, y + 0.30)],
        [[0, 0], [0.6, 0], [0.6, 0.18], [0, 0.18]], [108, 88, 60], nRoad(f, -1), 0.95, 0.86);
    }
    noteLandmark('vicoVault', (s0 + s1) * 0.5, -1, 'overhead', null, 3.2);
  }

  function wallrideWall(s0, s1, side) {
    const panelCols = [[230, 226, 214], [188, 52, 42], [228, 184, 68], [58, 88, 128], [232, 230, 222], [72, 114, 84]];
    let k = 0;
    for (let s = s0; s < s1 - 0.01; s += 3, k++) {
      const s1b = Math.min(s1, s + 3), sm = (s + s1b) * 0.5;
      const fa = frame(s), fb = frame(s1b), fm = frame(sm);
      const l0 = edgeLat(s, side, 0.16), l1 = edgeLat(s1b, side, 0.16);
      const l0t = edgeLat(s, side, 0.86), l1t = edgeLat(s1b, side, 0.86);
      const tint = panelCols[k % panelCols.length];
      addQuad(M.banner.id, sm,
        [pAbs(s, l0, fa.y + 0.04), pAbs(s1b, l1, fb.y + 0.04), pAbs(s1b, l1t, fb.y + 2.7), pAbs(s, l0t, fa.y + 2.7)],
        [[0, 0], [1.7, 0], [1.7, 1.1], [0, 1.1]], tint, nRoad(fm, side), 0.95, 0.82);
      // diagonal accent stripe
      if (k % 2 === 0) {
        const lmA = edgeLat(s + 0.4, side, 0.32), lmB = edgeLat(s + 1.5, side, 0.42);
        const lmC = edgeLat(s + 1.1, side, 0.80), lmD = edgeLat(s, side, 0.70);
        addQuad(M.banner.id, sm,
          [pAbs(s + 0.4, lmA, fa.y + 0.25), pAbs(s + 1.5, lmB, fb.y + 0.25), pAbs(s + 1.1, lmC, fb.y + 2.5), pAbs(s, lmD, fa.y + 2.5)],
          [[0, 0], [0.6, 0], [0.6, 1], [0, 1]], [36, 38, 44], nRoad(fm, side), 0.95, 0.82);
      }
      const wOff = function (ss, yRel) {
        return 0.145 + (yRel - 0.04) * (0.70 / 2.66);
      };
      const wp = function (ss, yRel) {
        const fs = frame(ss);
        return pAbs(ss, edgeLat(ss, side, wOff(ss, yRel)), fs.y + yRel);
      };
      addQuad(M.banner.id, sm,
        [wp(s + 0.12, 0.32), wp(s1b - 0.12, 0.32), wp(s1b - 0.12, 0.50), wp(s + 0.12, 0.50)],
        [[0, 0], [1.4, 0], [1.4, 0.16], [0, 0.16]], k % 3 === 0 ? [242, 236, 220] : [24, 26, 32], nRoad(fm, side), 1.0, 0.85);
      if (k % 2 === 0) {
        const ac = k % 4 === 0 ? [248, 240, 218] : [248, 198, 72];
        addTri(M.banner.id, sm,
          [wp(sm - 0.92, 1.86), wp(sm - 0.42, 1.86), wp(sm - 0.42, 1.20)],
          [[0, 0], [0.5, 0], [0.5, 0.6]], ac, nRoad(fm, side), 1.02, 0.85);
        addTri(M.banner.id, sm,
          [wp(sm - 0.92, 1.86), wp(sm - 0.42, 1.20), wp(sm - 0.92, 1.20)],
          [[0, 0], [0.5, 0.6], [0, 0.6]], ac, nRoad(fm, side), 1.02, 0.85);
        addQuad(M.banner.id, sm,
          [wp(sm + 0.18, 0.92), wp(sm + 0.92, 0.92), wp(sm + 0.92, 1.80), wp(sm + 0.18, 1.80)],
          [[0, 0], [0.6, 0], [0.6, 0.8], [0, 0.8]], [52, 76, 106], nRoad(fm, side), 0.98, 0.85);
      }
      // cap rail
      addQuad(M.wood.id, sm,
        [pAbs(s, l0t, fa.y + 2.68), pAbs(s1b, l1t, fb.y + 2.68), pAbs(s1b, l1t, fb.y + 2.88), pAbs(s, l0t, fa.y + 2.88)],
        [[0, 0], [1.2, 0], [1.2, 0.16], [0, 0.16]], [88, 64, 42], nRoad(fm, side), 0.9, 0.8);
    }
    for (let s = s0 + 1.5; s < s1; s += 3) {
      const f = frame(s);
      const lat = edgeLat(s, side, 1.02);
      const a = pAbs(s - 0.08, lat, f.y - 0.1), b = pAbs(s + 0.08, lat, f.y - 0.1);
      addQuad(M.wood.id, s,
        [[a[0], f.y - 0.1, a[2]], [b[0], f.y - 0.1, b[2]], [b[0], f.y + 3.2, b[2]], [a[0], f.y + 3.2, a[2]]],
        [[0, 0], [0.1, 0], [0.1, 1.5], [0, 1.5]], [70, 54, 36], nRoad(f, side), 0.82, 0.72);
    }
    noteLandmark('wallridePanels', (s0 + s1) * 0.5, side, 'facade', null, null);
  }

  function pergola(s0, s1) {
    for (let s = s0; s <= s1 + 0.01; s += 4) {
      const ss = Math.min(s1, s);
      const f = frame(ss);
      for (const side of [-1, 1]) {
        const lat = edgeLat(ss, side, 0.15);
        const a = pAbs(ss - 0.09, lat, f.y), b = pAbs(ss + 0.09, lat, f.y);
        addQuad(M.wood.id, ss,
          [[a[0], f.y, a[2]], [b[0], f.y, b[2]], [b[0], f.y + 4.95, b[2]], [a[0], f.y + 4.95, a[2]]],
          [[0, 0], [0.16, 0], [0.16, 2.2], [0, 2.2]], [86, 62, 40], nBack(f), 0.9);
      }
      const yB = f.y + 4.62;
      const bl = pAbs(ss, edgeLat(ss, -1, 0.15), yB), br = pAbs(ss, edgeLat(ss, 1, 0.15), yB);
      addQuad(M.wood.id, ss,
        [[bl[0], yB, bl[2]], [br[0], yB, br[2]], [br[0], yB + 0.3, br[2]], [bl[0], yB + 0.3, bl[2]]],
        [[0, 0], [3.2, 0], [3.2, 0.25], [0, 0.25]], [98, 72, 46], nBack(f), 0.88);
      for (const dl of [-0.52, 0.52]) {
        const lLat = dl < 0 ? dl * (f.L + 0.30) : dl * (f.R + 0.30);
        addQuad(M.glass.id, ss,
          [pAbs(ss - 0.085, lLat, yB - 0.36), pAbs(ss + 0.085, lLat, yB - 0.36), pAbs(ss + 0.085, lLat, yB - 0.08), pAbs(ss - 0.085, lLat, yB - 0.08)],
          [[0, 0], [0.17, 0], [0.17, 0.28], [0, 0.28]], [255, 224, 138], nBack(f), 1.16, 1);
      }
      if (ss >= s1) break;
    }
    for (const bs of [s0 + 4, s1 - 4]) {
      const fb = frame(bs);
      const yB = fb.y + 4.25;
      for (const side of [-1, 1]) {
        const lat = edgeLat(bs, side, 0.19);
        addQuad(M.banner.id, bs,
          [pAbs(bs - 0.55, lat, yB), pAbs(bs + 0.55, lat, yB), pAbs(bs + 0.55, lat, yB + 0.62), pAbs(bs - 0.55, lat, yB + 0.62)],
          [[0, 0], [0.6, 0], [0.6, 0.5], [0, 0.5]], side < 0 ? [188, 56, 46] : [58, 88, 126], nRoad(fb, side), 0.97, 0.9);
      }
    }
    noteLandmark('finishPergolaPodium', (s0 + s1) * 0.5, -1, 'overhead', null, 4.58);
    for (let s = s0; s < s1; s += 2) {
      const s1b = Math.min(s1, s + 2), sm = (s + s1b) * 0.5;
      const fa = frame(s), fb = frame(s1b);
      for (const fr of [-0.46, 0, 0.46]) {
        const la = fr < 0 ? fr * (fa.L + 0.28) : fr * (fa.R + 0.28);
        const lb = fr < 0 ? fr * (fb.L + 0.28) : fr * (fb.R + 0.28);
        const p0 = pAbs(s, la - 0.07, fa.y + 4.58), p1 = pAbs(s, la + 0.07, fa.y + 4.58);
        const p2 = pAbs(s1b, lb + 0.07, fb.y + 4.58), p3 = pAbs(s1b, lb - 0.07, fb.y + 4.58);
        addQuad(M.wood.id, sm, [p0, p1, p2, p3],
          [[s * 0.5, 0], [s * 0.5, 0.2], [s1b * 0.5, 0.2], [s1b * 0.5, 0]], [76, 54, 36], [0, -1, 0], 0.82, 0.7);
      }
    }
    // bougainvillea and ivy hanging from the pergola sides
    const cols = [[204, 86, 132], [64, 92, 58], [208, 92, 138], [72, 104, 62]];
    for (let i = 0; i < 8; i++) {
      const ss = s0 + 2 + i * ((s1 - s0 - 4) / 7);
      const side = i % 2 === 0 ? -1 : 1;
      const f = frame(ss);
      const lat = edgeLat(ss, side, 0.12);
      const y = f.y + 4.35 - (i % 3) * 0.12;
      const a = pAbs(ss - 0.75, lat, y + 0.1), b = pAbs(ss + 0.75, lat, y + 0.1);
      addQuad(M.banner.id, ss,
        [[a[0], y + 0.1, a[2]], [b[0], y + 0.1, b[2]], [b[0], y - 0.72, b[2]], [a[0], y - 0.72, a[2]]],
        [[0, 0], [0.8, 0], [0.8, 0.5], [0, 0.5]], cols[i % cols.length], nRoad(f, side), 0.95, 0.9);
    }
  }

  function archRib(s, span, h) {
    const f = frame(s), y = f.y;
    const la = edgeLat(s, -1, 0.10), lb = edgeLat(s, 1, 0.10);
    const bot = y + span;
    const back = nBack(f), fwd = nFwd(f);
    addQuad(M.stone.id, s,
      [pAbs(s - 0.45, la, bot), pAbs(s - 0.45, lb, bot), pAbs(s - 0.45, lb, bot + h), pAbs(s - 0.45, la, bot + h)],
      [[0, 0], [1.2, 0], [1.2, 0.3], [0, 0.3]], [166, 160, 148], back, 0.9, 0.78);
    addQuad(M.stone.id, s,
      [pAbs(s + 0.45, la, bot), pAbs(s + 0.45, lb, bot), pAbs(s + 0.45, lb, bot + h), pAbs(s + 0.45, la, bot + h)],
      [[0, 0], [1.2, 0], [1.2, 0.3], [0, 0.3]], [150, 146, 134], fwd, 0.85, 0.75);
    addQuad(M.darkStone.id, s,
      [pAbs(s - 0.45, la, bot), pAbs(s - 0.45, lb, bot), pAbs(s + 0.45, lb, bot), pAbs(s + 0.45, la, bot)],
      [[0, 0], [1.2, 0], [1.2, 0.25], [0, 0.25]], [100, 96, 88], [0, -1, 0], 0.72, 0.55);
    for (const side of [-1, 1]) {
      const lat = side > 0 ? f.R + 0.10 : -(f.L + 0.10);
      addQuad(M.darkStone.id, s,
        [pAbs(s - 0.45, lat, bot - 0.55), pAbs(s + 0.45, lat, bot - 0.55), pAbs(s + 0.45, lat, bot + h), pAbs(s - 0.45, lat, bot + h)],
        [[0, 0], [0.3, 0], [0.3, 0.4], [0, 0.4]], [132, 126, 114], nRoad(f, side), 0.85, 0.72);
    }
  }

  function finishArch(s) {
    const f = frame(s);
    const l = f.L - 0.28, r = f.R - 0.28;
    const back = nBack(f);
    const y0 = f.y - 0.15, h = 5.2;
    for (const side of [-1, 1]) {
      const lat = side > 0 ? r : -l;
      const w = 0.24, d = 0.28;
      const segs = 8;
      for (let k = 0; k < segs; k++) {
        const ya = y0 + h * k / segs, yb = y0 + h * (k + 1) / segs;
        const col = (k + (side > 0 ? 1 : 0)) % 2 === 0 ? [232, 228, 218] : [38, 40, 44];
        const a = pAbs(s, lat - w, ya), b = pAbs(s, lat + w, ya);
        addQuad(M.banner.id, s,
          [[a[0], ya, a[2]], [b[0], ya, b[2]], [b[0], yb, b[2]], [a[0], yb, a[2]]],
          [[0, 0], [0.22, 0], [0.22, 0.3], [0, 0.3]], col, back, 1.0);
        const sa = pAbs(s - d, lat - side * w, ya), sb = pAbs(s + d, lat - side * w, ya);
        addQuad(M.banner.id, s,
          [[sa[0], ya, sa[2]], [sb[0], ya, sb[2]], [sb[0], yb, sb[2]], [sa[0], yb, sa[2]]],
          [[0, 0], [0.25, 0], [0.25, 0.3], [0, 0.3]], col, nRoad(f, side), 0.9);
      }
      const bl = lat - side * (w + 0.22), bw = 0.22;
      const b0a = pAbs(s - 0.02, bl - bw, y0 + 1.4), b0b = pAbs(s - 0.02, bl + bw, y0 + 1.4);
      const b1a = pAbs(s - 0.02, bl - bw, y0 + 4.45), b1b = pAbs(s - 0.02, bl + bw, y0 + 4.45);
      addQuad(M.banner.id, s,
        [[b0a[0], b0a[1], b0a[2]], [b0b[0], b0b[1], b0b[2]], [b1b[0], b1b[1], b1b[2]], [b1a[0], b1a[1], b1a[2]]],
        [[0, 0], [0.3, 0], [0.3, 1.4], [0, 1.4]], [182, 48, 40], back, 0.98);
      const m0a = pAbs(s - 0.03, bl - 0.18, y0 + 2.4), m0b = pAbs(s - 0.03, bl + 0.18, y0 + 2.4);
      const m1a = pAbs(s - 0.03, bl - 0.18, y0 + 3.5), m1b = pAbs(s - 0.03, bl + 0.18, y0 + 3.5);
      addQuad(M.banner.id, s,
        [[m0a[0], m0a[1], m0a[2]], [m0b[0], m0b[1], m0b[2]], [m1b[0], m1b[1], m1b[2]], [m1a[0], m1a[1], m1a[2]]],
        [[0, 0], [0.2, 0], [0.2, 0.5], [0, 0.5]], [238, 226, 198], back, 1.0);
    }
    const bl2 = pAbs(s, -(l + 0.4), 0), br2 = pAbs(s, r + 0.4, 0);
    const yB0 = y0 + h - 1.1, yB1 = y0 + h;
    addQuad(M.wood.id, s,
      [[bl2[0], yB0, bl2[2]], [br2[0], yB0, br2[2]], [br2[0], yB1, br2[2]], [bl2[0], yB1, bl2[2]]],
      [[0, 0], [2.4, 0], [2.4, 0.4], [0, 0.4]], [104, 78, 54], back, 0.95);
    const cols = 12, rowsB = 3;
    for (let cx = 0; cx < cols; cx++) {
      for (let ry = 0; ry < rowsB; ry++) {
        const x0 = -1 + 2 * (cx / cols), x1 = -1 + 2 * ((cx + 1) / cols);
        const ya = yB0 + 0.03 + (yB1 - yB0 - 0.08) * (ry / rowsB);
        const yb = yB0 + 0.03 + (yB1 - yB0 - 0.08) * ((ry + 1) / rowsB);
        const lat0 = x0 < 0 ? x0 * l : x0 * r, lat1 = x1 < 0 ? x1 * l : x1 * r;
        const pa = pAbs(s - 0.05, lat0, ya), pb = pAbs(s - 0.05, lat1, ya);
        const dark = (cx + ry) % 2 === 0;
        addQuad(M.banner.id, s,
          [[pa[0], ya, pa[2]], [pb[0], ya, pb[2]], [pb[0], yb, pb[2]], [pa[0], yb, pa[2]]],
          [[0, 0], [0.3, 0], [0.3, 0.1], [0, 0.1]], dark ? [34, 36, 40] : [232, 230, 222], back, 1.05);
      }
    }
    const colsF = [[214, 60, 48], [238, 206, 86], [70, 128, 186], [236, 232, 222], [86, 156, 102]];
    const nFlags = 12;
    for (let k = 0; k < nFlags; k++) {
      const t0 = -(l + 0.2) + (l + r + 0.4) * (k / nFlags);
      const t1 = -(l + 0.2) + (l + r + 0.4) * ((k + 0.62) / nFlags);
      const top = yB1 + 0.05;
      const pa = pAbs(s, t0, top), pb = pAbs(s, t1, top), pc = pAbs(s, (t0 + t1) / 2, top + 0.55);
      addTri(M.banner.id, s, [pa, pb, pc], [[0, 0], [0.2, 0], [0.1, 0.22]], colsF[k % colsF.length], back, 1.05);
    }
  }

  function laundryLine(s) {
    const f = frame(s);
    if (!hasFacade(-1, s)) buildStats.facadeGaps++;
    if (!hasFacade(1, s)) buildStats.facadeGaps++;
    const rng = makeRng(((s * 2654435761) >>> 0) ^ 0x9e37);
    const E = f.L + 0.16, E2 = f.R + 0.16;
    const ym = f.y + 5.35, ye = ym - 0.26;
    const n = nBack(f);
    const pL = pAbs(s, -E, ye), pM = pAbs(s, 0, ym), pR = pAbs(s, E2, ye);
    for (const seg of [[pL, pM], [pM, pR]]) {
      const p0 = seg[0], p1 = seg[1];
      addQuad(M.banner.id, s,
        [[p0[0], p0[1], p0[2]], [p1[0], p1[1], p1[2]], [p1[0], p1[1] + 0.04, p1[2]], [p0[0], p0[1] + 0.04, p0[2]]],
        [[0, 0], [1.5, 0], [1.5, 0.04], [0, 0.04]], [42, 42, 46], n, 0.82);
    }
    const cols = [[232, 226, 212], [196, 72, 60], [68, 96, 132], [222, 190, 110], [90, 120, 92], [210, 160, 170]];
    const life = LIFE_LAUNDRY.indexOf(s) !== -1;
    if (life) {
      beginFestival('laundry' + s, pAbs(s, 0, ym - 0.15), 'flutter', {
        kind: 'life', phase: s * 0.17,
        flutter: { axis: [Math.cos(f.h), 0, Math.sin(f.h)], amp: 0.10, speed: 1.55 + (s % 7) * 0.04, twist: 0.04 }
      });
    }
    for (const side of [-1, 1]) {
      if (!life && rng() < 0.18) continue;
      const bound = side < 0 ? f.L : f.R;
      const lat = side * (0.35 + rng() * Math.max(0.3, bound - 0.9));
      const frac = Math.abs(lat) / Math.max(0.1, bound);
      const wy = ym - 0.26 * Math.min(1, frac);
      const w = 0.42 + rng() * 0.18, hgt = 0.5 + rng() * 0.18;
      const a = pAbs(s - 0.01, lat - w / 2, wy), b = pAbs(s - 0.01, lat + w / 2, wy);
      const tint = cols[Math.floor(rng() * cols.length)];
      addQuad(M.banner.id, s,
        [[a[0], wy - 0.02, a[2]], [b[0], wy - 0.02, b[2]], [b[0], wy - hgt, b[2]], [a[0], wy - hgt, a[2]]],
        [[0, 0], [0.4, 0], [0.4, 0.5], [0, 0.5]], tint, n, 0.95);
    }
    if (life) endFestival();
  }

  function buntingLine(s, index) {
    const f = frame(s);
    let extL = f.L + 0.22, extR = f.R + 0.22;
    if (s >= 154 && s <= 226) extR = f.R + Math.max(0.4, apronAt(s, 1) - 0.12);
    else if (s <= 26) extR = f.R + Math.max(0.4, apronAt(s, 1) - 0.12);
    else if (s >= 442) {
      extL = f.L + apronAt(s, -1) + 0.12;
      extR = f.R + apronAt(s, 1) + 0.12;
    }
    let yRel = 5.1;
    if (s >= 154 && s <= 226) yRel = 5.7;
    if (s >= 442) yRel = 5.7;
    if (s >= BRIDGE[0] && s <= BRIDGE[1]) yRel = 4.9;
    const isPole = function (side) {
      return side > 0 && (Math.abs(s - 457) < 0.6 || Math.abs(s - 470) < 0.6 || Math.abs(s - 484) < 0.6);
    };
    if (isPole(1)) extR = f.R + apronAt(s, 1) - 0.25;
    const y = f.y + yRel;
    const n = nBack(f);
    for (const side of [-1, 1]) {
      if (hasFacade(side, s) || isPole(side)) continue;
      const lat = side < 0 ? -extL : extR;
      const yg = frame(s).y;
      const a = pAbs(s - 0.05, lat, yg), b = pAbs(s + 0.05, lat, yg);
      addQuad(M.wood.id, s,
        [[a[0], yg, a[2]], [b[0], yg, b[2]], [b[0], y + 0.35, b[2]], [a[0], y + 0.35, a[2]]],
        [[0, 0], [0.08, 0], [0.08, 1.2], [0, 1.2]], [72, 54, 36], n, 0.9, 1);
      addRect(s - 0.12, s + 0.12, lat - 0.12, lat + 0.12);
      buildStats.masts++;
    }
    const a = pAbs(s, -extL, y), b = pAbs(s, extR, y);
    addQuad(M.banner.id, s,
      [[a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + 0.05, b[2]], [a[0], y + 0.05, a[2]]],
      [[0, 0], [3, 0], [3, 0.05], [0, 0.05]], [54, 52, 48], n, 0.9);
    const life = LIFE_BUNTING.indexOf(s) !== -1;
    if (life) {
      beginFestival('bunting' + s, pAbs(s, 0, y), 'flutter', {
        kind: 'life', phase: index * 0.77,
        flutter: { axis: [Math.cos(f.h), 0, Math.sin(f.h)], amp: 0.11, speed: 1.65 + (index % 5) * 0.05, twist: 0.04 }
      });
    }
    const cols = [[214, 60, 48], [238, 206, 86], [70, 128, 186], [236, 232, 222], [86, 156, 102]];
    const span = extL + extR;
    const count = Math.max(6, Math.min(26, Math.round(span / 1.15)));
    for (let k = 0; k < count; k++) {
      const x0 = -extL + span * (k / count);
      const x1 = -extL + span * ((k + 0.62) / count);
      const pa = pAbs(s - 0.02, x0, y), pb = pAbs(s - 0.02, x1, y), pc = pAbs(s - 0.02, (x0 + x1) / 2, y - 0.44);
      addTri(M.banner.id, s,
        [[pa[0], y, pa[2]], [pb[0], y, pb[2]], [pc[0], y - 0.44, pc[2]]],
        [[0, 0], [0.2, 0], [0.1, 0.2]], cols[(k + index) % cols.length], n, 1.0);
    }
    for (let k = 0; k < count; k += 2) {
      const x = -extL + span * ((k + 0.5) / count);
      const a2 = pAbs(s - 0.02, x - 0.045, y - 0.03);
      const b2 = pAbs(s - 0.02, x + 0.045, y - 0.03);
      addQuad(M.banner.id, s,
        [[a2[0], y - 0.25, a2[2]], [b2[0], y - 0.25, b2[2]], [b2[0], y - 0.03, b2[2]], [a2[0], y - 0.03, a2[2]]],
        [[0, 0], [0.09, 0], [0.09, 0.14], [0, 0.14]], moodColor([255, 230, 156], [255, 238, 182]), n, 1.12, 1);
    }
    if (life) endFestival();
  }

  function addTree(s, side, latAbs, scale, kind) {
    const f = frame(s);
    const lat = side > 0 ? latAbs : -latAbs;
    const p = pAbs(s, lat, f.y);
    addRect(s - 0.55, s + 0.55, lat - 0.55, lat + 0.55);
    const kd = kind === undefined ? TREE_KINDS[Math.floor(Math.abs(s * 13) % TREE_KINDS.length)] : kind;
    trees.push([kd, +p[0].toFixed(3), +(f.y - 0.12).toFixed(3), +p[2].toFixed(3), +((s * 1.7) % 6.28).toFixed(3), +scale.toFixed(3), s]);
  }

  // ------------------------------------------------------------------ aprons
  for (const side of [-1, 1]) {
    for (let s = 0; s < 499; s += 1) {
      const wA = apronAt(s, side), wB = apronAt(s + 1, side);
      if (wA < 0.04 && wB < 0.04) continue;
      const fa = frame(s), fb = frame(s + 1);
      const mat = (s >= COBBLE_ZONE[0] && s <= COBBLE_ZONE[1]) ? M.cobble : (s >= 442 || s <= 30) ? M.stone : M.concrete;
      const tint = mat === M.cobble ? [210, 202, 188] : mat === M.stone ? [164, 158, 146] : [138, 136, 130];
      const la0 = edgeLat(s, side, 0.0), la1 = edgeLat(s, side, Math.max(0.1, wA));
      const lb0 = edgeLat(s + 1, side, 0.0), lb1 = edgeLat(s + 1, side, Math.max(0.1, wB));
      addQuad(mat.id, s + 0.5,
        [pAbs(s, la0, fa.y + 0.015), pAbs(s, la1, fa.y + 0.015), pAbs(s + 1, lb1, fb.y + 0.015), pAbs(s + 1, lb0, fb.y + 0.015)],
        [[s * mat.scale, 0], [s * mat.scale, Math.abs(la1 - la0) * mat.scale], [(s + 1) * mat.scale, Math.abs(lb1 - lb0) * mat.scale], [(s + 1) * mat.scale, 0]],
        tint, [0, 1, 0], 0.95, 1);
    }
  }

  // Continuous wall-base paving strip and outer fascia close every ground edge.
  for (const side of [-1, 1]) {
    for (let s = 0; s < 499; s += 1) {
      const s1 = s + 1, sm = s + 0.5;
      const wA = apronAt(s, side), wB = apronAt(s1, side);
      const fa = frame(s), fb = frame(s1);
      const hasWall = hasFacade(side, sm) || (side < 0 && sm >= 10 && sm <= 62);
      const baseA = wA > 0.04 ? wA : 0.17;
      const baseB = wB > 0.04 ? wB : 0.17;
      const outA = baseA + (hasWall ? 0.34 : 0.12);
      const outB = baseB + (hasWall ? 0.34 : 0.12);
      const mat = (sm >= COBBLE_ZONE[0] && sm <= COBBLE_ZONE[1]) ? M.cobble : (sm >= 442 || sm <= 30) ? M.stone : M.concrete;
      const tint = mat === M.cobble ? [210, 202, 188] : mat === M.stone ? [164, 158, 146] : [138, 136, 130];
      const l0a = edgeLat(s, side, baseA), l1a = edgeLat(s, side, outA);
      const l0b = edgeLat(s1, side, baseB), l1b = edgeLat(s1, side, outB);
      addQuad(mat.id, sm,
        [pAbs(s, l0a, fa.y + 0.015), pAbs(s, l1a, fa.y + 0.015), pAbs(s1, l1b, fb.y + 0.015), pAbs(s1, l0b, fb.y + 0.015)],
        [[s * mat.scale, 0], [s * mat.scale, outA * mat.scale], [s1 * mat.scale, outB * mat.scale], [s1 * mat.scale, 0]],
        tint, [0, 1, 0], 0.95, 1);
      const drop = hasWall ? 0.5 : 2.8;
      const nOut = localNormal(sm, -side, 0);
      addQuad(M.stone.id, sm,
        [pAbs(s, l1a, fa.y + 0.015 - drop), pAbs(s1, l1b, fb.y + 0.015 - drop), pAbs(s1, l1b, fb.y + 0.015), pAbs(s, l1a, fa.y + 0.015)],
        [[0, 0], [1, 0], [1, drop * 0.32], [0, drop * 0.32]],
        [116, 110, 100], nOut, 0.82, 1);
      geoStats.groundSeals++;
    }
  }

  // ------------------------------------------------------------------ road
  const lateralFrac = [-1, 0, 1];
  for (let i = 0; i < n - 1; i++) {
    const s0 = i * STEP, s1 = (i + 1) * STEP, sm = (s0 + s1) * 0.5;
    let m = M.road;
    if (s0 >= START_DECK[0] && s0 < START_DECK[1]) m = M.deck;
    else if (inZone(s0, RAMP_ZONES)) m = M.deck;
    else if (s0 >= COBBLE_ZONE[0] && s0 < COBBLE_ZONE[1]) m = M.cobble;
    else if (inZone(s0, STAIR_ZONES)) m = M.stone;
    const tunnel = inBridge(sm);
    const a = rows[i], b = rows[i + 1];
    const la = [a.L, a.R], lb = [b.L, b.R];
    for (let k = 0; k < lateralFrac.length - 1; k++) {
      const f0 = lateralFrac[k], f1 = lateralFrac[k + 1];
      const lat0a = f0 < 0 ? f0 * la[0] : f0 * la[1];
      const lat1a = f1 < 0 ? f1 * la[0] : f1 * la[1];
      const lat0b = f0 < 0 ? f0 * lb[0] : f0 * lb[1];
      const lat1b = f1 < 0 ? f1 * lb[0] : f1 * lb[1];
      const ra = Math.cos(a.h), rza = Math.sin(a.h);
      const rb = Math.cos(b.h), rzb = Math.sin(b.h);
      const p0 = [a.cx + ra * lat0a, a.y, a.cz + rza * lat0a];
      const p1 = [a.cx + ra * lat1a, a.y, a.cz + rza * lat1a];
      const p2 = [b.cx + rb * lat1b, b.y, b.cz + rzb * lat1b];
      const p3 = [b.cx + rb * lat0b, b.y, b.cz + rzb * lat0b];
      const sc = m.scale;
      const uvs = [
        [lat0a * sc, s0 * sc], [lat1a * sc, s0 * sc],
        [lat1b * sc, s1 * sc], [lat0b * sc, s1 * sc]
      ];
      addQuad(m.id, sm, [p0, p1, p2, p3], uvs, m.tint, [0, 1, 0], tunnel ? 0.72 : 1, tunnel ? 0.45 : 1);
    }
  }

  // ------------------------------------------------------------------ kerbs
  for (let si = 0; si < n - 4; si += 4) {
    const s0 = si * STEP, s1 = Math.min(500, s0 + 1), sm = (s0 + s1) * 0.5;
    const kerbSkip = inZone(sm, RAMP_ZONES) || inZone(sm, STAIR_ZONES) || (sm >= COBBLE_ZONE[0] && sm <= COBBLE_ZONE[1]) || inBridge(sm);
    if (kerbSkip) continue;
    const fa = frame(s0), fb = frame(s1);
    for (const side of [-1, 1]) {
      if (apronAt(sm, side) > 0.04) continue;
      const wa = side < 0 ? fa.L : fa.R, wb = side < 0 ? fb.L : fb.R;
      const la = side * (wa + 0.02), lb = side * (wb + 0.02);
      const lo = side * (wa + 0.2), lp = side * (wb + 0.2);
      const nrm = nRoad(fa, side);
      const p0 = point(s0, la, 0), p1 = point(s1, lb, 0);
      const p2 = point(s1, lb, 0.13), p3 = point(s0, la, 0.13);
      const tint = M.kerb.tint.map(function (c) { return Math.max(60, Math.round(c * (si % 8 === 0 ? 0.92 : 1.04))); });
      addQuad(M.kerb.id, sm, [p0, p1, p2, p3], [[s0 * 0.5, 0], [s1 * 0.5, 0], [s1 * 0.5, 0.1], [s0 * 0.5, 0.1]], tint, nrm, 0.85);
      const q0 = point(s0, la, 0.13), q1 = point(s0, lo, 0.13), q2 = point(s1, lp, 0.13), q3 = point(s1, lb, 0.13);
      addQuad(M.kerb.id, sm, [q0, q1, q2, q3], [[s0 * 0.5, 0], [s0 * 0.5, 0.1], [s1 * 0.5, 0.1], [s1 * 0.5, 0]], tint, [0, 1, 0], 0.95);
    }
  }

  // --------------------------------------------------------- stair chutes
  for (const zone of STAIR_ZONES) {
    const sA = zone[0], sB = zone[1];
    const steps = Math.ceil((sB - sA) / 0.78);
    const pitch = (sB - sA) / steps;
    for (let k = 1; k <= steps; k++) {
      const s = sA + k * pitch;
      if (s > sB + 0.01) break;
      const f = frame(s);
      const y = f.y;
      const dark = inBridge(s);
      const a = pAbs(s, -(f.L - 0.05), y - 0.26);
      const b = pAbs(s, f.R - 0.05, y - 0.26);
      const c = pAbs(s, f.R - 0.05, y + 0.02);
      const d2 = pAbs(s, -(f.L - 0.05), y + 0.02);
      addQuad(M.darkStone.id, s, [a, b, c, d2],
        [[0, 0], [f.L + f.R, 0], [f.L + f.R, 0.08], [0, 0.08]],
        [116, 110, 98], nBack(f), dark ? 0.5 : 0.78, dark ? 0.36 : 0.82);
      const na = pAbs(s, -(f.L - 0.05), y + 0.02);
      const nb = pAbs(s, f.R - 0.05, y + 0.02);
      const nc = pAbs(s, f.R - 0.05, y + 0.06);
      const nd = pAbs(s, -(f.L - 0.05), y + 0.06);
      addQuad(M.stone.id, s, [na, nb, nc, nd],
        [[0, 0], [f.L + f.R, 0], [f.L + f.R, 0.04], [0, 0.04]],
        [196, 190, 176], [0, 1, 0], dark ? 0.62 : 0.9, dark ? 0.4 : 0.9);
    }
    for (const side of [-1, 1]) {
      let prev = null;
      for (let s = sA + 0.4; s <= sB + 0.01; s += 2.7) {
        const ss = Math.min(sB - 0.2, s);
        if (inBridge(ss)) { prev = null; if (s >= sB) break; continue; }
        const f = frame(ss);
        const n = nRoad(f, side);
        const lat = edgeLat(ss, side, 0.06);
        const a = pAbs(ss - 0.045, lat, f.y), b = pAbs(ss + 0.045, lat, f.y);
        addQuad(M.wood.id, ss,
          [[a[0], f.y, a[2]], [b[0], f.y, b[2]], [b[0], f.y + 0.98, b[2]], [a[0], f.y + 0.98, a[2]]],
          [[0, 0], [0.08, 0], [0.08, 0.9], [0, 0.9]], [72, 52, 36], n, 0.82, 0.8);
        if (prev !== null && ss - prev < 3.2) {
          const fA = frame(prev), fB = frame(ss);
          const la = edgeLat(prev, side, 0.06), lb = edgeLat(ss, side, 0.06);
          const h0 = pAbs(prev, la, fA.y + 0.98), h1 = pAbs(ss, lb, fB.y + 0.98);
          addQuad(M.wood.id, ss,
            [[h0[0], h0[1], h0[2]], [h1[0], h1[1], h1[2]], [h1[0], h1[1] - 0.07, h1[2]], [h0[0], h0[1] - 0.07, h0[2]]],
            [[0, 0], [2, 0], [2, 0.08], [0, 0.08]], [78, 56, 38], n, 0.85, 0.85);
        }
        prev = ss;
        if (ss >= sB - 0.21) break;
      }
    }
  }

  // ------------------------------------------------- events: slalom gates & containers
  for (const side of [-1, 1]) {
    barrierRun(138, 148.2, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.0, h: 0.9, postEvery: 2, cols: [[232, 228, 216], [226, 182, 66], [182, 52, 42]] });
    barrierRun(280.5, 291.5, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.0, h: 0.9, postEvery: 2, cols: [[232, 228, 216], [182, 52, 42]] });
  }
  // paline gate bollards on the wall line
  for (const st of [140.3, 145.1]) {
    for (const side of [-1, 1]) {
      const fl3 = frame(st), latB = physEdge(st, side, 0.05), yb = fl3.y;
      const a = pAbs(st - 0.09, latB, yb), b = pAbs(st + 0.09, latB, yb);
      addQuad(M.banner.id, st,
        [[a[0], yb, a[2]], [b[0], yb, b[2]], [b[0], yb + 1.0, b[2]], [a[0], yb + 1.0, a[2]]],
        [[0, 0], [0.18, 0], [0.18, 1], [0, 1]], [232, 186, 68], nRoad(fl3, side), 0.95, 1);
      addQuad(M.banner.id, st,
        [[a[0], yb + 0.62, a[2]], [b[0], yb + 0.62, b[2]], [b[0], yb + 0.86, b[2]], [a[0], yb + 0.86, a[2]]],
        [[0, 0], [0.18, 0], [0.18, 0.24], [0, 0.24]], [42, 44, 48], nRoad(fl3, side), 0.95, 1);
    }
  }
  // container squeeze boxes
  for (const cfg of [[284.0, 1, 4.0, 2.5, [52, 88, 138]], [289.0, -1, 3.4, 2.35, [166, 102, 52]]]) {
    const cs = cfg[0], sd = cfg[1], len = cfg[2], hgt = cfg[3], col = cfg[4];
    const fc = frame(cs);
    const edge = (sd < 0 ? fc.L : fc.R) + 0.45;
    const latC = sd * edge;
    const sA = cs - len / 2, sB = cs + len / 2;
    const gc = groundRange(sA, sB);
    const yc = gc.hi;
    const nR = nRoad(fc, sd);
    const innerLat = latC - sd * 0.92;
    const outerLat = latC + sd * 0.92;
    addRect(sA - 0.05, sB + 0.05, Math.min(innerLat, outerLat), Math.max(innerLat, outerLat));
    plinth(sA, sB, innerLat, outerLat, yc + 0.10, gc.lo - 0.1, col.map(function (c) { return Math.round(c * 0.78); }));
    addQuad(M.banner.id, cs,
      [pAbs(sA, innerLat, yc + 0.1), pAbs(sB, innerLat, yc + 0.1), pAbs(sB, innerLat, yc + hgt), pAbs(sA, innerLat, yc + hgt)],
      [[0, 0], [len * 0.42, 0], [len * 0.42, hgt * 0.42], [0, hgt * 0.42]], col, nR, 0.92, 1);
    for (let rb = 0; rb < 3; rb++) {
      const rs = sA + len * (rb + 0.5) / 3;
      prismBox(rs - 0.05, rs + 0.05, Math.min(innerLat - sd * 0.045, innerLat + sd * 0.04), Math.max(innerLat - sd * 0.045, innerLat + sd * 0.04),
        yc + 0.16, yc + hgt - 0.14, M.iron.id, col.map(function (c) { return Math.round(c * 0.72); }), { amb: 0.86 });
    }
    addQuad(M.banner.id, sA,
      [pAbs(sA, innerLat, yc + 0.1), pAbs(sA, latC + sd * 0.92, yc + 0.1), pAbs(sA, latC + sd * 0.92, yc + hgt), pAbs(sA, innerLat, yc + hgt)],
      [[0, 0], [1.8, 0], [1.8, hgt * 0.8], [0, hgt * 0.8]], col.map(function (c) { return Math.round(c * 0.82); }), nBack(fc), 0.85, 1);
    addQuad(M.banner.id, sB,
      [pAbs(sB, innerLat, yc + 0.1), pAbs(sB, latC + sd * 0.92, yc + 0.1), pAbs(sB, latC + sd * 0.92, yc + hgt), pAbs(sB, innerLat, yc + hgt)],
      [[0, 0], [1.8, 0], [1.8, hgt * 0.8], [0, hgt * 0.8]], col.map(function (c) { return Math.round(c * 0.82); }), nFwd(fc), 0.85, 1);
    addQuad(M.iron.id, cs,
      [pAbs(sA, innerLat - sd * 0.05, yc + hgt + 0.02), pAbs(sB, innerLat - sd * 0.05, yc + hgt + 0.02),
       pAbs(sB, latC + sd * 0.95, yc + hgt + 0.02), pAbs(sA, latC + sd * 0.95, yc + hgt + 0.02)],
      [[0, 0], [len * 0.4, 0], [len * 0.4, 0.8], [0, 0.8]], [110, 112, 118], [0, 1, 0], 0.94, 1);
    addQuad(M.banner.id, cs,
      [pAbs(sA, latC + sd * 0.92, yc + 0.1), pAbs(sB, latC + sd * 0.92, yc + 0.1),
       pAbs(sB, latC + sd * 0.92, yc + hgt), pAbs(sA, latC + sd * 0.92, yc + hgt)],
      [[0, 0], [len * 0.42, 0], [len * 0.42, hgt * 0.42], [0, hgt * 0.42]],
      col.map(function (c) { return Math.round(c * 0.72); }), nRoad(fc, -sd), 0.86, 1);
    for (const ds of [-len * 0.34, len * 0.34]) {
      for (const dl of [-0.85, 0.85]) {
        boxAt(cs + ds, latC + sd * dl, yc + 0.08, 0.11, 0.24, 0.3, M.iron.id, [42, 44, 48]);
      }
    }
    noteModel('container');
    const bLat = innerLat - sd * 0.03;
    const idCols = sd > 0 ? [[236, 232, 220], [188, 56, 46]] : [[236, 232, 220], [226, 182, 66]];
    addQuad(M.banner.id, cs,
      [pAbs(sA + 0.32, bLat, yc + 1.0), pAbs(sA + 1.46, bLat, yc + 1.0), pAbs(sA + 1.46, bLat, yc + 1.42), pAbs(sA + 0.32, bLat, yc + 1.42)],
      [[0, 0], [0.9, 0], [0.9, 0.34], [0, 0.34]], idCols[0], nR, 0.97, 1);
    addQuad(M.banner.id, cs,
      [pAbs(sB - 1.38, bLat, yc + 1.0), pAbs(sB - 0.28, bLat, yc + 1.0), pAbs(sB - 0.28, bLat, yc + 1.42), pAbs(sB - 1.38, bLat, yc + 1.42)],
      [[0, 0], [0.9, 0], [0.9, 0.34], [0, 0.34]], idCols[1], nR, 0.97, 1);
    for (let ch = 0; ch < 3; ch++) {
      const sx = sA + len * 0.27 + ch * 0.48;
      addQuad(M.banner.id, cs,
        [pAbs(sx, bLat, yc + 0.42), pAbs(sx + 0.26, bLat, yc + 0.42), pAbs(sx + 0.10, bLat, yc + 0.82), pAbs(sx - 0.16, bLat, yc + 0.82)],
        [[0, 0], [0.26, 0], [0.26, 0.4], [0, 0.4]], [242, 236, 218], nR, 0.98, 1);
    }
    noteLandmark('carbonaraWorks', cs, sd, 'facade', null, null);
  }

  // --------------------------------------------------------- pass barriers
  for (const side of [-1, 1]) {
    barrierRun(6.5, 21.5, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.05, h: 0.82, cols: [[232, 228, 216], [182, 52, 42]], postEvery: 2 });
    barrierRun(64, 108, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.3, h: 0.86 });
    barrierRun(148.2, 154, side, function (s) { return physEdge(s, side, 0.07); }, { h: 0.86 });
  }
  // start terrace hoarding boards on the ramp are the barrier run above

  // Mura Nuove bastion wall (left side, from the gate at 29.7 to 62)
  muraWall(29.7, 62, -1);
  muraGate(29.7);

  // Start terrace: level stone platform carries the funicular cabin and canopy.
  {
    const p0 = 10.2, p1 = 15.8, pm = 13;
    const gr = groundRange(p0, p1);
    const baseY = gr.hi + 0.06, botY = gr.lo - 0.2;
    const fm = frame(pm);
    const l0 = fm.R + 0.9, l1 = fm.R + apronAt(pm, 1) - 0.1;
    addRect(p0 - 0.05, p1 + 0.05, l0 - 0.05, l1 + 0.05);
    noteLandmark('righiFunicular', pm, 1, 'ground', frameClear(p0, p1, l0 - 0.05, l1 + 0.05, 1), null);
    plinth(p0, p1, l0, l1, baseY, botY, [150, 144, 132]);
    funicularAt(pm, baseY);
    startCanopy(pm, baseY);
  }

  // Start terrace parapet (open right side)
  balustradeRun(0.4, 26, 1, function (s) { return apronAt(s, 1) + 0.08; }, 1.0, [166, 160, 148]);

  // --------------------------------------------- Righi trestle roller beat
  rampFascia(JR.start, JR.end, [[112, 90, 66], [196, 188, 172], [98, 78, 58], [176, 64, 52]]);
  paintFeature(JR, JR.start - 0.6, JR.end + 0.5, false);
  for (const side of [-1, 1]) {
    barrierRun(21.5, 29.8, side, function (s) { return physEdge(s, side, 0.07); }, { step: 0.95, h: 0.88, postEvery: 2, cols: [[232, 228, 216], [182, 52, 42], [226, 182, 66]] });
  }
  for (const ss of [JR.lip + 0.25, (JR.lip + JR.landing) * 0.5, JR.landing - 0.20]) {
    const f = frame(ss), deckH = deckHeightAt(ss), groundY = f.y - deckH;
    const halfW = Math.max(0.45, Math.min(f.pL, f.pR) - 0.02);
    boxAt(ss, 0, groundY + deckH * 0.42, halfW, 0.10, deckH * 0.42, M.wood.id, [98, 72, 44]);
    for (const side of [-1, 1]) {
      const lat = side * ((side < 0 ? f.pL : f.pR) + 0.17);
      boxAt(ss, lat, groundY - 0.08, 0.055, 0.065, Math.max(0.28, deckH + 0.04), M.wood.id, [86, 60, 38]);
      addRect(ss - 0.08, ss + 0.08, Math.min(lat - 0.07, lat + 0.07), Math.max(lat - 0.07, lat + 0.07));
      addQuad(M.wood.id, ss,
        [pAbs(ss - 0.04, lat, groundY + 0.02), pAbs(ss + 0.04, lat, groundY + 0.02),
         pAbs(ss + 0.04, lat, groundY + Math.max(0.18, deckH * 0.52)), pAbs(ss - 0.04, lat, groundY + Math.max(0.18, deckH * 0.52))],
        [[0, 0], [0.08, 0], [0.08, 0.28], [0, 0.28]], [18, 18, 20], nRoad(f, side), 0.86, 1);
    }
  }
  for (const ss of [JR.lip + 0.45, (JR.lip + JR.landing) * 0.5, JR.landing - 0.35]) {
    const f = frame(ss), top = f.y + 0.012;
    const halfW = Math.max(0.45, Math.min(f.pL, f.pR) - 0.03);
    addQuad(M.wood.id, ss,
      [pAbs(ss - 0.12, -halfW, top), pAbs(ss + 0.12, -halfW, top), pAbs(ss + 0.12, halfW, top), pAbs(ss - 0.12, halfW, top)],
      [[0, 0], [0.12, 0], [0.12, 1.2], [0, 1.2]], [88, 62, 40], [0, 1, 0], 0.92, 1);
  }
  noteLandmark('righiTrestle', (JR.start + JR.end) * 0.5, 1, 'facade', null, null);

  // ------------------------------------------------------- jump 1 set piece
  rampFascia(J1.start, J1.end, [[112, 90, 66], [196, 188, 172], [98, 78, 58], [176, 64, 52]]);
  paintFeature(J1, J1.start - 5, J1.end + 2.2, false);
  for (const side of [-1, 1]) {
    barrierRun(J1.start - 5, J1.end + 2.2, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.1, h: 0.92, postEvery: 2, cols: [[232, 228, 216], [182, 52, 42], [226, 182, 66]] });
  }
  trussArch((J1.lip + J1.landing) / 2, 5.35, 7);
  // lip flags
  for (const side of [-1, 1]) {
    const f = frame(J1.lip);
    const lat = physEdge(J1.lip, side, 0.2);
    const a = pAbs(J1.lip, lat - 0.03, f.y + 0.92), b = pAbs(J1.lip, lat + 0.03, f.y + 0.92);
    addQuad(M.wood.id, J1.lip, [[a[0], f.y + 0.92, a[2]], [b[0], f.y + 0.92, b[2]], [b[0], f.y + 3.5, b[2]], [a[0], f.y + 3.5, a[2]]],
      [[0, 0], [0.06, 0], [0.06, 1.2], [0, 1.2]], [82, 62, 42], nBack(f), 0.9);
    const pa = pAbs(J1.lip, lat, f.y + 3.45), pb = pAbs(J1.lip, lat + side * 0.9, f.y + 3.1), pc = pAbs(J1.lip, lat, f.y + 2.8);
    addTri(M.banner.id, J1.lip, [pa, pb, pc], [[0, 0], [0.4, 0], [0, 0.3]], [186, 52, 42], nBack(f), 1);
  }

  // ------------------------------------------------ Spianata kicker set piece
  rampFascia(J3.start, J3.end, [[108, 86, 64], [190, 182, 166], [96, 76, 56], [56, 84, 122]]);
  paintFeature(J3, J3.start - 1, J3.end + 1.4, false);
  for (const side of [-1, 1]) {
    barrierRun(J3.start - 1, J3.end + 1.4, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.05, h: 0.9, postEvery: 2, cols: [[232, 228, 216], [182, 52, 42], [58, 88, 126]] });
  }
  trussArch((J3.lip + J3.landing) / 2, 5.0, 7);
  for (const side of [-1, 1]) {
    const f = frame(J3.lip);
    const lat = physEdge(J3.lip, side, 0.2);
    const a = pAbs(J3.lip, lat - 0.03, f.y + 0.94), b = pAbs(J3.lip, lat + 0.03, f.y + 0.94);
    addQuad(M.wood.id, J3.lip, [[a[0], f.y + 0.94, a[2]], [b[0], f.y + 0.94, b[2]], [b[0], f.y + 3.4, b[2]], [a[0], f.y + 3.4, a[2]]],
      [[0, 0], [0.06, 0], [0.06, 1.2], [0, 1.2]], [82, 62, 42], nBack(f), 0.9);
    const pa = pAbs(J3.lip, lat, f.y + 3.35), pb = pAbs(J3.lip, lat + side * 0.85, f.y + 3.0), pc = pAbs(J3.lip, lat, f.y + 2.7);
    addTri(M.banner.id, J3.lip, [pa, pb, pc], [[0, 0], [0.4, 0], [0, 0.3]], [58, 88, 126], nBack(f), 1);
  }

  // ------------------------------------------------ Spianata Castelletto
  balustradeRun(156, 222, 1, function (s) { return apronAt(s, 1) + 0.08; }, 1.05, [170, 164, 152]);
  for (const us of [160, 169, 178, 187, 206, 214, 220]) {
    const fu = frame(us);
    const latU = fu.R + apronAt(us, 1) + 0.08;
    landmarkRect('spianataBelvedere', us - 0.20, us + 0.20, latU - 0.20, latU + 0.20, 1, 'ground');
    urnAt(us, latU, fu.y + 1.05, 0.95);
  }
  sightFrameAt(196);
  for (const side of [-1, 1]) {
    barrierRun(164.2, 222.5, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.5, h: 0.86, postEvery: 2 });
  }
  // piazza props on the open right apron
  stallAt(170, frame(170).R + 2.6);
  stallAt(183, frame(183).R + 2.7);
  stallAt(216, frame(216).R + 2.5);
  bandstandAt(191, frame(191).R + 2.35);
  fountainAt(204, frame(204).R + 2.2);
  umbrellaAt(162, frame(162).R + 3.2, [196, 60, 48], [232, 228, 214]);
  umbrellaAt(176, frame(176).R + 3.3, [66, 104, 140], [232, 228, 214]);
  umbrellaAt(195, frame(195).R + 3.4, [196, 60, 48], [232, 228, 214]);
  umbrellaAt(214, frame(214).R + 3.1, [226, 182, 66], [232, 228, 214]);
  addTree(160, 1, frame(160).R + 3.7, 1.15, 0);
  addTree(174, 1, frame(174).R + 3.6, 1.25, 1);
  addTree(198, 1, frame(198).R + 3.75, 1.2, 2);
  addTree(210, 1, frame(210).R + 3.3, 1.1, 0);
  addTree(216.5, 1, frame(216.5).R + Math.max(0.45, apronAt(216.5, 1) - 0.65), 1.2, 1);
  addTree(23, 1, frame(23).R + 2.75, 1.05, 0);
  planterAt(164, frame(164).R + apronAt(164, 1) - 0.55, [58, 88, 126]);
  planterAt(186, frame(186).R + apronAt(186, 1) - 0.55, [64, 94, 60]);
  planterAt(208, frame(208).R + apronAt(208, 1) - 0.55, [178, 78, 118]);
  planterAt(218, frame(218).R + Math.max(0.55, apronAt(218, 1) - 0.55), [64, 94, 60]);
  lampAt(158, frame(158).R + apronAt(158, 1) - 0.5, 1);
  lampAt(173, frame(173).R + apronAt(173, 1) - 0.5, 1);
  lampAt(189, frame(189).R + apronAt(189, 1) - 0.5, 1);
  lampAt(206, frame(206).R + apronAt(206, 1) - 0.5, 1);
  lampAt(219.5, frame(219.5).R + Math.max(0.45, apronAt(219.5, 1) - 0.5), 1);
  benchAt(169, frame(169).R + 3.85, 1);
  benchAt(181, frame(181).R + 3.85, 1);
  benchAt(201, frame(201).R + 3.85, 1);
  cafeTable(160.6, frame(160.6).R + 2.15, [196, 60, 48]);
  cafeTable(166.8, frame(166.8).R + 2.1, [58, 88, 126]);
  cafeTable(178.6, frame(178.6).R + 2.15, [226, 182, 66]);
  cafeTable(194.4, frame(194.4).R + 1.75, [66, 104, 140]);
  cafeTable(213.6, frame(213.6).R + 1.9, [196, 60, 48]);

  // ------------------------------------------------ jump 2 set piece
  rampFascia(J2.start, J2.end, [[104, 84, 62], [176, 168, 152], [92, 74, 54], [58, 88, 126], [112, 90, 66]]);
  paintFeature(J2, J2.start - 2.6, J2.end + 2.4, false);
  for (const side of [-1, 1]) {
    barrierRun(J2.start - 2.6, J2.end + 2.4, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.1, h: 0.94, postEvery: 2, cols: [[232, 228, 216], [182, 52, 42], [58, 88, 126]] });
  }
  trussArch((J2.lip + J2.landing) / 2, 6.15, 9);
  scaffoldAt(274.5, 279.8, 1);
  // container and service van on the right-hand apron bay
  {
    const sC = 258.65, f = frame(sC);
    const latC = f.R + 1.35;
    const sA = sC - 2.9, sB = sC + 2.9;
    const gr = groundRange(sA, sB);
    const y = gr.hi;
    addRect(sA - 0.05, sB + 0.05, latC - 1.08, latC + 1.08);
    plinth(sA, sB, latC - 1.05, latC + 1.05, y + 0.05, gr.lo - 0.1, [116, 114, 110]);
    const nR = nRoad(f, 1);
    const tintB = [52, 88, 138];
    addQuad(M.banner.id, sC, [pAbs(sA, latC - 1.05, y + 0.05), pAbs(sB, latC - 1.05, y + 0.05), pAbs(sB, latC - 1.05, y + 2.55), pAbs(sA, latC - 1.05, y + 2.55)],
      [[0, 0], [2.2, 0], [2.2, 0.9], [0, 0.9]], tintB, nR, 0.9, 1);
    addQuad(M.banner.id, sA, [pAbs(sA, latC - 1.05, y + 0.05), pAbs(sA, latC + 1.05, y + 0.05), pAbs(sA, latC + 1.05, y + 2.55), pAbs(sA, latC - 1.05, y + 2.55)],
      [[0, 0], [0.8, 0], [0.8, 0.9], [0, 0.9]], tintB.map(function (c) { return Math.round(c * 0.85); }), nBack(f), 0.82, 1);
    addQuad(M.banner.id, sB, [pAbs(sB, latC - 1.05, y + 0.05), pAbs(sB, latC + 1.05, y + 0.05), pAbs(sB, latC + 1.05, y + 2.55), pAbs(sB, latC - 1.05, y + 2.55)],
      [[0, 0], [0.8, 0], [0.8, 0.9], [0, 0.9]], tintB.map(function (c) { return Math.round(c * 0.85); }), nFwd(f), 0.82, 1);
    addQuad(M.iron.id, sC, [pAbs(sA, latC - 1.1, y + 2.57), pAbs(sB, latC - 1.1, y + 2.57), pAbs(sB, latC + 1.1, y + 2.57), pAbs(sA, latC + 1.1, y + 2.57)],
      [[0, 0], [2.4, 0], [2.4, 0.8], [0, 0.8]], [118, 118, 124], [0, 1, 0], 0.95, 1);
    for (let r = 0; r < 3; r++) {
      const rr = sA + 1.1 + r * 1.7;
      addQuad(M.iron.id, sC, [pAbs(rr, latC - 1.1, y + 0.2), pAbs(rr, latC - 1.1, y + 2.4), pAbs(rr + 0.1, latC - 1.1, y + 2.4), pAbs(rr + 0.1, latC - 1.1, y + 0.2)],
        [[0, 0], [0.1, 0], [0.1, 1], [0, 1]], [34, 48, 70], nR, 0.8, 1);
    }
    // service van parked beside the container
    {
      const sV = 270.35, fv = frame(sV);
      const latV = fv.R + 1.15;
      const vA = sV - 1.3, vB = sV + 1.3;
      const gv = groundRange(vA, vB);
      const yv = gv.hi;
      addRect(vA - 0.05, vB + 0.05, latV - 0.76, latV + 0.76);
      plinth(vA, vB, latV - 0.72, latV + 0.72, yv + 0.25, gv.lo - 0.1, [72, 74, 78]);
      addQuad(M.banner.id, sV,
        [pAbs(vA, latV - 0.72, yv + 0.25), pAbs(vB, latV - 0.72, yv + 0.25), pAbs(vB, latV - 0.72, yv + 1.85), pAbs(vA, latV - 0.72, yv + 1.85)],
        [[0, 0], [1.2, 0], [1.2, 0.7], [0, 0.7]], [222, 222, 214], nRoad(fv, 1), 0.9, 1);
      addQuad(M.banner.id, sV,
        [pAbs(vA, latV - 0.72, yv + 0.78), pAbs(vB, latV - 0.72, yv + 0.78), pAbs(vB, latV - 0.72, yv + 1.12), pAbs(vA, latV - 0.72, yv + 1.12)],
        [[0, 0], [1.2, 0], [1.2, 0.2], [0, 0.2]], [58, 88, 126], nRoad(fv, 1), 0.9, 1);
      addQuad(M.banner.id, vA,
        [pAbs(vA, latV - 0.72, yv + 0.25), pAbs(vA, latV + 0.72, yv + 0.25), pAbs(vA, latV + 0.72, yv + 1.85), pAbs(vA, latV - 0.72, yv + 1.85)],
        [[0, 0], [0.6, 0], [0.6, 0.7], [0, 0.7]], [206, 206, 198], nBack(fv), 0.85, 1);
      addQuad(M.banner.id, vB,
        [pAbs(vB, latV - 0.72, yv + 0.25), pAbs(vB, latV + 0.72, yv + 0.25), pAbs(vB, latV + 0.72, yv + 1.85), pAbs(vB, latV - 0.72, yv + 1.85)],
        [[0, 0], [0.6, 0], [0.6, 0.7], [0, 0.7]], [206, 206, 198], nFwd(fv), 0.85, 1);
      addQuad(M.iron.id, sV,
        [pAbs(vA, latV - 0.76, yv + 1.87), pAbs(vB, latV - 0.76, yv + 1.87), pAbs(vB, latV + 0.76, yv + 1.87), pAbs(vA, latV + 0.76, yv + 1.87)],
        [[0, 0], [1.2, 0], [1.2, 0.6], [0, 0.6]], [96, 98, 104], [0, 1, 0], 0.92, 1);
      const vLat = latV - 0.75;
      addQuad(M.banner.id, sV,
        [pAbs(vA + 0.22, vLat, yv + 0.5), pAbs(vA + 0.94, vLat, yv + 0.5), pAbs(vA + 0.94, vLat, yv + 1.46), pAbs(vA + 0.22, vLat, yv + 1.46)],
        [[0, 0], [0.72, 0], [0.72, 0.86], [0, 0.86]], [226, 182, 66], nRoad(fv, 1), 0.98, 1);
      addTri(M.banner.id, sV,
        [pAbs(vB - 0.96, vLat, yv + 0.52), pAbs(vB - 0.30, vLat, yv + 0.52), pAbs(vB - 0.63, vLat, yv + 1.12)],
        [[0, 0], [0.52, 0], [0.26, 0.5]], [188, 52, 42], nRoad(fv, 1), 0.98, 1);
      addQuad(M.banner.id, sV,
        [pAbs(vA, latV + 0.72, yv + 0.25), pAbs(vB, latV + 0.72, yv + 0.25), pAbs(vB, latV + 0.72, yv + 1.85), pAbs(vA, latV + 0.72, yv + 1.85)],
        [[0, 0], [1.2, 0], [1.2, 0.7], [0, 0.7]], [214, 214, 206], nRoad(fv, -1), 0.86, 1);
      addQuad(M.banner.id, sV,
        [pAbs(vB - 0.84, latV - 0.73, yv + 0.74), pAbs(vB - 0.12, latV - 0.73, yv + 0.74),
         pAbs(vB - 0.12, latV - 0.73, yv + 1.4), pAbs(vB - 0.84, latV - 0.73, yv + 1.4)],
        [[0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]], [32, 42, 54], nRoad(fv, 1), 0.8, 1);
      for (const ws of [vA + 0.48, vB - 0.48]) {
        for (const wl of [latV - 0.68, latV + 0.68]) {
          boxAt(ws, wl, yv, 0.12, 0.28, 0.54, M.iron.id, [38, 40, 44]);
        }
      }
      noteLandmark('carbonaraWorks', sV, 1, 'facade', null, null);
      noteModel('van');
    }
  }
  // lip flags jump 2
  for (const side of [-1, 1]) {
    const f = frame(J2.lip);
    const lat = physEdge(J2.lip, side, 0.2);
    const a = pAbs(J2.lip, lat - 0.03, f.y + 0.94), b = pAbs(J2.lip, lat + 0.03, f.y + 0.94);
    addQuad(M.wood.id, J2.lip, [[a[0], f.y + 0.94, a[2]], [b[0], f.y + 0.94, b[2]], [b[0], f.y + 3.6, b[2]], [a[0], f.y + 3.6, a[2]]],
      [[0, 0], [0.06, 0], [0.06, 1.2], [0, 1.2]], [82, 62, 42], nBack(f), 0.9);
    const pa = pAbs(J2.lip, lat, f.y + 3.55), pb = pAbs(J2.lip, lat + side * 0.95, f.y + 3.2), pc = pAbs(J2.lip, lat, f.y + 2.85);
    addTri(M.banner.id, J2.lip, [pa, pb, pc], [[0, 0], [0.4, 0], [0, 0.3]], [58, 88, 126], nBack(f), 1);
  }

  // ------------------------------------------ Vico dell'Incarnazione
  bridgeHouse(BRIDGE[0], BRIDGE[1]);
  bridgeVaultDetails(BRIDGE[0], BRIDGE[1]);

  // caruggi porticoes, shrines, murals and shop signs
  porticoRun(66, 78, -1);
  porticoRun(86, 98, 1);
  for (const sh of [[67, 1], [92, -1], [101, 1]]) shrineAt(sh[0], sh[1]);
  muralAt(70, 76, 1, 0);
  muralAt(82, 90, -1, 1);
  muralAt(96, 102, -1, 2);
  const signCfg = [[66.5, -1], [73, -1], [79, 1], [84, -1], [96, 1], [107, -1]];
  const signCols = [[196, 60, 48], [58, 104, 146], [226, 182, 66], [88, 130, 94], [196, 120, 60], [130, 86, 150]];
  for (let k = 0; k < signCfg.length; k++) shopSignAt(signCfg[k][0], signCfg[k][1], signCols[k]);

  // caruggi arches overhead
  archRib(72, 4.5, 0.9);
  archRib(104, 4.45, 0.85);
  archRib(336, 4.5, 0.85);

  // ------------------------------------------------ wallride + tight S
  wallrideWall(WALLRIDE_S[0], WALLRIDE_S[1], -1);
  backdropBlock(340, 378, -1, 2.55, 13.5, [204, 176, 132]);
  backdropBlock(380, 400, 1, 2.5, 12.5, [190, 154, 118]);
  hoardingRun(380.5, 397.5, 1, 0.06, 2.05, SPONSOR, 2.6);
  barrierRun(344, 377, 1, function (s) { return physEdge(s, 1, 0.07); }, { h: 0.86 });
  barrierRun(380, 399, -1, function (s) { return physEdge(s, -1, 0.07); }, { h: 0.86 });

  // ------------------------------------------------ pergola finish jump
  rampFascia(FJ.start, FJ.end, [[100, 80, 58], [186, 178, 162], [88, 70, 52], [150, 52, 44]]);
  paintFeature(FJ, FJ.start - 4.2, FJ.end + 4.2, true);
  for (const side of [-1, 1]) {
    barrierRun(FJ.start - 4.2, FJ.end + 4.2, side, function (s) { return physEdge(s, side, 0.07); }, { step: 1.05, h: 0.86, postEvery: 2, cols: [[232, 228, 216], [182, 52, 42]] });
  }
  pergola(FJ.start - 2, FJ.end + 1);
  for (const side of [-1, 1]) {
    barrierRun(FJ.end + 4.2, FINISH - 2.2, side, function (s) { return physEdge(s, side, 0.07); }, { h: 0.88 });
  }

  // ------------------------------------------------------ finish straight
  finishArch(FINISH);
  for (const side of [-1, 1]) {
    barrierRun(FINISH + 2.2, FINISH + 4.5, side, function (s) { return physEdge(s, side, 0.07); }, { h: 0.88 });
    hoardingRun(FINISH + 4.5, 496, side, 0.06, 1.18, SPONSOR, 3.3);
  }
  // festival aprons: grandstands, team tents, podium, balustrade and sea view
  standAt(456, -1, 8.6);
  standAt(476, -1, 8.6);
  festivalStageAt(484, -1);
  tentAt(446.5, -1, [226, 220, 208], [188, 56, 46]);
  tentAt(465.5, -1, [226, 220, 208], [58, 88, 126]);
  tentAt(489, -1, [226, 220, 208], [72, 116, 86]);
  balustradeRun(453, 491, 1, function (s) { return apronAt(s, 1) + 0.08; }, 1.05, [170, 164, 152]);
  podiumAt(478, 1);
  addTree(461, 1, frame(461).R + apronAt(461, 1) - 0.45, 1.15, 1);
  addTree(474, 1, frame(474).R + apronAt(474, 1) - 0.45, 1.2, 0);
  addTree(488, 1, frame(488).R + apronAt(488, 1) - 0.45, 1.1, 2);
  tentAt(493, 1, [226, 220, 208], [188, 56, 46]);
  lampAt(450, frame(450).R + apronAt(450, 1) - 0.5, 1);
  lampAt(470, frame(470).R + apronAt(470, 1) - 0.5, 1);
  lampAt(496, frame(496).R + apronAt(496, 1) - 0.5, 1);
  lampAt(462, -(frame(462).L + apronAt(462, -1) - 0.5), -1);
  lampAt(492, -(frame(492).L + apronAt(492, -1) - 0.5), -1);
  planterAt(482, frame(482).R + apronAt(482, 1) - 0.55, [178, 78, 118]);
  cafeTable(450.6, frame(450.6).R + 2.0, [58, 88, 126]);
  cafeTable(472.8, frame(472.8).R + 1.7, [196, 60, 48]);
  planterAt(465.5, frame(465.5).R + apronAt(465.5, 1) - 0.55, [64, 94, 60]);
  planterAt(479.5, frame(479.5).R + apronAt(479.5, 1) - 0.55, [178, 78, 118]);
  // flag poles along the sea-view balustrade
  for (let fi = 0; fi < 3; fi++) {
    const ss = [457, 470, 484][fi];
    const f = frame(ss), lat = frame(ss).R + apronAt(ss, 1) - 0.25;
    addRect(ss - 0.14, ss + 0.14, lat - 0.14, lat + 0.14);
    const a = pAbs(ss - 0.03, lat, f.y), b = pAbs(ss + 0.03, lat, f.y);
    addQuad(M.iron.id, ss, [[a[0], f.y, a[2]], [b[0], f.y, b[2]], [b[0], f.y + 6.2, b[2]], [a[0], f.y + 6.2, a[2]]],
      [[0, 0], [0.06, 0], [0.06, 2.0], [0, 2.0]], [170, 170, 176], nBack(f), 0.95, 1);
    const pa = pAbs(ss, lat, f.y + 6.15), pb = pAbs(ss, lat - 1.15, f.y + 5.75), pc = pAbs(ss, lat, f.y + 5.35);
    beginFestival('flag' + ss, pa, 'flutter', {
      kind: 'life', phase: ss * 0.13,
      flutter: { axis: [0, 1, 0], amp: 0.26, speed: 2.2 + fi * 0.08, twist: 0.05 }
    });
    addTri(M.banner.id, ss, [pa, pb, pc], [[0, 0], [0.5, 0], [0, 0.35]], ss === 470 ? [58, 88, 126] : [190, 52, 42], nBack(f), 1, 1);
    endFestival();
  }

  // ------------------------------------------- race-day infrastructure
  startGateClock();
  finishClockBoard();
  finishCameraTower(444.4, 1, 0.55);
  finishBoardRun(442.8, 450.0, -1);
  finishBoardRun(442.8, 450.0, 1);
  splitGantry(88, ['MURA NUOVE'], 0.039, COURSE.splits[0].name);
  splitGantry(196, ['SPIANATA CASTELLETTO'], 0.059, COURSE.splits[1].name);
  splitGantry(330, ["VICO DELL'", 'INCARNAZIONE'], 0.032, COURSE.splits[2].name);
  chevronBoard(76.5, -1, 'barrier');
  chevronBoard(90.5, 1, 'barrier');
  chevronBoard(106, -1, 'barrier');
  chevronBoard(150.5, 1, 'barrier');
  chevronBoard(161.5, -1, 'wall');
  chevronBoard(199.5, -1, 'barrier');
  chevronBoard(217, 1, 'barrier');
  chevronBoard(288.2, 1, 'barrier');
  chevronBoard(360, -1, 'wallride');
  chevronBoard(385, 1, 'hoarding');
  chevronBoard(394.5, -1, 'barrier');
  for (const j of COURSE.jumps) {
    jumpSignAt(j.lip - 3.5, -1);
    jumpSignAt(j.lip - 3.5, 1);
  }
  jumpSignAt(COURSE.finishFeature.lip - 3.5, -1);
  jumpSignAt(COURSE.finishFeature.lip - 3.5, 1);
  marshalPostAt(22.0, 1, 0.60);
  marshalPostAt(119.2, -1, 0.55);
  marshalPostAt(139.2, 1, 1.35);
  marshalPostAt(157.5, 1, 0.65);
  marshalPostAt(186.6, 1, 0.65);
  marshalPostAt(251.4, 1, 0.65);
  marshalPostAt(383.8, 1, 0.75);
  marshalPostAt(443.3, -1, 0.55);
  standBayAt(119.7, 1, 3.0, 0.9, 2, [58, 88, 126]);
  standBayAt(177.5, -1, 4.0, 2.35, 3, [188, 56, 46]);
  standBayAt(265.2, 1, 4.0, 1.8, 2, [58, 88, 126]);
  standBayAt(447.8, 1, 3.6, 2.9, 3, [188, 56, 46]);

  // ------------------------------------------- hanging laundry & bunting
  for (let i = 0; i < LINE_STATIONS.length; i++) laundryLine(LINE_STATIONS[i]);
  for (let i = 0; i < BUNTING_STATIONS.length; i++) buntingLine(BUNTING_STATIONS[i], i);

  // ------------------------------------------------------- freak festival
  buildSpectacles();
  buildHarbourWorks();
  buildLife();

  // ------------------------------------------------- volumetric building kit
  function buildBuildings() {
    const ARCH = {
      tower: { w0: 3.3, w1: 1.0, f0: 5, f1: 2, d0: 3.9, d1: 1.0, bal: 0.16, shut: 0.9 },
      palazzo: { w0: 5.2, w1: 1.2, f0: 3, f1: 1, d0: 4.6, d1: 1.1, bal: 0.42, shut: 0.72 },
      house: { w0: 4.2, w1: 1.3, f0: 4, f1: 2, d0: 4.2, d1: 1.3, bal: 0.18, shut: 0.95 },
      store: { w0: 4.8, w1: 1.5, f0: 2, f1: 1, d0: 4.4, d1: 1.3, bal: 0.04, shut: 0.4 },
      fest: { w0: 4.8, w1: 1.2, f0: 3, f1: 1, d0: 4.6, d1: 1.2, bal: 0.46, shut: 0.55 }
    };
    const frameTint = [190, 182, 166];
    for (const side of [-1, 1]) {
      const rng = makeRng(side > 0 ? 0x51a7 : 0x2b19);
      let s = -6;
      while (s < 497) {
        const sk = skipAt(side, s);
        if (sk) { s = sk[1] + 0.02; continue; }
        const limit = nextSkipStart(side, s);
        const s0 = s;
        const roll = rng();
        let archId;
        if (s0 < 112 || (s0 >= 292 && s0 < 400)) archId = roll < 0.3 ? 'tower' : roll < 0.74 ? 'house' : roll < 0.88 ? 'store' : 'palazzo';
        else if ((s0 >= 150 && s0 <= 228) || s0 >= 440) archId = roll < 0.34 ? 'palazzo' : roll < 0.68 ? 'fest' : roll < 0.88 ? 'house' : 'tower';
        else archId = roll < 0.2 ? 'tower' : roll < 0.42 ? 'palazzo' : roll < 0.72 ? 'house' : roll < 0.86 ? 'store' : 'fest';
        const spec = ARCH[archId];
        const width = spec.w0 + rng() * spec.w1;
        let s1 = Math.min(497, s0 + width);
        let clamped = false;
        if (s1 > limit - 0.04) { s1 = limit - 0.04; clamped = true; }
        if (s1 - s0 < 2.6) { s = clamped ? limit + 0.02 : 497; continue; }
        const sm = (s0 + s1) * 0.5;
        const jitter = rng() * 0.05;
        const bound = (side < 0 ? frame(sm).L : frame(sm).R) + apronAt(sm, side);
        let depth = (spec.d0 + rng() * spec.d1) * Math.max(0.42, 1 - widenExtra(sm) * 0.1);
        depth = Math.min(depth, depthCap(side, sm, bound));
        let okDepth = 0;
        for (const f of [1, 0.72, 0.48, 0.3]) {
          const d = depth * f;
          if (d < 1.9) break;
          if (depthFits(side, s0, s1, 0.18, d, jitter)) { okDepth = d; break; }
        }
        if (!okDepth) { s = clamped ? limit + 0.02 : s1; continue; }
        depth = okDepth;

        const fm = frame(sm);
        const minY = Math.min(surface(s0), surface(s1));
        const maxY = Math.max(surface(s0), surface(s1));
        const baseY = minY - 1.6;
        const floors = spec.f0 + Math.floor(rng() * (spec.f1 + 1));
        const floorH = 2.66 + rng() * 0.18;
        const groundTop = maxY + 3.05 + rng() * 0.35;
        const topFloor = groundTop + floors * floorH;
        const topY = topFloor + 0.62;
        const col = PALETTE[Math.floor(rng() * PALETTE.length)];
        const wallMat = archId === 'store' || rng() < 0.1 ? M.concrete : M.plaster;
        const wallTint = wallMat === M.plaster ? col : [176 + Math.round(rng() * 26), 172 + Math.round(rng() * 22), 160 + Math.round(rng() * 18)];
        const groundTint = STONE_GROUND[Math.floor(rng() * STONE_GROUND.length)];
        const shutterTint = SHUTTERS[Math.floor(rng() * SHUTTERS.length)];
        const glassTint = [25 + Math.round(rng() * 18), 34 + Math.round(rng() * 18), 44 + Math.round(rng() * 20)];
        const roofPick = ROOF_PALETTE[Math.floor(rng() * ROOF_PALETTE.length)];
        const roofTint = roofPick.map(function (c) { return Math.max(48, Math.min(235, Math.round(c + (rng() - 0.5) * 18))); });
        let roofStyle = archId === 'tower' ? (rng() < 0.65 ? 0 : 1) : archId === 'palazzo' ? (rng() < 0.55 ? 1 : 2) : archId === 'store' ? (rng() < 0.55 ? 3 : 0) : archId === 'fest' ? (rng() < 0.45 ? 2 : 1) : Math.floor(rng() * 4);
        geoStats.roofTypes[roofStyle]++;
        const decoRng = makeRng(((side > 0 ? 0x51a7 : 0x2b19) ^ Math.round(s0 * 7919) ^ Math.round(sm * 3571)) >>> 0);
        const nrm = nRoad(fm, side);
        const latAt = function (ss) { return facLat(ss, side, 0.18 + jitter); };
        const wallQuad = function (sa, sb, la, lb, y0, y1, matId, tint, n, amb) {
          addQuad(matId, (sa + sb) * 0.5,
            [pAbs(sa, la, y0), pAbs(sb, lb, y0), pAbs(sb, lb, y1), pAbs(sa, la, y1)],
            [[sa * 0.25, y0 * 0.25], [sb * 0.25, y0 * 0.25], [sb * 0.25, y1 * 0.25], [sa * 0.25, y1 * 0.25]],
            tint, n, amb);
        };
        const ledge = function (sa, sb, out, y0, y1, matId, tint, n, amb) {
          const laF = facLat(sa, side, 0.18 + jitter), lbF = facLat(sb, side, 0.18 + jitter);
          const laO = facLat(sa, side, 0.18 + jitter - out), lbO = facLat(sb, side, 0.18 + jitter - out);
          addQuad(matId, (sa + sb) * 0.5,
            [pAbs(sa, laO, y0), pAbs(sb, lbO, y0), pAbs(sb, lbO, y1), pAbs(sa, laO, y1)],
            [[sa * 0.3, 0], [sb * 0.3, 0], [sb * 0.3, (y1 - y0) * 0.3], [sa * 0.3, (y1 - y0) * 0.3]], tint, n, amb);
          addQuad(matId, (sa + sb) * 0.5,
            [pAbs(sa, laF, y1), pAbs(sb, lbF, y1), pAbs(sb, lbO, y1), pAbs(sa, laO, y1)],
            [[0, 0], [0.5, 0], [0.5, out * 2], [0, out * 2]], tint, [0, 1, 0], Math.min(1, amb + 0.04));
          addQuad(matId, (sa + sb) * 0.5,
            [pAbs(sa, laO, y0), pAbs(sb, lbO, y0), pAbs(sb, lbF, y0), pAbs(sa, laF, y0)],
            [[0, 0], [0.5, 0], [0.5, out * 2], [0, out * 2]], tint.map(function (c) { return Math.round(c * 0.8); }), [0, -1, 0], amb * 0.9);
        };

        const segs = Math.max(1, Math.ceil((s1 - s0) / 2.2));
        for (let g = 0; g < segs; g++) {
          const sa = s0 + (s1 - s0) * g / segs, sb = s0 + (s1 - s0) * (g + 1) / segs;
          const la = latAt(sa), lb = latAt(sb);
          wallQuad(sa, sb, la, lb, baseY, groundTop, M.stone.id, groundTint, nrm, 0.88);
          wallQuad(sa, sb, latAt(sa) - side * 0.05, latAt(sb) - side * 0.05, baseY, minY + 0.34, M.stone.id, groundTint.map(function (c) { return Math.round(c * 0.58); }), nrm, 0.82);
          wallQuad(sa, sb, la, lb, topFloor, topY, wallMat.id, wallTint, nrm, 0.96);
        }
        const bandParts = width > 4 ? 2 : 1;
        for (let g = 0; g < bandParts; g++) {
          const sa = s0 + (s1 - s0) * g / bandParts, sb = s0 + (s1 - s0) * (g + 1) / bandParts;
          ledge(sa, sb, 0.09, groundTop - 0.06, groundTop + 0.1, M.stone.id, groundTint.map(function (c) { return Math.round(c * 0.82); }), nrm, 0.9);
          ledge(sa, sb, 0.16, topFloor - 0.16, topFloor + 0.03, wallMat.id, wallTint.map(function (c) { return Math.round(c * 0.72); }), nrm, 0.9);
        }

        const bays = Math.max(1, Math.floor((s1 - s0) / 2.15));
        const bayW = (s1 - s0) / bays;
        const winW = Math.min(1.02, bayW * 0.42);
        const winH = 1.42;
        let balconies = 0;
        const doorBay = Math.floor(bays / 2);
        for (let by = 0; by < bays; by++) {
          const b0 = s0 + bayW * by, b1 = s0 + bayW * (by + 1), bs = (b0 + b1) * 0.5;
          const fb = frame(bs), wnrm = nRoad(fb, side);
          for (let fl = 0; fl < floors; fl++) {
            const floorBase = groundTop + fl * floorH, floorTop = floorBase + floorH;
            const hasBalcony = fl >= 1 && balconies < (archId === 'palazzo' || archId === 'fest' ? 3 : 2) && decoRng() < spec.bal;
            const wBot = hasBalcony ? floorBase + 0.18 : floorBase + 0.94;
            const yTop = hasBalcony ? wBot + 2.12 : wBot + winH;
            if (hasBalcony) balconies++;
            const winL = bs - winW * 0.5, winR = bs + winW * 0.5;
            wallQuad(b0, winL, latAt(b0), latAt(winL), floorBase, floorTop, wallMat.id, wallTint, wnrm, 0.98);
            wallQuad(winR, b1, latAt(winR), latAt(b1), floorBase, floorTop, wallMat.id, wallTint, wnrm, 0.98);
            wallQuad(winL, winR, latAt(winL), latAt(winR), floorBase, wBot, wallMat.id, wallTint, wnrm, 0.94);
            wallQuad(winL, winR, latAt(winL), latAt(winR), yTop, floorTop, wallMat.id, wallTint, wnrm, 0.94);
            const glL = latAt(winL) + side * 0.11, glR = latAt(winR) + side * 0.11;
            const litDraw = decoRng();
            const lr = decoRng(), lg = decoRng(), lb2 = decoRng();
            const lit = golden ? goldenHash(bs, side, by * 31 + fl) < 0.36 : litDraw < 0.16;
            let paneTint = glassTint;
            if (lit) {
              paneTint = golden
                ? [232 + Math.round(lr * 20), 178 + Math.round(lg * 26), 102 + Math.round(lb2 * 24)]
                : [196 + Math.round(lr * 26), 156 + Math.round(lg * 22), 94 + Math.round(lb2 * 20)];
            }
            addQuad(M.glass.id, bs,
              [pAbs(winL, glL, wBot), pAbs(winR, glR, wBot), pAbs(winR, glR, yTop), pAbs(winL, glL, yTop)],
              [[0, 0], [winW * 0.35, 0], [winW * 0.35, (yTop - wBot) * 0.35], [0, (yTop - wBot) * 0.35]], paneTint, wnrm, 0.74);
            const h = yTop - wBot;
            const revealTint = frameTint.map(function (c) { return Math.round(c * 0.82); });
            addQuad(M.stone.id, bs,
              [pAbs(winL, latAt(winL), wBot), pAbs(winL, glL, wBot), pAbs(winL, glL, yTop), pAbs(winL, latAt(winL), yTop)],
              [[0, 0], [0.12, 0], [0.12, h * 0.4], [0, h * 0.4]], revealTint, localNormal(bs, 0, 1), 0.8);
            addQuad(M.stone.id, bs,
              [pAbs(winR, latAt(winR), wBot), pAbs(winR, glR, wBot), pAbs(winR, glR, yTop), pAbs(winR, latAt(winR), yTop)],
              [[0, 0], [0.12, 0], [0.12, h * 0.4], [0, h * 0.4]], revealTint, localNormal(bs, 0, -1), 0.8);
            addQuad(M.stone.id, bs,
              [pAbs(winL, latAt(winL), wBot), pAbs(winR, latAt(winR), wBot), pAbs(winR, glR, wBot), pAbs(winL, glL, wBot)],
              [[0, 0], [winW * 0.4, 0], [winW * 0.4, 0.12], [0, 0.12]], frameTint, [0, 1, 0], 0.9);
            addQuad(M.stone.id, bs,
              [pAbs(winL, latAt(winL), yTop), pAbs(winR, latAt(winR), yTop), pAbs(winR, glR, yTop), pAbs(winL, glL, yTop)],
              [[0, 0], [winW * 0.4, 0], [winW * 0.4, 0.12], [0, 0.12]], frameTint.map(function (c) { return Math.round(c * 0.8); }), [0, -1, 0], 0.78);
            geoStats.windows++;
            addQuad(M.stone.id, bs,
              [pAbs(bs - winW / 2 - 0.14, latAt(bs - winW / 2 - 0.14) - side * 0.06, yTop + 0.04),
               pAbs(bs + winW / 2 + 0.14, latAt(bs + winW / 2 + 0.14) - side * 0.06, yTop + 0.04),
               pAbs(bs + winW / 2 + 0.14, latAt(bs + winW / 2 + 0.14) - side * 0.06, yTop + 0.22),
               pAbs(bs - winW / 2 - 0.14, latAt(bs - winW / 2 - 0.14) - side * 0.06, yTop + 0.22)],
              [[0, 0], [0.6, 0], [0.6, 0.14], [0, 0.14]], frameTint, wnrm, 0.94);
            if (!hasBalcony) {
              addQuad(M.stone.id, bs,
                [pAbs(bs - winW / 2 - 0.12, latAt(bs - winW / 2 - 0.12) - side * 0.07, wBot - 0.12),
                 pAbs(bs + winW / 2 + 0.12, latAt(bs + winW / 2 + 0.12) - side * 0.07, wBot - 0.12),
                 pAbs(bs + winW / 2 + 0.12, latAt(bs + winW / 2 + 0.12) - side * 0.07, wBot),
                 pAbs(bs - winW / 2 - 0.12, latAt(bs - winW / 2 - 0.12) - side * 0.07, wBot)],
                [[0, 0], [0.6, 0], [0.6, 0.08], [0, 0.08]], [198, 190, 174], wnrm, 0.94);
              if (decoRng() < 0.18) {
                const bLat = latAt(bs) - side * 0.14;
                prismBox(bs - winW / 2 - 0.08, bs + winW / 2 + 0.08, bLat - 0.12, bLat + 0.12, wBot - 0.28, wBot - 0.06, M.wood.id, [160, 92, 64], { amb: 0.9 });
                for (let k = 0; k < 3; k++) {
                  const fs = bs - winW * 0.3 + k * winW * 0.3;
                  sphereAlong([pAbs(fs, bLat, wBot - 0.06), pAbs(fs, bLat, wBot + 0.18)], 0.18, 5, M.banner.id,
                    function (i, j) { return [[68, 108, 62], [210, 84, 116], [228, 196, 84]][(k + i + j) % 3]; },
                    { s: bs, amb: 0.98, open: 1 });
                }
              }
            }
            const closed = !hasBalcony && spec.shut > 0.5 && rng() < 0.15;
            if (closed) {
              for (const sd of [-1, 1]) {
                const c0 = sd < 0 ? winL : bs, c1 = sd < 0 ? bs : winR;
                wallQuad(c0, c1, latAt(c0) - side * 0.055, latAt(c1) - side * 0.055, wBot, yTop, M.wood.id, shutterTint, wnrm, 0.84);
              }
            } else if (rng() < spec.shut) {
              for (const sd of [-1, 1]) {
                const cx = bs + sd * (winW / 2 + 0.23);
                const c0 = cx - 0.17, c1 = cx + 0.17;
                wallQuad(c0, c1, latAt(c0) - side * 0.055, latAt(c1) - side * 0.055, wBot, yTop, M.wood.id, shutterTint, wnrm, 0.84);
                addQuad(M.wood.id, bs,
                  [pAbs(sd > 0 ? c1 : c0, latAt(sd > 0 ? c1 : c0) - side * 0.055, wBot), pAbs(sd > 0 ? c1 : c0, latAt(sd > 0 ? c1 : c0), wBot),
                   pAbs(sd > 0 ? c1 : c0, latAt(sd > 0 ? c1 : c0), yTop), pAbs(sd > 0 ? c1 : c0, latAt(sd > 0 ? c1 : c0) - side * 0.055, yTop)],
                  [[0, 0], [0.055, 0], [0.055, (yTop - wBot) * 0.4], [0, (yTop - wBot) * 0.4]],
                  shutterTint.map(function (c) { return Math.round(c * 0.8); }), localNormal(bs, 0, sd > 0 ? 1 : -1), 0.8);
              }
            }
            if (hasBalcony) {
              const latW = latAt(bs), latO = latW - side * 0.68;
              const sb0 = bs - winW / 2 - 0.36, sb1 = bs + winW / 2 + 0.36;
              prismBox(sb0, sb1, Math.min(latW, latO), Math.max(latW, latO), wBot - 0.12, wBot, M.stone.id, [180, 174, 160], { amb: 0.92, bottom: true });
              for (const se of [sb0 + 0.16, sb1 - 0.16]) {
                prismBox(se - 0.07, se + 0.07, Math.min(latW, latO + side * 0.05), Math.max(latW, latO + side * 0.05), wBot - 0.38, wBot - 0.12, M.stone.id, [164, 158, 144], { amb: 0.88 });
              }
              const railLat = latO - side * 0.03;
              prismBox(sb0, sb1, railLat - 0.03, railLat + 0.03, wBot + 0.78, wBot + 0.86, M.iron.id, [54, 56, 60], { amb: 0.82 });
              prismBox(sb0, sb1, railLat - 0.025, railLat + 0.025, wBot + 0.12, wBot + 0.17, M.iron.id, [54, 56, 60], { amb: 0.82 });
              for (let k = 0; k < 5; k++) {
                const sR = sb0 + 0.08 + (sb1 - sb0 - 0.16) * k / 4;
                addQuad(M.iron.id, sR,
                  [pAbs(sR - 0.018, railLat, wBot + 0.17), pAbs(sR + 0.018, railLat, wBot + 0.17),
                   pAbs(sR + 0.018, railLat, wBot + 0.78), pAbs(sR - 0.018, railLat, wBot + 0.78)],
                  [[0, 0], [0.036, 0], [0.036, 0.6], [0, 0.6]], [54, 56, 60], wnrm, 0.84);
              }
              if (decoRng() < 0.5) {
                prismBox(bs - 0.35, bs + 0.35, railLat - side * 0.02 - 0.1, railLat - side * 0.02 + 0.1, wBot + 0.86, wBot + 1.04, M.wood.id, [160, 92, 64], { amb: 0.9 });
                sphereAlong([pAbs(bs - 0.3, railLat, wBot + 1.04), pAbs(bs + 0.3, railLat, wBot + 1.04)], 0.2, 5, M.banner.id,
                  function (i, j) { return (i + j) % 2 ? [70, 108, 62] : [208, 84, 118]; }, { s: bs, amb: 0.98, open: 1 });
              }
            }
          }
          const gy = surface(bs);
          const gLat = latAt(bs) - side * 0.04;
          if (by === doorBay || (bays > 1 && by === bays - 1 && decoRng() < 0.3)) {
            const dw = 0.56, dh = 2.36;
            addQuad(M.wood.id, bs,
              [pAbs(bs - dw, gLat, gy + 0.04), pAbs(bs + dw, gLat, gy + 0.04), pAbs(bs + dw, gLat, gy + 0.04 + dh), pAbs(bs - dw, gLat, gy + 0.04 + dh)],
              [[0, 0], [0.5, 0], [0.5, 1.05], [0, 1.05]], [66 + Math.round(rng() * 20), 48, 34], wnrm, 0.7);
            const frLat = latAt(bs) - side * 0.085;
            addQuad(M.stone.id, bs,
              [pAbs(bs - dw - 0.16, frLat, gy + dh), pAbs(bs + dw + 0.16, frLat, gy + dh), pAbs(bs + dw + 0.16, frLat, gy + dh + 0.22), pAbs(bs - dw - 0.16, frLat, gy + dh + 0.22)],
              [[0, 0], [0.7, 0], [0.7, 0.12], [0, 0.12]], frameTint, wnrm, 0.9);
            for (const sd of [-1, 1]) {
              const cj = bs + sd * (dw + 0.09);
              addQuad(M.stone.id, bs,
                [pAbs(cj - 0.085, frLat, gy + 0.04), pAbs(cj + 0.085, frLat, gy + 0.04), pAbs(cj + 0.085, frLat, gy + dh + 0.05), pAbs(cj - 0.085, frLat, gy + dh + 0.05)],
                [[0, 0], [0.17, 0], [0.17, 1.15], [0, 1.15]], frameTint.map(function (c) { return Math.round(c * 0.92); }), wnrm, 0.89);
            }
            prismBox(bs - dw - 0.22, bs + dw + 0.22, Math.min(gLat, latAt(bs) - side * 0.34), Math.max(gLat, latAt(bs) - side * 0.34), gy - 0.12, gy + 0.04, M.stone.id, [166, 160, 146], { amb: 0.9 });
            if (decoRng() < 0.5) {
              const aC = decoRng() < 0.5 ? [188, 58, 48] : [58, 96, 128];
              const awLat = latAt(bs) - side * 0.78;
              for (let st = 0; st < 3; st++) {
                const x0 = bs - dw - 0.08 + (2 * dw + 0.16) * st / 3;
                const x1 = bs - dw - 0.08 + (2 * dw + 0.16) * (st + 1) / 3;
                addQuad(M.banner.id, bs,
                  [pAbs(x0, latAt(x0) - side * 0.05, gy + 2.3), pAbs(x1, latAt(x1) - side * 0.05, gy + 2.3),
                   pAbs(x1, awLat, gy + 2.0), pAbs(x0, awLat, gy + 2.0)],
                  [[0, 0], [0.3, 0], [0.3, 0.45], [0, 0.45]], st % 2 === 0 ? aC : [232, 226, 210], [0, 1, 0], 0.98);
              }
              addQuad(M.banner.id, bs,
                [pAbs(bs - dw - 0.08, awLat, gy + 2.0), pAbs(bs + dw + 0.08, awLat, gy + 2.0), pAbs(bs + dw + 0.08, awLat, gy + 1.8), pAbs(bs - dw - 0.08, awLat, gy + 1.8)],
                [[0, 0], [1.4, 0], [1.4, 0.18], [0, 0.18]], aC.map(function (c) { return Math.round(c * 0.85); }), wnrm, 0.92);
            }
          } else {
            const sw = 0.68, sh = 1.22;
            addQuad(M.glass.id, bs,
              [pAbs(bs - sw, gLat, gy + 0.84), pAbs(bs + sw, gLat, gy + 0.84), pAbs(bs + sw, gLat, gy + 0.84 + sh), pAbs(bs - sw, gLat, gy + 0.84 + sh)],
              [[0, 0], [0.6, 0], [0.6, 0.5], [0, 0.5]], [30, 40, 50], wnrm, 0.7);
            addQuad(M.stone.id, bs,
              [pAbs(bs - sw - 0.1, latAt(bs) - side * 0.07, gy + 0.84 + sh), pAbs(bs + sw + 0.1, latAt(bs) - side * 0.07, gy + 0.84 + sh),
               pAbs(bs + sw + 0.1, latAt(bs) - side * 0.07, gy + 0.84 + sh + 0.16), pAbs(bs - sw - 0.1, latAt(bs) - side * 0.07, gy + 0.84 + sh + 0.16)],
              [[0, 0], [0.7, 0], [0.7, 0.08], [0, 0.08]], frameTint, wnrm, 0.9);
            addQuad(M.stone.id, bs,
              [pAbs(bs - sw - 0.08, latAt(bs) - side * 0.07, gy + 0.74), pAbs(bs + sw + 0.08, latAt(bs) - side * 0.07, gy + 0.74),
               pAbs(bs + sw + 0.08, latAt(bs) - side * 0.07, gy + 0.84), pAbs(bs - sw - 0.08, latAt(bs) - side * 0.07, gy + 0.84)],
              [[0, 0], [0.7, 0], [0.7, 0.06], [0, 0.06]], [164, 158, 144], wnrm, 0.9);
            if (decoRng() < 0.55) {
              const cA = decoRng() < 0.5 ? [188, 58, 48] : [58, 92, 126];
              const awLat = latAt(bs) - side * 0.72;
              for (let st = 0; st < 3; st++) {
                const x0 = bs - sw - 0.05 + (2 * sw + 0.1) * st / 3;
                const x1 = bs - sw - 0.05 + (2 * sw + 0.1) * (st + 1) / 3;
                addQuad(M.banner.id, bs,
                  [pAbs(x0, latAt(x0) - side * 0.04, gy + 2.26), pAbs(x1, latAt(x1) - side * 0.04, gy + 2.26),
                   pAbs(x1, awLat, gy + 1.96), pAbs(x0, awLat, gy + 1.96)],
                  [[0, 0], [0.3, 0], [0.3, 0.45], [0, 0.45]], st % 2 === 0 ? cA : [230, 224, 208], [0, 1, 0], 0.98);
              }
            }
          }
        }

        if (decoRng() < 0.55) {
          for (const se of [s0 + 0.16, s1 - 0.16]) {
            boxAt(se, latAt(se) - side * 0.035, baseY, 0.065, 0.15, topY - baseY, M.stone.id, [174, 166, 150]);
          }
        }
        if (decoRng() < 0.32) {
          const ls = s0 + (s1 - s0) * 0.25;
          const lLat = latAt(ls) - side * 0.24;
          boxAt(ls, latAt(ls) - side * 0.09, groundTop + 1.46, 0.09, 0.04, 0.05, M.iron.id, [58, 60, 64]);
          boxAt(ls, lLat, groundTop + 1.18, 0.12, 0.1, 0.3, M.glass.id, moodColor([236, 204, 122], [255, 222, 146]));
          boxAt(ls, lLat, groundTop + 1.48, 0.14, 0.12, 0.06, M.iron.id, [58, 60, 64]);
        }
        if (decoRng() < 0.22) {
          const ivS = s0 + 0.3 + decoRng() * Math.max(0.2, s1 - s0 - 0.6);
          const ivLat = latAt(ivS) - side * 0.065;
          for (let iv = 0; iv < 3; iv++) {
            const h0 = groundTop + 0.5 + iv * 0.6 + decoRng() * 0.2;
            const wv = 0.46 + decoRng() * 0.4;
            const a0 = Math.max(s0 + 0.08, ivS - wv * 0.5), a1 = Math.min(s1 - 0.08, a0 + wv);
            if (a1 <= a0 + 0.05) continue;
            addQuad(M.banner.id, ivS,
              [pAbs(a0, latAt(a0) - side * 0.065, h0), pAbs(a1, latAt(a1) - side * 0.065, h0),
               pAbs(a1, latAt(a1) - side * 0.065, h0 + 0.58), pAbs(a0, latAt(a0) - side * 0.065, h0 + 0.58)],
              [[0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]], [[58, 92, 54], [70, 104, 60], [50, 82, 48]][iv], nrm, 0.96);
          }
        }

        const lf0 = latAt(s0), lf1 = latAt(s1), lb0 = lf0 + side * depth, lb1 = lf1 + side * depth;
        addQuad(wallMat.id, sm,
          [pAbs(s0, lb0, baseY), pAbs(s1, lb1, baseY), pAbs(s1, lb1, topY), pAbs(s0, lb0, topY)],
          [[0, 0], [(s1 - s0) * 0.24, 0], [(s1 - s0) * 0.24, (topY - baseY) * 0.24], [0, (topY - baseY) * 0.24]],
          wallTint.map(function (c) { return Math.round(c * 0.82); }), nRoad(fm, -side), 0.86);
        for (const e of [[s0, lf0, lb0, nBack(fm)], [s1, lf1, lb1, nFwd(fm)]]) {
          const se = e[0], lfa = e[1], lba = e[2], fn = e[3];
          addQuad(wallMat.id, se,
            [pAbs(se, lfa, baseY), pAbs(se, lba, baseY), pAbs(se, lba, topY), pAbs(se, lfa, topY)],
            [[0, 0], [depth * 0.24, 0], [depth * 0.24, (topY - baseY) * 0.24], [0, (topY - baseY) * 0.24]],
            wallTint.map(function (c) { return Math.round(c * 0.86); }), fn, 0.86);
          addQuad(M.stone.id, se,
            [pAbs(se, lfa, groundTop - 0.05), pAbs(se, lba, groundTop - 0.05), pAbs(se, lba, groundTop + 0.16), pAbs(se, lfa, groundTop + 0.16)],
            [[0, 0], [depth * 0.3, 0], [depth * 0.3, 0.08], [0, 0.08]],
            groundTint.map(function (c) { return Math.round(c * 0.82); }), fn, 0.9);
        }
        const rise = Math.min(1.45, Math.max(0.85, depth * 0.26));
        const pFL = pAbs(s0, lf0, topY), pFR = pAbs(s1, lf1, topY);
        const pBL = pAbs(s0, lb0, topY), pBR = pAbs(s1, lb1, topY);
        const rUv = [[0, 0], [s1 - s0, 0], [s1 - s0, depth * 0.4], [0, depth * 0.4]];
        const tUv = [[0, 0], [depth * 0.25, 0], [depth * 0.125, rise * 0.3]];
        const roofDark = roofTint.map(function (c) { return Math.round(c * 0.88); });
        if (roofStyle === 0) {
          const rL = pAbs(s0, lf0 + side * depth * 0.5, topY + rise);
          const rR = pAbs(s1, lf1 + side * depth * 0.5, topY + rise);
          addQuad(M.roof.id, sm, [pFL, pFR, rR, rL], rUv, roofTint, [0, 1, 0], 1.0);
          addQuad(M.roof.id, sm, [pBR, pBL, rL, rR], rUv, roofDark, [0, 1, 0], 0.95);
          addTri(M.plaster.id, s0, [pFL, pBL, rL], tUv, wallTint, nBack(fm), 0.82);
          addTri(M.plaster.id, s1, [pFR, pBR, rR], tUv, wallTint, nFwd(fm), 0.82);
        } else if (roofStyle === 1) {
          const ins = Math.min(depth * 0.55, (s1 - s0) * 0.28);
          const rL = pAbs(s0 + ins, latAt(s0 + ins) + side * depth * 0.5, topY + rise);
          const rR = pAbs(s1 - ins, latAt(s1 - ins) + side * depth * 0.5, topY + rise);
          addQuad(M.roof.id, sm, [pFL, pFR, rR, rL], rUv, roofTint, [0, 1, 0], 1.0);
          addQuad(M.roof.id, sm, [pBR, pBL, rL, rR], rUv, roofDark, [0, 1, 0], 0.95);
          addTri(M.roof.id, s0, [pFL, pBL, rL], tUv, roofTint.map(function (c) { return Math.round(c * 0.95); }), nBack(fm), 0.95);
          addTri(M.roof.id, s1, [pFR, pBR, rR], tUv, roofTint.map(function (c) { return Math.round(c * 0.95); }), nFwd(fm), 0.95);
        } else if (roofStyle === 2) {
          addQuad(M.stone.id, sm, [pAbs(s0, lf0, topY + 0.04), pAbs(s1, lf1, topY + 0.04), pAbs(s1, lb1, topY + 0.04), pAbs(s0, lb0, topY + 0.04)],
            [[0, 0], [s1 - s0, 0], [s1 - s0, depth], [0, depth]], roofTint.map(function (c) { return Math.round(c * 0.82); }), [0, 1, 0], 0.95);
          const pt = 0.55;
          addQuad(M.plaster.id, sm, [pFL, pFR, pAbs(s1, lf1, topY + pt), pAbs(s0, lf0, topY + pt)], rUv, wallTint, nrm, 0.9);
          addQuad(M.stone.id, sm, [pAbs(s0, lf0, topY + pt), pAbs(s1, lf1, topY + pt), pAbs(s1, lf1 - side * 0.22, topY + pt), pAbs(s0, lf0 - side * 0.22, topY + pt)],
            [[0, 0], [s1 - s0, 0], [s1 - s0, 0.22], [0, 0.22]], [176, 170, 156], [0, 1, 0], 0.95);
          addQuad(M.plaster.id, sm, [pBR, pBL, pAbs(s0, lb0, topY + pt), pAbs(s1, lb1, topY + pt)], rUv, wallTint.map(function (c) { return Math.round(c * 0.86); }), nRoad(fm, -side), 0.86);
          addQuad(M.stone.id, sm, [pAbs(s0, lb0, topY + pt), pAbs(s1, lb1, topY + pt), pAbs(s1, lb1 + side * 0.22, topY + pt), pAbs(s0, lb0 + side * 0.22, topY + pt)],
            [[0, 0], [s1 - s0, 0], [s1 - s0, 0.22], [0, 0.22]], [176, 170, 156], [0, 1, 0], 0.95);
          for (const e of [[s0, lf0, lb0, nBack(fm)], [s1, lf1, lb1, nFwd(fm)]]) {
            addQuad(M.plaster.id, e[0], [pAbs(e[0], e[1], topY), pAbs(e[0], e[2], topY), pAbs(e[0], e[2], topY + pt), pAbs(e[0], e[1], topY + pt)],
              [[0, 0], [depth * 0.3, 0], [depth * 0.3, 0.16], [0, 0.16]], wallTint.map(function (c) { return Math.round(c * 0.84); }), e[3], 0.86);
          }
        } else {
          const rL = pAbs(s0, lb0, topY + rise), rR = pAbs(s1, lb1, topY + rise);
          addQuad(M.roof.id, sm, [pFL, pFR, rR, rL], [[0, 0], [s1 - s0, 0], [s1 - s0, depth * 0.48], [0, depth * 0.48]], roofTint, [0, 1, 0], 1.0);
          addTri(M.plaster.id, s0, [pFL, pBL, rL], tUv, wallTint, nBack(fm), 0.82);
          addTri(M.plaster.id, s1, [pFR, pBR, rR], tUv, wallTint, nFwd(fm), 0.82);
        }
        if (rng() < 0.52) {
          const cs = s0 + (s1 - s0) * (0.25 + rng() * 0.5);
          const cLat = latAt(cs) + side * depth * (0.42 + rng() * 0.22);
          const baseH = topY + (roofStyle === 2 ? 0.55 : roofStyle === 3 ? rise * 0.55 : rise * 0.6);
          boxAt(cs, cLat, baseH, 0.27, 0.27, 1.15, M.plaster.id, wallTint.map(function (c) { return Math.round(c * 0.78); }));
          boxAt(cs, cLat, baseH + 1.15, 0.33, 0.33, 0.13, M.roof.id, [152, 92, 68]);
          if (decoRng() < 0.4) {
            tube([pAbs(cs, cLat, baseH + 1.28), pAbs(cs, cLat, baseH + 1.62)], function (t) { return 0.11 + t * 0.02; }, 5, M.plaster.id, [168, 94, 68], { s: cs, amb: 0.94, open: 1 });
          }
        }
        if ((roofStyle === 0 || roofStyle === 1) && decoRng() < 0.22) {
          const ds = s0 + (s1 - s0) * (0.3 + decoRng() * 0.4);
          const dLat = latAt(ds) + side * depth * 0.22;
          const dy = topY + rise * 0.18;
          boxAt(ds, dLat, dy, 0.34, 0.38, 0.72, M.plaster.id, wallTint.map(function (c) { return Math.round(c * 0.9); }));
          addQuad(M.glass.id, ds,
            [pAbs(ds - 0.22, dLat - side * 0.35, dy + 0.18), pAbs(ds + 0.22, dLat - side * 0.35, dy + 0.18),
             pAbs(ds + 0.22, dLat - side * 0.35, dy + 0.58), pAbs(ds - 0.22, dLat - side * 0.35, dy + 0.58)],
            [[0, 0], [0.3, 0], [0.3, 0.25], [0, 0.25]], glassTint, nrm, 0.8);
          addQuad(M.roof.id, ds,
            [pAbs(ds - 0.42, dLat - side * 0.38, dy + 0.74), pAbs(ds + 0.42, dLat - side * 0.38, dy + 0.74),
             pAbs(ds + 0.42, dLat + side * 0.15, dy + 0.98), pAbs(ds - 0.42, dLat + side * 0.15, dy + 0.98)],
            [[0, 0], [0.6, 0], [0.6, 0.3], [0, 0.3]], roofTint, [0, 1, 0], 1.0);
        }
        if (decoRng() < 0.2) {
          const as = s0 + (s1 - s0) * (0.25 + decoRng() * 0.5);
          const aLat = latAt(as) + side * depth * 0.55;
          const ay = topY + (roofStyle === 2 ? 0.55 : rise * 0.85);
          boxAt(as, aLat, ay, 0.025, 0.025, 1.75, M.iron.id, [58, 60, 66]);
          boxAt(as, aLat, ay + 1.42, 0.025, 0.4, 0.04, M.iron.id, [58, 60, 66]);
        }
        geoStats.buildings++;
        geoStats.solidBuildings++;
        noteModel('building_' + archId);
        noteModel('roof_' + roofStyle);
        if (rng() < 0.32) {
          const ls = s0 + (s1 - s0) * (0.2 + rng() * 0.6);
          const lLat = latAt(ls) - side * 0.28;
          boxAt(ls, lLat, minY + 2.4, 0.14, 0.14, 0.28, M.iron.id, [56, 58, 62]);
        }
        s = clamped ? limit + 0.02 : s1;
      }
    }
    // closed distant skyline rows
    for (const side of [-1, 1]) {
      const frng = makeRng(side > 0 ? 0x7a11 : 0x3c29);
      for (let sf = 6; sf < 496; sf += 10) {
        if (skipAt(side, sf) || frng() > 0.68 || apronAt(sf, side) > 0.08 || widenExtra(sf) > 0.28) continue;
        const farOff = 9.5 + frng() * 3.4;
        const ok = [sf - 3, sf, sf + 3].every(function (ss) {
          const p = pAbs(ss, facLat(ss, side, farOff), 0);
          return fitsRoute(p[0], p[2], ss, 24, 1.5);
        });
        if (!ok) continue;
        const sA = sf - 3.2, sB = sf + 3.2, sm = sf;
        const fm = frame(sm), nrm = nRoad(fm, side);
        const minY = Math.min(surface(sA), surface(sB)), maxY = Math.max(surface(sA), surface(sB));
        const bLow = minY - 6, bTop = maxY + 11.5 + frng() * 8.5;
        const bCol = FAR_PALETTE[Math.floor(frng() * FAR_PALETTE.length)];
        const lA = facLat(sA, side, farOff), lB = facLat(sB, side, farOff);
        const lBA = lA + side * 3.2, lBB = lB + side * 3.2;
        addQuad(M.plaster.id, sm,
          [pAbs(sA, lA, bLow), pAbs(sB, lB, bLow), pAbs(sB, lB, bTop), pAbs(sA, lA, bTop)],
          [[0, 0], [(sB - sA) * 0.24, 0], [(sB - sA) * 0.24, (bTop - bLow) * 0.24], [0, (bTop - bLow) * 0.24]], bCol, nrm, 1.02);
        addQuad(M.plaster.id, sm,
          [pAbs(sA, lBA, bLow), pAbs(sB, lBB, bLow), pAbs(sB, lBB, bTop), pAbs(sA, lBA, bTop)],
          [[0, 0], [(sB - sA) * 0.24, 0], [(sB - sA) * 0.24, (bTop - bLow) * 0.24], [0, (bTop - bLow) * 0.24]], bCol.map(function (c) { return Math.round(c * 0.84); }), nRoad(fm, -side), 1.0);
        for (const e of [[sA, lA, lBA, nBack(fm)], [sB, lB, lBB, nFwd(fm)]]) {
          addQuad(M.plaster.id, e[0], [pAbs(e[0], e[1], bLow), pAbs(e[0], e[2], bLow), pAbs(e[0], e[2], bTop), pAbs(e[0], e[1], bTop)],
            [[0, 0], [0.8, 0], [0.8, (bTop - bLow) * 0.24], [0, (bTop - bLow) * 0.24]], bCol.map(function (c) { return Math.round(c * 0.88); }), e[3], 0.95);
        }
        const roofCol = ROOF_PALETTE[Math.floor(frng() * ROOF_PALETTE.length) % ROOF_PALETTE.length];
        const rP = pAbs(sA - 0.4, lA - side * 0.12, bTop + 0.02), rP2 = pAbs(sB + 0.4, lB - side * 0.12, bTop + 0.02);
        const rB = pAbs(sA - 0.4, lBA + side * 0.1, bTop + 0.02), rB2 = pAbs(sB + 0.4, lBB + side * 0.1, bTop + 0.02);
        const rL = pAbs(sA - 0.4, lA + side * 1.6, bTop + 1.15), rR = pAbs(sB + 0.4, lB + side * 1.6, bTop + 1.15);
        addQuad(M.roof.id, sm, [rP, rP2, rR, rL], [[0, 0], [2.2, 0], [2.2, 1.2], [0, 1.2]], roofCol, [0, 1, 0], 1.03);
        addQuad(M.roof.id, sm, [rB2, rB, rL, rR], [[0, 0], [2.2, 0], [2.2, 1.2], [0, 1.2]], roofCol.map(function (c) { return Math.round(c * 0.88); }), [0, 1, 0], 0.99);
        addTri(M.plaster.id, sA, [rP, rB, rL], [[0, 0], [1, 0], [0.5, 0.5]], bCol, nBack(fm), 0.95);
        addTri(M.plaster.id, sB, [rP2, rB2, rR], [[0, 0], [1, 0], [0.5, 0.5]], bCol, nFwd(fm), 0.95);
        for (let bi = 0; bi < 2; bi++) {
          const bandY = maxY + 11.4 + bi * 3.6 + frng() * 0.8;
          if (bandY + 2.8 > bTop - 0.4) continue;
          const ba = pAbs(sA + 0.4, lA - side * 0.05, bandY), bb = pAbs(sB - 0.4, lB - side * 0.05, bandY);
          addQuad(M.glass.id, sm,
            [ba, bb, [bb[0], bandY + 2.7, bb[2]], [ba[0], bandY + 2.7, ba[2]]],
            [[0, 0], [1.2, 0], [1.2, 0.5], [0, 0.5]], bCol.map(function (c) { return Math.max(12, Math.round(c * 0.26)); }), nrm, 0.86);
        }
        noteModel('skyline');
      }
    }
  }

  function buildFoliage() {
    for (const tree of trees) {
      const kind = tree[0], tx = tree[1], ty = tree[2], tz = tree[3], sc = tree[5], ts = tree[6];
      const h = 5.0 * sc;
      const trunkTint = [86, 64, 44];
      noteModel('tree_' + kind);
      tube([[tx, ty - 0.12, tz], [tx + (kind === 2 ? 0.12 : 0), ty + h * 0.46, tz]],
        function (t) { return (0.15 + 0.09 * (1 - t)) * sc; }, 5, M.wood.id, trunkTint, { s: ts, amb: 0.86, open: 1 });
      if (kind === 1) {
        sphereAlong([[tx, ty + h * 0.24, tz], [tx, ty + h * 0.52, tz], [tx, ty + h * 0.82, tz], [tx, ty + h * 1.02, tz]], 0.82 * sc, 6, M.banner.id,
          function (i, j) { return (i + j) % 2 ? [54, 84, 56] : [62, 94, 62]; }, { s: ts, amb: 0.88, open: 1 });
      } else if (kind === 2) {
        for (let b = 0; b < 3; b++) {
          const yy = ty + h * (0.66 + b * 0.1);
          const dir = b === 0 ? 1 : b === 1 ? -1 : 0;
          const len = (b === 2 ? 0.65 : 1.05) * sc;
          sphereAlong([[tx - len * dir, yy, tz - len * 0.18 * dir], [tx, yy + 0.08 * sc, tz], [tx + len * dir, yy, tz + len * 0.18 * dir]], 0.72 * sc, 6, M.banner.id,
            function (i, j) { return (i + j) % 3 === 0 ? [48, 76, 50] : [66, 98, 58]; }, { s: ts, amb: 0.9, open: 1 });
        }
      } else {
        sphereAlong([[tx, ty + h * 0.42, tz], [tx, ty + h * 0.68, tz], [tx, ty + h * 0.95, tz]], 1.12 * sc, 7, M.banner.id,
          function (i, j) { return (i + j) % 3 === 0 ? [54, 86, 54] : (i + j) % 3 === 1 ? [72, 108, 62] : [64, 98, 58]; }, { s: ts, amb: 0.9, open: 1 });
        sphereAlong([[tx - 0.55 * sc, ty + h * 0.58, tz + 0.2 * sc], [tx - 0.42 * sc, ty + h * 0.74, tz + 0.15 * sc]], 0.74 * sc, 6, M.banner.id,
          function (i, j) { return (i + j) % 2 ? [60, 94, 58] : [74, 110, 64]; }, { s: ts, amb: 0.92, open: 1 });
        sphereAlong([[tx + 0.58 * sc, ty + h * 0.55, tz - 0.16 * sc], [tx + 0.42 * sc, ty + h * 0.72, tz - 0.12 * sc]], 0.7 * sc, 6, M.banner.id,
          function (i, j) { return (i + j) % 2 ? [50, 82, 52] : [68, 102, 60]; }, { s: ts, amb: 0.9, open: 1 });
      }
    }
  }

  // ------------------------------------------------------------- buildings
  buildBuildings();
  for (const side of []) {
    const rng = makeRng(side > 0 ? 0x51a7 : 0x2b19);
    let s = -6;
    while (s < 497) {
      const sk = skipAt(side, s);
      if (sk) { s = sk[1] + 0.02; continue; }
      const limit = nextSkipStart(side, s);
      const width = 4.2 + rng() * 2.8;
      const s0 = s;
      let s1 = Math.min(497, s0 + width);
      let clamped = false;
      if (s1 > limit - 0.04) { s1 = limit - 0.04; clamped = true; }
      if (s1 - s0 < 2.6) { s = clamped ? limit + 0.02 : 497; continue; }
      const sm = (s0 + s1) * 0.5;
      const jitter = rng() * 0.05;
      const bound = (side < 0 ? frame(sm).L : frame(sm).R) + apronAt(sm, side);
      let depth = (4.4 + rng() * 2.4) * Math.max(0.38, 1 - widenExtra(sm) * 0.1);
      depth = Math.min(depth, depthCap(side, sm, bound));
      let okDepth = 0;
      for (const f of [1, 0.72, 0.48, 0.3]) {
        const d = depth * f;
        if (d < 1.8) break;
        if (depthFits(side, s0, s1, 0.18, d, jitter)) { okDepth = d; break; }
      }
      if (!okDepth) { s = clamped ? limit + 0.02 : s1; continue; }
      depth = okDepth;

      const fm = frame(sm);
      const minY = Math.min(surface(s0), surface(s1));
      const maxY = Math.max(surface(s0), surface(s1));
      const baseY = minY - 1.3;
      const floors = 4 + Math.floor(rng() * 3);
      const floorH = 2.72 + rng() * 0.16;
      const groundTop = maxY + 3.15 + rng() * 0.35;
      const topY = groundTop + floors * floorH + 0.72;
      const col = PALETTE[Math.floor(rng() * PALETTE.length)];
      const wallMat = rng() < 0.14 ? M.concrete : M.plaster;
      const wallTint = wallMat === M.plaster ? col : [180 + Math.round(rng() * 24), 176 + Math.round(rng() * 20), 164 + Math.round(rng() * 18)];
      const groundTint = STONE_GROUND[Math.floor(rng() * STONE_GROUND.length)];
      const shutterTint = SHUTTERS[Math.floor(rng() * SHUTTERS.length)];
      const glassTint = [26 + Math.round(rng() * 18), 36 + Math.round(rng() * 18), 46 + Math.round(rng() * 20)];
      const roofRoll = [rng(), rng(), rng()];
      const roofPick = ROOF_PALETTE[Math.floor(roofRoll[0] * ROOF_PALETTE.length) % ROOF_PALETTE.length];
      const roofTint = roofPick.map(function (c) { return Math.max(48, Math.min(235, Math.round(c + (roofRoll[1] - 0.5) * 18))); });
      const decoRng = makeRng(((side > 0 ? 0x51a7 : 0x2b19) ^ Math.round(s0 * 7919) ^ Math.round(sm * 3571)) >>> 0);
      const nrm = nRoad(fm, side);
      const segs = Math.max(1, Math.ceil((s1 - s0) / 2.2));

      const latAt = function (ss) { return facLat(ss, side, 0.18 + jitter); };

      for (let g = 0; g < segs; g++) {
        const sa = s0 + (s1 - s0) * g / segs;
        const sb = s0 + (s1 - s0) * (g + 1) / segs;
        const la = latAt(sa), lb = latAt(sb);
        const p0 = pAbs(sa, la, baseY), p1 = pAbs(sb, lb, baseY);
        const u0 = (sa - s0) * 0.25, u1 = (sb - s0) * 0.25;
        // upper plaster wall
        addQuad(wallMat.id, (sa + sb) * 0.5,
          [pAbs(sa, la, groundTop), pAbs(sb, lb, groundTop), pAbs(sb, lb, topY), pAbs(sa, la, topY)],
          [[u0, 0], [u1, 0], [u1, (topY - groundTop) * 0.25], [u0, (topY - groundTop) * 0.25]],
          wallTint, nrm, 1);
        // stone ground floor
        addQuad(M.stone.id, (sa + sb) * 0.5,
          [p0, p1, pAbs(sb, lb, groundTop), pAbs(sa, la, groundTop)],
          [[u0, 0], [u1, 0], [u1, (groundTop - baseY) * 0.3], [u0, (groundTop - baseY) * 0.3]],
          groundTint, nrm, 0.88);
        // string course at ground floor top
        addQuad(M.stone.id, (sa + sb) * 0.5,
          [pAbs(sa, latAt(sa) - side * 0.03, groundTop - 0.05), pAbs(sb, latAt(sb) - side * 0.03, groundTop - 0.05),
           pAbs(sb, latAt(sb) - side * 0.03, groundTop + 0.16), pAbs(sa, latAt(sa) - side * 0.03, groundTop + 0.16)],
          [[u0, 0], [u1, 0], [u1, 0.08], [u0, 0.08]], groundTint.map(function (c) { return Math.round(c * 0.82); }), nrm, 0.9);
        // cornice band
        addQuad(wallMat.id, (sa + sb) * 0.5,
          [pAbs(sa, latAt(sa) - side * 0.04, topY - 0.3), pAbs(sb, latAt(sb) - side * 0.04, topY - 0.3),
           pAbs(sb, latAt(sb) - side * 0.04, topY), pAbs(sa, latAt(sa) - side * 0.04, topY)],
          [[u0, 0], [u1, 0], [u1, 0.1], [u0, 0.1]],
          wallTint.map(function (c) { return Math.round(c * 0.72); }), nrm, 0.9);
        // roof slope
        addQuad(M.roof.id, (sa + sb) * 0.5,
          [pAbs(sa, la - side * 0.14, topY + 0.03), pAbs(sb, lb - side * 0.14, topY + 0.03),
           pAbs(sb, latAt(sb) + side * depth, topY + 1.05), pAbs(sa, latAt(sa) + side * depth, topY + 1.05)],
          [[u0, 0], [u1, 0], [u1, depth * 0.28], [u0, depth * 0.28]], roofTint, [0, 1, 0], 1.03);
        // eave soffit under the roof overhang
        addQuad(M.wood.id, (sa + sb) * 0.5,
          [pAbs(sa, la, topY + 0.03), pAbs(sb, lb, topY + 0.03), pAbs(sb, lb - side * 0.14, topY + 0.03), pAbs(sa, la - side * 0.14, topY + 0.03)],
          [[u0, 0], [u1, 0], [u1, 0.2], [u0, 0.2]], [72, 54, 36], [0, -1, 0], 0.86);
      }

      // terracotta ridge cap
      {
        const rA = latAt(s0) + side * (depth + 0.02), rB = latAt(s1) + side * (depth + 0.02);
        addQuad(M.roof.id, sm,
          [pAbs(s0 - 0.04, rA - side * 0.18, topY + 1.07), pAbs(s1 + 0.04, rB - side * 0.18, topY + 1.07),
           pAbs(s1 + 0.04, rB, topY + 1.07), pAbs(s0 - 0.04, rA, topY + 1.07)],
          [[0, 0], [(s1 - s0) * 0.25, 0], [(s1 - s0) * 0.25, 0.08], [0, 0.08]],
          roofTint.map(function (c) { return Math.round(c * 0.82); }), [0, 1, 0], 1.04, 1);
      }
      // damp stone base band
      if (decoRng() < 0.62) {
        const ds0 = s0 + 0.04, ds1 = s1 - 0.04;
        const dy0 = surface(ds0) + 0.02, dy1 = surface(ds1) + 0.02;
        addQuad(M.stone.id, sm,
          [pAbs(ds0, latAt(ds0) - side * 0.012, dy0), pAbs(ds1, latAt(ds1) - side * 0.012, dy1),
           pAbs(ds1, latAt(ds1) - side * 0.012, dy1 + 0.55), pAbs(ds0, latAt(ds0) - side * 0.012, dy0 + 0.55)],
          [[0, 0], [(ds1 - ds0) * 0.3, 0], [(ds1 - ds0) * 0.3, 0.2], [0, 0.2]],
          groundTint.map(function (c) { return Math.round(c * 0.58); }), nrm, 0.86, 1);
      }
      // rooftop dormer
      if (decoRng() < 0.22) {
        const ds = s0 + (s1 - s0) * (0.32 + decoRng() * 0.36);
        const dLat = latAt(ds) + side * depth * 0.34;
        const yD = topY + 0.34;
        const dn = nRoad(fm, side);
        addQuad(M.plaster.id, ds,
          [pAbs(ds - 0.44, dLat, yD), pAbs(ds + 0.44, dLat, yD), pAbs(ds + 0.44, dLat, yD + 0.78), pAbs(ds - 0.44, dLat, yD + 0.78)],
          [[0, 0], [0.5, 0], [0.5, 0.4], [0, 0.4]], wallTint.map(function (c) { return Math.round(c * 0.9); }), dn, 0.9, 1);
        addQuad(M.glass.id, ds,
          [pAbs(ds - 0.24, dLat - side * 0.02, yD + 0.2), pAbs(ds + 0.24, dLat - side * 0.02, yD + 0.2),
           pAbs(ds + 0.24, dLat - side * 0.02, yD + 0.62), pAbs(ds - 0.24, dLat - side * 0.02, yD + 0.62)],
          [[0, 0], [0.3, 0], [0.3, 0.25], [0, 0.25]], glassTint, dn, 0.8, 1);
        addQuad(M.roof.id, ds,
          [pAbs(ds - 0.48, dLat, yD + 0.78), pAbs(ds + 0.48, dLat, yD + 0.78),
           pAbs(ds + 0.48, dLat + side * 0.55, yD + 0.98), pAbs(ds - 0.48, dLat + side * 0.55, yD + 0.98)],
          [[0, 0], [0.6, 0], [0.6, 0.3], [0, 0.3]], roofTint, [0, 1, 0], 1.02, 1);
      }
      // rooftop television aerial
      if (decoRng() < 0.24) {
        const as = s0 + (s1 - s0) * (0.25 + decoRng() * 0.5);
        const aLat = latAt(as) + side * depth * 0.55;
        const ay = topY + 0.62;
        const an = nRoad(fm, side);
        addQuad(M.iron.id, as,
          [pAbs(as - 0.02, aLat, ay), pAbs(as + 0.02, aLat, ay), pAbs(as + 0.02, aLat, ay + 1.9), pAbs(as - 0.02, aLat, ay + 1.9)],
          [[0, 0], [0.03, 0], [0.03, 1.3], [0, 1.3]], [58, 60, 66], an, 0.88, 1);
        addQuad(M.iron.id, as,
          [pAbs(as - 0.02, aLat - side * 0.42, ay + 1.52), pAbs(as + 0.02, aLat - side * 0.42, ay + 1.52),
           pAbs(as + 0.02, aLat + side * 0.42, ay + 1.52), pAbs(as - 0.02, aLat + side * 0.42, ay + 1.52)],
          [[0, 0], [0.05, 0], [0.05, 0.6], [0, 0.6]], [58, 60, 66], an, 0.88, 1);
      }
      // blue enamel street plaque
      if (decoRng() < 0.28) {
        const ps = s0 + 0.42 + decoRng() * Math.max(0.2, s1 - s0 - 0.84);
        const py = surface(ps) + 2.35;
        const pLat = latAt(ps) - side * 0.055;
        const pn = nRoad(fm, side);
        addQuad(M.glass.id, ps,
          [pAbs(ps - 0.18, pLat, py), pAbs(ps + 0.18, pLat, py), pAbs(ps + 0.18, pLat, py + 0.22), pAbs(ps - 0.18, pLat, py + 0.22)],
          [[0, 0], [0.36, 0], [0.36, 0.22], [0, 0.22]], [42, 74, 128], pn, 0.94, 1);
        addQuad(M.banner.id, ps,
          [pAbs(ps - 0.13, pLat - side * 0.012, py + 0.05), pAbs(ps + 0.13, pLat - side * 0.012, py + 0.05),
           pAbs(ps + 0.13, pLat - side * 0.012, py + 0.17), pAbs(ps - 0.13, pLat - side * 0.012, py + 0.17)],
          [[0, 0], [0.26, 0], [0.26, 0.12], [0, 0.12]], [228, 224, 210], pn, 0.96, 1);
      }
      // climbing ivy patches
      if (decoRng() < 0.3) {
        const ivyS = s0 + 0.25 + decoRng() * Math.max(0.2, s1 - s0 - 0.5);
        const ivyCols = [[58, 92, 54], [70, 104, 60], [50, 82, 48]];
        const ivyN = nRoad(fm, side);
        for (let iv = 0; iv < 4; iv++) {
          const h0 = groundTop + 0.35 + iv * 0.62 + decoRng() * 0.28;
          const wv = 0.5 + decoRng() * 0.55;
          const ss0 = Math.max(s0 + 0.08, ivyS - wv * 0.5 + (decoRng() - 0.5) * 0.35);
          const ss1 = Math.min(s1 - 0.08, ss0 + wv);
          if (ss1 <= ss0 + 0.05) continue;
          addQuad(M.banner.id, ivyS,
            [pAbs(ss0, latAt(ss0) - side * 0.05, h0), pAbs(ss1, latAt(ss1) - side * 0.05, h0),
             pAbs(ss1, latAt(ss1) - side * 0.05, h0 + 0.62), pAbs(ss0, latAt(ss0) - side * 0.05, h0 + 0.62)],
            [[0, 0], [0.5, 0], [0.5, 0.5], [0, 0.5]], ivyCols[iv % ivyCols.length], ivyN, 0.96);
        }
      }

      // rooftop chimney
      if (rng() < 0.55) {
        const cs = s0 + (s1 - s0) * (0.25 + rng() * 0.5);
        const cLat = latAt(cs) + side * depth * (0.42 + rng() * 0.22);
        const ca = pAbs(cs - 0.28, cLat, topY + 0.9), cb = pAbs(cs + 0.28, cLat, topY + 0.9);
        const cTint = wallTint.map(function (c) { return Math.round(c * 0.78); });
        addQuad(M.plaster.id, cs,
          [[ca[0], topY + 0.9, ca[2]], [cb[0], topY + 0.9, cb[2]], [cb[0], topY + 2.1, cb[2]], [ca[0], topY + 2.1, ca[2]]],
          [[0, 0], [0.5, 0], [0.5, 0.75], [0, 0.75]], cTint, nRoad(fm, side), 0.88);
        addQuad(M.roof.id, cs,
          [pAbs(cs - 0.3, cLat - 0.3, topY + 2.12), pAbs(cs + 0.3, cLat - 0.3, topY + 2.12),
           pAbs(cs + 0.3, cLat + 0.3, topY + 2.12), pAbs(cs - 0.3, cLat + 0.3, topY + 2.12)],
          [[0, 0], [0.6, 0], [0.6, 0.6], [0, 0.6]], [152, 92, 68], [0, 1, 0], 0.95);
        if (decoRng() < 0.4) {
          const potLat = cLat - side * 0.04;
          addQuad(M.plaster.id, cs,
            [pAbs(cs - 0.15, potLat, topY + 2.14), pAbs(cs + 0.15, potLat, topY + 2.14),
             pAbs(cs + 0.11, potLat, topY + 2.48), pAbs(cs - 0.11, potLat, topY + 2.48)],
            [[0, 0], [0.3, 0], [0.22, 0.34], [0, 0.34]], [172, 98, 72], nRoad(fm, side), 0.94);
        }
      }
      // stone corner strips
      if (rng() < 0.66) {
        for (const se of [s0 + 0.36, s1 - 0.36]) {
          const lq = latAt(se) - side * 0.05;
          addQuad(M.stone.id, se,
            [pAbs(se - 0.16, lq, groundTop + 0.12), pAbs(se + 0.16, lq, groundTop + 0.12),
             pAbs(se + 0.16, lq, topY - 0.34), pAbs(se - 0.16, lq, topY - 0.34)],
            [[0, 0], [0.32, 0], [0.32, (topY - groundTop) * 0.42], [0, (topY - groundTop) * 0.42]],
            [174, 166, 150], nRoad(fm, side), 0.9);
        }
      }
      // wall lantern
      if (rng() < 0.42) {
        const ls = s0 + (s1 - s0) * 0.2;
        const fl2 = frame(ls), ll = latAt(ls) - side * 0.24, ly = groundTop + 1.35;
        addQuad(M.iron.id, ls,
          [pAbs(ls - 0.02, latAt(ls) - side * 0.02, ly + 0.33), pAbs(ls - 0.02, ll, ly + 0.33), pAbs(ls + 0.02, ll, ly + 0.33), pAbs(ls + 0.02, latAt(ls) - side * 0.02, ly + 0.33)],
          [[0, 0], [0.25, 0], [0.25, 0.04], [0, 0.04]], [58, 60, 64], [0, 1, 0], 0.85);
        addQuad(M.banner.id, ls,
          [pAbs(ls - 0.09, ll, ly + 0.06), pAbs(ls + 0.09, ll, ly + 0.06), pAbs(ls + 0.09, ll, ly + 0.32), pAbs(ls - 0.09, ll, ly + 0.32)],
          [[0, 0], [0.18, 0], [0.18, 0.26], [0, 0.26]], moodColor([232, 190, 96], [255, 206, 116]), nBack(fl2), 0.98);
      }

      // end walls with party-wall facade detail
      for (const se of [s0 + 0.008, s1 - 0.008]) {
        const fe = frame(se);
        const le = latAt(se);
        const e0 = pAbs(se, le, baseY), e1 = pAbs(se, le + side * depth, baseY);
        const fw = [side * Math.sin(fe.h), 0, -side * Math.cos(fe.h)];
        addQuad(M.plaster.id, se,
          [e0, e1, pAbs(se, le + side * depth, topY), pAbs(se, le, topY)],
          [[0, 0], [depth * 0.24, 0], [depth * 0.24, (topY - baseY) * 0.24], [0, (topY - baseY) * 0.24]],
          wallTint.map(function (c) { return Math.round(c * 0.86); }), fw, 0.86);
        if (depth >= 2.1) {
          const upSide = se < (s0 + s1) * 0.5;
          const so = upSide ? se - 0.03 : se + 0.03;
          const bandTint = groundTint.map(function (c) { return Math.round(c * 0.82); });
          const eLatA = le + side * 0.05, eLatB = le + side * Math.min(depth - 0.2, depth * 0.72);
          addQuad(M.stone.id, se,
            [pAbs(so, eLatA, groundTop - 0.05), pAbs(so, eLatB, groundTop - 0.05), pAbs(so, eLatB, groundTop + 0.16), pAbs(so, eLatA, groundTop + 0.16)],
            [[0, 0], [1.2, 0], [1.2, 0.08], [0, 0.08]], bandTint, fw, 0.9);
          addQuad(wallMat.id, se,
            [pAbs(so, eLatA, topY - 0.28), pAbs(so, eLatB, topY - 0.28), pAbs(so, eLatB, topY), pAbs(so, eLatA, topY)],
            [[0, 0], [1.2, 0], [1.2, 0.1], [0, 0.1]], wallTint.map(function (c) { return Math.round(c * 0.7); }), fw, 0.9);
          const wC = le + side * Math.min(depth * 0.44, 1.9);
          const wW = Math.min(0.82, depth * 0.28), wH = 1.35;
          const colsE = depth >= 4.6 ? [-0.7, 0.7] : [0];
          for (const dc of colsE) {
            const cLat = wC + side * dc * 0.6;
            for (let fl = 1; fl <= Math.min(2, floors); fl++) {
              const yBot = groundTop + (fl - 0.5) * floorH, yTop = yBot + wH;
              const a = pAbs(so, cLat - wW / 2, yBot), b = pAbs(so, cLat + wW / 2, yBot);
              addQuad(M.glass.id, se,
                [[a[0], yBot, a[2]], [b[0], yBot, b[2]], [b[0], yTop, b[2]], [a[0], yTop, a[2]]],
                [[0, 0], [0.3, 0], [0.3, 0.4], [0, 0.4]], glassTint, fw, 0.76);
              const so2 = so + (upSide ? -0.015 : 0.015);
              const sa = pAbs(so2, cLat - wW / 2 - 0.09, yBot - 0.08);
              const sb2 = pAbs(so2, cLat + wW / 2 + 0.09, yBot - 0.08);
              addQuad(M.plaster.id, se,
                [[sa[0], yBot - 0.08, sa[2]], [sb2[0], yBot - 0.08, sb2[2]], [sb2[0], yBot, sb2[2]], [sa[0], yBot, sa[2]]],
                [[0, 0], [0.4, 0], [0.4, 0.05], [0, 0.05]], [182, 174, 158], fw, 0.9);
              for (const sd of [-1, 1]) {
                const cx = cLat + sd * (wW / 2 + 0.16);
                const ca = pAbs(so, cx - 0.13, yBot), cb = pAbs(so, cx + 0.13, yBot);
                addQuad(M.wood.id, se,
                  [[ca[0], yBot, ca[2]], [cb[0], yBot, cb[2]], [cb[0], yTop, cb[2]], [ca[0], yTop, ca[2]]],
                  [[0, 0], [0.1, 0], [0.1, 0.8], [0, 0.8]], shutterTint, fw, 0.82);
              }
            }
          }
        }
      }

      // windows, shutters, balconies
      const bays = Math.max(1, Math.floor((s1 - s0) / 2.25));
      const bayW = (s1 - s0) / bays;
      const winW = Math.min(1.05, bayW * 0.44);
      const winH = 1.45;
      let balconies = 0;
      const frameTint = [186, 178, 162];
      for (let by = 0; by < bays; by++) {
        const bs = s0 + bayW * (by + 0.5);
        const fb = frame(bs);
        const lb = latAt(bs);
        const wnrm = nRoad(fb, side);
        for (let fl = 0; fl < floors; fl++) {
          const floorBase = groundTop + fl * floorH;
          const yBot = floorBase + 0.92;
          let yTop = yBot + winH;
          let wBot = yBot;
          const hasBalcony = fl >= 1 && balconies < 3 && rng() < 0.3;
          if (hasBalcony) {
            wBot = floorBase + 0.18;
            yTop = wBot + 1.95;
            balconies++;
            const slabL = latAt(bs) - side * 0.42;
            const sa = pAbs(bs - winW / 2 - 0.24, slabL, wBot - 0.12), sb2 = pAbs(bs + winW / 2 + 0.24, slabL, wBot - 0.12);
            addQuad(M.stone.id, bs,
              [[sa[0], wBot - 0.12, sa[2]], [sb2[0], wBot - 0.12, sb2[2]], [sb2[0], wBot, sb2[2]], [sa[0], wBot, sa[2]]],
              [[0, 0], [0.6, 0], [0.6, 0.08], [0, 0.08]], [178, 172, 158], wnrm, 0.92);
            const railL = pAbs(bs - winW / 2 - 0.22, slabL + side * 0.02, 0);
            for (let rb = 0; rb < 3; rb++) {
              const h0 = wBot + (rb === 0 ? 0.04 : rb === 1 ? 0.46 : 0.86), h1 = h0 + 0.07;
              addQuad(M.iron.id, bs,
                [pAbs(bs - winW / 2 - 0.22, slabL + side * 0.02, h0), pAbs(bs + winW / 2 + 0.22, slabL + side * 0.02, h0),
                 pAbs(bs + winW / 2 + 0.22, slabL + side * 0.02, h1), pAbs(bs - winW / 2 - 0.22, slabL + side * 0.02, h1)],
                [[0, 0], [0.8, 0], [0.8, 0.05], [0, 0.05]], [54, 56, 60], wnrm, 0.82);
            }
            if (rng() < 0.55) {
              const cFl = rng() < 0.5 ? [70, 104, 62] : [178, 78, 118];
              addQuad(M.banner.id, bs,
                [pAbs(bs - winW / 2 - 0.16, slabL - side * 0.02, wBot + 0.74), pAbs(bs + winW / 2 + 0.16, slabL - side * 0.02, wBot + 0.74),
                 pAbs(bs + winW / 2 + 0.16, slabL - side * 0.02, wBot + 0.98), pAbs(bs - winW / 2 - 0.16, slabL - side * 0.02, wBot + 0.98)],
                [[0, 0], [0.8, 0], [0.8, 0.2], [0, 0.2]], cFl, wnrm, 0.94);
              if (decoRng() < 0.45) {
                const tLat = slabL - side * 0.025;
                const t0 = bs + (decoRng() - 0.5) * winW * 0.5;
                addQuad(M.banner.id, bs,
                  [pAbs(t0 - 0.14, tLat, wBot + 0.74), pAbs(t0 + 0.14, tLat, wBot + 0.74),
                   pAbs(t0 + 0.09, tLat, wBot + 0.3), pAbs(t0 - 0.09, tLat, wBot + 0.3)],
                  [[0, 0], [0.28, 0], [0.18, 0.45], [0, 0.45]], [62, 98, 58], wnrm, 0.95);
              }
            }
          }
          const lw = lb - side * 0.03;
          const a = pAbs(bs - winW / 2, lw, wBot), b = pAbs(bs + winW / 2, lw, wBot);
          let dayLit = false;
          let lit = false;
          if (!hasBalcony) {
            const litDraw = decoRng();
            dayLit = litDraw < 0.18;
            lit = golden ? goldenHash(bs, side, by * 31 + fl) < 0.38 : dayLit;
          }
          let paneTint = glassTint;
          if (lit) {
            if (dayLit) {
              const tr = decoRng(), tg = decoRng(), tb = decoRng();
              paneTint = golden
                ? [232 + Math.round(tr * 20), 178 + Math.round(tg * 26), 102 + Math.round(tb * 24)]
                : [196 + Math.round(tr * 26), 156 + Math.round(tg * 22), 94 + Math.round(tb * 20)];
            } else {
              const gr = goldenHash(bs, side, by * 31 + fl, 1);
              const gg = goldenHash(bs, side, by * 31 + fl, 2);
              const gb = goldenHash(bs, side, by * 31 + fl, 3);
              paneTint = [232 + Math.round(gr * 20), 178 + Math.round(gg * 26), 102 + Math.round(gb * 24)];
            }
          } else if (dayLit) {
            decoRng(); decoRng(); decoRng();
          }
          addQuad(M.glass.id, bs,
            [[a[0], wBot, a[2]], [b[0], wBot, b[2]], [b[0], yTop, b[2]], [a[0], yTop, a[2]]],
            [[0, 0], [winW * 0.35, 0], [winW * 0.35, (yTop - wBot) * 0.35], [0, (yTop - wBot) * 0.35]],
            paneTint, wnrm, 0.72);
          if (!hasBalcony && decoRng() < 0.12) {
            const cl0 = bs - winW / 2 + 0.04, cl1 = bs - winW / 2 + winW * 0.32;
            addQuad(M.banner.id, bs,
              [pAbs(cl0, lw - side * 0.015, wBot + 0.04), pAbs(cl1, lw - side * 0.015, wBot + 0.04),
               pAbs(cl1, lw - side * 0.015, yTop - 0.04), pAbs(cl0, lw - side * 0.015, yTop - 0.04)],
              [[0, 0], [0.22, 0], [0.22, 0.6], [0, 0.6]], [222, 210, 186], wnrm, 0.84, 1);
          }
          // stone window surround
          const frL = lb - side * 0.055;
          addQuad(M.stone.id, bs,
            [pAbs(bs - winW / 2 - 0.1, frL, yTop), pAbs(bs + winW / 2 + 0.1, frL, yTop),
             pAbs(bs + winW / 2 + 0.1, frL, yTop + 0.2), pAbs(bs - winW / 2 - 0.1, frL, yTop + 0.2)],
            [[0, 0], [0.6, 0], [0.6, 0.12], [0, 0.12]], frameTint, wnrm, 0.93);
          for (const sd of [-1, 1]) {
            const cx = bs + sd * (winW / 2 + 0.07);
            addQuad(M.stone.id, bs,
              [pAbs(cx - 0.065, frL, wBot - 0.04), pAbs(cx + 0.065, frL, wBot - 0.04),
               pAbs(cx + 0.065, frL, yTop + 0.02), pAbs(cx - 0.065, frL, yTop + 0.02)],
              [[0, 0], [0.13, 0], [0.13, (yTop - wBot) * 0.45], [0, (yTop - wBot) * 0.45]], frameTint, wnrm, 0.92);
          }
          if (!hasBalcony) {
            const sa = pAbs(bs - winW / 2 - 0.14, lb - side * 0.05, yBot - 0.1);
            const sb2 = pAbs(bs + winW / 2 + 0.14, lb - side * 0.05, yBot - 0.1);
            addQuad(M.stone.id, bs,
              [[sa[0], yBot - 0.1, sa[2]], [sb2[0], yBot - 0.1, sb2[2]], [sb2[0], yBot, sb2[2]], [sa[0], yBot, sa[2]]],
              [[0, 0], [0.5, 0], [0.5, 0.05], [0, 0.05]], [194, 186, 170], wnrm, 0.93);
          }
          const closed = !hasBalcony && rng() < 0.18;
          if (closed) {
            for (const sd of [-1, 1]) {
              const c0 = bs + (sd < 0 ? -winW / 2 : 0), c1 = bs + (sd < 0 ? 0 : winW / 2);
              addQuad(M.wood.id, bs,
                [pAbs(c0, lw - side * 0.02, wBot), pAbs(c1, lw - side * 0.02, wBot),
                 pAbs(c1, lw - side * 0.02, yTop), pAbs(c0, lw - side * 0.02, yTop)],
                [[0, 0], [0.2, 0], [0.2, 0.8], [0, 0.8]], shutterTint, wnrm, 0.82);
            }
          } else if (rng() < 0.86) {
            for (const sd of [-1, 1]) {
              const c = bs + sd * (winW / 2 + 0.22);
              const ca = pAbs(c - 0.16, lw - side * 0.02, wBot), cb = pAbs(c + 0.16, lw - side * 0.02, wBot);
              addQuad(M.wood.id, bs,
                [[ca[0], wBot, ca[2]], [cb[0], wBot, cb[2]], [cb[0], yTop, cb[2]], [ca[0], yTop, ca[2]]],
                [[0, 0], [0.1, 0], [0.1, 0.8], [0, 0.8]], shutterTint, wnrm, 0.82);
            }
          }
          if (!hasBalcony && decoRng() < 0.22) {
            const bLat = lw - side * 0.11;
            const b0 = bs - winW / 2 - 0.06, b1 = bs + winW / 2 + 0.06;
            const planterTint = [164 + Math.round(decoRng() * 24), 88 + Math.round(decoRng() * 18), 62];
            addQuad(M.wood.id, bs,
              [pAbs(b0, bLat, yBot - 0.12), pAbs(b1, bLat, yBot - 0.12), pAbs(b1, bLat, yBot + 0.12), pAbs(b0, bLat, yBot + 0.12)],
              [[0, 0], [0.6, 0], [0.6, 0.12], [0, 0.12]], planterTint, wnrm, 0.9, 1);
            addQuad(M.banner.id, bs,
              [pAbs(b0 + 0.03, bLat - side * 0.01, yBot + 0.12), pAbs(b1 - 0.03, bLat - side * 0.01, yBot + 0.12),
               pAbs(b1 - 0.03, bLat - side * 0.01, yBot + 0.36), pAbs(b0 + 0.03, bLat - side * 0.01, yBot + 0.36)],
              [[0, 0], [0.6, 0], [0.6, 0.16], [0, 0.16]], [66, 106, 60], wnrm, 0.98, 1);
            const flCol = [[212, 86, 116], [226, 196, 86], [208, 78, 64], [236, 224, 208]][Math.floor(decoRng() * 4) % 4];
            addQuad(M.banner.id, bs,
              [pAbs(b0 + 0.08, bLat - side * 0.015, yBot + 0.28), pAbs(b1 - 0.06, bLat - side * 0.015, yBot + 0.28),
               pAbs(b1 - 0.06, bLat - side * 0.015, yBot + 0.44), pAbs(b0 + 0.03, bLat - side * 0.015, yBot + 0.44)],
              [[0, 0], [0.55, 0], [0.55, 0.1], [0, 0.1]], flCol, wnrm, 1.02, 1);
          }
          if (!hasBalcony && fl <= 1 && decoRng() < 0.2) {
            const rLat = lw - side * 0.085;
            for (const ry of [wBot + 0.26, wBot + 0.62]) {
              addQuad(M.iron.id, bs,
                [pAbs(bs - winW / 2 - 0.04, rLat, ry), pAbs(bs + winW / 2 + 0.04, rLat, ry),
                 pAbs(bs + winW / 2 + 0.04, rLat, ry + 0.045), pAbs(bs - winW / 2 - 0.04, rLat, ry + 0.045)],
                [[0, 0], [0.7, 0], [0.7, 0.04], [0, 0.04]], [54, 56, 62], wnrm, 0.86, 1);
            }
          }
        }
        // ground floor portal / shop
        const gy = surface(bs);
        const gLat = latAt(bs) - side * 0.04;
        if (by === Math.floor(bays / 2) || (bays > 1 && by === bays - 1 && rng() < 0.35)) {
          const dw = 0.58, dh = 2.42;
          const da = pAbs(bs - dw, gLat, gy + 0.05), dd = pAbs(bs + dw, gLat, gy + 0.05);
          addQuad(M.wood.id, bs,
            [[da[0], gy + 0.05, da[2]], [dd[0], gy + 0.05, dd[2]], [dd[0], gy + 0.05 + dh, dd[2]], [da[0], gy + 0.05 + dh, da[2]]],
            [[0, 0], [0.5, 0], [0.5, 1.05], [0, 1.05]], [66 + Math.round(rng() * 20), 48, 34], wnrm, 0.68);
          const la = pAbs(bs - dw - 0.14, gLat - side * 0.02, gy + 0.05 + dh);
          const lbh = pAbs(bs + dw + 0.14, gLat - side * 0.02, gy + 0.05 + dh);
          addQuad(M.stone.id, bs,
            [[la[0], gy + dh, la[2]], [lbh[0], gy + dh, lbh[2]], [lbh[0], gy + dh + 0.22, lbh[2]], [la[0], gy + dh + 0.22, la[2]]],
            [[0, 0], [0.6, 0], [0.6, 0.1], [0, 0.1]], frameTint, wnrm, 0.9);
          for (const sd of [-1, 1]) {
            const cj = bs + sd * (dw + 0.09);
            addQuad(M.stone.id, bs,
              [pAbs(cj - 0.085, gLat - side * 0.02, gy + 0.05), pAbs(cj + 0.085, gLat - side * 0.02, gy + 0.05),
               pAbs(cj + 0.085, gLat - side * 0.02, gy + dh + 0.05), pAbs(cj - 0.085, gLat - side * 0.02, gy + dh + 0.05)],
              [[0, 0], [0.17, 0], [0.17, 1.15], [0, 1.15]], frameTint.map(function (c) { return Math.round(c * 0.92); }), wnrm, 0.89);
          }
          addQuad(M.stone.id, bs,
            [pAbs(bs - dw - 0.24, gLat - side * 0.12, gy + 0.01), pAbs(bs + dw + 0.24, gLat - side * 0.12, gy + 0.01),
             pAbs(bs + dw + 0.24, gLat - side * 0.12, gy + 0.09), pAbs(bs - dw - 0.24, gLat - side * 0.12, gy + 0.09)],
            [[0, 0], [0.8, 0], [0.8, 0.06], [0, 0.06]], [166, 160, 146], [0, 1, 0], 0.92);
          addQuad(M.stone.id, bs,
            [pAbs(bs - 0.11, gLat - side * 0.03, gy + dh + 0.24), pAbs(bs + 0.11, gLat - side * 0.03, gy + dh + 0.24),
             pAbs(bs + 0.07, gLat - side * 0.03, gy + dh + 0.42), pAbs(bs - 0.07, gLat - side * 0.03, gy + dh + 0.42)],
            [[0, 0], [0.22, 0], [0.16, 0.18], [0, 0.18]], [204, 196, 178], wnrm, 0.95);
          addQuad(M.glass.id, bs,
            [pAbs(bs + dw + 0.28, gLat - side * 0.03, gy + 1.95), pAbs(bs + dw + 0.56, gLat - side * 0.03, gy + 1.95),
             pAbs(bs + dw + 0.56, gLat - side * 0.03, gy + 2.15), pAbs(bs + dw + 0.28, gLat - side * 0.03, gy + 2.15)],
            [[0, 0], [0.28, 0], [0.28, 0.2], [0, 0.2]], [42, 74, 128], wnrm, 0.94);
          addQuad(M.banner.id, bs,
            [pAbs(bs + dw + 0.33, gLat - side * 0.043, gy + 2.0), pAbs(bs + dw + 0.51, gLat - side * 0.043, gy + 2.0),
             pAbs(bs + dw + 0.51, gLat - side * 0.043, gy + 2.1), pAbs(bs + dw + 0.33, gLat - side * 0.043, gy + 2.1)],
            [[0, 0], [0.18, 0], [0.18, 0.1], [0, 0.1]], [228, 224, 210], wnrm, 0.96);
          if (decoRng() < 0.38) {
            const archY = gy + dh + 0.03;
            const aLat = gLat - side * 0.03;
            const rLat = gLat - side * 0.055;
            const cx = bs, cy = archY;
            const rIn = 0.5, rOut = 0.66;
            const segsA = 4;
            for (let a = 0; a < segsA; a++) {
              const a0 = Math.PI * a / segsA, a1 = Math.PI * (a + 1) / segsA;
              const c0 = Math.cos(a0), s0a = Math.sin(a0), c1 = Math.cos(a1), s1a = Math.sin(a1);
              addQuad(M.glass.id, bs,
                [pAbs(cx + c0 * rIn, aLat, cy + s0a * rIn), pAbs(cx + c1 * rIn, aLat, cy + s1a * rIn),
                 pAbs(cx + c1 * rOut, aLat, cy + s1a * rOut), pAbs(cx + c0 * rOut, aLat, cy + s0a * rOut)],
                [[0, 0], [0.2, 0], [0.2, 0.12], [0, 0.12]], [44, 56, 68], wnrm, 0.78);
              addQuad(M.stone.id, bs,
                [pAbs(cx + c0 * rOut, rLat, cy + s0a * rOut), pAbs(cx + c1 * rOut, rLat, cy + s1a * rOut),
                 pAbs(cx + c1 * (rOut + 0.15), rLat, cy + s1a * (rOut + 0.15)), pAbs(cx + c0 * (rOut + 0.15), rLat, cy + s0a * (rOut + 0.15))],
                [[0, 0], [0.25, 0], [0.25, 0.12], [0, 0.12]], frameTint, wnrm, 0.93);
            }
          }
        } else {
          const sw = 0.72, sh = 1.25;
          const sa = pAbs(bs - sw, gLat, gy + 0.82), sb2 = pAbs(bs + sw, gLat, gy + 0.82);
          addQuad(M.glass.id, bs,
            [[sa[0], gy + 0.82, sa[2]], [sb2[0], gy + 0.82, sb2[2]], [sb2[0], gy + 0.82 + sh, sb2[2]], [sa[0], gy + 0.82 + sh, sa[2]]],
            [[0, 0], [0.6, 0], [0.6, 0.5], [0, 0.5]], [30, 40, 50], wnrm, 0.7);
          addQuad(M.stone.id, bs,
            [pAbs(bs - sw - 0.1, gLat - side * 0.03, gy + 0.82 + sh), pAbs(bs + sw + 0.1, gLat - side * 0.03, gy + 0.82 + sh),
             pAbs(bs + sw + 0.1, gLat - side * 0.03, gy + 0.82 + sh + 0.16), pAbs(bs - sw - 0.1, gLat - side * 0.03, gy + 0.82 + sh + 0.16)],
            [[0, 0], [0.7, 0], [0.7, 0.08], [0, 0.08]], frameTint, wnrm, 0.9);
          addQuad(M.stone.id, bs,
            [pAbs(bs - sw - 0.08, gLat - side * 0.04, gy + 0.72), pAbs(bs + sw + 0.08, gLat - side * 0.04, gy + 0.72),
             pAbs(bs + sw + 0.08, gLat - side * 0.04, gy + 0.82), pAbs(bs - sw - 0.08, gLat - side * 0.04, gy + 0.82)],
            [[0, 0], [0.7, 0], [0.7, 0.06], [0, 0.06]], [164, 158, 144], wnrm, 0.9);
          if (rng() < 0.62) {
            const cA = rng() < 0.5 ? [188, 58, 48] : [58, 92, 126];
            const cB = [230, 224, 208];
            for (let st = 0; st < 3; st++) {
              const x0 = bs - sw - 0.05 + (2 * sw + 0.1) * st / 3;
              const x1 = bs - sw - 0.05 + (2 * sw + 0.1) * (st + 1) / 3;
              addQuad(M.banner.id, bs,
                [pAbs(x0, gLat - side * 0.03, gy + 2.28), pAbs(x1, gLat - side * 0.03, gy + 2.28),
                 pAbs(x1, gLat - side * 0.8, gy + 1.98), pAbs(x0, gLat - side * 0.8, gy + 1.98)],
                [[0, 0], [0.3, 0], [0.3, 0.45], [0, 0.45]], st % 2 === 0 ? cA : cB, [0, 1, 0], 0.98, 1);
            }
            addQuad(M.banner.id, bs,
              [pAbs(bs - sw - 0.05, gLat - side * 0.8, gy + 1.98), pAbs(bs + sw + 0.05, gLat - side * 0.8, gy + 1.98),
               pAbs(bs + sw + 0.05, gLat - side * 0.8, gy + 1.78), pAbs(bs - sw - 0.05, gLat - side * 0.8, gy + 1.78)],
              [[0, 0], [1.6, 0], [1.6, 0.18], [0, 0.18]], cA.map(function (c) { return Math.round(c * 0.85); }), nRoad(fb, side), 0.92, 1);
          }
        }
      }

      // drainpipe
      {
        const sp = s0 + 0.14, fp = frame(sp);
        const lp = latAt(sp) - side * 0.03;
        addQuad(M.iron.id, sp,
          [pAbs(sp, lp - 0.05, groundTop - 0.05), pAbs(sp, lp + 0.05, groundTop - 0.05),
           pAbs(sp, lp + 0.05, topY - 0.2), pAbs(sp, lp - 0.05, topY - 0.2)],
          [[0, 0], [0.1, 0], [0.1, 3.2], [0, 3.2]], [56, 58, 62], nrm, 0.8);
      }
      // hanging shop sign
      if (rng() < 0.32) {
        const ss = s0 + bayW * Math.floor(bays / 2) + 0.2;
        const fsg = frame(ss);
        const lsign = latAt(ss) - side * 0.5;
        const yS = surface(ss) + 3.0;
        const p0 = pAbs(ss - 0.32, lsign, yS + 0.55), p1 = pAbs(ss + 0.32, lsign, yS + 0.55);
        const p2 = pAbs(ss + 0.32, lsign, yS), p3 = pAbs(ss - 0.32, lsign, yS);
        const cS = [[186, 52, 42], [58, 88, 126], [70, 112, 84], [224, 182, 68]][Math.floor(rng() * 4)];
        addQuad(M.banner.id, ss, [p0, p1, p2, p3], [[0, 0], [0.4, 0], [0.4, 0.35], [0, 0.35]], cS, nBack(fsg), 0.95);
      }

      // far skyline building behind the first row
      if (idxEven(s0) && widenExtra(sm) < 0.2 && apronAt(sm, side) < 0.05) {
        const farOff = 0.18 + jitter + depth + 2.3 + rng() * 2.6;
        let farOk = true;
        for (const ss of [s0 + 0.4, sm, s1 - 0.4]) {
          const p = pAbs(ss, facLat(ss, side, farOff), 0);
          if (!fitsRoute(p[0], p[2], ss, 14, 1.4)) { farOk = false; break; }
        }
        if (farOk) {
          const bLow = minY - 6;
          const bTop = maxY + 9.5 + rng() * 7;
          const bcol = FAR_PALETTE[Math.floor(rng() * FAR_PALETTE.length)];
          const p0 = pAbs(s0 - 0.5, facLat(s0, side, farOff), bLow);
          const p1 = pAbs(s1 + 0.5, facLat(s1, side, farOff), bLow);
          addQuad(M.plaster.id, sm,
            [[p0[0], bLow, p0[2]], [p1[0], bLow, p1[2]], [p1[0], bTop, p1[2]], [p0[0], bTop, p0[2]]],
            [[0, 0], [(s1 - s0) * 0.24, 0], [(s1 - s0) * 0.24, (bTop - bLow) * 0.24], [0, (bTop - bLow) * 0.24]],
            bcol, nRoad(fm, side), 1.02);
          // roof slope and ridge
          const q0 = pAbs(s0 - 0.8, facLat(s0, side, farOff - 0.12), bTop + 0.02);
          const q1 = pAbs(s1 + 0.8, facLat(s1, side, farOff - 0.12), bTop + 0.02);
          const q2 = pAbs(s1 + 0.8, facLat(s1, side, farOff + 2.4), bTop + 1.1);
          const q3 = pAbs(s0 - 0.8, facLat(s0, side, farOff + 2.4), bTop + 1.1);
          const farRoofRoll = [rng(), rng(), rng()];
          addQuad(M.roof.id, sm, [q0, q1, q2, q3],
            [[0, 0], [(s1 - s0) * 0.25, 0], [(s1 - s0) * 0.25, 0.8], [0, 0.8]],
            [152 + Math.round(farRoofRoll[0] * 34), 90 + Math.round(farRoofRoll[1] * 26), 70 + Math.round(farRoofRoll[2] * 22)], [0, 1, 0], 1.03);
          // two recessed window bands
          for (let bi = 0; bi < 2; bi++) {
            const bandY = maxY + 11.5 + bi * 3.6 + rng() * 0.8;
            if (bandY + 3.2 > bTop - 0.4) continue;
            const ba = pAbs(s0 - 0.35, facLat(s0, side, farOff - 0.05), bandY);
            const bb = pAbs(s1 + 0.35, facLat(s1, side, farOff - 0.05), bandY);
            addQuad(M.glass.id, sm,
              [[ba[0], bandY, ba[2]], [bb[0], bandY, bb[2]], [bb[0], bandY + 3.1, bb[2]], [ba[0], bandY + 3.1, ba[2]]],
              [[0, 0], [1.2, 0], [1.2, 0.55], [0, 0.55]], bcol.map(function (c) { return Math.max(12, Math.round(c * 0.26)); }), nRoad(fm, side), 0.86);
          }
        }
      }

      // extra distant roofscape rows for a fuller city horizon
      {
        const frng = makeRng(((side > 0 ? 0x7a11 : 0x3c29) ^ Math.round(sm * 4049) ^ 0x51f15e) >>> 0);
        if (frng() < 0.68 && apronAt(sm, side) < 0.08 && (widenExtra(sm) < 0.28 || (side < 0 && sm >= 154 && sm <= 226))) {
          const farOffA = 0.18 + jitter + depth + 2.2 + frng() * 2.2;
          const farOkA = [s0 + 0.35, sm, s1 - 0.35].every(function (ss) {
            const p = pAbs(ss, facLat(ss, side, farOffA), 0);
            return fitsRoute(p[0], p[2], ss, 24, 1.5);
          });
          if (farOkA) {
            const bLow = minY - 6;
            const bTop = maxY + 11.5 + frng() * 8.5;
            const bcol = FAR_PALETTE[Math.floor(frng() * FAR_PALETTE.length)];
            const p0 = pAbs(s0 - 0.45, facLat(s0, side, farOffA), bLow);
            const p1 = pAbs(s1 + 0.45, facLat(s1, side, farOffA), bLow);
            const fn = nRoad(fm, side);
            addQuad(M.plaster.id, sm,
              [[p0[0], bLow, p0[2]], [p1[0], bLow, p1[2]], [p1[0], bTop, p1[2]], [p0[0], bTop, p0[2]]],
              [[0, 0], [(s1 - s0) * 0.24, 0], [(s1 - s0) * 0.24, (bTop - bLow) * 0.24], [0, (bTop - bLow) * 0.24]],
              bcol, fn, 1.03);
            const roofCol = ROOF_PALETTE[Math.floor(frng() * ROOF_PALETTE.length) % ROOF_PALETTE.length];
            const r0 = pAbs(s0 - 0.7, facLat(s0, side, farOffA - 0.1), bTop + 0.02);
            const r1 = pAbs(s1 + 0.7, facLat(s1, side, farOffA - 0.1), bTop + 0.02);
            const r2 = pAbs(s1 + 0.7, facLat(s1, side, farOffA + 2.3), bTop + 1.0);
            const r3 = pAbs(s0 - 0.7, facLat(s0, side, farOffA + 2.3), bTop + 1.0);
            addQuad(M.roof.id, sm, [r0, r1, r2, r3],
              [[0, 0], [(s1 - s0) * 0.25, 0], [(s1 - s0) * 0.25, 0.75], [0, 0.75]],
              roofCol, [0, 1, 0], 1.04);
            const bandY = maxY + 12.2 + frng() * 2.2;
            if (bandY + 2.8 < bTop - 0.4) {
              const ba = pAbs(s0 - 0.3, facLat(s0, side, farOffA - 0.04), bandY);
              const bb = pAbs(s1 + 0.3, facLat(s1, side, farOffA - 0.04), bandY);
              addQuad(M.glass.id, sm,
                [[ba[0], bandY, ba[2]], [bb[0], bandY, bb[2]], [bb[0], bandY + 2.6, bb[2]], [ba[0], bandY + 2.6, ba[2]]],
                [[0, 0], [1.1, 0], [1.1, 0.5], [0, 0.5]], bcol.map(function (c) { return Math.max(12, Math.round(c * 0.28)); }), fn, 0.86);
            }
          }
        }
      }

      s = clamped ? limit + 0.02 : s1;
    }
  }

  function idxEven(s) {
    return Math.floor((s + 8) / 8) % 2 === 0;
  }

  // -------------------------------------------------------------- foliage
  buildFoliage();
  for (const tree of []) {
    const kind = tree[0], tx = tree[1], ty = tree[2], tz = tree[3], yaw = tree[4], sc = tree[5], ts = tree[6];
    const cell = TREE_CELLS[Math.max(0, Math.min(TREE_CELLS.length - 1, kind))];
    const u0 = (cell % 4) * 0.25, v0 = Math.floor(cell / 4) * 0.5;
    const h = 5.4 * sc, w = h * 0.95;
    const baseY = ty - 0.08 * h;
    for (let k = 0; k < 2; k++) {
      const a = yaw + k * Math.PI * 0.5;
      const dx = Math.cos(a), dz = Math.sin(a);
      const px = dz, pz = -dx;
      const x0 = tx - dx * w * 0.5, z0 = tz - dz * w * 0.5;
      const x1 = tx + dx * w * 0.5, z1 = tz + dz * w * 0.5;
      addQuad(12, ts,
        [[x0, baseY, z0], [x1, baseY, z1], [x1, baseY + h, z1], [x0, baseY + h, z0]],
        [[u0, v0 + 0.5], [u0 + 0.25, v0 + 0.5], [u0 + 0.25, v0], [u0, v0]],
        [236, 244, 224], [px, 0, pz], 0.8);
    }
  }

  // --------------------------------------------------------------- finalize
  function subv(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function crossv(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dotv(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function normv(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  const sky = [88, 96, 110], ground = [52, 50, 47];
  let nanCount = 0, degenCount = 0;
  function encodeFaces(list) {
    list = list.filter(function (face) {
      if (!face || !face.pts || face.pts.length < 3) return false;
      const cr = crossv(subv(face.pts[1], face.pts[0]), subv(face.pts[2], face.pts[0]));
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-6) return true;
      for (const p of face.pts) if (!isFinite(p[0] + p[1] + p[2])) return true;
      return false;
    });
    list.sort(function (a, b) { return a.b - b.b || a.m - b.m; });
    const count = list.length;
    const buf = new ArrayBuffer(count * 88 + count * 12);
    const dv = new DataView(buf);
    const u8 = new Uint8Array(buf);
    const bounceBase = count * 88;
    for (let q = 0; q < count; q++) {
      const face = list[q];
      let pts = face.pts, uvs = face.uvs;
      let cr = crossv(subv(pts[1], pts[0]), subv(pts[2], pts[0]));
      const mag = Math.hypot(cr[0], cr[1], cr[2]);
      if (!(mag > 1e-6)) degenCount++;
      let n = normv(cr);
      for (let v = 0; v < pts.length; v++) {
        if (!isFinite(pts[v][0] + pts[v][1] + pts[v][2])) { nanCount++; break; }
      }
      if (face.nrm) {
        const t = face.nrm;
        if (dotv(n, t) < 0) {
          pts = pts.slice().reverse();
          uvs = uvs.slice().reverse();
          n = [-n[0], -n[1], -n[2]];
        }
      }
      if (!isFinite(n[0]) || Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) < 0.001) n = [0, 1, 0];
      const o = q * 88;
      const vcount = face.quad ? 4 : 3;
      for (let v = 0; v < 4; v++) {
        const idx = v < vcount ? v : vcount - 1;
        const p = pts[idx];
        dv.setFloat32(o + v * 12, p[0], true);
        dv.setFloat32(o + v * 12 + 4, -p[2], true);
        dv.setFloat32(o + v * 12 + 8, p[1], true);
        const uv = uvs[idx] || [0, 0];
        dv.setFloat32(o + 48 + v * 8, uv[0], true);
        dv.setFloat32(o + 48 + v * 8 + 4, uv[1], true);
      }
      u8[o + 80] = Math.max(0, Math.min(255, Math.round(face.tint[0])));
      u8[o + 81] = Math.max(0, Math.min(255, Math.round(face.tint[1])));
      u8[o + 82] = Math.max(0, Math.min(255, Math.round(face.tint[2])));
      u8[o + 83] = face.m;
      dv.setUint16(o + 84, face.b, true);
      dv.setUint16(o + 86, face.quad ? 4 : 3, true);

      const tB = Math.max(0, Math.min(1, (n[1] + 1) * 0.5));
      const sh = Math.min(1.12, face.amb * face.open + 0.12);
      const bc = [
        Math.max(0, Math.min(255, Math.round((ground[0] + (sky[0] - ground[0]) * tB) * sh))),
        Math.max(0, Math.min(255, Math.round((ground[1] + (sky[1] - ground[1]) * tB) * sh))),
        Math.max(0, Math.min(255, Math.round((ground[2] + (sky[2] - ground[2]) * tB) * sh)))
      ];
      const bo = bounceBase + q * 12;
      for (let v = 0; v < 4; v++) {
        u8[bo + v * 3] = bc[0];
        u8[bo + v * 3 + 1] = bc[1];
        u8[bo + v * 3 + 2] = bc[2];
      }
    }
    return buf;
  }

  const groupMap = new Map();
  for (const face of faces) {
    if (!face.g) continue;
    let arr = groupMap.get(face.g);
    if (!arr) { arr = []; groupMap.set(face.g, arr); }
    arr.push(face);
  }
  const mainFaces = faces.filter(function (f) { return !f.g; });
  const buffer = encodeFaces(mainFaces);
  const festival = [];
  let festivalFaces = 0, festivalBytes = 0;
  for (const [id, meta] of festivalMeta) {
    const list = groupMap.get(id);
    if (!list || !list.length) continue;
    const buf = encodeFaces(list);
    festivalFaces += list.length;
    festivalBytes += buf.byteLength;
    const g = {
      id: id,
      parent: meta.parent || null,
      pivot: meta.pivot,
      mode: meta.mode,
      triggerS: meta.triggerS === undefined ? null : meta.triggerS,
      phase: meta.phase === undefined ? 0 : meta.phase,
      faces: list.length,
      buffer: buf,
      kind: meta.kind || 'festival'
    };
    if (meta.loop !== undefined) g.loop = meta.loop;
    if (meta.path !== undefined) g.path = meta.path;
    if (meta.flutter !== undefined) g.flutter = meta.flutter;
    festival.push(g);
  }
  const festivalGroupList = festival.filter(function (g) { return g.kind !== 'life'; });
  const lifeGroups = festival.filter(function (g) { return g.kind === 'life'; });
  let lifeMotionValid = 0, lifeMotionInvalid = 0;
  const lifeInvalidIds = [];
  for (const g of lifeGroups) {
    let ok = false;
    if (g.mode === 'loop') {
      const lp = g.loop;
      ok = !!lp && ['turn', 'heave', 'sway', 'roll', 'pitch', 'freq', 'pulse'].every(function (k) {
        return typeof lp[k] === 'number' && isFinite(lp[k]);
      });
    } else if (g.mode === 'path') {
      const p = g.path;
      ok = !!p && Array.isArray(p.pts) && p.pts.length >= 2 &&
        p.pts.every(function (pt) {
          return Array.isArray(pt) && pt.length === 3 && pt.every(function (v) { return typeof v === 'number' && isFinite(v); });
        }) &&
        typeof p.speed === 'number' && isFinite(p.speed) && p.speed > 0 &&
        typeof p.pingPong === 'boolean' && typeof p.align === 'boolean' &&
        (p.yaw0 === undefined || (typeof p.yaw0 === 'number' && isFinite(p.yaw0)));
    } else if (g.mode === 'flutter') {
      const f = g.flutter;
      ok = !!f && Array.isArray(f.axis) && f.axis.length === 3 &&
        f.axis.every(function (v) { return typeof v === 'number' && isFinite(v); }) &&
        Math.hypot(f.axis[0], f.axis[1], f.axis[2]) > 0.001 &&
        ['amp', 'speed', 'twist'].every(function (k) { return typeof f[k] === 'number' && isFinite(f[k]); });
    }
    if (ok) lifeMotionValid++; else { lifeMotionInvalid++; lifeInvalidIds.push(g.id); }
  }
  const lifeLoops = lifeGroups.filter(function (g) { return g.mode === 'loop'; }).length;
  const lifePaths = lifeGroups.filter(function (g) { return g.mode === 'path'; }).length;
  const lifeFlutters = lifeGroups.filter(function (g) { return g.mode === 'flutter'; }).length;
  const lifeFaces = lifeGroups.reduce(function (a, g) { return a + g.faces; }, 0);
  const lifeBytes = lifeGroups.reduce(function (a, g) { return a + g.buffer.byteLength; }, 0);
  const lifeSea = lifeStats.seaClearance === 99 ? 0 : +lifeStats.seaClearance.toFixed(2);
  const F = mainFaces.length + festivalFaces;
  const totalBytes = buffer.byteLength + festivalBytes;

  const lightfield = buildLightfield(rows, mood);
  const lfu = new Uint8Array(lightfield);
  let lfMin = 255, lfMax = 0;
  const lfSum = [0, 0, 0];
  for (let i = 0; i < lfu.length; i += 4) {
    lfSum[0] += lfu[i]; lfSum[1] += lfu[i + 1]; lfSum[2] += lfu[i + 2];
    lfMin = Math.min(lfMin, lfu[i], lfu[i + 1], lfu[i + 2]);
    lfMax = Math.max(lfMax, lfu[i], lfu[i + 1], lfu[i + 2]);
  }
  const lfCnt = lfu.length / 4;
  let maxCurv = 0;
  for (let i = 1; i < n; i++) {
    let dh = rows[i].h - rows[i - 1].h;
    if (dh > Math.PI) dh -= 2 * Math.PI;
    if (dh < -Math.PI) dh += 2 * Math.PI;
    maxCurv = Math.max(maxCurv, Math.abs(dh) / STEP);
  }
  const straight = function (a, b) {
    const h0 = rows[Math.max(0, Math.min(n - 1, Math.round(a * 4)))].h;
    let mx = -9, mn = 9;
    for (let s = a; s <= b; s += 0.5) {
      const r = rows[Math.max(0, Math.min(n - 1, Math.round(s * 4)))];
      mx = Math.max(mx, r.h - h0);
      mn = Math.min(mn, r.h - h0);
    }
    return +(mx - mn).toFixed(4);
  };
  const wallAt = function (s) {
    const i = Math.max(0, Math.min(n - 1, Math.round(s * 4)));
    return { arch: [+rows[i].L.toFixed(2), +rows[i].R.toFixed(2)], phys: [+rows[i].pL.toFixed(2), +rows[i].pR.toFixed(2)] };
  };
  let trussClear = 99;
  for (const ts of [(J1.lip + J1.landing) / 2, (J3.lip + J3.landing) / 2, (J2.lip + J2.landing) / 2]) {
    const ft = frame(ts);
    for (const side of [-1, 1]) {
      const edge = side < 0 ? ft.L : ft.R;
      const pe = side < 0 ? ft.pL : ft.pR;
      const out = Math.max(edge - 0.20, Math.min(edge + 0.02, pe + 0.42));
      trussClear = Math.min(trussClear, edge + 0.18 - out);
    }
  }
  const faF = frame(FINISH);
  const finishArchClear = +Math.min(
    (faF.L + 0.18) - ((faF.L - 0.28) + 0.4),
    (faF.R + 0.18) - ((faF.R - 0.28) + 0.4)
  ).toFixed(3);
  if (globalThis.NFG) globalThis.NFG.genPropRects = propRects;
  const requiredLandmarks = [
    'righiFunicular', 'righiTrestle', 'muraBastion', 'spianataBelvedere', 'spianataSightline',
    'caruggiPorticoes', 'caruggiShrines', 'caruggiMurals', 'caruggiSigns',
    'carbonaraScaffold', 'carbonaraWorks', 'vicoVault', 'wallridePanels',
    'finishStage', 'finishPergolaPodium', 'harbourBreakwater', 'harbourCranes',
    'splitGantry1', 'splitGantry2', 'splitGantry3', 'startGate', 'finishClock',
    'finishCameraTower', 'finishBoards', 'turnChevrons', 'jumpSigns', 'marshalPosts', 'extraStands'
  ];
  const landmarkItems = Array.from(landmarkMap.values())
    .sort(function (a, b) { return a.s - b.s || a.id.localeCompare(b.id); })
    .map(function (e) {
      return {
        id: e.id, s: +e.s.toFixed(2), side: e.side, kind: e.kind,
        clearance: e.clear === null ? null : +e.clear.toFixed(3),
        headroom: e.head === null ? null : +e.head.toFixed(3),
        parts: e.parts
      };
    });
  const missingLandmarks = requiredLandmarks.filter(function (id) { return !landmarkMap.has(id); });
  buildStats.anchorsMissing = missingLandmarks.length;
  let landmarkClear = 99, landmarkHead = 99;
  for (const e of landmarkMap.values()) {
    if (e.clear !== null) landmarkClear = Math.min(landmarkClear, e.clear);
    if (e.head !== null) landmarkHead = Math.min(landmarkHead, e.head);
  }
  if (landmarkClear === 99) landmarkClear = 0;
  if (landmarkHead === 99) landmarkHead = 0;
  let raceHead = 99, racePad = 99;
  for (const id of ['splitGantry1', 'splitGantry2', 'splitGantry3', 'startGate', 'finishClock']) {
    const e = landmarkMap.get(id);
    if (e && e.head !== null) raceHead = Math.min(raceHead, e.head);
  }
  for (const id of ['finishCameraTower', 'marshalPosts', 'extraStands']) {
    const e = landmarkMap.get(id);
    if (e && e.clear !== null) racePad = Math.min(racePad, e.clear);
  }
  if (raceHead === 99) raceHead = 0;
  if (racePad === 99) racePad = 0;
  let wallrideDelta = 0;
  for (const b of COURSE.bends) {
    if (b[0] === COURSE.wallride[0] && b[1] === COURSE.wallride[1]) wallrideDelta = b[2];
  }
  const wallrideAngleDeg = +(wallrideDelta * 180 / Math.PI).toFixed(1);
  let jumpsOrdered = true, jumpsRoll = 0;
  for (const j of COURSE.jumps) {
    if (!(j.start < j.lip && j.lip < j.landing && j.landing < j.end && j.deck > 0)) jumpsOrdered = false;
    if (j.roll === true) jumpsRoll++;
  }
  let assistSorted = true, assistMissing = 0;
  for (let i = 0; i < COURSE.assistBrakes.length; i++) {
    const a = COURSE.assistBrakes[i];
    if (a[0] > a[2] || a[1] < 8 || a[1] > 14 || (i > 0 && a[2] <= COURSE.assistBrakes[i - 1][2])) assistSorted = false;
  }
  for (const b of COURSE.bends) {
    const mid = (b[0] + b[1]) * 0.5;
    let hit = false;
    for (const a of COURSE.assistBrakes) if (mid >= a[0] && mid <= a[2]) { hit = true; break; }
    if (!hit) assistMissing++;
  }
  for (const j of COURSE.jumps) {
    let hit = false;
    for (const a of COURSE.assistBrakes) if (a[0] <= j.start + 0.01 && a[2] >= j.lip - 0.01) { hit = true; break; }
    if (!hit) assistMissing++;
  }
  const report = {
    faceCount: F,
    geometry: {
      buildings: geoStats.buildings,
      solidBuildings: geoStats.solidBuildings,
      windows: geoStats.windows,
      roofTypes: geoStats.roofTypes.slice(),
      groundSeals: geoStats.groundSeals,
      propErrors: geoStats.propErrors,
      modelKinds: Object.keys(geoStats.models).length,
      modelCounts: geoStats.models
    },
    mood: mood,
    bytes: totalBytes,
    nan: nanCount,
    degenerate: degenCount,
    maxCurvature: +maxCurv.toFixed(4),
    straights: {
      jump1: straight(J1.start, J1.end - 0.5), kicker: straight(J3.start, J3.end - 0.5), jump2: straight(J2.start, J2.end - 0.5),
      finish: straight(FJ.start, FJ.end), finishLine: straight(FINISH + 1, 470)
    },
    walls: {
      lipR: wallAt(JR.lip), landingR: wallAt(JR.landing),
      lip1: wallAt(J1.lip), landing1: wallAt(J1.landing),
      lip3: wallAt(J3.lip), landing3: wallAt(J3.landing),
      lip2: wallAt(J2.lip), landing2: wallAt(J2.landing),
      finishA: wallAt(FJ.start), finishB: wallAt(FJ.openB), finishC: wallAt(FJ.end)
    },
    lightfield: {
      bytes: lightfield.byteLength, stations: lightfield.byteLength / 144,
      mean: lfSum.map(function (v) { return Math.round(v / lfCnt); }),
      min: lfMin, max: lfMax
    },
    crowd: {
      slots: crowdSlots(route, walls, archWalls || walls, propRects).length,
      props: propRects.length
    },
    spectacles: {
      count: specStats.count,
      clearance: +specStats.clearance.toFixed(2)
    },
    festival: {
      groups: festivalGroupList.length,
      faces: festivalFaces - lifeFaces,
      bytes: festivalBytes - lifeBytes,
      bursts: festival.filter(function (g) { return g.mode === 'burst'; }).length
    },
    life: {
      groups: lifeGroups.length,
      loop: lifeLoops,
      path: lifePaths,
      flutter: lifeFlutters,
      faces: lifeFaces,
      bytes: lifeBytes,
      motionValid: lifeMotionValid,
      motionInvalid: lifeMotionInvalid,
      invalidIds: lifeInvalidIds,
      seaClearance: lifeSea
    },
    landmarks: {
      count: landmarkItems.length,
      required: requiredLandmarks.length,
      missing: missingLandmarks.length,
      missingIds: missingLandmarks,
      clearance: +landmarkClear.toFixed(3),
      headroom: +landmarkHead.toFixed(3),
      items: landmarkItems
    },
    race: {
      splitGantries: raceStats.splitGantries,
      splitNames: raceStats.splitNames.slice(),
      startGate: landmarkMap.has('startGate') ? 1 : 0,
      finishClock: landmarkMap.has('finishClock') ? 1 : 0,
      finishCamera: landmarkMap.has('finishCameraTower') ? 1 : 0,
      finishBoards: raceStats.finishBoards,
      turnChevrons: raceStats.turnChevrons,
      jumpSigns: raceStats.jumpSigns,
      marshalPosts: raceStats.marshalPosts,
      extraStands: raceStats.extraStands,
      headroom: +raceHead.toFixed(3),
      padClearance: +racePad.toFixed(3)
    },
    flow: {
      wallrideAngleDeg: wallrideAngleDeg,
      jumpsOrdered: jumpsOrdered,
      jumpsRoll: jumpsRoll,
      assistCues: COURSE.assistBrakes.length,
      assistSorted: assistSorted,
      assistMissing: assistMissing,
      assistOk: assistSorted && assistMissing === 0
    },
    checks: {
      finishArchClear: finishArchClear,
      trussClear: +trussClear.toFixed(3),
      anchorsMissing: buildStats.anchorsMissing,
      landmarkMissing: missingLandmarks.length,
      landmarkClearance: +landmarkClear.toFixed(3),
      landmarkHeadroom: +landmarkHead.toFixed(3),
      raceHeadroom: +raceHead.toFixed(3),
      racePadClearance: +racePad.toFixed(3),
      splitGantries: raceStats.splitGantries,
      turnChevrons: raceStats.turnChevrons,
      jumpSigns: raceStats.jumpSigns,
      marshalPosts: raceStats.marshalPosts,
      extraStands: raceStats.extraStands,
      masts: buildStats.masts,
      facadeGaps: buildStats.facadeGaps,
      handrailOffset: 0.06,
      barrierOffset: 0.07,
      hoardingOffset: 0.06,
      spectacleClearance: +specStats.clearance.toFixed(2),
      festivalGroups: festivalGroupList.length,
      lifeGroups: lifeGroups.length,
      lifeLoopGroups: lifeLoops,
      lifePathGroups: lifePaths,
      lifeFlutterGroups: lifeFlutters,
      lifeMotionInvalid: lifeMotionInvalid,
      lifeSeaClearance: lifeSea
    }
  };
  return {
    streets: buffer,
    festival: festival,
    trees: [],
    paint: [],
    lightfield: lightfield,
    faceCount: F,
    propRects: propRects,
    report: report
  };
}
