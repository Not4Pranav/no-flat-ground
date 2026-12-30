'use strict';

const BLOB_API = 'https://vercel.com/api/blob';
const BLOB_VERSION = '13';
const MAPS = ['genova', 'castelletto'];
const MODES = ['manual', 'assisted'];
const BOARD_PREFIX = 'nfg-leaderboard/v1';

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function blobAuth() {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) throw new Error('Leaderboard storage is not configured.');
  const parts = token.split('_');
  const storeId = parts[3] || process.env.BLOB_STORE_ID || '';
  if (!storeId) throw new Error('Leaderboard storage is not configured.');
  return { token: token, storeId: storeId };
}

function blobHeaders(auth, extra) {
  const headers = {
    authorization: 'Bearer ' + auth.token,
    'x-api-version': BLOB_VERSION,
    'x-vercel-blob-store-id': auth.storeId
  };
  if (extra) for (const key in extra) headers[key] = extra[key];
  return headers;
}

async function fetchWithTimeout(url, options, ms0) {
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, ms0 || 8000);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

function validScore(score) {
  return score && typeof score.player === 'string' && typeof score.name === 'string' &&
    Number.isInteger(score.timeCs) && score.timeCs > 0;
}

async function readBoard(pathname) {
  const auth = blobAuth();
  const list = new URL(BLOB_API);
  list.searchParams.set('limit', '1');
  list.searchParams.set('prefix', pathname);
  list.searchParams.set('mode', 'expanded');
  const res = await fetchWithTimeout(list.href, { headers: blobHeaders(auth) });
  if (!res.ok) throw new Error('Leaderboard storage unavailable (' + res.status + ').');
  const data = await res.json();
  const blob = data && Array.isArray(data.blobs)
    ? data.blobs.find(function (b) { return b && b.pathname === pathname; }) || null
    : null;
  if (!blob || !blob.url) return { scores: [], etag: null };
  const contentUrl = blob.url + (blob.url.indexOf('?') === -1 ? '?' : '&') +
    'rev=' + encodeURIComponent(blob.etag || Date.now());
  const content = await fetchWithTimeout(contentUrl, { cache: 'no-store' });
  if (content.status === 404) return { scores: [], etag: null };
  if (!content.ok) throw new Error('Leaderboard storage unavailable (' + content.status + ').');
  let parsed = null;
  try { parsed = await content.json(); } catch (e) {}
  const scores = parsed && Array.isArray(parsed.scores) ? parsed.scores.filter(validScore) : [];
  return { scores: scores, etag: blob.etag || null };
}

async function writeBoard(pathname, scores, etag) {
  const auth = blobAuth();
  const url = new URL(BLOB_API + '/');
  url.searchParams.set('pathname', pathname);
  const extra = {
    'x-vercel-blob-access': 'public',
    'x-add-random-suffix': '0',
    'x-allow-overwrite': '1',
    'x-content-type': 'application/json',
    'x-cache-control-max-age': '60'
  };
  if (etag) extra['x-if-match'] = etag;
  return fetchWithTimeout(url.href, {
    method: 'PUT',
    headers: blobHeaders(auth, extra),
    body: JSON.stringify({ version: 1, scores: scores })
  });
}

async function updateBoard(pathname, mutate) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const board = await readBoard(pathname);
    const next = mutate(board.scores);
    if (!next.changed) return next.scores;
    const res = await writeBoard(pathname, next.scores, board.etag);
    if (res.ok) return next.scores;
    let code = '';
    try {
      const err = await res.json();
      code = err && err.error && err.error.code ? err.error.code : '';
    } catch (e) {}
    if (attempt < 3 && (res.status === 412 || res.status === 409 || res.status === 400 || code === 'precondition_failed')) continue;
    throw new Error('Leaderboard update failed (' + res.status + ').');
  }
  throw new Error('Leaderboard update failed.');
}

function sortedRanked(scores) {
  const list = scores.slice().sort(function (a, b) {
    return a.timeCs - b.timeCs || (a.updatedAt || 0) - (b.updatedAt || 0) || String(a.player).localeCompare(String(b.player));
  });
  let prevTime = -1, prevRank = 0;
  for (let i = 0; i < list.length; i++) {
    const rank = list[i].timeCs === prevTime ? prevRank : i + 1;
    list[i]._rank = rank;
    prevTime = list[i].timeCs;
    prevRank = rank;
  }
  return list;
}

function requestCountry(req) {
  const headers = req.headers || {};
  const raw = headers['x-vercel-ip-country'] || headers['cf-ipcountry'] || headers['x-country'];
  const code = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  return /^[A-Z]{2}$/.test(code) ? code : '';
}

function cleanName(raw) {
  if (typeof raw !== 'string') return '';
  const clean = raw.replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  const chars = Array.from(clean);
  return chars.length > 16 ? chars.slice(0, 16).join('') : clean;
}

