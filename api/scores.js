'use strict';

const BLOB_API = 'https://vercel.com/api/blob';
const BLOB_VERSION = '13';
const MAPS = ['genova', 'castelletto', 'castelletto-v2', 'castelletto-v3', 'castelletto-v4', 'castelletto-v5'];
const MODES = ['manual', 'assisted'];
const BOARD_PREFIX = 'nfg-leaderboard/v2';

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

function requestCountry(req) {
  const headers = req.headers || {};
  const raw = headers['x-vercel-ip-country'] || headers['cf-ipcountry'] || headers['x-country'];
  const code = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  return /^[A-Z]{2}$/.test(code) ? code : '';
}

function boardPath(map, mode) {
  return BOARD_PREFIX + '/' + map + '/' + mode + '/';
}

async function listBlobs(prefix) {
  const auth = blobAuth();
  const blobs = [];
  let cursor = '';
  for (let page = 0; page < 50; page++) {
    const url = new URL(BLOB_API);
    url.searchParams.set('limit', '1000');
    url.searchParams.set('prefix', prefix);
    url.searchParams.set('mode', 'expanded');
    if (cursor) url.searchParams.set('cursor', cursor);
    const res = await fetchWithTimeout(url.href, { headers: blobHeaders(auth) });
    if (!res.ok) throw new Error('Leaderboard storage unavailable (' + res.status + ').');
    const data = await res.json();
    if (!data || !Array.isArray(data.blobs)) throw new Error('Leaderboard storage unavailable.');
    for (const blob of data.blobs) if (blob && blob.url) blobs.push(blob);
    if (!data.hasMore || !data.cursor || data.cursor === cursor) break;
    cursor = data.cursor;
  }
  return blobs;
}

function blobTime(blob) {
  const value = blob && blob.uploadedAt;
  if (typeof value === 'number') return value;
  const parsed = Date.parse(value);
  return isFinite(parsed) ? parsed : 0;
}

function decodeRecord(blob, prefix) {
  if (!blob || typeof blob.pathname !== 'string' || blob.pathname.indexOf(prefix) !== 0) return null;
  const rest = blob.pathname.slice(prefix.length);
  const slash = rest.indexOf('/');
  if (slash <= 0 || rest.indexOf('/', slash + 1) !== -1) return null;
  const player = validPlayer(rest.slice(0, slash));
  if (!player) return null;
  const file = rest.slice(slash + 1);
  if (!file.endsWith('.json')) return null;
  const parts = file.slice(0, -5).split('.');
  if (parts.length < 4) return null;
  const timeCs = Number(parts[0]);
  if (!Number.isInteger(timeCs) || timeCs <= 0) return null;
  const country = /^[A-Z]{2}$/.test(parts[1]) ? parts[1] : '';
  let name = '';
  try {
    name = cleanName(Buffer.from(parts[2], 'base64url').toString('utf8'));
  } catch (e) {
    return null;
  }
  if (!name) return null;
  return { player: player, name: name, country: country, timeCs: timeCs, updatedAt: blobTime(blob) };
}

function bestByPlayer(blobs, prefix) {
  const best = new Map();
  for (const blob of blobs) {
    const record = decodeRecord(blob, prefix);
    if (!record) continue;
    const previous = best.get(record.player);
    if (!previous || record.timeCs < previous.timeCs ||
      (record.timeCs === previous.timeCs && record.updatedAt >= previous.updatedAt)) {
      best.set(record.player, record);
    }
  }
  return Array.from(best.values());
}

function sortedRanked(scores) {
  const list = scores.slice().sort(function (a, b) {
    return a.timeCs - b.timeCs || (a.updatedAt || 0) - (b.updatedAt || 0) ||
      String(a.player).localeCompare(String(b.player));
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

function recordPathname(prefix, player, timeCs, country, name) {
  const token = Buffer.from(name, 'utf8').toString('base64url');
  const nonce = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  return prefix + player + '/' + timeCs + '.' + (country || '__') + '.' + token + '.' + nonce + '.json';
}

async function writeRecord(pathname, record) {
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
  const res = await fetchWithTimeout(url.href, {
    method: 'PUT',
    headers: blobHeaders(auth, extra),
    body: JSON.stringify(record)
  });
  if (!res.ok) throw new Error('Leaderboard update failed (' + res.status + ').');
}

async function deleteBlobs(blobs) {
  if (!blobs.length) return;
  const auth = blobAuth();
  const url = new URL(BLOB_API + '/delete');
  const res = await fetchWithTimeout(url.href, {
    method: 'POST',
    headers: blobHeaders(auth, { 'content-type': 'application/json' }),
    body: JSON.stringify({ urls: blobs.map(function (blob) { return blob.url; }) })
  });
  if (!res.ok) throw new Error('Leaderboard cleanup failed (' + res.status + ').');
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
      const prefix = boardPath(map, mode);
      const blobs = await listBlobs(prefix);
      let ranked = sortedRanked(bestByPlayer(blobs, prefix));
      if (scopeLocal) {
        ranked = sortedRanked(ranked.filter(function (s) { return country && s.country === country; }));
      }
      const rider = validPlayer(req.headers && (req.headers['x-rider'] || req.headers['X-Rider']));
      const mine = rider ? ranked.find(function (s) { return s.player === rider; }) : null;
      const scores = ranked.slice(0, limit).map(function (s) {
        const item = { name: s.name, country: s.country || '', time: Number((s.timeCs / 100).toFixed(2)), rank: s._rank };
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
      const prefix = boardPath(map, mode);
      const blobs = await listBlobs(prefix);
      const entries = bestByPlayer(blobs, prefix);
      const idx = entries.findIndex(function (s) { return s.player === player; });
      const previous = idx === -1 ? null : entries[idx];
      let improved = false;
      let savedRecord = previous;
      if (!previous || timeCs < previous.timeCs) {
        improved = true;
        const now = Date.now();
        savedRecord = {
          player: player,
          name: name,
          country: country || (previous && previous.country) || '',
          timeCs: timeCs,
          updatedAt: now
        };
        const recordPath = recordPathname(prefix, player, timeCs, savedRecord.country, name);
        await writeRecord(recordPath, {
          version: 2,
          player: player,
          name: name,
          country: savedRecord.country,
          timeCs: timeCs,
          updatedAt: now
        });
        if (idx === -1) entries.push(savedRecord);
        else entries[idx] = savedRecord;
      }
      const ranked = sortedRanked(entries);
      const saved = ranked.find(function (s) { return s.player === player; });
      if (!saved) return send(res, 500, { error: 'Couldn’t confirm the result. Please try again.' });
      let countryRank = 0;
      if (saved.country) {
        countryRank = 1;
        for (const s of ranked) if (s.country === saved.country && s.timeCs < saved.timeCs) countryRank++;
      }
      return send(res, 200, {
        time: Number((saved.timeCs / 100).toFixed(2)),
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
      const blobs = await listBlobs(boardPath(map, mode) + player + '/');
      await deleteBlobs(blobs);
      return send(res, 200, { removed: true });
    }
    res.setHeader('Allow', 'GET, POST, DELETE, OPTIONS');
    return send(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    console.error('Leaderboard error:', err && err.message ? err.message : err);
    return send(res, 502, { error: 'Can’t reach the leaderboard. Check your connection.' });
  }
};
