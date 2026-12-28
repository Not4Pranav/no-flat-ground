// Generated second course: Castelletto.
// Builds a new horizontal route from the existing hill profile, then a lightweight
// streets buffer in the same 88+12 byte face-record layout the engine uses.

export const CASTELLETTO = {
  id: 'castelletto',
  label: 'Castelletto',
  splits: ['Mura Nuove', 'Carbonara', 'Corso Magenta']
};

const ROWS_PER_M = 4;
const STEP = 0.25;
const BLOCK_MAX = 20;

// Smooth heading changes in metres along the course. The tuned jump/stairs
// stations (125-154, 265-298, 395-434) stay straight.
const BENDS = [
  [10, 30, 0.62], [38, 62, -0.98], [70, 90, 0.78], [98, 120, -0.9],
  [158, 182, 0.86], [190, 214, -0.76], [222, 246, -0.48], [250, 268, 0.56],
  [298, 322, 0.8], [330, 354, -0.86], [360, 384, 0.62], [388, 397, 0.28],
  [438, 468, -0.5]
];

function smoothstep(e0, e1, x) {
  if (e0 === e1) return x < e0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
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

export function buildCourse(baseRoute, baseCorridor) {
  const n = baseRoute.length;
  if (baseCorridor.length !== n) throw new Error('Corridor length mismatch');
  const route = new Array(n);
  let x = 0, z = 0;
  route[0] = [0, 0, baseRoute[0][2], 0, baseRoute[0][4], baseRoute[0][5], baseRoute[0][6]];
  for (let i = 1; i < n; i++) {
    const h = headingAt(i * STEP);
    const hm = (route[i - 1][3] + h) * 0.5;
    x += Math.sin(hm) * STEP;
    z += Math.cos(hm) * STEP;
    const b = baseRoute[i];
    route[i] = [x, z, b[2], h, b[4], b[5], b[6]];
  }
  const walls = baseCorridor.map(function (w) { return [w[0], w[1]]; });
  return { route: route, walls: walls };
}

// Material conventions for the generated faces.
const M = {
  road: { id: 14, scale: 0.1875, tint: [197, 198, 207] },
  wood: { id: 5, scale: 0.35, tint: [126, 96, 68] },
  cobble: { id: 16, scale: 0.28, tint: [150, 144, 136] },
  stone: { id: 1, scale: 0.28, tint: [166, 160, 150] },
  kerb: { id: 4, scale: 0.5, tint: [132, 127, 116] },
  blocks: { id: 4, scale: 0.45, tint: [178, 168, 150] },
  plaster: { id: 2, scale: 0.25, tint: [214, 200, 170] },
  concrete: { id: 6, scale: 0.3, tint: [188, 182, 168] },
  glass: { id: 13, scale: 0.35, tint: [40, 50, 62] },
  roof: { id: 15, scale: 0.35, tint: [150, 86, 64] },
  banner: { id: 2, scale: 0.3, tint: [226, 220, 206] }
};

const RAMP_ZONES = [[129, 150], [270, 294], [399, 423]];
const STAIR_ZONES = [[30, 58], [253, 270], [294, 350]];
const COBBLE_ZONE = [184, 253];
const START_DECK = [4.6, 10.8];
const PALETTE = [
  [226, 214, 186], [214, 196, 150], [221, 187, 141], [196, 150, 116],
  [182, 121, 98], [213, 169, 142], [193, 183, 159], [229, 221, 203],
  [204, 207, 193], [170, 164, 146], [208, 176, 137], [186, 138, 120]
];
const FAR_PALETTE = [[176, 164, 146], [168, 156, 140], [188, 176, 158], [154, 146, 132]];
const SHUTTERS = [[74, 92, 74], [92, 70, 48], [84, 92, 100], [110, 62, 48], [62, 74, 60]];
const BARRIER_ZONES = [[128, 152], [269, 296], [397, 462]];
const TREE_KINDS = [0, 1, 2];
const TREE_CELLS = [0, 1, 4];

function inZone(s, zones) {
  for (const z of zones) if (s >= z[0] && s <= z[1]) return true;
  return false;
}

export function buildGeometry(route, walls, surface) {
  const n = route.length;
  const rows = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = route[i], w = walls[i], s = i * STEP;
    rows[i] = {
      s: s,
      cx: a[0],
      cz: -a[1],
      h: a[3],
      L: w[0],
      R: w[1],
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
      R: a.R + (b.R - a.R) * t
    };
  }

  function point(s, lat, dy) {
    const f = frame(s);
    return [f.cx + Math.cos(f.h) * lat, f.y + (dy || 0), f.cz + Math.sin(f.h) * lat];
  }

  function normalAt(s, lat) {
    const f = frame(s);
    return { f: f, rx: Math.cos(f.h), rz: Math.sin(f.h), fx: Math.sin(f.h), fz: -Math.cos(f.h), lat: lat };
  }

  const faces = [];
  const trees = [];

  function blockOf(s) {
    return Math.max(0, Math.min(BLOCK_MAX, Math.floor(s / 24)));
  }

  function openAt(s) {
    const f = frame(s);
    return Math.max(0.55, Math.min(1, 0.5 + 0.5 * (f.L + f.R) / 9.5));
  }

  function addQuad(mat, s, pts, uvs, tint, nrm, amb, open, flag) {
    faces.push({
      m: mat, b: blockOf(s), pts: pts, uvs: uvs, tint: tint,
      nrm: nrm || null, amb: amb === undefined ? 1 : amb,
      open: open === undefined ? openAt(s) : open,
      quad: flag !== 3
    });
  }

  function addTri(mat, s, pts, uvs, tint, nrm, amb, open) {
    faces.push({
      m: mat, b: blockOf(s), pts: pts, uvs: uvs, tint: tint,
      nrm: nrm || null, amb: amb === undefined ? 1 : amb,
      open: open === undefined ? openAt(s) : open,
      quad: false
    });
  }

  // ------------------------------------------------------------------ road
  const lateralFrac = [-1, -0.42, 0, 0.42, 1];
  for (let i = 0; i < n - 1; i++) {
    const s0 = i * STEP, s1 = (i + 1) * STEP, sm = (s0 + s1) * 0.5;
    let m = M.road;
    if (s0 >= START_DECK[0] && s0 < START_DECK[1]) m = M.wood;
    else if (inZone(s0, RAMP_ZONES)) m = M.wood;
    else if (s0 >= COBBLE_ZONE[0] && s0 < COBBLE_ZONE[1]) m = M.cobble;
    else if (inZone(s0, STAIR_ZONES)) m = M.stone;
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
      addQuad(m.id, sm, [p0, p1, p2, p3], uvs, m.tint, [0, 1, 0], 1, 1);
    }
  }

  // ---------------------------------------------------------------- kerbs
  for (let si = 0; si < n - 4; si += 4) {
    const s0 = si * STEP, s1 = Math.min(500, s0 + 1), sm = (s0 + s1) * 0.5;
    const fa = frame(s0), fb = frame(s1);
    for (const side of [-1, 1]) {
      const wa = side < 0 ? fa.L : fa.R, wb = side < 0 ? fb.L : fb.R;
      const la = side * (wa + 0.02), lb = side * (wb + 0.02);
      const lo = side * (wa + 0.2), lp = side * (wb + 0.2);
      const nx = -side * Math.cos(sm < 1 ? fa.h : fb.h), nz = -side * Math.sin(fa.h);
      const nrm = [nx, 0, nz];
      const p0 = point(s0, la, 0), p1 = point(s1, lb, 0);
      const p2 = point(s1, lb, 0.13), p3 = point(s0, la, 0.13);
      const tint = M.kerb.tint.map(function (c) { return Math.max(60, Math.round(c * (si % 8 === 0 ? 0.92 : 1.04))); });
      addQuad(M.kerb.id, sm, [p0, p1, p2, p3], [[s0 * 0.5, 0], [s1 * 0.5, 0], [s1 * 0.5, 0.1], [s0 * 0.5, 0.1]], tint, nrm, 0.85);
      // top strip
      const q0 = point(s0, la, 0.13), q1 = point(s0, lo, 0.13), q2 = point(s1, lp, 0.13), q3 = point(s1, lb, 0.13);
      addQuad(M.kerb.id, sm, [q0, q1, q2, q3], [[s0 * 0.5, 0], [s0 * 0.5, 0.1], [s1 * 0.5, 0.1], [s1 * 0.5, 0]], tint, [0, 1, 0], 0.95);
    }
  }

  // ------------------------------------------------------------- barriers
  for (const zone of BARRIER_ZONES) {
    for (let s = zone[0]; s < zone[1]; s += 1.3) {
      const s1 = Math.min(zone[1], s + 1.3), sm = (s + s1) * 0.5;
      for (const side of [-1, 1]) {
        const fa = frame(s), fb = frame(s1);
        const la = side * ((side < 0 ? fa.L : fa.R) + 0.17);
        const lb = side * ((side < 0 ? fb.L : fb.R) + 0.17);
        const p0 = point(s, la, 0.13), p1 = point(s1, lb, 0.13);
        const p2 = point(s1, lb, 0.78), p3 = point(s, la, 0.78);
        const f = frame(sm);
        const nrm = [-side * Math.cos(f.h), 0, -side * Math.sin(f.h)];
        const shovel = Math.round((s - zone[0]) / 1.3) % 2 === 0;
        const tint = shovel ? [176, 58, 46] : [228, 224, 214];
        addQuad(M.banner.id, sm, [p0, p1, p2, p3], [[s * 0.7, 0], [s1 * 0.7, 0], [s1 * 0.7, 0.45], [s * 0.7, 0.45]], tint, nrm, 0.85);
      }
    }
  }

  // ------------------------------------------------------------- buildings
  for (const side of [-1, 1]) {
    const rng = makeRng(side > 0 ? 0x51a7 : 0x2b19);
    let s = -8;
    let idx = 0;
    while (s < 494) {
      if (s > 4 && rng() < 0.16) {
        // narrow alley gap with low wall, gate and a tree behind it
        const gap = 2.4 + rng() * 1.4;
        const s0 = s, s1 = Math.min(495, s + gap), sm = (s0 + s1) * 0.5;
        const f = frame(sm);
        const lat = side * ((side < 0 ? f.L : f.R) + 0.17);
        const nrm = [-side * Math.cos(f.h), 0, -side * Math.sin(f.h)];
        const lo = surface(s0) + 0.02, loB = surface(s1) + 0.02;
        const hi = Math.min(lo, loB) + 2.55;
        const a0 = point(s0, lat, 0), a1 = point(s1, lat, 0);
        addQuad(M.blocks.id, sm, [a0, a1, [a1[0], hi, a1[2]], [a0[0], hi, a0[2]]],
          [[s0 * 0.45, 0], [s1 * 0.45, 0], [s1 * 0.45, 1.2], [s0 * 0.45, 1.2]], [136, 130, 118], nrm, 0.8);
        // timber gate
        const gm0 = point(s0 + 0.35, lat - side * 0.03, 0.02), gm1 = point(s1 - 0.35, lat - side * 0.03, 0.02);
        const gh = Math.min(lo, loB) + 2.1;
        addQuad(M.wood.id, sm, [gm0, gm1, [gm1[0], gh, gm1[2]], [gm0[0], gh, gm0[2]]],
          [[0, 0], [gap * 0.4, 0], [gap * 0.4, 0.9], [0, 0.9]], [86, 62, 44], nrm, 0.7);
        if (rng() < 0.75) {
          const tr = point(sm, side * ((side < 0 ? f.L : f.R) + 1.9), 0);
          const kind = TREE_KINDS[Math.floor(rng() * TREE_KINDS.length)];
          trees.push([kind, +tr[0].toFixed(3), +(tr[1] - 0.15).toFixed(3), +tr[2].toFixed(3), +(rng() * 6.28).toFixed(3), +(0.95 + rng() * 0.45).toFixed(3), sm]);
        }
        s = s1;
        idx++;
        continue;
      }
      const width = 6.5 + rng() * 6.5;
      const s0 = s, s1 = Math.min(496, s0 + width);
      if (s1 - s0 < 3) break;
      const sm = (s0 + s1) * 0.5;
      const fm = frame(sm);
      const bound = side < 0 ? fm.L : fm.R;
      const jitter = rng() * 0.12;
      const edgeLat = side * (bound + 0.18 + jitter);
      const baseY = Math.min(surface(s0), surface(s1)) - 0.4;
      const floors = 3 + Math.floor(rng() * 3);
      const topY = Math.max(surface(s0), surface(s1)) + 3.4 + (floors - 1) * 2.75 + 0.55;
      const col = PALETTE[Math.floor(rng() * PALETTE.length)];
      const wallMat = rng() < 0.2 ? M.blocks : rng() < 0.24 ? M.concrete : M.plaster;
      const wallTint = wallMat === M.plaster ? col : wallMat === M.blocks
        ? [150 + Math.round(rng() * 38), 144 + Math.round(rng() * 34), 128 + Math.round(rng() * 30)]
        : [174 + Math.round(rng() * 28), 170 + Math.round(rng() * 24), 156 + Math.round(rng() * 24)];
      const glassTint = [26 + Math.round(rng() * 18), 36 + Math.round(rng() * 18), 46 + Math.round(rng() * 20)];
      const shutterTint = SHUTTERS[Math.floor(rng() * SHUTTERS.length)];
      const hasShutters = rng() < 0.7;
      const depth = 5 + rng() * 3;
      const segs = Math.max(1, Math.ceil((s1 - s0) / 2.2));
      const nrm = [-side * Math.cos(fm.h), 0, -side * Math.sin(fm.h)];
      const scale = wallMat.scale;

      for (let g = 0; g < segs; g++) {
        const sa = s0 + (s1 - s0) * g / segs;
        const sb = s0 + (s1 - s0) * (g + 1) / segs;
        const la = side * ((side < 0 ? frame(sa).L : frame(sa).R) + 0.18 + jitter);
        const lb = side * ((side < 0 ? frame(sb).L : frame(sb).R) + 0.18 + jitter);
        const p0 = point(sa, la, 0), p1 = point(sb, lb, 0);
        const q0 = [p0[0], baseY, p0[2]], q1 = [p1[0], baseY, p1[2]];
        const q2 = [p1[0], topY, p1[2]], q3 = [p0[0], topY, p0[2]];
        const u0 = (sa - s0) * scale, u1 = (sb - s0) * scale;
        addQuad(wallMat.id, ((sa + sb) * 0.5), [q0, q1, q2, q3],
          [[u0, 0], [u1, 0], [u1, (topY - baseY) * scale], [u0, (topY - baseY) * scale]], wallTint, nrm, 1);
        // cornice band
        const c0 = point(sa, la - side * 0.03, 0), c1 = point(sb, lb - side * 0.03, 0);
        const ct = wallTint.map(function (c) { return Math.round(c * 0.74); });
        addQuad(wallMat.id, ((sa + sb) * 0.5),
          [[c0[0], topY - 0.26, c0[2]], [c1[0], topY - 0.26, c1[2]], [c1[0], topY, c1[2]], [c0[0], topY, c0[2]]],
          [[u0, 0], [u1, 0], [u1, 0.1], [u0, 0.1]], ct, nrm, 0.9);
        // roof slope to the back
        const rf = point(sa, la, 0), rt = point(sb, lb, 0);
        const br = side * depth;
        const b0 = point(sa, la + br, 0), b1 = point(sb, lb + br, 0);
        addQuad(M.roof.id, ((sa + sb) * 0.5),
          [[rf[0], topY + 0.03, rf[2]], [rt[0], topY + 0.03, rt[2]], [b1[0], topY + 0.95, b1[2]], [b0[0], topY + 0.95, b0[2]]],
          [[u0, 0], [u1, 0], [u1, depth * 0.28], [u0, depth * 0.28]],
          [138 + Math.round(rng() * 24), 78 + Math.round(rng() * 16), 58 + Math.round(rng() * 12)], [0, 0.85, 0], 1.05);
      }

      // end walls (visible when neighbours differ in height)
      for (const se of [s0 + 0.01, s1 - 0.01]) {
        const fe = frame(se);
        const le = side * ((side < 0 ? fe.L : fe.R) + 0.18 + jitter);
        const e0 = point(se, le, 0), e1 = point(se, le + side * depth, 0);
        const fw = [side * Math.sin(fe.h), 0, -side * Math.cos(fe.h)];
        const ep0 = [e0[0], baseY, e0[2]], ep1 = [e1[0], baseY, e1[2]];
        const ep2 = [e1[0], topY, e1[2]], ep3 = [e0[0], topY, e0[2]];
        addQuad(wallMat.id, se, [ep0, ep1, ep2, ep3],
          [[0, 0], [depth * scale, 0], [depth * scale, (topY - baseY) * scale], [0, (topY - baseY) * scale]],
          wallTint.map(function (c) { return Math.round(c * 0.86); }), fw, 0.85);
      }

      // windows and doors
      const bays = Math.max(1, Math.floor((s1 - s0) / 2.45));
      const bayW = (s1 - s0) / bays;
      const winW = Math.min(1.0, bayW * 0.42);
      const winH = 1.35;
      for (let by = 0; by < bays; by++) {
        const bs = s0 + bayW * (by + 0.5);
        const fb = frame(bs);
        const lb = side * ((side < 0 ? fb.L : fb.R) + 0.18 + jitter);
        const wnx = -side * Math.cos(fb.h), wnz = -side * Math.sin(fb.h);
        const wnrm = [wnx, 0, wnz];
        const half = Math.max(0.01, winW * 0.5), along = half * 0.001;
        for (let fl = 0; fl < floors - 1; fl++) {
          const yTop = topY - 0.7 - fl * 2.75;
          const yBot = yTop - winH;
          if (yBot < Math.max(surface(s0), surface(s1)) + 2.2) continue;
          const lw = lb - side * 0.025;
          const a = point(bs - half, lw, 0), b = point(bs + half, lw, 0);
          addQuad(M.glass.id, bs,
            [[a[0], yBot, a[2]], [b[0], yBot, b[2]], [b[0], yTop, b[2]], [a[0], yTop, a[2]]],
            [[0, 0], [winW * 0.35, 0], [winW * 0.35, winH * 0.35], [0, winH * 0.35]], glassTint, wnrm, 0.7);
          // sill
          const sxl = lb - side * 0.055;
          const sa = point(bs - half - 0.12, sxl, 0), sb2 = point(bs + half + 0.12, sxl, 0);
          addQuad(M.plaster.id, bs,
            [[sa[0], yBot - 0.09, sa[2]], [sb2[0], yBot - 0.09, sb2[2]], [sb2[0], yBot, sb2[2]], [sa[0], yBot, sa[2]]],
            [[0, 0], [0.5, 0], [0.5, 0.05], [0, 0.05]], [204, 196, 178], wnrm, 0.9);
          if (hasShutters) {
            for (const sd of [-1, 1]) {
              const c = bs + sd * (half + 0.16);
              const ca = point(c - 0.14, lw - side * 0.02, 0), cb = point(c + 0.14, lw - side * 0.02, 0);
              addQuad(M.wood.id, bs,
                [[ca[0], yBot, ca[2]], [cb[0], yBot, cb[2]], [cb[0], yTop, cb[2]], [ca[0], yTop, ca[2]]],
                [[0, 0], [0.1, 0], [0.1, 0.8], [0, 0.8]], shutterTint, wnrm, 0.8);
            }
          }
        }
        if (by === Math.floor(bays * 0.5) || (bays > 2 && by === bays - 1 && rng() < 0.5)) {
          const db = frame(bs);
          const dl = side * ((side < 0 ? db.L : db.R) + 0.18 + jitter) - side * 0.03;
          const dy0 = surface(bs) + 0.04;
          const dh = 2.15, dw = 0.55;
          const da = point(bs - dw, dl, 0), dd = point(bs + dw, dl, 0);
          addQuad(M.wood.id, bs,
            [[da[0], dy0, da[2]], [dd[0], dy0, dd[2]], [dd[0], dy0 + dh, dd[2]], [da[0], dy0 + dh, da[2]]],
            [[0, 0], [0.45, 0], [0.45, 0.9], [0, 0.9]], [78, 56, 38], wnrm, 0.65);
        }
      }

      // far skyline building behind the first row
      if (idx % 2 === 0) {
        const sa = s0 - 1, sb = Math.min(496, s1 + 1), sbm = (sa + sb) * 0.5;
        const ff = frame(sbm);
        const fbnd = side < 0 ? ff.L : ff.R;
        const blast = side * (fbnd + depth + 2.5 + rng() * 4);
        const bLow = Math.min(surface(sa), surface(sb)) - 6;
        const bTop = Math.max(surface(sa), surface(sb)) + 11 + rng() * 9;
        const bcol = FAR_PALETTE[Math.floor(rng() * FAR_PALETTE.length)];
        const p0 = point(sa, blast, 0), p1 = point(sb, blast, 0);
        addQuad(M.plaster.id, sbm,
          [[p0[0], bLow, p0[2]], [p1[0], bLow, p1[2]], [p1[0], bTop, p1[2]], [p0[0], bTop, p0[2]]],
          [[0, 0], [(sb - sa) * 0.22, 0], [(sb - sa) * 0.22, (bTop - bLow) * 0.22], [0, (bTop - bLow) * 0.22]],
          bcol, [-side * Math.cos(ff.h), 0, -side * Math.sin(ff.h)], 1.02);
        if (rng() < 0.5) {
          const tr = point(sbm, blast + side * (2 + rng() * 2), 0);
          const kind = TREE_KINDS[Math.floor(rng() * TREE_KINDS.length)];
          trees.push([kind, +tr[0].toFixed(3), +(surface(sbm) - 1.5).toFixed(3), +tr[2].toFixed(3), +(rng() * 6.28).toFixed(3), +(1.5 + rng() * 0.9).toFixed(3), sbm]);
        }
      }

      s = s1;
      idx++;
    }
  }

  // --------------------------------------------------------- finish arch
  {
    const s = 434;
    const f = frame(s);
    const l = f.L + 0.42, r = f.R + 0.42;
    const fw = [Math.sin(f.h), 0, -Math.cos(f.h)];
    const back = [-fw[0], 0, -fw[2]];
    const y0 = f.y - 0.15, h = 4.25;
    for (const side of [-1, 1]) {
      const lat = side > 0 ? r : -l;
      const p = point(s, lat, 0);
      const w = 0.36, d = 0.36;
      const corners = [
        point(s, lat - w, y0 - f.y), point(s, lat + w, y0 - f.y),
        point(s, lat + w, y0 - f.y), point(s, lat - w, y0 - f.y)
      ];
      // pillar faces (front toward rider)
      const a = point(s, lat - w, y0 - f.y), b = point(s, lat + w, y0 - f.y);
      addQuad(M.blocks.id, s, [[a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], y0 + h, b[2]], [a[0], y0 + h, a[2]]],
        [[0, 0], [0.25, 0], [0.25, 2], [0, 2]], [190, 184, 168], back);
      const fa2 = point(s + d, lat - w, 0), fb2 = point(s + d, lat + w, 0);
      const q0 = point(s - d * 0.5, lat - w, 0), q1 = point(s - d * 0.5, lat + w, 0);
      addQuad(M.blocks.id, s, [[q0[0], y0, q0[2]], [q1[0], y0, q1[2]], [q1[0], y0 + h, q1[2]], [q0[0], y0 + h, q0[2]]],
        [[0, 0], [0.25, 0], [0.25, 2], [0, 2]], [172, 165, 148], fw);
    }
    // beam
    const bl = point(s, -l - 0.3, 0), br2 = point(s, r + 0.3, 0);
    const by0 = y0 + h - 0.85, by1 = y0 + h;
    addQuad(M.wood.id, s, [[bl[0], by0, bl[2]], [br2[0], by0, br2[2]], [br2[0], by1, br2[2]], [bl[0], by1, bl[2]]],
      [[0, 0], [2.4, 0], [2.4, 0.4], [0, 0.4]], [104, 78, 54], back);
    // checkered banner facing the approaching rider
    const cols = 10, rowsB = 2;
    for (let cx = 0; cx < cols; cx++) {
      for (let ry = 0; ry < rowsB; ry++) {
        const x0 = -1 + 2 * (cx / cols), x1 = -1 + 2 * ((cx + 1) / cols);
        const ya = by0 + 0.03 + (by1 - by0 - 0.08) * (ry / rowsB);
        const yb = by0 + 0.03 + (by1 - by0 - 0.08) * ((ry + 1) / rowsB);
        const lat0 = x0 < 0 ? x0 * l : x0 * r, lat1 = x1 < 0 ? x1 * l : x1 * r;
        const pa = point(s - 0.05, lat0, 0), pb = point(s - 0.05, lat1, 0);
        const dark = (cx + ry) % 2 === 0;
        addQuad(M.banner.id, s, [[pa[0], ya, pa[2]], [pb[0], ya, pb[2]], [pb[0], yb, pb[2]], [pa[0], yb, pa[2]]],
          [[0, 0], [0.3, 0], [0.3, 0.1], [0, 0.1]], dark ? [34, 36, 40] : [232, 230, 222], back, 1.05);
      }
    }
  }

  // -------------------------------------------------------------- foliage
  for (const tree of trees) {
    const kind = tree[0], tx = tree[1], ty = tree[2], tz = tree[3], yaw = tree[4], sc = tree[5], ts = tree[6];
    const cell = TREE_CELLS[Math.max(0, Math.min(TREE_CELLS.length - 1, kind))];
    const u0 = (cell % 4) * 0.25, v0 = Math.floor(cell / 4) * 0.5;
    const h = 5.8 * sc, w = h * 0.95;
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
  faces.sort(function (a, b) { return a.b - b.b || a.m - b.m; });
  const F = faces.length;
  const buffer = new ArrayBuffer(F * 88 + F * 12);
  const dv = new DataView(buffer);
  const u8 = new Uint8Array(buffer);
  const BOUNCE_BASE = F * 88;

  function subv(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function crossv(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dotv(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function normv(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  const sky = [66, 72, 84], ground = [40, 38, 36];
  for (let q = 0; q < F; q++) {
    const face = faces[q];
    let pts = face.pts, uvs = face.uvs;
    let n = normv(crossv(subv(pts[1], pts[0]), subv(pts[2], pts[0])));
    if (face.nrm) {
      const t = face.nrm;
      if (dotv(n, t) < 0) {
        pts = pts.slice().reverse();
        uvs = uvs.slice().reverse();
        n = [-n[0], -n[1], -n[2]];
      }
    }
    // guard against degenerate winding
    if (!isFinite(n[0]) || Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) < 0.001) n = [0, 1, 0];
    const o = q * 88;
    const count = face.quad ? 4 : 3;
    for (let v = 0; v < 4; v++) {
      const idx = v < count ? v : count - 1;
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
    const sh = face.amb * face.open;
    const bc = [
      Math.max(0, Math.min(255, Math.round((ground[0] + (sky[0] - ground[0]) * tB) * sh))),
      Math.max(0, Math.min(255, Math.round((ground[1] + (sky[1] - ground[1]) * tB) * sh))),
      Math.max(0, Math.min(255, Math.round((ground[2] + (sky[2] - ground[2]) * tB) * sh)))
    ];
    const bo = BOUNCE_BASE + q * 12;
    for (let v = 0; v < 4; v++) {
      u8[bo + v * 3] = bc[0];
      u8[bo + v * 3 + 1] = bc[1];
      u8[bo + v * 3 + 2] = bc[2];
    }
  }

  const lightfield = new Uint8Array(463 * 144).fill(128).buffer;
  return {
    streets: buffer,
    trees: [],
    paint: [],
    lightfield: lightfield,
    faceCount: F
  };
}