function validPlayer(raw) {
  return typeof raw === 'string' && /^[A-Za-z0-9-]{8,64}$/.test(raw) ? raw : '';
}

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') return JSON.parse(req.body);
    if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString('utf8'));
    if (typeof req.body === 'object') return req.body;
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function boardPath(map, mode) {
  return BOARD_PREFIX + '/' + map + '/' + mode + '.json';
}

module.exports = async function handler(req, res) {
  try {
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.setHeader('Allow', 'GET, POST, DELETE, OPTIONS');
      res.setHeader('Cache-Control', 'no-store');
      res.end();
      return;
    }
    const url = new URL(req.url, 'https://no-flat-ground.local');
    if (req.method === 'GET') {
      const mode = url.searchParams.get('mode');
      const map = url.searchParams.get('map') || 'genova';
      if (MODES.indexOf(mode) === -1) return send(res, 400, { error: 'Unknown mode' });
      if (MAPS.indexOf(map) === -1) return send(res, 400, { error: 'Unknown map' });
      const limit = Math.max(1, Math.min(50, parseInt(url.searchParams.get('limit') || '10', 10) || 10));
      const country = requestCountry(req);
      const scopeLocal = url.searchParams.get('scope') === 'local';
      const board = await readBoard(boardPath(map, mode));
      let ranked = sortedRanked(board.scores);
      if (scopeLocal) ranked = ranked.filter(function (s) { return country && s.country === country; });
      const rider = validPlayer(req.headers && (req.headers['x-rider'] || req.headers['X-Rider']));
      const mine = rider ? ranked.find(function (s) { return s.player === rider; }) : null;
      const scores = ranked.slice(0, limit).map(function (s) {
        const item = { name: s.name, country: s.country || '', time: s.timeCs / 100, rank: s._rank };
        if (rider && s.player === rider) item.you = true;
        return item;
      });
      return send(res, 200, { country: country, scores: scores, placement: mine ? mine._rank : null });
    }
    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const mode = body && body.mode;
      const map = (body && body.map) || 'genova';
      if (MODES.indexOf(mode) === -1) return send(res, 400, { error: 'Unknown mode' });
      if (MAPS.indexOf(map) === -1) return send(res, 400, { error: 'Unknown map' });
      const player = validPlayer(body && body.player);
      if (!player) return send(res, 400, { error: 'Invalid rider.' });
      const name = cleanName(body && body.name);
      if (!name) return send(res, 400, { error: 'Enter a rider name.' });
      const time = Number(body && body.time);
      const timeCs = Math.round(time * 100);
      if (!Number.isFinite(time) || !Number.isInteger(timeCs) || timeCs < 1000 || timeCs > 36000) {
        return send(res, 400, { error: 'Time outside the leaderboard range.' });
      }
      const country = requestCountry(req);
      let improved = false;
      const scores = await updateBoard(boardPath(map, mode), function (list) {
        const nextList = list.slice();
        const idx = nextList.findIndex(function (s) { return s.player === player; });
        const now = Date.now();
        if (idx === -1) {
          improved = true;
          nextList.push({ player: player, name: name, country: country, timeCs: timeCs, updatedAt: now });
          return { scores: nextList, changed: true };
        }
        if (timeCs < nextList[idx].timeCs) {
          improved = true;
          nextList[idx] = {
            player: player, name: name, country: country || nextList[idx].country || '',
            timeCs: timeCs, updatedAt: now
          };
          return { scores: nextList, changed: true };
        }
        return { scores: nextList, changed: false };
      });
      const ranked = sortedRanked(scores);
      const saved = ranked.find(function (s) { return s.player === player; });
      if (!saved) return send(res, 500, { error: 'Couldn’t confirm the result. Please try again.' });
      let countryRank = 0;
      if (saved.country) {
        countryRank = 1;
        for (const s of ranked) if (s.country === saved.country && s.timeCs < saved.timeCs) countryRank++;
      }
      return send(res, 200, {
        time: saved.timeCs / 100,
        rank: saved._rank,
        countryRank: countryRank || undefined,
        improved: improved,
        country: saved.country || country
      });
    }
    if (req.method === 'DELETE') {
      const body = await readJsonBody(req);
      const mode = body && body.mode;
      const map = (body && body.map) || 'genova';
      const player = validPlayer(body && body.player);
      if (MODES.indexOf(mode) === -1) return send(res, 400, { error: 'Unknown mode' });
      if (MAPS.indexOf(map) === -1) return send(res, 400, { error: 'Unknown map' });
      if (!player) return send(res, 400, { error: 'Invalid rider.' });
      await updateBoard(boardPath(map, mode), function (list) {
        const nextList = list.filter(function (s) { return s.player !== player; });
        return { scores: nextList, changed: nextList.length !== list.length };
      });
      return send(res, 200, { removed: true });
    }
    res.setHeader('Allow', 'GET, POST, DELETE, OPTIONS');
    return send(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    console.error('Leaderboard error:', err && err.message ? err.message : err);
    return send(res, 502, { error: 'Can’t reach the leaderboard. Check your connection.' });
  }
};
