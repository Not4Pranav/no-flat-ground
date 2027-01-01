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
  var OFFLINE_NOTE = 'Local only — best times are saved on this device.';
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
  var MAPS = {
    genova: { label: 'Centro', place: 'Genova, Italy', drop: '72 m drop', splits: ['Garage Row', 'Garden Lane', 'Bank Exit'] },
    castelletto: { label: 'Castelletto', place: 'Genova, Italy', drop: '86 m drop', splits: ['Mura Tunnel', 'Piazza del Porto', 'Lanterna Wallride'] }
  };
  var mapId = q.get('map');
  if (!mapId) {
    try { mapId = localStorage.getItem('nfg.map'); } catch (e) {}
  }
  if (!mapId || !MAPS[mapId]) mapId = 'genova';
  var mapInfo = MAPS[mapId];
  var scoreMapId = mapId === 'castelletto' ? 'castelletto-v5' : mapId;
  var MOOD_KEY = 'nfg.mood';
  var requestedMood = q.get('mood');
  var mood = requestedMood === 'golden' || requestedMood === 'rain' || requestedMood === 'night' || requestedMood === 'day' ? requestedMood : null;
  if (!mood) {
    try { mood = localStorage.getItem(MOOD_KEY) || 'day'; } catch (e) { mood = 'day'; }
    if (mood !== 'golden' && mood !== 'rain' && mood !== 'night') mood = 'day';
  }
  var goldenMood = mood === 'golden';
  var DIFF_KEY = 'nfg.difficulty';
  var requestedDifficulty = q.get('difficulty');
  var difficulty = requestedDifficulty === 'clubman' || requestedDifficulty === 'relaxed' || requestedDifficulty === 'pro' ? requestedDifficulty : null;
  if (!difficulty) {
    try { difficulty = localStorage.getItem(DIFF_KEY) || 'pro'; } catch (e) { difficulty = 'pro'; }
    if (difficulty !== 'clubman' && difficulty !== 'relaxed') difficulty = 'pro';
  }
  var DETAIL_KEY = 'nfg.festivalDetail';
  var requestedDetail = q.get('festivalDetail');
  var festivalDetail = requestedDetail === 'reduced' || requestedDetail === 'off' || requestedDetail === 'full' ? requestedDetail : null;
  if (!festivalDetail) {
    try { festivalDetail = localStorage.getItem(DETAIL_KEY) || 'full'; } catch (e) { festivalDetail = 'full'; }
    if (festivalDetail !== 'reduced' && festivalDetail !== 'off') festivalDetail = 'full';
  }
  var ghostOn = true, perfGuardOn = true;
  try { ghostOn = localStorage.getItem('nfg.ghost') !== '0'; } catch (e) {}
  try { perfGuardOn = localStorage.getItem('nfg.perfGuard') !== '0'; } catch (e) {}
  var effectiveDetail = safe && festivalDetail === 'full' ? 'reduced' : festivalDetail;
  var ONLINE_KEY = 'nfg.online';
  var requestedOnline = q.get('online');
  var online = requestedOnline === '0' || requestedOnline === 'off' ? false :
    requestedOnline === '1' || requestedOnline === 'on' ? true : null;
  if (online === null) {
    try { online = localStorage.getItem(ONLINE_KEY) !== '0'; } catch (e) { online = true; }
  }
  try { document.documentElement.classList.toggle('nfg-local-only', !online); } catch (e) {}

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

  window.NFG = { profile: profile, lite: lite, safe: safe, lean: lean, coarse: coarse, tilt: false, tiltSteer: 0, touchSteer: false, mapId: mapId, gen: mapId === 'castelletto', genMood: mood, online: online, mapLabel: mapInfo.label, mapSplits: mapInfo.splits, difficulty: difficulty, festivalDetail: effectiveDetail, ghost: ghostOn, perfGuard: perfGuardOn };

  try {
    if (localStorage.getItem('nfg.gfxDefaults') !== '19') {
      localStorage.removeItem('salita.graphics');
      localStorage.setItem('nfg.gfxDefaults', '19');
    }
  } catch (e) {}

  // The Castelletto v3 rebuild starts a fresh local record book.
  try {
    if (localStorage.getItem('nfg.castellettoBoard') !== 'v5') {
      for (var ck = localStorage.length - 1; ck >= 0; ck--) {
        var key = localStorage.key(ck);
        if (key && key.indexOf('salita.castelletto') === 0) localStorage.removeItem(key);
      }
      localStorage.setItem('nfg.castellettoBoard', 'v5');
    }
  } catch (e) {}

  // Non-Pro Castelletto presets keep separate local records and ghosts.
  try {
    if (mapId === 'castelletto' && difficulty !== 'pro') {
      var rawGet = Storage.prototype.getItem, rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
      var mapKey = function (k) { return typeof k === 'string' && k.indexOf('salita.castelletto') === 0 && k.indexOf('salita.castelletto@') !== 0 ? k.replace('salita.castelletto', 'salita.castelletto@' + difficulty) : k; };
      Storage.prototype.getItem = function (k) { return rawGet.call(this, mapKey(k)); };
      Storage.prototype.setItem = function (k, v) { return rawSet.call(this, mapKey(k), v); };
      Storage.prototype.removeItem = function (k) { return rawRemove.call(this, mapKey(k)); };
    }
  } catch (e) {}

  // The original score worker has no CORS headers. When online best times are
  // enabled, route its requests through this site's same-origin leaderboard API;
  // local-only mode rejects them before the engine can reach the network.
  var rawFetch = window.fetch ? window.fetch.bind(window) : null;
  if (rawFetch) {
    window.fetch = function (input, init) {
      var target = typeof input === 'string' ? input : (input && input.url) || '';
      if (target.indexOf(SCORE_HOST) === -1) return rawFetch(input, init);
      if (!online || (mapId === 'castelletto' && difficulty !== 'pro')) return Promise.reject(new TypeError('Local only'));
      try {
        var src = new URL(target, location.href);
        var dest = new URL('/api/scores', location.origin);
        var keep = ['mode', 'limit', 'scope'];
        for (var i = 0; i < keep.length; i++) {
          var val = src.searchParams.get(keep[i]);
          if (val !== null) dest.searchParams.set(keep[i], val);
        }
        dest.searchParams.set('map', scoreMapId);
        var opts = {};
        if (init) {
          for (var key in init) {
            if (Object.prototype.hasOwnProperty.call(init, key)) opts[key] = init[key];
          }
        }
        if (opts.body && typeof opts.body === 'string') {
          try {
            var payload = JSON.parse(opts.body);
            if (payload && typeof payload === 'object') {
              payload.map = scoreMapId;
              opts.body = JSON.stringify(payload);
            }
          } catch (e) {}
        }
        return rawFetch(dest.href, opts);
      } catch (e) {
        return Promise.reject(e);
      }
    };
  }

  function settingsUrl(next) {
    var u = new URL(location.href);
    var p = u.searchParams;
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
    if (next.profile === 'lite') {
      for (var j = 0; j < LITE_KEYS.length; j++) {
        var key = LITE_KEYS[j];
        if (!p.has(key) && LITE_DEFAULTS[key] !== undefined) p.set(key, LITE_DEFAULTS[key]);
      }
      p.set(MARK, 'lite');
    }
    if (next.online) p.delete('online');
    else p.set('online', '0');
    if (mapId === 'castelletto') {
      if (next.mood && next.mood !== 'day') p.set('mood', next.mood);
      else p.delete('mood');
    }
    p.delete('fresh');
    var search = p.toString();
    return u.pathname + (search ? '?' + search : '') + u.hash;
  }

  function fixBoard() {
    if (online) return;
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
    var note = 'Lite uses the full-detail lean world for phones: real station lighting, local street reflections, screen-space AO and GI, edge antialiasing, 30 FPS. Safe drops decorations, reflections and heavy effects. Full restores full-quality effects and 60 FPS. Changing this reloads the game.';
    if (safe) note += ' Safe graphics is active — effects are reduced. Press Apply to restore normal graphics.';
    field.innerHTML =
      '<legend>Performance profile</legend><div>' +
      '<label><input type="radio" name="profile" value="lite"' + (lite ? ' checked' : '') + '><span>Lite</span></label>' +
      '<label><input type="radio" name="profile" value="full"' + (!lite ? ' checked' : '') + '><span>Full</span></label>' +
      '</div><small class="profile-note">' + note + '</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
  }

  var TILT_KEY = 'nfg.tilt';
  var TILT_HINT_KEY = 'nfg.tiltHint';
  var TILT_DEAD = 2;
  var TILT_FULL = 18;
  var TILT_NOTE = 'Off by default. Tilt the phone left or right to steer; drag the pad any time to take over.';
  var tiltOn = false;
  var tiltBase = null;
  var tiltListening = false;
  var tiltField = null;
  var tiltReady = false;

  try { tiltOn = localStorage.getItem(TILT_KEY) === '1'; } catch (e) {}
  window.NFG.tilt = tiltOn;

  function hasOrientation() {
    return typeof window.DeviceOrientationEvent !== 'undefined';
  }

  function needsMotionPermission() {
    return hasOrientation() && typeof window.DeviceOrientationEvent.requestPermission === 'function';
  }

  function tiltLateral(beta, gamma) {
    var angle = 0;
    try {
      angle = window.screen && screen.orientation && typeof screen.orientation.angle === 'number'
        ? screen.orientation.angle : (window.orientation || 0);
    } catch (e) {}
    angle = ((angle % 360) + 360) % 360;
    if (angle === 90) return beta;
    if (angle === 270) return -beta;
    if (angle === 180) return -gamma;
    return gamma;
  }

  function onTilt(ev) {
    if (!tiltOn || (ev.beta == null && ev.gamma == null)) return;
    var lateral = tiltLateral(ev.beta || 0, ev.gamma || 0);
    if (tiltBase === null) {
      // The first reading after enabling sets the neutral hold angle.
      tiltBase = lateral;
      window.NFG.tiltSteer = 0;
      return;
    }
    var delta = lateral - tiltBase;
    var mag = Math.max(0, Math.abs(delta) - TILT_DEAD) / TILT_FULL;
    if (mag > 1) mag = 1;
    var curve = mag * (0.56 + 0.44 * mag);
    window.NFG.tiltSteer = delta < 0 ? -curve : curve;
  }

  function showTiltHint() {
    try {
      if (localStorage.getItem(TILT_HINT_KEY) === '1') return;
      localStorage.setItem(TILT_HINT_KEY, '1');
    } catch (e) {}
    var old = document.getElementById('nfg-tilt-hint');
    if (old) old.remove();
    var el = document.createElement('div');
    el.id = 'nfg-tilt-hint';
    el.setAttribute('role', 'status');
    el.textContent = 'Tilt steering on — hold the phone comfortably to set center, then tilt left or right. Drag the pad any time to take over.';
    document.body.appendChild(el);
    window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 7000);
  }

  function startTilt() {
    if (!hasOrientation() || tiltListening) return;
    tiltListening = true;
    window.addEventListener('deviceorientation', onTilt);
    showTiltHint();
  }

  function stopTilt() {
    if (tiltListening) window.removeEventListener('deviceorientation', onTilt);
    tiltListening = false;
    tiltBase = null;
    window.NFG.tiltSteer = 0;
  }

  function paintTilt(note) {
    if (!tiltField) return;
    tiltField.note = note || TILT_NOTE;
    tiltField.small.textContent = tiltField.note;
  }

  function syncTiltForm() {
    if (!tiltField) return;
    tiltField.on.checked = !!tiltOn;
    tiltField.off.checked = !tiltOn;
    paintTilt();
  }

  function tiltFormOff() {
    if (!tiltField) return;
    tiltField.off.checked = true;
    tiltField.on.checked = false;
  }

  function saveTilt(on) {
    tiltOn = on;
    window.NFG.tilt = on;
    try { localStorage.setItem(TILT_KEY, on ? '1' : '0'); } catch (e) {}
    if (!on) stopTilt();
  }

  function denyTilt(note) {
    tiltReady = false;
    tiltFormOff();
    paintTilt(note);
  }

  function requestTiltPermissionFromForm() {
    if (!hasOrientation()) {
      denyTilt('This device does not report tilt. Touch drag still steers.');
      return;
    }
    if (!needsMotionPermission()) {
      tiltReady = true;
      paintTilt('Tilt steering will turn on when you press Apply.');
      return;
    }
    window.DeviceOrientationEvent.requestPermission().then(function (result) {
      if (!tiltField || !tiltField.on.checked) return;
      if (result === 'granted') {
        tiltReady = true;
        paintTilt('Motion access granted. Press Apply to turn on tilt steering.');
      } else {
        denyTilt('Motion access was not allowed. Allow it in Settings, or keep using touch drag.');
      }
    }).catch(function () {
      if (!tiltField || !tiltField.on.checked) return;
      denyTilt('Motion access is unavailable. Touch drag still steers.');
    });
  }

  function applyTiltFromForm() {
    if (!tiltField) return;
    if (!tiltField.on.checked) {
      saveTilt(false);
      return;
    }
    if (!hasOrientation()) {
      denyTilt('This device does not report tilt. Touch drag still steers.');
      return;
    }
    if (needsMotionPermission() && !tiltReady && !tiltOn) {
      denyTilt('Allow motion access to use tilt steering, then press Apply again.');
      return;
    }
    if (!tiltOn) saveTilt(true);
    startTilt();
    tiltReady = true;
  }

  function restoreTilt() {
    if (!tiltOn) return;
    if (!hasOrientation()) {
      saveTilt(false);
      return;
    }
    startTilt();
    if (needsMotionPermission()) {
      var askOnce = function () {
        window.removeEventListener('pointerdown', askOnce, true);
        window.removeEventListener('keydown', askOnce, true);
        if (!tiltOn) return;
        window.DeviceOrientationEvent.requestPermission().then(function (result) {
          if (result === 'granted') {
            tiltBase = null;
            startTilt();
          } else {
            saveTilt(false);
          }
        }).catch(function () {});
      };
      window.addEventListener('pointerdown', askOnce, true);
      window.addEventListener('keydown', askOnce, true);
    }
  }

  function addTiltField() {
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="tilt"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field tilt-field';
    field.innerHTML =
      '<legend>Tilt steering</legend><div>' +
      '<label><input type="radio" name="tilt" value="0"><span>Off</span></label>' +
      '<label><input type="radio" name="tilt" value="1"><span>On</span></label>' +
      '</div><small class="tilt-note">' + TILT_NOTE + '</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
    tiltField = {
      off: field.querySelector('input[value="0"]'),
      on: field.querySelector('input[value="1"]'),
      small: field.querySelector('.tilt-note'),
      note: TILT_NOTE
    };
    syncTiltForm();
    tiltField.on.addEventListener('change', function () {
      if (!tiltField.on.checked) return;
      tiltReady = false;
      requestTiltPermissionFromForm();
    });
    tiltField.off.addEventListener('change', function () {
      if (!tiltField.off.checked) return;
      tiltReady = false;
      paintTilt();
    });
    form.addEventListener('reset', function () {
      window.setTimeout(function () {
        tiltFormOff();
        tiltReady = false;
        paintTilt();
      }, 0);
    });
    var settings = document.getElementById('settings');
    if (settings) settings.addEventListener('click', function () { syncTiltForm(); });
  }

  window.addEventListener('orientationchange', function () { tiltBase = null; });
  try {
    if (screen.orientation && screen.orientation.addEventListener) {
      screen.orientation.addEventListener('change', function () { tiltBase = null; });
    }
  } catch (e) {}

  function switchMap(id) {
    if (id === mapId || !MAPS[id]) return;
    try { localStorage.setItem('nfg.map', id); } catch (e) {}
    try {
      var next = new URL(location.href);
      if (id === 'genova') {
        next.searchParams.delete('map');
        next.searchParams.delete('mood');
      } else {
        next.searchParams.set('map', id);
        if (goldenMood) next.searchParams.set('mood', 'golden');
        else next.searchParams.delete('mood');
      }
      next.searchParams.delete('fresh');
      location.href = next.href;
    } catch (e) {
      location.reload();
    }
  }

  function switchMood(nextMood) {
    if (nextMood === mood) return;
    try { localStorage.setItem(MOOD_KEY, nextMood); } catch (e) {}
    try {
      var next = settingsUrl({ profile: profile, online: online, mood: nextMood });
      location.href = next;
    } catch (e) {
      location.reload();
    }
  }

  function addMoodField() {
    if (mapId !== 'castelletto') return;
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="mood"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field mood-field';
    var opts = [['day', 'Day'], ['golden', 'Golden hour'], ['rain', 'Rain squall'], ['night', 'Festival Night']];
    field.innerHTML =
      '<legend>Castelletto weather and mood</legend><div>' +
      opts.map(function (o) { return '<label><input type="radio" name="mood" value="' + o[0] + '"' + (mood === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') +
      '</div><small class="mood-note">Day, Golden hour, Rain squall or Festival Night. Weather changes how the map looks and sounds, not how the bike handles. Changing this reloads the map.</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
  }

  function addDifficultyField() {
    if (mapId !== 'castelletto') return;
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="difficulty"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field difficulty-field';
    var opts = [['pro', 'Pro'], ['clubman', 'Clubman'], ['relaxed', 'Relaxed']];
    field.innerHTML =
      '<legend>Castelletto difficulty</legend><div>' +
      opts.map(function (o) { return '<label><input type="radio" name="difficulty" value="' + o[0] + '"' + (difficulty === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') +
      '</div><small class="difficulty-note">Pro is the full hard course. Clubman and Relaxed soften wet grip, crashes, landings and bridge bounce and keep their own local records and ghosts. Changing this reloads the map.</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
  }

  function addDetailField() {
    if (mapId !== 'castelletto') return;
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="festivalDetail"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field detail-field';
    var opts = [['full', 'Full'], ['reduced', 'Reduced'], ['off', 'Off']];
    field.innerHTML =
      '<legend>Festival detail</legend><div>' +
      opts.map(function (o) { return '<label><input type="radio" name="festivalDetail" value="' + o[0] + '"' + (festivalDetail === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') +
      '</div><small class="detail-note">Reduced hides the largest festival spectacles and firework bursts; Off hides all animated festival and life groups. Safe mode automatically reduces detail. Changing this reloads the map.</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
  }

  function addGameplayFields() {
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="ghost"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field gameplay-field';
    field.innerHTML =
      '<legend>Ghost and performance guard</legend><div>' +
      '<label><input type="radio" name="ghost" value="1"' + (ghostOn ? ' checked' : '') + '><span>Ghost on</span></label>' +
      '<label><input type="radio" name="ghost" value="0"' + (!ghostOn ? ' checked' : '') + '><span>Ghost off</span></label>' +
      '<label><input type="radio" name="perfGuard" value="1"' + (perfGuardOn ? ' checked' : '') + '><span>Guard on</span></label>' +
      '<label><input type="radio" name="perfGuard" value="0"' + (!perfGuardOn ? ' checked' : '') + '><span>Guard off</span></label>' +
      '</div><small class="gameplay-note">Ghost shows your local best line. Performance guard trims optional atmosphere effects and large festival detail if the frame rate drops.</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
  }

  function addOnlineField() {
    var form = document.querySelector('#graphics form');
    if (!form || form.querySelector('input[name="online"]')) return;
    var field = document.createElement('fieldset');
    field.className = 'profile-field online-field';
    field.innerHTML =
      '<legend>Best times</legend><div>' +
      '<label><input type="radio" name="online" value="1"' + (online ? ' checked' : '') + '><span>Online</span></label>' +
      '<label><input type="radio" name="online" value="0"' + (!online ? ' checked' : '') + '><span>Local only</span></label>' +
      '</div><small class="online-note">Online shows Worldwide and country top ten lists and lets you post a rider name, time and country. Local only keeps best times on this device. Offline play works either way. Changing this reloads the game.</small>';
    var footer = form.querySelector('footer');
    if (footer) footer.before(field); else form.append(field);
  }

  function switchOnline(nextOnline) {
    try { localStorage.setItem(ONLINE_KEY, nextOnline ? '1' : '0'); } catch (e) {}
    try {
      location.href = settingsUrl({ profile: profile, online: nextOnline, mood: mood });
    } catch (e) {
      location.reload();
    }
  }

  function addMapPicker() {
    var lobby = document.querySelector('.lobby');
    if (!lobby) return;
    var existing = lobby.querySelector('.map-picker');
    if (existing) existing.remove();
    var wrap = document.createElement('div');
    wrap.className = 'map-picker';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Course');
    Object.keys(MAPS).forEach(function (id) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = MAPS[id].label;
      b.setAttribute('aria-pressed', String(id === mapId));
      b.addEventListener('click', function () { switchMap(id); });
      wrap.appendChild(b);
    });
    var options = lobby.querySelector('.options');
    if (options && options.parentNode) options.parentNode.insertBefore(wrap, options);
    else lobby.appendChild(wrap);
    var place = document.getElementById('meta-place');
    if (place) place.textContent = mapInfo.place;
    var drop = document.getElementById('meta-drop');
    if (drop) drop.textContent = mapInfo.drop;
  }

  var settingsSubmitting = false;
  function onSettingsSubmit() {
    if (settingsSubmitting) return;
    var form = document.querySelector('#graphics form');
    if (!form) return;
    var pPick = form.querySelector('input[name="profile"]:checked');
    var oPick = form.querySelector('input[name="online"]:checked');
    var mPick = form.querySelector('input[name="mood"]:checked');
    var dPick = form.querySelector('input[name="difficulty"]:checked');
    var detPick = form.querySelector('input[name="festivalDetail"]:checked');
    var gPick = form.querySelector('input[name="ghost"]:checked');
    var pgPick = form.querySelector('input[name="perfGuard"]:checked');
    var nextProfile = pPick ? (pPick.value === 'full' ? 'full' : 'lite') : profile;
    var nextOnline = oPick ? oPick.value === '1' : online;
    var nextMood = mPick ? mPick.value : mood;
    if (nextMood !== 'golden' && nextMood !== 'rain' && nextMood !== 'night') nextMood = 'day';
    var nextDifficulty = dPick ? dPick.value : difficulty;
    if (nextDifficulty !== 'clubman' && nextDifficulty !== 'relaxed') nextDifficulty = 'pro';
    var nextDetail = detPick ? detPick.value : festivalDetail;
    if (nextDetail !== 'reduced' && nextDetail !== 'off') nextDetail = 'full';
    var nextGhost = gPick ? gPick.value === '1' : ghostOn;
    var nextPerf = pgPick ? pgPick.value === '1' : perfGuardOn;
    applyTiltFromForm();
    var needsReload = safe || nextProfile !== profile || nextOnline !== online ||
      (mapId === 'castelletto' && (nextMood !== mood || nextDifficulty !== difficulty || nextDetail !== festivalDetail));
    try {
      localStorage.setItem('nfg.profile', nextProfile);
      localStorage.setItem(ONLINE_KEY, nextOnline ? '1' : '0');
      if (mapId === 'castelletto') {
        localStorage.setItem(MOOD_KEY, nextMood);
        localStorage.setItem(DIFF_KEY, nextDifficulty);
        localStorage.setItem(DETAIL_KEY, nextDetail);
      }
      localStorage.setItem('nfg.ghost', nextGhost ? '1' : '0');
      localStorage.setItem('nfg.perfGuard', nextPerf ? '1' : '0');
      if (nextProfile !== profile) localStorage.removeItem('salita.graphics');
    } catch (e) {}
    if (!needsReload) {
      try { window.NFG.ghost = nextGhost; window.NFG.perfGuard = nextPerf; } catch (e) {}
      return;
    }
    settingsSubmitting = true;
    var target = settingsUrl({ profile: nextProfile, online: nextOnline, mood: nextMood });
    window.setTimeout(function () { location.href = target; }, 80);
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

  function recoverGraphics(backgroundLoss) {
    if (recovering) return;
    var count = readLoss();
    if (count >= 2) return;
    // A loss after the page was hidden is usually just the web view dropping
    // the idle context; assets are cached, so a short foreground reload fixes it.
    // A loss while continuously visible means memory pressure: go to Safe mode.
    var toSafe = safe || (!backgroundLoss && (count >= 1 || !hiddenSeen));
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
    try {
      var raceEl = document.getElementById('race');
      if (raceEl && !raceEl.hidden && raceEl.dataset.state) { stallSince = 0; stallLast = ''; return; }
      var bars = prep.querySelectorAll('progress');
      for (var bi = 0; bi < bars.length; bi++) {
        if (bars[bi].value >= 100) { stallSince = 0; stallLast = ''; return; }
      }
    } catch (e) {}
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
      recoverGraphics(false);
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
      if (!recovering) recoverGraphics(false);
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

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = sec - m * 60;
    return m + ':' + (s < 10 ? '0' : '') + s.toFixed(2);
  }
  function medalTargets() {
    var assisted = false;
    try { assisted = (localStorage.getItem('salita.' + mapId + '.braking') || localStorage.getItem('salita.genova.braking') || 'manual') === 'assisted'; } catch (e) {}
    var diffScale = 1;
    try { diffScale = difficulty === 'relaxed' ? 1.18 : difficulty === 'clubman' ? 1.08 : 1; } catch (e) {}
    var base = mapId === 'castelletto'
      ? (assisted ? { gold: 50, silver: 60, bronze: 74 } : { gold: 55, silver: 66, bronze: 82 })
      : (assisted ? { gold: 34, silver: 39, bronze: 47 } : { gold: 38, silver: 44, bronze: 53 });
    return { gold: base.gold * diffScale, silver: base.silver * diffScale, bronze: base.bronze * diffScale };
  }
  function medalFor(t) {
    var m = medalTargets();
    if (t <= m.gold) return { name: 'Gold', cls: 'gold', targets: m };
    if (t <= m.silver) return { name: 'Silver', cls: 'silver', targets: m };
    if (t <= m.bronze) return { name: 'Bronze', cls: 'bronze', targets: m };
    return { name: 'Finisher', cls: 'finisher', targets: m };
  }
  function enhanceResults() {
    var race = document.getElementById('race');
    if (!race) return;
    var state = race.dataset.state;
    var result = document.querySelector('.result');
    if (!result) return;
    var med = result.querySelector('.nfg-medals');
    if (state !== 'finished') { if (med) med.remove(); return; }
    var timeEl = result.querySelector('h2');
    var txt = timeEl ? (timeEl.textContent || '') : '';
    var m = txt.match(/(\d+):(\d+(?:\.\d+)?)/);
    if (!m) return;
    var t = parseInt(m[1], 10) * 60 + parseFloat(m[2]);
    var info = medalFor(t);
    if (!med) {
      med = document.createElement('div');
      med.className = 'nfg-medals';
      result.appendChild(med);
    }
    var html = '<b class="nfg-medal ' + info.cls + '">' + info.name + '</b><span>Gold ' + fmtTime(info.targets.gold) +
      ' · Silver ' + fmtTime(info.targets.silver) + ' · Bronze ' + fmtTime(info.targets.bronze) + '</span>';
    if (med.__nfgHtml !== html) { med.__nfgHtml = html; med.innerHTML = html; }
  }
  function enhanceSplits() {
    var dlg = document.getElementById('splits');
    if (!dlg || !dlg.open) return;
    var box = dlg.querySelector('.nfg-medal-targets');
    if (!box) {
      box = document.createElement('div');
      box.className = 'nfg-medal-targets';
      var tbl = dlg.querySelector('table');
      if (tbl && tbl.parentNode) tbl.parentNode.insertBefore(box, tbl); else dlg.appendChild(box);
    }
    var targets = medalTargets();
    var txt = 'Targets — Gold ' + fmtTime(targets.gold) + ' · Silver ' + fmtTime(targets.silver) + ' · Bronze ' + fmtTime(targets.bronze);
    if (box.textContent !== txt) box.textContent = txt;
  }
  function initPhotoMode() {
    var style = document.createElement('style');
    style.textContent =
      'body.nfg-photo #race{visibility:hidden!important}body.nfg-photo #loader{display:none!important}' +
      '#nfg-photo-ui{display:none;position:fixed;inset:0;pointer-events:none;z-index:9999;font:13px -apple-system,system-ui,sans-serif}' +
      'body.nfg-photo #nfg-photo-ui{display:block}' +
      '#nfg-photo-ui .nfg-panel{pointer-events:auto;position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;max-width:94vw;padding:10px 12px;border-radius:14px;background:rgba(12,16,20,.78);color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.45)}' +
      '#nfg-photo-ui button{min-height:44px;padding:0 14px;border:0;border-radius:10px;background:#d8ff00;color:#111;font:700 13px -apple-system,system-ui,sans-serif}' +
      '#nfg-photo-ui button.alt{background:#232b34;color:#eef2f4}' +
      '#nfg-photo-ui input[type=range]{width:120px;accent-color:#d8ff00}' +
      '#nfg-photo-ui .hint{position:absolute;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);padding:6px 12px;border-radius:999px;background:rgba(12,16,20,.55);color:#eef2f4;font-size:12px}' +
      '.nfg-medals{margin-top:8px;display:flex;flex-direction:column;gap:3px;align-items:center;font:12px -apple-system,system-ui,sans-serif;color:#e8e8e1}' +
      '.nfg-medal{display:inline-block;padding:2px 9px;border-radius:999px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}' +
      '.nfg-medal.gold{background:#f5c84c;color:#281d00}.nfg-medal.silver{background:#cfd6dd;color:#182026}.nfg-medal.bronze{background:#cd8a55;color:#261407}.nfg-medal.finisher{background:#39434d;color:#dce5ea}' +
      '.nfg-medal-targets{margin:10px 0;padding:8px 10px;border-radius:8px;background:rgba(216,255,0,.09);color:#e7e8df;font:12px -apple-system,system-ui,sans-serif}';
    document.head.appendChild(style);
    var ui = document.createElement('div');
    ui.id = 'nfg-photo-ui';
    ui.innerHTML =
      '<div class="hint">Drag to look around · use the slider to zoom</div>' +
      '<div class="nfg-panel"><button id="nfg-photo-shot">Save photo</button>' +
      '<input id="nfg-photo-zoom" type="range" min="2.1" max="8.5" step="0.1" value="4.6" aria-label="Photo zoom">' +
      '<button class="alt" id="nfg-photo-reset">Reset</button><button class="alt" id="nfg-photo-close">Exit photo</button></div>';
    document.body.appendChild(ui);
    var drag = null, pinch = null;
    function open() {
      var g = window.NFG && window.NFG.genGlobal;
      if (!g || !g.photo) return;
      g.photo.open();
      ui.querySelector('#nfg-photo-zoom').value = String(g.photo.dist);
    }
    function close() {
      var g = window.NFG && window.NFG.genGlobal;
      if (g && g.photo) g.photo.close();
      document.body.classList.remove('nfg-photo');
      drag = null;
    }
    function photoOn() {
      var g = window.NFG && window.NFG.genGlobal;
      return !!(g && g.photo && g.photo.on);
    }
    document.addEventListener('pointerdown', function (ev) {
      if (!photoOn()) return;
      if (ev.target && ev.target.closest && ev.target.closest('#nfg-photo-ui')) return;
      drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
      try { ev.target.setPointerCapture && ev.target.setPointerCapture(ev.pointerId); } catch (e) {}
    }, true);
    document.addEventListener('pointermove', function (ev) {
      if (!photoOn() || !drag || ev.pointerId !== drag.id) return;
      var g = window.NFG && window.NFG.genGlobal;
      if (!g || !g.photo) return;
      g.photo.orbit(ev.clientX - drag.x, ev.clientY - drag.y);
      drag.x = ev.clientX; drag.y = ev.clientY;
      ev.preventDefault();
    }, true);
    document.addEventListener('pointerup', function (ev) { if (drag && ev.pointerId === drag.id) drag = null; }, true);
    document.addEventListener('pointercancel', function () { drag = null; }, true);
    document.addEventListener('wheel', function (ev) {
      if (!photoOn()) return;
      var g = window.NFG && window.NFG.genGlobal;
      if (g && g.photo) { g.photo.zoom(ev.deltaY * 0.001); ui.querySelector('#nfg-photo-zoom').value = String(g.photo.dist); ev.preventDefault(); }
    }, { passive: false, capture: true });
    ui.querySelector('#nfg-photo-zoom').addEventListener('input', function (ev) {
      var g = window.NFG && window.NFG.genGlobal;
      if (g && g.photo) g.photo.dist = parseFloat(ev.target.value) || 4.6;
    });
    ui.querySelector('#nfg-photo-shot').addEventListener('click', function () {
      var g = window.NFG && window.NFG.genGlobal;
      if (g && g.photo) g.photo.capture();
    });
    ui.querySelector('#nfg-photo-reset').addEventListener('click', function () {
      var g = window.NFG && window.NFG.genGlobal;
      if (g && g.photo) { g.photo.reset(); ui.querySelector('#nfg-photo-zoom').value = String(g.photo.dist); }
    });
    ui.querySelector('#nfg-photo-close').addEventListener('click', close);
    window.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && photoOn()) { close(); ev.preventDefault(); }
    }, true);
    // Photo button on the pause menu.
    var btn = document.createElement('button');
    btn.id = 'nfg-photo-open';
    btn.type = 'button';
    btn.className = 'launch';
    btn.innerHTML = 'Photo mode <span aria-hidden="true">◉</span>';
    btn.addEventListener('click', function () { open(); });
    function syncPause() {
      var race = document.getElementById('race');
      var paused = race && race.dataset.state === 'paused';
      if (!paused && photoOn()) close();
      var opts = document.querySelector('#race .options');
      if (paused && opts && !opts.querySelector('#nfg-photo-open')) opts.appendChild(btn);
      if (!paused && btn.parentNode) btn.remove();
    }
    try {
      var race = document.getElementById('race');
      if (race) new MutationObserver(syncPause).observe(race, { attributes: true, attributeFilter: ['data-state'] });
      var res = document.querySelector('.result');
      if (res) new MutationObserver(enhanceResults).observe(res, { childList: true, subtree: true, characterData: true });
      var dlg = document.getElementById('splits');
      if (dlg) new MutationObserver(enhanceSplits).observe(dlg, { attributes: true, childList: true, subtree: true });
      var hud = document.getElementById('race');
      if (hud) new MutationObserver(enhanceResults).observe(hud, { attributes: true, attributeFilter: ['data-state'] });
    } catch (e) {}
    setInterval(function () { syncPause(); enhanceResults(); enhanceSplits(); }, 800);
  }
  function initPerfStatus() {
    var note = document.querySelector('.gameplay-field .gameplay-note');
    if (!note) return;
    var span = document.createElement('span');
    span.id = 'nfg-perf-status';
    span.style.display = 'block';
    span.style.marginTop = '4px';
    note.appendChild(span);
    setInterval(function () {
      var ps = window.NFG && window.NFG.perfStats;
      span.textContent = ps ? ('Performance: ' + ps.fps + ' FPS · guard ' + (window.NFG.perfGuard === false ? 'off' : 'on') + (ps.scale < 1 ? ' · effects reduced' : '')) : ('Performance guard ' + (window.NFG.perfGuard === false ? 'off' : 'on'));
    }, 1000);
  }

  function start() {
    var root = document.documentElement;
    try {
      if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) {
        root.classList.add('nfg-standalone');
      }
    } catch (e) {}

    addProfileField();
    addOnlineField();
    addMoodField();
    addDifficultyField();
    addDetailField();
    addGameplayFields();
    addTiltField();
    restoreTilt();
    initPhotoMode();
    initPerfStatus();
    var graphicsForm = document.querySelector('#graphics form');
    if (graphicsForm && !graphicsForm.dataset.nfgSubmit) {
      graphicsForm.dataset.nfgSubmit = '1';
      graphicsForm.addEventListener('submit', onSettingsSubmit);
    }
    addMapPicker();
    fixBoard();
    try {
      if (sessionStorage.getItem('nfg.build') !== '53') {
        sessionStorage.setItem('nfg.build', '53');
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
      if (pendingGraphics) { pendingGraphics = false; recoverGraphics(true); }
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
