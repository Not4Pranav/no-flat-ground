// Generated second course: Castelletto.
// Real urban-downhill layout: stair chutes, plaza with market stalls, wallride
// hoarding, tunnel portals, service pergola and finish straight, built from the
// existing Genova hill profile in the engine's 88+12 byte face-record layout.

export const CASTELLETTO = {
  id: 'castelletto',
  label: 'Castelletto',
  splits: ['Escaleras', 'Plaza del Faro', 'Túnel del Puerto']
};

const ROWS_PER_M = 4;
const STEP = 0.25;
const BLOCK_MAX = 20;

// Smooth heading changes in metres along the course. Curvature stays under
// Genova's tightest bend and the jump/stairs stations remain straight.
const BENDS = [
  [12, 30, -0.72], [60, 80, 1.46], [154, 174, -1.38], [190, 214, 0.94],
  [222, 244, -0.78], [352, 370, 1.05], [376, 390, -0.6], [446, 468, 0.28],
  [472, 492, -0.28]
];

const RAMP_ZONES = [[129, 150], [270, 294], [399, 423]];
const STAIR_ZONES = [[30, 58], [253, 270], [294, 350]];
const COBBLE_ZONE = [184, 253];
const START_DECK = [4.6, 10.8];
const TUNNEL_IN = [298.4, 345.6];
const PORTALS = [298.4, 345.6];
const WALLRIDE = [268, 298];
const BARRIER_ZONES = [[128, 152], [269, 296], [397, 462]];
const LINE_STATIONS = [16, 74, 100, 160, 178, 198, 216, 236, 252, 356, 386, 446, 470];
const BUNTING_STATIONS = [186, 204, 224, 244, 428, 448];
const STALLS = [[196, -1], [214, 1], [230, -1], [246, 1]];
const PLAZA_TREES = [[205, -1], [222, 1], [240, -1], [252, 1]];
const SKIPS = { '-1': [[266, 347.5]], '1': [[297, 347.5]] };

const PALETTE = [
  [226, 214, 186], [214, 196, 150], [221, 187, 141], [196, 150, 116],
  [182, 121, 98], [213, 169, 142], [193, 183, 159], [229, 221, 203],
  [204, 207, 193], [170, 164, 146], [208, 176, 137], [186, 138, 120]
];
const FAR_PALETTE = [[176, 164, 146], [168, 156, 140], [188, 176, 158], [154, 146, 132]];
const SHUTTERS = [[74, 92, 74], [92, 70, 48], [84, 92, 100], [110, 62, 48], [62, 74, 60]];
const TREE_KINDS = [0, 1, 2];
const TREE_CELLS = [0, 1, 4];

function smoothstep(e0, e1, x) {
  if (e0 === e1) return x < e0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function bump(s, a, b, c, d, peak) {
  return peak * smoothstep(a, b, s) * (1 - smoothstep(c, d, s));
}

// Widening the corridor never narrows it: each apron peaks at the stated
// half-width increase and fades smoothly back to the original corridor.
function widenExtra(s) {
  let e = 0;
  e = Math.max(e, bump(s, 180, 190, 244, 256, 6.0));
  e = Math.max(e, bump(s, 72, 80, 96, 104, 3.6));
  e = Math.max(e, bump(s, 150, 156, 176, 182, 3.6));
  e = Math.max(e, bump(s, 346, 352, 388, 394, 3.5));
  e = Math.max(e, bump(s, 424, 430, 466, 472, 6.2));
  return e;
}

function widenWidth(s, base) {
  return base + widenExtra(s);
}

function plazaEnv(s) {
  return smoothstep(184, 196, s) * (1 - smoothstep(240, 256, s));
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

function inTunnel(s) {
  return s >= TUNNEL_IN[0] && s <= TUNNEL_IN[1];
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
  const route = new Array(n);
  const walls = new Array(n);
  let x = 0, z = 0, h = 0;
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      h = headingAt(i * STEP);
      const hm = (route[i - 1][3] + h) * 0.5;
      x += Math.sin(hm) * STEP;
      z += Math.cos(hm) * STEP;
    }
    const b = baseRoute[i];
    const e = widenExtra(i * STEP);
    const w = baseCorridor[i];
    route[i] = [x, z, b[2], h, widenWidth(i * STEP, b[4]), b[5], b[6]];
    walls[i] = [w[0] + e, w[1] + e];
  }
  return { route: route, walls: walls };
}

