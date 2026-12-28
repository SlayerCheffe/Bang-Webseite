'use strict';
// BANG! Webseite (Einzelspieler im Browser). Ersetzt den Server: gleiche Schnittstelle für handy.js (B.post / B.listen),
// aber das Spiel (engine.js, ai.js, hint.js = derselbe Code wie im Server) läuft direkt in dieser Seite.
(function () {
  const M = window.BangMods;
  const { Game, CHARS, BASE_CHARS } = M.engine;
  const { hintFor } = M.hint;
  const KEY = 'web';
  const SPEED_F = [3, 2, 1, 0.5, 0.27];
  const SETTINGS_KEY = 'bangWebSettings';
  let game = null, me = -1, listeners = [], timer = null;
  const SAVE_KEY = 'bangWebSave';
  const settings = Object.assign({ name: '', names: [], ais: 4, dodge: true, easy: false, confirm: false, speed: 1, char: null,
    hard: false, manualDraw: false, info: true, marker: 1, sound: true, music: true, bubbles: true, tour: '' }, (() => { try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch (e) { return {}; } })());
  // einmalig auf die neuen Vorgaben stellen: langsam, Dodge City, 4 Computergegner
  if (settings.std !== 1) Object.assign(settings, { std: 1, ais: 4, dodge: true, speed: 1 });
  if (settings.name && !settings.names.length) settings.names = [settings.name];
  function save() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* */ } }

  // ---- Autosave im Browser (localStorage); ein Spiel ohne Speicher läuft einfach weiter ----
  function readSave() { try { const j = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return j && j.snap ? j : null; } catch (e) { return null; } }
  function writeSave(snap, extra) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(Object.assign({ snap, t: Date.now() }, extra))); } catch (e) { /* Speicher voll oder gesperrt */ } }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* */ } }
  let mode = { kind: 'normal' };   // normal | practice (role)

  // ---- Statistik, Erfolge und Turnier (bleiben im Browser) ----
  const X = window.BangX;
  const readJson = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* */ } };
  const stats = () => readJson('bangStats', { games: [], ach: {} });
  const tour = () => readJson('bangTour', null);
  function setTour(t) { t ? writeJson('bangTour', t) : (() => { try { localStorage.removeItem('bangTour'); } catch (e) { /* */ } })(); }
  let lastEarned = [];
  function record() {
    if (mode.kind !== 'normal' || !game || !game.over || game._recorded) return;
    game._recorded = true;
    const v = game.playerView(me), st = stats();
    st.games = st.games.concat(X.records(v)).slice(-500);
    lastEarned = [];
    for (const [name, ids] of Object.entries(X.earnedIn(v))) {
      const have = st.ach[name] || [];
      for (const id of ids) if (!have.includes(id)) { have.push(id); lastEarned.push(X.ACHIEVEMENTS.find(a => a[0] === id)[1]); }
      st.ach[name] = have;
    }
    writeJson('bangStats', st);
    const t = tour();
    if (t && !t.done) { X.addRound(t, v); setTour(t); }
  }

  function view() {
    if (!game || me < 0) return null;
    const v = game.playerView(me);
    v.speed = settings.speed; v.confirmAI = game.confirmAI; v.mode = 'handy';
    v.ackMe = !!(game.ack && game.ack.need.has(KEY));
    v.bubbles = settings.bubbles !== false; v.mode2 = mode.kind; v.practiceRole = mode.role || null; v.started = started;
    return v;
  }
  function push() { timer = null; const v = view(); if (v) for (const f of listeners.slice()) { try { f(v); } catch (e) { console.error(e); } } }
  function schedule() { if (!timer) timer = setTimeout(push, 40); }

  // ---- ersetzt common.js: B.post und B.listen ----
  B.protocol = function () { return game ? Promise.resolve(JSON.parse(JSON.stringify(game.protocol()))) : Promise.reject('Kein Spiel.'); };
  B.listen = function (query, cb) { listeners.push(cb); const v = view(); if (v) cb(v); };
  B.post = function (url, body) {
    body = body || {};
    const ok = (x) => Promise.resolve(x || { ok: true });
    const fail = (m) => Promise.reject(m);
    if (!game) return fail('Kein Spiel');
    switch (url) {
      case '/api/answer': return game.answer(me, body.id, body.answer) ? ok() : fail('Diese Eingabe ist gerade nicht möglich.');
      case '/api/hint': { let h = null; try { h = hintFor(game, me); } catch (e) { console.error(e); } return h ? ok(h) : fail('Gerade musst du nichts entscheiden.'); }
      case '/api/ack': game.ackFrom(KEY, body.id); return ok();
      case '/api/pause': game.setPaused(body.on); return ok();
      case '/api/turbo': game.setTurbo(body.on); return ok();
      case '/api/reading': if (game) game.setReading(body.cid, body.me, body.on); return ok();
      case '/api/skip': return game.fastForward() ? ok() : fail('Überspringen geht erst, wenn du ausgeschieden bist.');
      case '/api/setup':
        if (body.bubbles != null) { settings.bubbles = !!body.bubbles; save(); }
        if (body.speed != null) { settings.speed = Math.max(0, Math.min(4, body.speed | 0)); game.setSpeed(SPEED_F[settings.speed]); save(); }
        if (body.hard != null) { settings.hard = !!body.hard; game.hard = settings.hard; save(); }
        if (body.manualDraw != null) { settings.manualDraw = !!body.manualDraw; game.manualDraw = settings.manualDraw; save(); }
        if (body.confirmAI != null) { settings.confirm = !!body.confirmAI; game.confirmAI = settings.confirm; if (!game.confirmAI) game.ackAll(); save(); }
        schedule(); return ok();
    }
    return fail('Das gibt es in der Webseiten-Version nicht.');
  };

  function aiNames() { return ['Django', 'Ringo', 'Sartana', 'Trinity', 'Sabata', 'Tuco', 'Cheyenne']; }
  function stop() { if (game) { game.removeAllListeners(); game = null; me = -1; } }
  let started = false, resumeFlag = false;
  function attach(opts, m) {
    stop(); mode = m || { kind: 'normal' };
    game = new Game(opts);
    game.setSpeed(SPEED_F[settings.speed]);
    game.ackKeys = () => [KEY];
    me = game.players.find(p => p.token === KEY).i;
    game.on('change', schedule);
    game.on('over', () => { clearSave(); record(); });
    if (mode.kind === 'normal') game.onSave = (snap) => writeSave(snap, { opts: { confirmAI: game.confirmAI, hard: game.hard, manualDraw: game.manualDraw, notices: true }, name: settings.name });
    started = false;
    push();
  }
  function gameOptsFromSettings() {
    const seats = [{ name: settings.name || 'Du', token: KEY, ai: false, char: settings.char || null }];
    for (let j = 0; j < settings.ais; j++) seats.push({ name: aiNames()[j], ai: true });
    return { seats, dodgeCity: settings.dodge, easy: settings.easy, confirmAI: settings.confirm, notices: true, hard: settings.hard, manualDraw: settings.manualDraw };
  }
  // Das Spiel wird nur vorbereitet; erst begin() (Knopf „Los geht’s“) lässt es laufen
  function start() {
    const opts = gameOptsFromSettings();
    if (settings.tour !== '') {
      const t = tour();
      if (!t || t.done || !X.fits(t, opts.seats.map(s => s.name))) setTour(X.newTournament(+settings.tour));
    } else setTour(null);
    attach(opts, { kind: 'normal' });
  }
  function begin() {
    if (!game || started) return; started = true;
    game.run(resumeFlag).catch(e => { console.error(e); });
    resumeFlag = false; push();
  }
  function hasSave() { return !!readSave(); }
  function resume() {
    const sv = readSave(); if (!sv) return false;
    try {
      attach(Object.assign({ restore: sv.snap, seats: [], aiDelay: 700 }, sv.opts || {}, { dodgeCity: sv.snap.dodgeCity, easy: sv.snap.easy }), { kind: 'normal' });
      resumeFlag = true; return true;
    } catch (e) { console.error(e); clearSave(); stop(); return false; }
  }
  function practice(role) {
    const U = window.BangUebung;
    attach(U.gameOpts(role, settings.name || 'Du', KEY), { kind: 'practice', role });
  }
  // Neustart: gleiche Spieler und Charaktere, neue Rollen
  function restart() {
    if (!game || mode.kind !== 'normal') return false;
    const o = game.restartOpts(); o.hard = settings.hard; o.manualDraw = settings.manualDraw;
    clearSave(); attach(o, { kind: 'normal' }); return true;
  }
  function guide(v) { return mode.kind === 'practice' && window.BangUebung ? window.BangUebung.guideText(mode.role, v, (t) => B.types[t] && B.types[t].schluessel) : ''; }
  function allowed() { return settings.dodge ? Object.keys(CHARS) : BASE_CHARS.slice(); }
  window.BangWeb = { stats, tour, setTour, earned: () => lastEarned, settings, save, start, begin, stop, resume, hasSave, clearSave, practice, restart, guide, mode: () => mode, allowed, isRunning: () => !!game, view, _test: { game: () => game, push } };
})();
