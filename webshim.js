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
  const settings = Object.assign({ name: '', ais: 3, dodge: false, easy: false, confirm: false, speed: 2, char: null }, (() => { try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch (e) { return {}; } })());
  function save() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* */ } }

  function view() {
    if (!game || me < 0) return null;
    const v = game.playerView(me);
    v.speed = settings.speed; v.confirmAI = game.confirmAI; v.mode = 'handy';
    v.ackMe = !!(game.ack && game.ack.need.has(KEY));
    return v;
  }
  function push() { timer = null; const v = view(); if (v) for (const f of listeners.slice()) { try { f(v); } catch (e) { console.error(e); } } }
  function schedule() { if (!timer) timer = setTimeout(push, 40); }

  // ---- ersetzt common.js: B.post und B.listen ----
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
      case '/api/setup':
        if (body.speed != null) { settings.speed = Math.max(0, Math.min(4, body.speed | 0)); game.setSpeed(SPEED_F[settings.speed]); save(); }
        if (body.confirmAI != null) { settings.confirm = !!body.confirmAI; game.confirmAI = settings.confirm; if (!game.confirmAI) game.ackAll(); save(); }
        schedule(); return ok();
    }
    return fail('Das gibt es in der Webseiten-Version nicht.');
  };

  function aiNames() { return ['Django', 'Ringo', 'Sartana', 'Trinity', 'Sabata', 'Tuco', 'Cheyenne']; }
  function stop() { if (game) { game.removeAllListeners(); game = null; me = -1; } }
  function start() {
    stop();
    const seats = [{ name: settings.name || 'Du', token: KEY, ai: false, char: settings.char || null }];
    for (let j = 0; j < settings.ais; j++) seats.push({ name: aiNames()[j], ai: true });
    game = new Game({ seats, dodgeCity: settings.dodge, easy: settings.easy, confirmAI: settings.confirm, notices: true });
    game.setSpeed(SPEED_F[settings.speed]);
    game.ackKeys = () => [KEY];
    me = game.players.find(p => p.token === KEY).i;
    game.on('change', schedule);
    game.run().catch(e => { console.error(e); });
    push();
  }
  function allowed() { return settings.dodge ? Object.keys(CHARS) : BASE_CHARS.slice(); }
  window.BangWeb = { settings, save, start, stop, allowed, isRunning: () => !!game, view, _test: { game: () => game, push } };
})();
