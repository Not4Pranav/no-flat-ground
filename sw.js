/* No Flat Ground — offline cache */
'use strict';

const VERSION = 'nfg-v53';
const APP = [
  './',
  './index.html',
  './manifest.webmanifest',
  './review.html',
  './assets/style.css?v=53',
  './assets/mobile.js?v=53',
  './assets/game.js?v=53',
  './assets/genmap.js',
  './assets/no-flat-ground.svg',
  './assets/brush.svg',
  './assets/icon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];
const MEDIA = [
  './assets/music/downhill-dash.mp3',
  './assets/music/turbo-boost.mp3',
  './assets/audio/rail.mp3',
  './assets/audio/stands.mp3',
  './assets/audio/drive.mp3',
  './assets/audio/castelletto-harbour.mp3',
  './assets/audio/castelletto-festival.mp3',
  './assets/audio/castelletto-gull.mp3',
  './assets/audio/castelletto-bell.mp3',
  './assets/audio/castelletto-horn.mp3'
];

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return Promise.allSettled(
        APP.concat(MEDIA).map(function (path) {
          return cache.add(new Request(scopeUrl(path), { cache: 'reload' }));
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== VERSION && key.indexOf('nfg-') === 0) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isCacheable(response) {
  return response && response.ok && (response.type === 'basic' || response.type === 'default');
}

function putQuietly(cache, request, response) {
  try {
    cache.put(request, response).catch(function () {});
  } catch (e) {}
}

function isAppRequest(url) {
  if (url.pathname.endsWith('/manifest.webmanifest')) return true;
  return url.pathname.indexOf('/assets/') !== -1 && /\.(?:js|css)$/.test(url.pathname);
}

// App shell and engine code always try the network first so a fix reaches the
// player on the next load. Offline, the latest cached copy is used.
function networkFirst(request, fallbackKey) {
  return caches.open(VERSION).then(function (cache) {
    function cached() {
      return cache.match(fallbackKey || request, { ignoreSearch: !fallbackKey }).then(function (hit) {
        return hit || null;
      });
    }
    return fetch(request).then(function (response) {
      if (isCacheable(response)) {
        putQuietly(cache, fallbackKey || request, response.clone());
        return response;
      }
      return cached().then(function (hit) { return hit || response; });
    }).catch(function () {
      return cached().then(function (hit) { return hit || Response.error(); });
    });
  });
}

function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)/.exec((header || '').trim());
  if (!match || (match[1] === '' && match[2] === '')) return null;
  let start, end;
  if (match[1] === '') {
    const suffix = parseInt(match[2], 10);
    if (!isFinite(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = parseInt(match[1], 10);
    end = match[2] === '' ? size - 1 : parseInt(match[2], 10);
    if (!isFinite(start) || !isFinite(end)) return null;
    if (end >= size) end = size - 1;
  }
  if (start < 0 || start >= size || end < start) return null;
  return { start: start, end: end };
}

function rangedFromFull(response, rangeHeader) {
  return response.arrayBuffer().then(function (body) {
    const size = body.byteLength;
    const range = parseRange(rangeHeader, size);
    const headers = new Headers();
    response.headers.forEach(function (value, key) {
      const k = key.toLowerCase();
      if (k !== 'content-length' && k !== 'content-encoding' && k !== 'content-range') headers.set(key, value);
    });
    headers.set('accept-ranges', 'bytes');
    if (!range) return new Response(body, { status: 200, headers: headers });
    const chunk = body.slice(range.start, range.end + 1);
    headers.set('content-range', 'bytes ' + range.start + '-' + range.end + '/' + size);
    headers.set('content-length', String(chunk.byteLength));
    return new Response(chunk, { status: 206, statusText: 'Partial Content', headers: headers });
  });
}

function rangeResponse(request) {
  const range = request.headers.get('range');
  return caches.open(VERSION).then(function (cache) {
    return cache.match(request.url, { ignoreVary: true }).then(function (hit) {
      if (hit && hit.status === 200) return rangedFromFull(hit, range);
      if (hit) return hit;
      return fetch(request).then(function (response) {
        if (response.status === 200 && isCacheable(response)) {
          const full = response.clone();
          putQuietly(cache, request.url, response);
          return rangedFromFull(full, range);
        }
        return response;
      }).catch(function () { return Response.error(); });
    });
  });
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/api/') === 0) return;
  if (url.href.indexOf('no-flat-ground-scores') !== -1) return;

  // Page loads: try the network so updates arrive, fall back to the shell offline.
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, scopeUrl('./index.html')));
    return;
  }

  // App code and styles: network-first with cached fallback.
  if (isAppRequest(url)) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Audio elements send Range requests; iOS Safari needs a real 206 partial
  // response, so serve one from the complete cached file.
  if (request.headers.has('range')) {
    event.respondWith(rangeResponse(request));
    return;
  }

  // Course data, textures, catalog and audio are immutable within a version,
  // so answer from cache immediately and fill the cache on first use.
  event.respondWith(
    caches.open(VERSION).then(function (cache) {
      return cache.match(request).then(function (hit) {
        if (hit) return hit;
        return fetch(request).then(function (response) {
          if (isCacheable(response)) {
            const copy = response.clone();
            putQuietly(cache, request, copy);
          }
          return response;
        });
      });
    })
  );
});