// Material conventions for the generated faces.
const M = {
  road: { id: 14, scale: 0.1875, tint: [197, 198, 207] },
  wood: { id: 5, scale: 0.35, tint: [126, 96, 68] },
  cobble: { id: 16, scale: 0.28, tint: [150, 144, 136] },
  stone: { id: 1, scale: 0.28, tint: [166, 160, 150] },
  darkStone: { id: 1, scale: 0.28, tint: [112, 106, 96] },
  kerb: { id: 4, scale: 0.5, tint: [132, 127, 116] },
  blocks: { id: 4, scale: 0.45, tint: [178, 168, 150] },
  plaster: { id: 2, scale: 0.25, tint: [214, 200, 170] },
  concrete: { id: 6, scale: 0.3, tint: [188, 182, 168] },
  glass: { id: 13, scale: 0.35, tint: [40, 50, 62] },
  roof: { id: 15, scale: 0.35, tint: [150, 86, 64] },
  banner: { id: 2, scale: 0.3, tint: [226, 220, 206] }
};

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

  function pAbs(s, lat, yAbs) {
    const f = frame(s);
    return [f.cx + Math.cos(f.h) * lat, yAbs, f.cz + Math.sin(f.h) * lat];
  }

  function edgeLat(s, side, off) {
    const f = frame(s);
    return side * ((side < 0 ? f.L : f.R) + (off || 0));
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

  const faces = [];
  const trees = [];

  function blockOf(s) {
    return Math.max(0, Math.min(BLOCK_MAX, Math.floor(s / 24)));
  }

  function openAt(s) {
    const f = frame(s);
    return Math.max(0.55, Math.min(1, 0.5 + 0.5 * (f.L + f.R) / 9.5));
  }

  function addQuad(mat, s, pts, uvs, tint, nrm, amb, open) {
    faces.push({
      m: mat, b: blockOf(s), pts: pts, uvs: uvs, tint: tint,
      nrm: nrm || null, amb: amb === undefined ? 1 : amb,
      open: open === undefined ? openAt(s) : open,
      quad: true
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
    const tun = inTunnel(sm);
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
      addQuad(m.id, sm, [p0, p1, p2, p3], uvs, m.tint, [0, 1, 0], tun ? 0.72 : 1, tun ? 0.5 : 1);
    }
  }

  // ---------------------------------------------------------------- kerbs
  for (let si = 0; si < n - 4; si += 4) {
    const s0 = si * STEP, s1 = Math.min(500, s0 + 1), sm = (s0 + s1) * 0.5;
    if (inTunnel(sm)) continue;
    const fa = frame(s0), fb = frame(s1);
    for (const side of [-1, 1]) {
      const wa = side < 0 ? fa.L : fa.R, wb = side < 0 ? fb.L : fb.R;
      const la = side * (wa + 0.02), lb = side * (wb + 0.02);
      const lo = side * (wa + 0.2), lp = side * (wb + 0.2);
      const nx = -side * Math.cos(fa.h), nz = -side * Math.sin(fa.h);
      const nrm = [nx, 0, nz];
      const p0 = point(s0, la, 0), p1 = point(s1, lb, 0);
      const p2 = point(s1, lb, 0.13), p3 = point(s0, la, 0.13);
      const tint = M.kerb.tint.map(function (c) { return Math.max(60, Math.round(c * (si % 8 === 0 ? 0.92 : 1.04))); });
      addQuad(M.kerb.id, sm, [p0, p1, p2, p3], [[s0 * 0.5, 0], [s1 * 0.5, 0], [s1 * 0.5, 0.1], [s0 * 0.5, 0.1]], tint, nrm, 0.85);
      const q0 = point(s0, la, 0.13), q1 = point(s0, lo, 0.13), q2 = point(s1, lp, 0.13), q3 = point(s1, lb, 0.13);
      addQuad(M.kerb.id, sm, [q0, q1, q2, q3], [[s0 * 0.5, 0], [s0 * 0.5, 0.1], [s1 * 0.5, 0.1], [s1 * 0.5, 0]], tint, [0, 1, 0], 0.95);
    }
  }

  // ------------------------------------------------------------- barriers
  for (const zone of BARRIER_ZONES) {
    for (let s = zone[0]; s < zone[1]; s += 1.3) {
      const s1 = Math.min(zone[1], s + 1.3), sm = (s + s1) * 0.5;
      if (Math.abs(sm - 434) < 1.78) continue;
      for (const side of [-1, 1]) {
        const fa = frame(s), fb = frame(s1);
        const la = side * ((side < 0 ? fa.L : fa.R) + 0.17);
        const lb = side * ((side < 0 ? fb.L : fb.R) + 0.17);
        const p0 = point(s, la, 0.13), p1 = point(s1, lb, 0.13);
        const p2 = point(s1, lb, 0.78), p3 = point(s, la, 0.78);
        const f = frame(sm);
        const nrm = nRoad(f, side);
        const shovel = Math.round((s - zone[0]) / 1.3) % 2 === 0;
        const tint = shovel ? [176, 58, 46] : [228, 224, 214];
        addQuad(M.banner.id, sm, [p0, p1, p2, p3], [[s * 0.7, 0], [s1 * 0.7, 0], [s1 * 0.7, 0.45], [s * 0.7, 0.45]], tint, nrm, 0.85);
      }
    }
  }

  // -------------------------------------------------------- stair chutes
  for (const zone of STAIR_ZONES) {
    for (let s = zone[0] + 0.3; s < zone[1]; s += 0.55) {
      const f = frame(s);
      const y = f.y;
      const a = pAbs(s, -(f.L - 0.05), y - 0.26);
      const b = pAbs(s, f.R - 0.05, y - 0.26);
      const c = pAbs(s, f.R - 0.05, y + 0.02);
      const d2 = pAbs(s, -(f.L - 0.05), y + 0.02);
      const dark = inTunnel(s);
      addQuad(M.darkStone.id, s, [a, b, c, d2],
        [[0, 0], [f.L + f.R, 0], [f.L + f.R, 0.08], [0, 0.08]],
        [116, 110, 98], nBack(f), dark ? 0.5 : 0.78, dark ? 0.4 : 0.85);
    }
    for (const side of [-1, 1]) {
      let prev = null;
      for (let s = zone[0]; s <= zone[1] + 0.01; s += 2.6) {
        const ss = Math.min(zone[1], s);
        const f = frame(ss);
        const n = nRoad(f, side);
        const dark = inTunnel(ss);
        const lat = edgeLat(ss, side, 0.30);
        const a = pAbs(ss - 0.04, lat, f.y), b = pAbs(ss + 0.04, lat, f.y);
        addQuad(M.wood.id, ss,
          [[a[0], f.y, a[2]], [b[0], f.y, b[2]], [b[0], f.y + 0.98, b[2]], [a[0], f.y + 0.98, a[2]]],
          [[0, 0], [0.08, 0], [0.08, 0.9], [0, 0.9]], [72, 52, 36], n, dark ? 0.52 : 0.8, dark ? 0.42 : 0.85);
        if (prev !== null) {
          const fA = frame(prev), fB = frame(ss);
          const la = edgeLat(prev, side, 0.30), lb = edgeLat(ss, side, 0.30);
          const h0 = pAbs(prev, la, fA.y + 0.98), h1 = pAbs(ss, lb, fB.y + 0.98);
          addQuad(M.wood.id, ss,
            [[h0[0], h0[1], h0[2]], [h1[0], h1[1], h1[2]], [h1[0], h1[1] - 0.07, h1[2]], [h0[0], h0[1] - 0.07, h0[2]]],
            [[0, 0], [2, 0], [2, 0.08], [0, 0.08]], [78, 56, 38], n, dark ? 0.52 : 0.85, dark ? 0.42 : 0.9);
        }
        prev = ss;
        if (ss >= zone[1]) break;
      }
    }
  }

  // ----------------------------------------------------------- ramp boards
  for (const zone of RAMP_ZONES) {
    for (let s = zone[0]; s < zone[1]; s += 1.5) {
      const s1 = Math.min(zone[1], s + 1.5), sm = (s + s1) * 0.5;
      const fa = frame(s), fb = frame(s1), fm = frame(sm);
      for (const side of [-1, 1]) {
        const la = edgeLat(s, side, 0.06), lb = edgeLat(s1, side, 0.06);
        const p0 = pAbs(s, la, fa.y), p1 = pAbs(s1, lb, fb.y);
        const p2 = pAbs(s1, lb, fb.y + 0.46), p3 = pAbs(s, la, fa.y + 0.46);
        const k = Math.round((s - zone[0]) / 1.5);
        const tint = k % 2 === 0 ? [188, 170, 138] : [122, 88, 60];
        addQuad(M.wood.id, sm, [p0, p1, p2, p3],
          [[s * 0.6, 0], [s1 * 0.6, 0], [s1 * 0.6, 0.3], [s * 0.6, 0.3]], tint, nRoad(fm, side), 0.95);
      }
    }
  }

  // ------------------------------------------------- wallride hoarding
  {
    const side = -1;
    // taller backdrop facade behind the hoarding
    for (let s = WALLRIDE[0] - 2; s < WALLRIDE[1] + 2; s += 5) {
      const s1 = Math.min(WALLRIDE[1] + 2, s + 5), sm = (s + s1) * 0.5;
      const fa = frame(s), fb = frame(s1), fm = frame(sm);
      const la = edgeLat(s, side, 5.2), lb = edgeLat(s1, side, 5.2);
      const y0 = Math.min(fa.y, fb.y) - 1.2;
      const y1 = Math.max(fa.y, fb.y) + 11.6;
      const p0 = pAbs(s, la, y0), p1 = pAbs(s1, lb, y0), p2 = pAbs(s1, lb, y1), p3 = pAbs(s, la, y1);
      const wallTint = FAR_PALETTE[Math.max(0, Math.min(FAR_PALETTE.length - 1, Math.round(s / 5) % 4))];
      addQuad(M.plaster.id, sm, [p0, p1, p2, p3],
        [[s * 0.22, 0], [s1 * 0.22, 0], [s1 * 0.22, (y1 - y0) * 0.22], [s * 0.22, (y1 - y0) * 0.22]],
        wallTint, nRoad(fm, side), 1.02);
      // windows on the backdrop
      const nrm = nRoad(fm, side);
      for (let by = 0; by < 2; by++) {
        const bs = s + 1.25 + by * 2.5;
        if (bs > s1 - 0.6) break;
        const fbw = frame(bs);
        const lw = edgeLat(bs, side, 5.17);
        for (let fl = 0; fl < 3; fl++) {
          const yTop = fbw.y + 3.4 + fl * 2.75;
          const a = pAbs(bs - 0.42, lw, yTop - 1.35), b = pAbs(bs + 0.42, lw, yTop - 1.35);
          addQuad(M.glass.id, bs,
            [[a[0], yTop - 1.35, a[2]], [b[0], yTop - 1.35, b[2]], [b[0], yTop, b[2]], [a[0], yTop, a[2]]],
            [[0, 0], [0.3, 0], [0.3, 0.35], [0, 0.35]], [30, 40, 52], nrm, 0.72);
        }
      }
    }
    // painted hoarding panels
    const boardTints = [[214, 206, 190], [186, 58, 48], [224, 186, 68], [60, 84, 120], [228, 226, 216], [70, 112, 84]];
    let k = 0;
    for (let s = WALLRIDE[0]; s < WALLRIDE[1]; s += 3, k++) {
      const s1 = Math.min(WALLRIDE[1], s + 3), sm = (s + s1) * 0.5;
      const fa = frame(s), fb = frame(s1), fm = frame(sm);
      const la = edgeLat(s, side, 0.34), lb = edgeLat(s1, side, 0.34);
      const p0 = pAbs(s, la, fa.y + 0.12), p1 = pAbs(s1, lb, fb.y + 0.12);
      const p2 = pAbs(s1, lb, fb.y + 3.15), p3 = pAbs(s, la, fa.y + 3.15);
      const tint = boardTints[k % boardTints.length];
      addQuad(M.banner.id, sm, [p0, p1, p2, p3],
        [[0, 0], [1.4, 0], [1.4, 1.3], [0, 1.3]], tint, nRoad(fm, side), 0.95);
      // post at the joint
      const postLat = edgeLat(s, side, 0.42);
      const q0 = pAbs(s - 0.07, postLat, fa.y), q1 = pAbs(s + 0.07, postLat, fa.y);
      addQuad(M.wood.id, s,
        [[q0[0], fa.y, q0[2]], [q1[0], fa.y, q1[2]], [q1[0], fa.y + 3.42, q1[2]], [q0[0], fa.y + 3.42, q0[2]]],
        [[0, 0], [0.08, 0], [0.08, 1.6], [0, 1.6]], [70, 50, 34], nRoad(fm, side), 0.85);
      // top rail beam
      const t0 = pAbs(s, edgeLat(s, side, 0.42), fa.y + 3.15);
      const t1 = pAbs(s1, edgeLat(s1, side, 0.42), fb.y + 3.15);
      addQuad(M.wood.id, sm,
        [[t0[0], t0[1], t0[2]], [t1[0], t1[1], t1[2]], [t1[0], t1[1] + 0.28, t1[2]], [t0[0], t0[1] + 0.28, t0[2]]],
        [[0, 0], [1.3, 0], [1.3, 0.2], [0, 0.2]], [84, 60, 38], nRoad(fm, side), 0.82);
    }
  }

  // ------------------------------------------------------ tunnel interior
  {
    const T0 = TUNNEL_IN[0], T1 = TUNNEL_IN[1];
    const CEIL = 4.15;
    for (let s = T0; s < T1 - 0.001; s += 1) {
      const s1 = Math.min(T1, s + 1), sm = (s + s1) * 0.5;
      const fa = frame(s), fb = frame(s1), fm = frame(sm);
      for (const side of [-1, 1]) {
        const la = edgeLat(s, side, 0.06), lb = edgeLat(s1, side, 0.06);
        const p0 = pAbs(s, la, fa.y - 0.05), p1 = pAbs(s1, lb, fb.y - 0.05);
        const p2 = pAbs(s1, lb, fb.y + CEIL), p3 = pAbs(s, la, fa.y + CEIL);
        addQuad(M.concrete.id, sm, [p0, p1, p2, p3],
          [[s * 0.3, 0], [s1 * 0.3, 0], [s1 * 0.3, 1.4], [s * 0.3, 1.4]], [138, 134, 124], nRoad(fm, side), 0.5, 0.35);
        // lower tile skirt
        const k0 = pAbs(s, la, fa.y), k1 = pAbs(s1, lb, fb.y);
        const k2 = pAbs(s1, lb, fb.y + 0.85), k3 = pAbs(s, la, fa.y + 0.85);
        addQuad(M.darkStone.id, sm, [k0, k1, k2, k3],
          [[s * 0.4, 0], [s1 * 0.4, 0], [s1 * 0.4, 0.4], [s * 0.4, 0.4]], [96, 92, 84], nRoad(fm, side), 0.46, 0.3);
      }
      const slot = ((s - T0) % 9) >= 3.0 && ((s - T0) % 9) < 4.0;
      const yC = fm.y + CEIL;
      if (slot) {
        for (const side of [-1, 1]) {
          const la = side < 0 ? -(fm.L + 0.04) : 0.8;
          const lb = side < 0 ? -0.8 : (fm.R + 0.04);
          const p0 = pAbs(s, la, yC), p1 = pAbs(s, lb, yC);
          const p2 = pAbs(s1, lb, yC), p3 = pAbs(s1, la, yC);
          addQuad(M.concrete.id, sm, [p0, p1, p2, p3],
            [[s * 0.3, 0], [s * 0.3, 0.8], [s1 * 0.3, 0.8], [s1 * 0.3, 0]], [148, 144, 134], [0, -1, 0], 0.5, 0.35);
        }
        // skylight rim
        const r0 = pAbs(s, -0.8, yC), r1 = pAbs(s, 0.8, yC);
        addQuad(M.wood.id, sm,
          [[r0[0], yC - 0.1, r0[2]], [r1[0], yC - 0.1, r1[2]], [r1[0], yC, r1[2]], [r0[0], yC, r0[2]]],
          [[0, 0], [0.6, 0], [0.6, 0.1], [0, 0.1]], [74, 54, 36], nBack(fm), 0.8, 0.4);
      } else {
        const p0 = pAbs(s, -(fm.L + 0.04), yC), p1 = pAbs(s, fm.R + 0.04, yC);
        const p2 = pAbs(s1, fm.R + 0.04, yC), p3 = pAbs(s1, -(fm.L + 0.04), yC);
        addQuad(M.concrete.id, sm, [p0, p1, p2, p3],
          [[s * 0.3, 0], [s * 0.3, fm.L + fm.R], [s1 * 0.3, fm.L + fm.R], [s1 * 0.3, 0]], [150, 146, 136], [0, -1, 0], 0.46, 0.32);
      }
    }
    // timber cross beams under the ceiling
    for (let s = T0 + 2.2; s < T1 - 1; s += 3.8) {
      const f = frame(s);
      const yB = f.y + CEIL - 0.26;
      const a = pAbs(s, -(f.L + 0.05), yB), b = pAbs(s, f.R + 0.05, yB);
      addQuad(M.wood.id, s,
        [[a[0], yB, a[2]], [b[0], yB, b[2]], [b[0], yB + 0.22, b[2]], [a[0], yB + 0.22, a[2]]],
        [[0, 0], [2.8, 0], [2.8, 0.2], [0, 0.2]], [76, 56, 38], nBack(f), 0.55, 0.32);
    }
  }

  // -------------------------------------------------------- tunnel portals
  for (const sP of PORTALS) {
    const f = frame(sP);
    const y0 = f.y;
    const top = y0 + 9.4;
    const base = y0 - 0.9;
    const opL = -(f.L + 0.12), opR = f.R + 0.12;
    const outL = -(f.L + 2.7), outR = f.R + 2.7;
    const oh = 3.75;
    for (const dir of [-1, 1]) {
      const sOff = sP + dir * 0.03;
      const n = dir < 0 ? nBack(f) : nFwd(f);
      const q = dir < 0 ? 1 : -1;
      const tA = [226, 214, 188], tB = [186, 176, 156];
      for (const piece of [
        [outL, opL, base, top, tA, 0.92],
        [opR, outR, base, top, tA, 0.92],
        [opL, opR, y0 + oh, top, tB, 0.96]
      ]) {
        const la = q > 0 ? piece[0] : piece[1];
        const lb = q > 0 ? piece[1] : piece[0];
        const p0 = pAbs(sOff, la, piece[2]), p1 = pAbs(sOff, lb, piece[2]);
        const p2 = pAbs(sOff, lb, piece[3]), p3 = pAbs(sOff, la, piece[3]);
        addQuad(M.plaster.id, sP, [p0, p1, p2, p3],
          [[0, 0], [(piece[1] - piece[0]) * 0.22, 0], [(piece[1] - piece[0]) * 0.22, (piece[3] - piece[2]) * 0.22], [0, (piece[3] - piece[2]) * 0.22]],
          piece[4], n, piece[5]);
      }
      // cornice band
      const c0 = pAbs(sOff, q > 0 ? outL : outR, top - 0.24);
      const c1 = pAbs(sOff, q > 0 ? outR : outL, top - 0.24);
      addQuad(M.plaster.id, sP,
        [[c0[0], top - 0.24, c0[2]], [c1[0], top - 0.24, c1[2]], [c1[0], top, c1[2]], [c0[0], top, c0[2]]],
        [[0, 0], [2.1, 0], [2.1, 0.1], [0, 0.1]], [150, 138, 120], n, 0.9);
      // upper windows
      {
        const winW = 0.8, winH = 1.3;
        const midX = (opL + opR) / 2;
        for (const off of [-1.0, 1.0]) {
          for (const fl of [0, 1]) {
            const yT = top - 1.15 - fl * 2.7;
            const bs = midX + off;
            const a = pAbs(sOff, bs - winW / 2, yT - winH), b = pAbs(sOff, bs + winW / 2, yT - winH);
            addQuad(M.glass.id, sP,
              [[a[0], yT - winH, a[2]], [b[0], yT - winH, b[2]], [b[0], yT, b[2]], [a[0], yT, a[2]]],
              [[0, 0], [0.3, 0], [0.3, 0.35], [0, 0.35]], [30, 40, 52], n, 0.72);
            const sa = pAbs(sOff, bs - winW / 2 - 0.12, yT - winH - 0.09);
            const sb = pAbs(sOff, bs + winW / 2 + 0.12, yT - winH - 0.09);
            addQuad(M.plaster.id, sP,
              [[sa[0], yT - winH - 0.09, sa[2]], [sb[0], yT - winH - 0.09, sb[2]], [sb[0], yT - winH, sb[2]], [sa[0], yT - winH, sa[2]]],
              [[0, 0], [0.5, 0], [0.5, 0.05], [0, 0.05]], [204, 196, 178], n, 0.9);
            for (const sd of [-1, 1]) {
              const cx = bs + sd * (winW / 2 + 0.17);
              const ca = pAbs(sOff, cx - 0.15, yT - winH), cb = pAbs(sOff, cx + 0.15, yT - winH);
              addQuad(M.wood.id, sP,
                [[ca[0], yT - winH, ca[2]], [cb[0], yT - winH, cb[2]], [cb[0], yT, cb[2]], [ca[0], yT, ca[2]]],
                [[0, 0], [0.1, 0], [0.1, 0.8], [0, 0.8]], [82, 68, 52], n, 0.8);
            }
          }
        }
      }
      // roof slope behind the facade
      const back = sP - dir * 3.2;
      const rA = pAbs(sOff, q > 0 ? outL : outR, top + 0.02);
      const rB = pAbs(sOff, q > 0 ? outR : outL, top + 0.02);
      const rC = pAbs(back, q > 0 ? outR : outL, top + 1.25);
      const rD = pAbs(back, q > 0 ? outL : outR, top + 1.25);
      addQuad(M.roof.id, sP, [rA, rB, rC, rD],
        [[0, 0], [5, 0], [5, 1.2], [0, 1.2]], [148, 84, 62], [0, 1, 0], 1.05);
    }
    // portal inner reveal edges
    for (const side of [-1, 1]) {
      const lat = side > 0 ? opR : opL;
      const a = pAbs(sP - 0.28, lat, y0), b = pAbs(sP + 0.28, lat, y0);
      const c = pAbs(sP + 0.28, lat, y0 + oh), d2 = pAbs(sP - 0.28, lat, y0 + oh);
      addQuad(M.darkStone.id, sP, [a, b, c, d2],
        [[0, 0], [0.6, 0], [0.6, 1.2], [0, 1.2]], [92, 88, 80], nRoad(f, side), 0.55, 0.35);
    }
    const lA = pAbs(sP - 0.28, opL, y0 + oh), lB = pAbs(sP + 0.28, opL, y0 + oh);
    const lC = pAbs(sP + 0.28, opR, y0 + oh), lD = pAbs(sP - 0.28, opR, y0 + oh);
    addQuad(M.darkStone.id, sP, [lA, lB, lC, lD],
      [[0, 0], [0.6, 0], [0.6, 1.4], [0, 1.4]], [96, 92, 84], [0, -1, 0], 0.55, 0.35);
  }

  // --------------------------------------------------------- plaza market
  for (const st of STALLS) {
    const s = st[0], side = st[1];
    const f = frame(s), y = f.y;
    const bound = side < 0 ? f.L : f.R;
    const latC = side * (bound - 1.75);
    const sA = s - 1.35, sB = s + 1.35;
    const back = nBack(f);
    const cA = pAbs(sA, latC, y), cB = pAbs(sB, latC, y);
    addQuad(M.wood.id, s,
      [[cA[0], y, cA[2]], [cB[0], y, cB[2]], [cB[0], y + 0.95, cB[2]], [cA[0], y + 0.95, cA[2]]],
      [[0, 0], [1.4, 0], [1.4, 0.5], [0, 0.5]], [148, 112, 74], nRoad(f, side), 0.92);
    for (const corner of [[-1.2, -0.62], [-1.2, 0.62], [1.2, -0.62], [1.2, 0.62]]) {
      const cs = s + corner[0], lat = latC + corner[1];
      const a = pAbs(cs - 0.045, lat, y), b = pAbs(cs + 0.045, lat, y);
      addQuad(M.wood.id, s,
        [[a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + 2.35, b[2]], [a[0], y + 2.35, a[2]]],
        [[0, 0], [0.08, 0], [0.08, 1.2], [0, 1.2]], [88, 64, 42], back, 0.88);
    }
    const stripes = 6;
    const frontLat = latC - side * 0.75;
    for (let k = 0; k < stripes; k++) {
      const sa0 = sA + (sB - sA) * k / stripes;
      const sa1 = sA + (sB - sA) * (k + 1) / stripes;
      const p0 = pAbs(sa0, frontLat, y + 2.28), p1 = pAbs(sa1, frontLat, y + 2.28);
      const p2 = pAbs(sa1, latC + side * 0.72, y + 2.72), p3 = pAbs(sa0, latC + side * 0.72, y + 2.72);
      const tint = k % 2 === 0 ? [196, 56, 46] : [232, 226, 208];
      addQuad(M.banner.id, s, [p0, p1, p2, p3],
        [[0, 0], [0.3, 0], [0.3, 0.7], [0, 0.7]], tint, [0, 1, 0], 1.0);
    }
    for (let k = 0; k < 2; k++) {
      const cs = s - 0.72 + k * 1.2;
      const a = pAbs(cs - 0.25, latC - side * 0.12, y + 0.95);
      const b = pAbs(cs + 0.25, latC - side * 0.12, y + 0.95);
      const tint = k ? [196, 154, 74] : [170, 96, 62];
      addQuad(M.wood.id, s,
        [[a[0], y + 0.95, a[2]], [b[0], y + 0.95, b[2]], [b[0], y + 1.38, b[2]], [a[0], y + 1.38, a[2]]],
        [[0, 0], [0.35, 0], [0.35, 0.3], [0, 0.3]], tint, back, 0.9);
    }
  }

  // --------------------------------------------------------- plaza trees
  for (let i = 0; i < PLAZA_TREES.length; i++) {
    const s = PLAZA_TREES[i][0], side = PLAZA_TREES[i][1];
    const f = frame(s);
    const lat = edgeLat(s, side, -(1.35 + (i % 2) * 0.35));
    const p = pAbs(s, lat, f.y);
    const kind = TREE_KINDS[i % TREE_KINDS.length];
    trees.push([kind, +p[0].toFixed(3), +(f.y - 0.12).toFixed(3), +p[2].toFixed(3), +((i * 1.7) % 6.28).toFixed(3), +(1.05 + (i % 3) * 0.12).toFixed(3), s]);
  }

  // ----------------------------------------------------------- service pergola
  {
    const z0 = 399, z1 = 423;
    for (let s = z0; s <= z1 + 0.01; s += 4) {
      const ss = Math.min(z1, s);
      const f = frame(ss);
      const L = f.L + 0.34, R = f.R + 0.34;
      for (const side of [-1, 1]) {
        const lat = side > 0 ? R : -L;
        const a = pAbs(ss - 0.09, lat, f.y), b = pAbs(ss + 0.09, lat, f.y);
        addQuad(M.wood.id, ss,
          [[a[0], f.y, a[2]], [b[0], f.y, b[2]], [b[0], f.y + 4.75, b[2]], [a[0], f.y + 4.75, a[2]]],
          [[0, 0], [0.12, 0], [0.12, 2.2], [0, 2.2]], [84, 60, 40], nBack(f), 0.9);
      }
      const yB = f.y + 4.55;
      const bl = pAbs(ss, -(L + 0.25), yB), br = pAbs(ss, R + 0.25, yB);
      addQuad(M.wood.id, ss,
        [[bl[0], yB, bl[2]], [br[0], yB, br[2]], [br[0], yB + 0.28, br[2]], [bl[0], yB + 0.28, bl[2]]],
        [[0, 0], [3.4, 0], [3.4, 0.25], [0, 0.25]], [96, 70, 46], nBack(f), 0.88);
      if (ss >= z1) break;
    }
    for (let s = z0; s < z1; s += 2) {
      const s1 = Math.min(z1, s + 2), sm = (s + s1) * 0.5;
      const fa = frame(s), fb = frame(s1);
      for (const fr of [-0.42, 0, 0.42]) {
        const la = fr < 0 ? fr * (fa.L + 0.25) : fr * (fa.R + 0.25);
        const lb = fr < 0 ? fr * (fb.L + 0.25) : fr * (fb.R + 0.25);
        const p0 = pAbs(s, la - 0.07, fa.y + 4.52), p1 = pAbs(s, la + 0.07, fa.y + 4.52);
        const p2 = pAbs(s1, lb + 0.07, fb.y + 4.52), p3 = pAbs(s1, lb - 0.07, fb.y + 4.52);
        addQuad(M.wood.id, sm, [p0, p1, p2, p3],
          [[s * 0.5, 0], [s * 0.5, 0.2], [s1 * 0.5, 0.2], [s1 * 0.5, 0]], [74, 52, 34], [0, -1, 0], 0.8);
      }
    }
  }

  // --------------------------------------------------------- finish arch
  {
    const s = 434;
    const f = frame(s);
    const l = f.L + 0.42, r = f.R + 0.42;
    const fw = nFwd(f);
    const back = nBack(f);
    const y0 = f.y - 0.15, h = 4.75;
    for (const side of [-1, 1]) {
      const lat = side > 0 ? r : -l;
      const w = 0.22, d = 0.26;
      // checkered pillar front and side faces
      const segs = 8;
      for (let k = 0; k < segs; k++) {
        const ya = y0 + h * k / segs, yb = y0 + h * (k + 1) / segs;
        const col = (k + (side > 0 ? 1 : 0)) % 2 === 0 ? [232, 228, 218] : [38, 40, 44];
        const a = pAbs(s, lat - w, ya), b = pAbs(s, lat + w, ya);
        addQuad(M.banner.id, s,
          [[a[0], ya, a[2]], [b[0], ya, b[2]], [b[0], yb, b[2]], [a[0], yb, a[2]]],
          [[0, 0], [0.22, 0], [0.22, 0.3], [0, 0.3]], col, back, 1.0);
        const sa = pAbs(s - d, lat - side * w, ya);
        const sb = pAbs(s + d, lat - side * w, ya);
        addQuad(M.banner.id, s,
          [[sa[0], ya, sa[2]], [sb[0], ya, sb[2]], [sb[0], yb, sb[2]], [sa[0], yb, sa[2]]],
          [[0, 0], [0.25, 0], [0.25, 0.3], [0, 0.3]], col, nRoad(f, side), 0.9);
      }
      // hanging sponsor banner on the outer side
      const bl = lat + side * (w + 0.55);
      const bw = 0.42;
      const b0a = pAbs(s - 0.02, bl - bw, y0 + 1.5), b0b = pAbs(s - 0.02, bl + bw, y0 + 1.5);
      const b1a = pAbs(s - 0.02, bl - bw, y0 + 4.15), b1b = pAbs(s - 0.02, bl + bw, y0 + 4.15);
      addQuad(M.banner.id, s,
        [[b0a[0], b0a[1], b0a[2]], [b0b[0], b0b[1], b0b[2]], [b1b[0], b1b[1], b1b[2]], [b1a[0], b1a[1], b1a[2]]],
        [[0, 0], [0.3, 0], [0.3, 1.4], [0, 1.4]], [182, 48, 40], back, 0.98);
      const m0a = pAbs(s - 0.03, bl - 0.18, y0 + 2.4), m0b = pAbs(s - 0.03, bl + 0.18, y0 + 2.4);
      const m1a = pAbs(s - 0.03, bl - 0.18, y0 + 3.3), m1b = pAbs(s - 0.03, bl + 0.18, y0 + 3.3);
      addQuad(M.banner.id, s,
        [[m0a[0], m0a[1], m0a[2]], [m0b[0], m0b[1], m0b[2]], [m1b[0], m1b[1], m1b[2]], [m1a[0], m1a[1], m1a[2]]],
        [[0, 0], [0.2, 0], [0.2, 0.5], [0, 0.5]], [238, 226, 198], back, 1.0);
    }
    // beam
    const bl = pAbs(s, -(l + 0.4), 0), br2 = pAbs(s, r + 0.4, 0);
    const yB0 = y0 + h - 1.05, yB1 = y0 + h;
    addQuad(M.wood.id, s,
      [[bl[0], yB0, bl[2]], [br2[0], yB0, br2[2]], [br2[0], yB1, br2[2]], [bl[0], yB1, bl[2]]],
      [[0, 0], [2.4, 0], [2.4, 0.4], [0, 0.4]], [104, 78, 54], back, 0.95);
    // checkered banner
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
    // crowning flags
    const nFlags = 10;
    for (let k = 0; k < nFlags; k++) {
      const t0 = -(l + 0.2) + (l + r + 0.4) * (k / nFlags);
      const t1 = -(l + 0.2) + (l + r + 0.4) * ((k + 0.62) / nFlags);
      const top = yB1 + 0.05;
      const pa = pAbs(s, t0, top), pb = pAbs(s, t1, top), pc = pAbs(s, (t0 + t1) / 2, top + 0.55);
      const colsF = [[214, 60, 48], [238, 206, 86], [70, 128, 186], [236, 232, 222], [86, 156, 102]];
      addTri(M.banner.id, s, [pa, pb, pc], [[0, 0], [0.2, 0], [0.1, 0.22]], colsF[k % colsF.length], back, 1.05);
    }
  }

  // ----------------------------------------------------- overhead laundry
  for (let i = 0; i < LINE_STATIONS.length; i++) {
    const s = LINE_STATIONS[i];
    const f = frame(s);
    const rng = makeRng(((s * 2654435761) >>> 0) ^ 0x9e37);
    const E = f.L + 0.25, E2 = f.R + 0.25;
    const ym = f.y + 5.35, ye = ym - 0.28;
    const n = nBack(f);
    const pL = pAbs(s, -E, ye), pM = pAbs(s, 0, ym), pR = pAbs(s, E2, ye);
    for (const seg of [[pL, pM, -1], [pM, pR, 1]]) {
      const p0 = seg[0], p1 = seg[1];
      addQuad(M.banner.id, s,
        [[p0[0], p0[1], p0[2]], [p1[0], p1[1], p1[2]], [p1[0], p1[1] + 0.04, p1[2]], [p0[0], p0[1] + 0.04, p0[2]]],
        [[0, 0], [1.5, 0], [1.5, 0.04], [0, 0.04]], [42, 42, 46], n, 0.8);
    }
    const cols = [[232, 226, 212], [196, 72, 60], [68, 96, 132], [222, 190, 110], [90, 120, 92], [210, 160, 170]];
    for (const side of [-1, 1]) {
      if (rng() < 0.22) continue;
      const bound = side < 0 ? f.L : f.R;
      const lat = side * (0.35 + rng() * Math.max(0.3, bound - 0.9));
      const frac = Math.abs(lat) / Math.max(0.1, bound);
      const wy = ym - 0.28 * Math.min(1, frac);
      const w = 0.42 + rng() * 0.18, hgt = 0.5 + rng() * 0.18;
      const a = pAbs(s - 0.01, lat - w / 2, wy), b = pAbs(s - 0.01, lat + w / 2, wy);
      const tint = cols[Math.floor(rng() * cols.length)];
      addQuad(M.banner.id, s,
        [[a[0], wy - 0.02, a[2]], [b[0], wy - 0.02, b[2]], [b[0], wy - hgt, b[2]], [a[0], wy - hgt, a[2]]],
        [[0, 0], [0.4, 0], [0.4, 0.5], [0, 0.5]], tint, n, 0.95);
    }
  }

  // ---------------------------------------------------------- bunting flags
  for (let i = 0; i < BUNTING_STATIONS.length; i++) {
    const s = BUNTING_STATIONS[i];
    const f = frame(s);
    const y = f.y + 4.95;
    const n = nBack(f);
    const L = f.L + 0.2, R = f.R + 0.2;
    const a = pAbs(s, -L, y), b = pAbs(s, R, y);
    addQuad(M.banner.id, s,
      [[a[0], y, a[2]], [b[0], y, b[2]], [b[0], y + 0.05, b[2]], [a[0], y + 0.05, a[2]]],
      [[0, 0], [3, 0], [3, 0.05], [0, 0.05]], [54, 52, 48], n, 0.9);
    const cols = [[214, 60, 48], [238, 206, 86], [70, 128, 186], [236, 232, 222], [86, 156, 102]];
    const count = Math.max(6, Math.round((L + R) / 1.15));
    for (let k = 0; k < count; k++) {
      const x0 = -L + (L + R) * (k / count);
      const x1 = -L + (L + R) * ((k + 0.62) / count);
      const pa = pAbs(s - 0.02, x0, y), pb = pAbs(s - 0.02, x1, y), pc = pAbs(s - 0.02, (x0 + x1) / 2, y - 0.44);
      addTri(M.banner.id, s,
        [[pa[0], y, pa[2]], [pb[0], y, pb[2]], [pc[0], y - 0.44, pc[2]]],
        [[0, 0], [0.2, 0], [0.1, 0.2]], cols[(k + i) % cols.length], n, 1.0);
    }
  }

  // ------------------------------------------------------------- buildings
  for (const side of [-1, 1]) {
    const rng = makeRng(side > 0 ? 0x51a7 : 0x2b19);
    let s = -8;
    let idx = 0;
    while (s < 494) {
      const sk = skipAt(side, s);
      if (sk) { s = sk[1] + 0.02; continue; }
      const limit = nextSkipStart(side, s);
      if (s > 4 && rng() < 0.16) {
        const gap = 2.4 + rng() * 1.4;
        const s0 = s;
        let s1 = s0 + gap;
        let clamped = false;
        if (s1 > limit) { s1 = limit; clamped = true; }
        if (s1 - s0 < 1.8) { s = limit + 0.02; continue; }
        const sm = (s0 + s1) * 0.5;
        const f = frame(sm);
        const lat = edgeLat(sm, side, 0.17);
        const nrm = nRoad(f, side);
        const lo = surface(s0) + 0.02, loB = surface(s1) + 0.02;
        const hi = Math.min(lo, loB) + 2.55;
        const a0 = pAbs(s0, lat, lo), a1 = pAbs(s1, lat, loB);
        addQuad(M.blocks.id, sm, [a0, a1, [a1[0], hi, a1[2]], [a0[0], hi, a0[2]]],
          [[s0 * 0.45, 0], [s1 * 0.45, 0], [s1 * 0.45, 1.2], [s0 * 0.45, 1.2]], [136, 130, 118], nrm, 0.8);
        const gm0 = pAbs(s0 + 0.35, edgeLat(s0, side, 0.14), lo), gm1 = pAbs(s1 - 0.35, edgeLat(s1, side, 0.14), loB);
        const gh = Math.min(lo, loB) + 2.1;
        addQuad(M.wood.id, sm, [gm0, gm1, [gm1[0], gh, gm1[2]], [gm0[0], gh, gm0[2]]],
          [[0, 0], [gap * 0.4, 0], [gap * 0.4, 0.9], [0, 0.9]], [86, 62, 44], nrm, 0.7);
        if (rng() < 0.75) {
          const tr = pAbs(sm, edgeLat(sm, side, 1.9), 0);
          const kind = TREE_KINDS[Math.floor(rng() * TREE_KINDS.length)];
          trees.push([kind, +tr[0].toFixed(3), +(surface(sm) - 0.15).toFixed(3), +tr[2].toFixed(3), +(rng() * 6.28).toFixed(3), +(0.95 + rng() * 0.45).toFixed(3), sm]);
        }
        s = clamped ? limit + 0.02 : s1;
        idx++;
        continue;
      }
      const width = 6.5 + rng() * 6.5;
      const s0 = s;
      let s1 = Math.min(496, s0 + width);
      let clamped = false;
      if (s1 > limit) { s1 = limit; clamped = true; }
      if (s1 - s0 < 3) { s = limit + 0.02; continue; }
      const sm = (s0 + s1) * 0.5;
      const fm = frame(sm);
      const jitter = rng() * 0.12;
      const facEx = 2.3 * plazaEnv(sm);
      const off = 0.18 + jitter + facEx;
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
      const depth = (5 + rng() * 3) * Math.max(0.32, 1 - widenExtra(sm) * 0.12 - plazaEnv(sm) * 0.18);
      const segs = Math.max(1, Math.ceil((s1 - s0) / 2.2));
      const nrm = nRoad(fm, side);
      const scale = wallMat.scale;

      for (let g = 0; g < segs; g++) {
        const sa = s0 + (s1 - s0) * g / segs;
        const sb = s0 + (s1 - s0) * (g + 1) / segs;
        const la = edgeLat(sa, side, off);
        const lb = edgeLat(sb, side, off);
        const p0 = pAbs(sa, la, baseY), p1 = pAbs(sb, lb, baseY);
        const q2 = pAbs(sb, lb, topY), q3 = pAbs(sa, la, topY);
        const u0 = (sa - s0) * scale, u1 = (sb - s0) * scale;
        addQuad(wallMat.id, ((sa + sb) * 0.5), [p0, p1, q2, q3],
          [[u0, 0], [u1, 0], [u1, (topY - baseY) * scale], [u0, (topY - baseY) * scale]], wallTint, nrm, 1);
        // cornice band
        const c0 = pAbs(sa, edgeLat(sa, side, off - 0.03), topY - 0.26);
        const c1 = pAbs(sb, edgeLat(sb, side, off - 0.03), topY - 0.26);
        const ct = wallTint.map(function (c) { return Math.round(c * 0.74); });
        addQuad(wallMat.id, ((sa + sb) * 0.5),
          [[c0[0], topY - 0.26, c0[2]], [c1[0], topY - 0.26, c1[2]], [c1[0], topY, c1[2]], [c0[0], topY, c0[2]]],
          [[u0, 0], [u1, 0], [u1, 0.1], [u0, 0.1]], ct, nrm, 0.9);
        // roof slope to the back
        const br0 = pAbs(sa, edgeLat(sa, side, off + depth), topY + 0.95);
        const br1 = pAbs(sb, edgeLat(sb, side, off + depth), topY + 0.95);
        addQuad(M.roof.id, ((sa + sb) * 0.5),
          [[p0[0], topY + 0.03, p0[2]], [p1[0], topY + 0.03, p1[2]], [br1[0], br1[1], br1[2]], [br0[0], br0[1], br0[2]]],
          [[u0, 0], [u1, 0], [u1, depth * 0.28], [u0, depth * 0.28]],
          [138 + Math.round(rng() * 24), 78 + Math.round(rng() * 16), 58 + Math.round(rng() * 12)], [0, 1, 0], 1.05);
      }

      // end walls
      for (const se of [s0 + 0.01, s1 - 0.01]) {
        const fe = frame(se);
        const le = edgeLat(se, side, off);
        const e0 = pAbs(se, le, baseY), e1 = pAbs(se, le + side * depth, baseY);
        const fw = [side * Math.sin(fe.h), 0, -side * Math.cos(fe.h)];
        const ep2 = [e1[0], topY, e1[2]], ep3 = [e0[0], topY, e0[2]];
        addQuad(wallMat.id, se, [e0, e1, ep2, ep3],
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
        const lb = edgeLat(bs, side, off);
        const wnrm = nRoad(fb, side);
        const half = Math.max(0.01, winW * 0.5);
        for (let fl = 0; fl < floors - 1; fl++) {
          const yTop = topY - 0.7 - fl * 2.75;
          const yBot = yTop - winH;
          if (yBot < Math.max(surface(s0), surface(s1)) + 2.2) continue;
          const lw = lb - side * 0.025;
          const a = pAbs(bs - half, lw, yBot), b = pAbs(bs + half, lw, yBot);
          addQuad(M.glass.id, bs,
            [[a[0], yBot, a[2]], [b[0], yBot, b[2]], [b[0], yTop, b[2]], [a[0], yTop, a[2]]],
            [[0, 0], [winW * 0.35, 0], [winW * 0.35, winH * 0.35], [0, winH * 0.35]], glassTint, wnrm, 0.7);
          const sxl = lb - side * 0.055;
          const sa = pAbs(bs - half - 0.12, sxl, yBot - 0.09), sb2 = pAbs(bs + half + 0.12, sxl, yBot - 0.09);
          addQuad(M.plaster.id, bs,
            [[sa[0], yBot - 0.09, sa[2]], [sb2[0], yBot - 0.09, sb2[2]], [sb2[0], yBot, sb2[2]], [sa[0], yBot, sa[2]]],
            [[0, 0], [0.5, 0], [0.5, 0.05], [0, 0.05]], [204, 196, 178], wnrm, 0.9);
          if (hasShutters) {
            for (const sd of [-1, 1]) {
              const c = bs + sd * (half + 0.16);
              const ca = pAbs(c - 0.14, lw - side * 0.02, yBot), cb = pAbs(c + 0.14, lw - side * 0.02, yBot);
              addQuad(M.wood.id, bs,
                [[ca[0], yBot, ca[2]], [cb[0], yBot, cb[2]], [cb[0], yTop, cb[2]], [ca[0], yTop, ca[2]]],
                [[0, 0], [0.1, 0], [0.1, 0.8], [0, 0.8]], shutterTint, wnrm, 0.8);
            }
          }
        }
        if (by === Math.floor(bays * 0.5) || (bays > 2 && by === bays - 1 && rng() < 0.5)) {
          const db = frame(bs);
          const dl = edgeLat(bs, side, off) - side * 0.03;
          const dy0 = surface(bs) + 0.04;
          const dh = 2.15, dw = 0.55;
          const da = pAbs(bs - dw, dl, dy0), dd = pAbs(bs + dw, dl, dy0);
          addQuad(M.wood.id, bs,
            [[da[0], dy0, da[2]], [dd[0], dy0, dd[2]], [dd[0], dy0 + dh, dd[2]], [da[0], dy0 + dh, da[2]]],
            [[0, 0], [0.45, 0], [0.45, 0.9], [0, 0.9]], [78, 56, 38], nRoad(db, side), 0.65);
        }
      }

      // far skyline building behind the first row
      if (idx % 2 === 0 && widenExtra(sm) < 1.2) {
        const sa = s0 - 1, sb = Math.min(496, s1 + 1), sbm = (sa + sb) * 0.5;
        const ff = frame(sbm);
        const blast = edgeLat(sbm, side, off + depth + 2.5 + rng() * 4);
        const bLow = Math.min(surface(sa), surface(sb)) - 6;
        const bTop = Math.max(surface(sa), surface(sb)) + 11 + rng() * 9;
        const bcol = FAR_PALETTE[Math.floor(rng() * FAR_PALETTE.length)];
        const p0 = pAbs(sa, edgeLat(sa, side, off + depth + 2.5), bLow);
        const p1 = pAbs(sb, edgeLat(sb, side, off + depth + 2.5), bLow);
        addQuad(M.plaster.id, sbm,
          [[p0[0], bLow, p0[2]], [p1[0], bLow, p1[2]], [p1[0], bTop, p1[2]], [p0[0], bTop, p0[2]]],
          [[0, 0], [(sb - sa) * 0.22, 0], [(sb - sa) * 0.22, (bTop - bLow) * 0.22], [0, (bTop - bLow) * 0.22]],
          bcol, nRoad(ff, side), 1.02);
        if (rng() < 0.5) {
          const tr = pAbs(sbm, blast + side * (2 + rng() * 2), surface(sbm) - 1.5);
          const kind = TREE_KINDS[Math.floor(rng() * TREE_KINDS.length)];
          trees.push([kind, +tr[0].toFixed(3), +(surface(sbm) - 1.5).toFixed(3), +tr[2].toFixed(3), +(rng() * 6.28).toFixed(3), +(1.5 + rng() * 0.9).toFixed(3), sbm]);
        }
      }

      s = clamped ? limit + 0.02 : s1;
      idx++;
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
