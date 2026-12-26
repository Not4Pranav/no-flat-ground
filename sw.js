/* No Flat Ground — offline cache */
'use strict';

const VERSION = 'nfg-v18';
const APP = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/style.css?v=18',
  './assets/mobile.js?v=18',
  './assets/game.js?v=18',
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
  './assets/audio/drive.mp3'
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

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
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

  // Audio elements send Range requests; serve the complete cached file when we
  // have it, otherwise let the browser fetch normally.
  if (request.headers.has('range')) {
    event.respondWith(
      caches.open(VERSION).then(function (cache) {
        return cache.match(request.url).then(function (hit) {
          if (hit) return hit;
          return fetch(request).then(function (response) {
            if (isCacheable(response)) {
              const copy = response.clone();
              putQuietly(cache, request.url, copy);
            }
            return response;
          });
        });
      })
    );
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
