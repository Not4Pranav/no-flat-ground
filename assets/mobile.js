(function () {
  'use strict';
  if (window.NFG) return;

  // Let animation-frame waits always resolve: visible pages use native frames,
  // hidden tabs and dropped frames fall back to a short timeout.
  var nativeRaf = window.requestAnimationFrame && window.requestAnimationFrame.bind(window);
  var nativeCaf = window.cancelAnimationFrame && window.cancelAnimationFrame.bind(window);
  var rafTimers = {};
  if (nativeRaf) {
    window.requestAnimationFrame = function (cb) {
      var done = false, rid = 0;
      var timer = window.setTimeout(function () {
        if (rafTimers[rid] === timer) delete rafTimers[rid];
        if (!done) { done = true; cb(performance.now()); }
      }, 80);
      rid = nativeRaf(function (ts) {
        if (done) return;
        done = true;
        var t = rafTimers[rid];
        if (t !== undefined) { window.clearTimeout(t); delete rafTimers[rid]; }
        cb(ts);
      });
      rafTimers[rid] = timer;
      return rid;
    };
    if (nativeCaf) {
      window.cancelAnimationFrame = function (rid) {
        var t = rafTimers[rid];
        if (t !== undefined) { window.clearTimeout(t); delete rafTimers[rid]; }
        nativeCaf(rid);
      };
    }
  }

  var LITE_KEYS = ['rectilinear', 'cleanLens', 'highlights', 'localLighting'];
  var LITE_DEFAULTS = { rectilinear: '1', cleanLens: '1', highlights: '0' };
  var MARK = 'nfg';
  var OFFLINE_NOTE = 'Offline edition — best times are saved on this device.';
  var SCORE_HOST = 'no-flat-ground-scores';

  var where = new URL(location.href);
  var q = where.searchParams;
  var coarse = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0;

  var requested = q.get('profile') || (q.has('full') ? 'full' : q.has('lite') ? 'lite' : null);
  var profile = requested === 'lite' || requested === 'full' ? requested : null;
  if (!profile) {
    try { profile = localStorage.getItem('nfg.profile'); } catch (e) {}
  }
  if (profile !== 'lite' && profile !== 'full') profile = coarse ? 'lite' : 'full';
  var safe = q.get('safe') === '1';
  if (safe) profile = 'lite';
  var lite = profile === 'lite';
  var lean = lite && q.get('detail') !== '1';

  // Remember which Lite parameters were supplied by the player, never treating
  // the ones this script adds as permanent.
  var origLite = [];
  try {
    var stored = JSON.parse(sessionStorage.getItem('nfg.origLite') || '[]');
    if (Array.isArray(stored)) origLite = stored.filter(function (k) { return LITE_KEYS.indexOf(k) !== -1; });
  } catch (e) {}
  if (q.get(MARK) !== 'lite') {
    origLite = LITE_KEYS.filter(function (k) { return q.has(k); });
    try { sessionStorage.setItem('nfg.origLite', JSON.stringify(origLite)); } catch (e) {}
  }

  function writeUrl(mode) {
    var next = new URL(location.href);
    var p = next.searchParams;
    p.delete(MARK);
    for (var i = 0; i < LITE_KEYS.length; i++) {
      var k = LITE_KEYS[i];
      if (origLite.indexOf(k) === -1) p.delete(k);
    }
    if (mode === 'lite') {
      for (var j = 0; j < LITE_KEYS.length; j++) {
        var key = LITE_KEYS[j];
        if (!p.has(key) && LITE_DEFAULTS[key] !== undefined) p.set(key, LITE_DEFAULTS[key]);
      }
      p.set(MARK, 'lite');
    }
    if (safe) p.set('noCrowd', '1');
    var search = p.toString();
    var target = next.pathname + (search ? '?' + search : '') + next.hash;
    if (target !== location.pathname + location.search + location.hash) history.replaceState(null, '', target);
  }
  writeUrl(profile);

  window.NFG = { profile: profile, lite: lite, safe: safe, lean: lean, coarse: coarse };

  try {
    if (localStorage.getItem('nfg.gfxDefaults') !== '19') {
      localStorage.removeItem('salita.graphics');
      localStorage.setItem('nfg.gfxDefaults', '19');
    }
  } catch (e) {}

  // The original public score worker has no CORS headers and this edition is
  // local-only. Refuse its requests before the engine can make them.
  var rawFetch = window.fetch ? window.fetch.bind(window) : null;
  if (rawFetch) {
    window.fetch = function (input, init) {
      var target = typeof input === 'string' ? input : (input && input.url) || '';
      if (target.indexOf(SCORE_HOST) !== -1) return Promise.reject(new TypeError('Offline edition'));
      return rawFetch(input, init);
    };
  }

  function switchUrl(targetProfile) {
    var next = new URL(location.href);
    var p = next.searchParams;
    p.delete(MARK);
    p.delete('profile');
    p.delete('full');
    p.delete('lite');
    p.delete('safe');
    if (safe) p.delete('noCrowd');
    for (var i = 0; i < LITE_KEYS.length; i++) {
      var k = LITE_KEYS[i];
      if (origLite.indexOf(k) === -1) p.delete(k);
    }
    if (targetProfile === 'lite') {
      for (var j = 0; j < LITE_KEYS.length; j++) {
        var key = LITE_KEYS[j];
        if (!p.has(key) && LITE_DEFAULTS[key] !== undefined) p.set(key, LITE_DEFAULTS[key]);
      }
      p.set(MARK, 'lite');
    }
    var search = p.toString();
    return next.pathname + (search ? '?' + search : '') + next.hash;
  }

  function fixBoard() {
    var note = document.querySelector('#rankings .board-note');
    if (!note) return;
    var span = note.querySelector('span');
    if (span && span.textContent !== OFFLINE_NOTE) span.textContent = OFFLINE_NOTE;
    var btn = note.querySelector('button');
    if (btn && !btn.hidden) btn.hidden = true;
  }

  function addProfileField() {
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="profile"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field';
    field.innerHTML =
      '<legend>Performance profile</legend><div>' +
      '<label><input type="radio" name="profile" value="lite"' + (lite ? ' checked' : '') + '><span>Lite</span></label>' +
      '<label><input type="radio" name="profile" value="full"' + (!lite ? ' checked' : '') + '><span>Full</span></label>' +
      '</div><small class="profile-note">Lite uses the full-detail lean world for phones: real station lighting, local street reflections, screen-space AO and GI, edge antialiasing, 30 FPS. Safe drops decorations, reflections and heavy effects. Full restores full-quality effects and 60 FPS. Changing this reloads the game.</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
    form.addEventListener('submit', function () {
      var picked = form.querySelector('input[name="profile"]:checked');
      if (!picked || picked.value === profile) return;
      var nextProfile = picked.value === 'full' ? 'full' : 'lite';
      // Let the engine apply and close the dialog first, then switch profile.
      window.setTimeout(function () {
        try {
          localStorage.setItem('nfg.profile', nextProfile);
          localStorage.removeItem('salita.graphics');
        } catch (e) {}
        location.href = switchUrl(nextProfile);
      }, 80);
    });
  }

  var FALLBACK_KEY = 'nfg.crowdFallback';
  var LOSS_KEY = 'nfg.glLoss';
  var hiddenSeen = false;
  var recovering = false;
  var pendingGraphics = false;
  var stableTimer = 0;
  var memLoss = 0;
  var stallLast = '';
  var stallSince = 0;
  var stallShown = false;

  function readLoss() {
    var n = memLoss;
    try { n = Number(sessionStorage.getItem(LOSS_KEY)) || 0; } catch (e) {}
    return Math.max(0, Math.min(9, Math.floor(n)));
  }

  function writeLoss(n) {
    memLoss = n;
    try {
      if (n > 0) sessionStorage.setItem(LOSS_KEY, String(n));
      else sessionStorage.removeItem(LOSS_KEY);
    } catch (e) {}
  }

  function releaseGL() {
    try {
      if (typeof window.__nfgReleaseGL === 'function') window.__nfgReleaseGL();
    } catch (e) {}
  }

  function freshReload() {
    try {
      var u = new URL(location.href);
      u.searchParams.set('fresh', String(Date.now()));
      location.href = u.href;
    } catch (e) {
      location.reload();
    }
  }

  function recoverGraphics() {
    if (recovering) return;
    var count = readLoss();
    if (count >= 2) return;
    // A loss after the page was hidden is usually just the web view dropping
    // the idle context; assets are cached, so a short foreground reload fixes it.
    // A loss while continuously visible means memory pressure: go to Safe mode.
    var toSafe = safe || count >= 1 || !hiddenSeen;
    recovering = true;
    pendingGraphics = false;
    writeLoss(count + 1);
    releaseGL();
    try {
      var u = new URL(location.href);
      u.searchParams.set('fresh', String(Date.now()));
      if (toSafe) {
        u.searchParams.set('safe', '1');
        u.searchParams.set('noCrowd', '1');
      }
      var target = u.href;
      window.setTimeout(function () { location.replace(target); }, 90);
    } catch (e) {
      recovering = false;
    }
  }

  function loaderKey(loader) {
    var parts = [];
    try {
      var bars = loader.querySelectorAll('progress');
      for (var i = 0; i < bars.length; i++) parts.push(bars[i].value);
      var step = loader.querySelector('.step');
      if (step) parts.push(step.textContent || '');
    } catch (e) {}
    return parts.join('|');
  }

  function showStallError() {
    if (stallShown) return;
    stallShown = true;
    var loader = document.getElementById('loader');
    if (!loader) return;
    var box = loader.querySelector('.load-error');
    var btn = loader.querySelector('button');
    if (box) {
      box.hidden = false;
      box.textContent = 'Loading stalled. Tap Retry.';
    }
    if (btn) btn.hidden = false;
    loader.style.display = 'grid';
  }

  // Watch the post-download build stages. If nothing moves for 20 seconds
  // while the page is visible, recover like a graphics loss.
  function checkStall(now) {
    if (stallShown || recovering) return;
    if (document.hidden) { stallSince = now; return; }
    var loader = document.getElementById('loader');
    if (!loader || loader.hidden) { stallSince = 0; return; }
    try { if (getComputedStyle(loader).display === 'none') { stallSince = 0; return; } } catch (e) {}
    var prep = loader.querySelector('.preparation');
    if (!prep || prep.hidden) { stallSince = 0; stallLast = ''; return; }
    var box = loader.querySelector('.load-error');
    if (box && !box.hidden && (box.textContent || '').trim()) { stallSince = 0; return; }
    var key = loaderKey(loader);
    if (!stallSince || key !== stallLast) {
      stallLast = key;
      stallSince = now;
      return;
    }
    if (now - stallSince < 20000) return;
    if (readLoss() >= 2) {
      showStallError();
    } else {
      recoverGraphics();
    }
  }

  function checkStable() {
    if (safe || stableTimer || recovering) return;
    var raceEl = document.getElementById('race');
    if (!raceEl || raceEl.hidden || raceEl.dataset.state !== 'title') return;
    var loaderEl = document.getElementById('loader');
    if (loaderEl && !loaderEl.hidden) {
      try { if (getComputedStyle(loaderEl).display !== 'none') return; } catch (e) {}
    }
    stableTimer = window.setTimeout(function () {
      stableTimer = 0;
      if (!safe && !recovering) writeLoss(0);
    }, 12000);
  }

  // React to the loader's error overlay. Graphics loss is recovered
  // automatically once the page is visible; any other failure retries once
  // without the billboard crowd so a crowd problem can never block playing.
  function watchLoadError() {
    var box = document.querySelector('#loader .load-error');
    if (!box || box.hidden) return;
    var msg = box.textContent || '';
    if (!msg.trim()) return;
    if (/Graphics interrupted/i.test(msg)) {
      if (document.hidden) { pendingGraphics = true; return; }
      if (!recovering) recoverGraphics();
      return;
    }
    if (/ASTC texture support|WebGL2|Loading stalled/i.test(msg)) return;
    var q = new URLSearchParams(location.search);
    if (q.has('noCrowd')) return;
    try {
      if (sessionStorage.getItem(FALLBACK_KEY) === '1') return;
      sessionStorage.setItem(FALLBACK_KEY, '1');
    } catch (e) {}
    try {
      var u = new URL(location.href);
      u.searchParams.set('noCrowd', '1');
      u.searchParams.delete('fresh');
      location.replace(u.href);
    } catch (e) {}
  }

  function start() {
    var root = document.documentElement;
    try {
      if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) {
        root.classList.add('nfg-standalone');
      }
    } catch (e) {}

    addProfileField();
    fixBoard();
    try {
      if (sessionStorage.getItem('nfg.build') !== '19') {
        sessionStorage.setItem('nfg.build', '19');
        sessionStorage.removeItem(LOSS_KEY);
        sessionStorage.removeItem(FALLBACK_KEY);
        memLoss = 0;
      }
    } catch (e) {}
    hiddenSeen = document.hidden;
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { hiddenSeen = true; return; }
      stallSince = Date.now();
      stallLast = '';
      if (pendingGraphics) { pendingGraphics = false; recoverGraphics(); }
    });
    window.setInterval(function () { checkStall(Date.now()); }, 1000);
    window.addEventListener('pagehide', function () { releaseGL(); });
    watchLoadError();
    document.addEventListener('click', function (ev) {
      var target = ev.target;
      var btn = target && target.closest ? target.closest('#loader button') : null;
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();
      writeLoss(0);
      pendingGraphics = false;
      recovering = false;
      stallShown = false;
      stallSince = 0;
      stallLast = '';
      releaseGL();
      window.setTimeout(freshReload, 70);
    }, true);
    try {
      var probe = document.createElement('canvas');
      var gl = probe.getContext('webgl2');
      var astc = !!(gl && gl.getExtension('WEBGL_compressed_texture_astc'));
      if (gl) {
        var lose = gl.getExtension('WEBGL_lose_context');
        if (lose) lose.loseContext();
      }
      if (!astc) {
        var loader = document.getElementById('loader');
        if (loader) {
          loader.querySelectorAll('.download,.preparation').forEach(function (n) { n.remove(); });
          var errBox = loader.querySelector('.load-error');
          var retry = loader.querySelector('button');
          if (errBox) {
            errBox.hidden = false;
            errBox.textContent = 'This edition needs WebGL2 and ASTC texture support, available on iPhone 6s and newer.';
          }
          if (retry) { retry.hidden = false; retry.onclick = function () { location.reload(); }; }
          loader.style.display = 'grid';
        }
      }
    } catch (e) {}
    try {
      new MutationObserver(function () { fixBoard(); watchLoadError(); checkStable(); }).observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['hidden']
      });
    } catch (e) {}

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      var hadController = !!navigator.serviceWorker.controller;
      if (hadController) {
        var swReloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          if (swReloaded) return;
          swReloaded = true;
          location.reload();
        });
      }
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
          if (reg && reg.update) reg.update().catch(function () {});
        }).catch(function (err) {
          console.warn('Offline cache unavailable', err);
        });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
