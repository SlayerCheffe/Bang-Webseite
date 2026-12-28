'use strict';
// BANG! Webseite (ab Version 1.3): Tisch im Querformat nach dem Vorbild des Original-iPad-Spiels
// (Anordnung, Sektorlinien aus den Original-Texturen, Kartenfächer, Energiebogen, eigene Karten unten),
// Textversion im Hochformat und Kartenanimationen (Ausspielen in der Tischmitte, Reaktionen, Ziehen vom Stapel).
// Spiellogik und Daten kommen unverändert aus playerView() (engine.js) über webshim.js.
(function () {
  const root = document.getElementById('board');
  const fxl = document.createElement('div'); fxl.id = 'fxlayer';
  // #board enthält die Tischfläche (#tb, wird neu gezeichnet) und darüber die Animationsebene (bleibt bestehen)
  let tb = null;
  function tbl() { if (!tb || !tb.isConnected) { root.innerHTML = '<div id="tb"></div>'; tb = root.firstChild; root.appendChild(fxl); } return tb; }
  const probe = document.createElement('div'); probe.id = 'safeprobe'; document.body.appendChild(probe);
  const QS = new URLSearchParams(location.search);
  const DBG_INSET = QS.get('inset') ? QS.get('inset').split(',').map(Number) : null;   // nur für Tests: links,rechts,oben,unten
  const SPEED_F = [3, 2, 1, 0.5, 0.27];
  let S = null;
  const freshUi = () => ({ guess: {}, guessFor: null, sel: null, reqId: null, picks: [], hint: null, msg: '', abOpen: false, handScroll: 0,
    fxSeq: -1, act: null, actTimer: 0, hidden: new Set(), discUnder: null, textScroll: 0, text: false });
  let ui = freshUi();
  // Fernseher: nur zuschauen. Alle Spieler sitzen wie Gegner am Tisch, keine eigenen Karten und Knöpfe; Töne kommen aus tv.js.
  const SPEC = !!window.BangSpectator;
  const WS = () => (window.BangWeb && BangWeb.settings) || (SPEC ? { marker: 1, info: true } : {});
  // ---------- Töne und Musik (Web Audio: nach dem ersten Antippen erlaubt auch Safari das Abspielen) ----------
  let actx = null, gainMain = null, musicSrc = null, boardOn = false;
  const bufs = {};
  function audioUnlock() {
    if (actx) { if (actx.state === 'suspended') actx.resume(); return; }
    try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; actx = new AC(); gainMain = actx.createGain(); gainMain.connect(actx.destination); if (actx.state === 'suspended') actx.resume(); } catch (e) { actx = null; return; }
    audioSync();
  }
  function loadBuf(n) {
    if (!bufs[n]) bufs[n] = fetch('assets/toene/' + n + '.mp3').then(r => r.arrayBuffer()).then(b => new Promise((res, rej) => actx.decodeAudioData(b, res, rej))).catch(() => null);
    return bufs[n];
  }
  function playSound(n, vol) {
    if (!actx || !n || !WS().sound || !boardOn) return;
    loadBuf(n).then(buf => { if (!buf) return; const src = actx.createBufferSource(), g = actx.createGain(); g.gain.value = vol || 0.8; src.buffer = buf; src.connect(g); g.connect(gainMain); src.start(0); });
  }
  function audioSync() {
    if (!actx) return;
    const want = boardOn && WS().sound && WS().music;
    if (want && !musicSrc) {
      loadBuf('gameplay_loop').then(buf => { if (!buf || musicSrc || !(boardOn && WS().sound && WS().music)) return; const src = actx.createBufferSource(), g = actx.createGain(); g.gain.value = 0.25; src.buffer = buf; src.loop = true; src.connect(g); g.connect(gainMain); src.start(0); musicSrc = { src, g }; });
    } else if (!want && musicSrc) { try { musicSrc.src.stop(); } catch (e) { /* */ } musicSrc = null; }
  }
  document.addEventListener('pointerdown', audioUnlock, true);
  document.addEventListener('touchend', audioUnlock, true);
  document.addEventListener('click', audioUnlock, true);

  // Handkarten sortieren: Angriff, Abwehr, Heilung, Karten ziehen, Eingriff in andere, blaue, grüne Karten; gleiche Karten zusammen
  const SORT_GROUPS = [['BANG', 'PUNCH', 'SPRINGFIELD'], ['MISSED', 'DODGE'], ['BEER', 'SALOON', 'WHISKY', 'TEQUILA'], ['STAGECOACH', 'WELLS_FARGO', 'GENERAL_STORE'],
    ['PANIC', 'CAT_BALOU', 'DUEL', 'INDIANS', 'GATLING', 'BRAWL', 'RAG_TIME']];
  function sortKey(c) {
    const t = B.types[c.t]; if (!t) return 999;
    for (let g = 0; g < SORT_GROUPS.length; g++) { const k = SORT_GROUPS[g].indexOf(t.schluessel); if (k >= 0) return g * 100 + k; }
    return (t.farbe === 'blau' ? 5 : t.farbe === 'gruen' ? 6 : 4) * 100 + t.id;
  }
  function sortHand(h) { return (h || []).slice().sort((a, b) => sortKey(a) - sortKey(b) || a.id - b.id); }
  function descHtml(c) { const t = B.types[c.t]; return t ? B.desc(t.beschreibung_de_roh.replace(/\*c_[a-z]+\*/g, '').replace(/\*nl\*/g, '\n')) : ''; }
  function drawReq() { return !!(S && S.request && S.request.type === 'choose' && S.request.purpose === 'drawpile' && !S.over); }
  // wie weit du für den Gegner weg bist; ⚠ = er kann dich treffen
  function toMeHtml(i) { const n = S.toMe && S.toMe[i]; return n ? ` <span class="dst ${S.hitsMe[i] ? 'in' : ''}">${S.hitsMe[i] ? '⚠ ' : ''}zu dir ${n}</span>` : ''; }
  function guideHtml() { const g = window.BangWeb ? BangWeb.guide(S) : ''; // sitzt oben links jemand (4 Gegner), steht der Text oben in der Mitte
    const mid = S.players.length === 5;
    return g ? `<div class="guide${mid ? ' mid' : ''}"><b>Übung:</b> ${esc(g)}</div>` : ''; }

  function answer(ans) {
    ui.abOpen = false;
    B.post('/api/answer', { id: S.request.id, answer: ans }).catch(e => { ui.msg = String(e); render(); });
  }
  function moveFor(cardId) {
    if (!S.request || S.request.type !== 'turn') return null;
    return S.request.moves.find(m => m.card === cardId && m.act !== 'discard') || null;
  }
  function discardFor(cardId) {
    if (!S.request || S.request.type !== 'turn') return null;
    return S.request.moves.find(m => m.card === cardId && m.act === 'discard') || null;
  }
  // Karte spielen (mit Rückfrage beim Ersetzen einer Waffe), von Antippen und vom Ziehen aus benutzt
  async function doPlay(id, target) {
    const m = moveFor(id); if (!m) return;
    const ans = { act: m.act, card: id }; if (target != null) ans.target = target;
    if (m.replaces) {
      const nc = S.hand.concat(S.players[S.me].table).find(x => x.id === id);
      const ok = await B.confirmBox('Waffe ersetzen?', [`Ersetzt Waffe <b>${esc(B.cname(m.replaces))}</b>: ${esc(m.replaces.change)}`, `Die alte Waffe wird abgeworfen. Neue Waffe: <b>${esc(nc ? B.cname(nc) : '')}</b>`], 'Ja, ersetzen', 'Abbrechen');
      if (!ok) return;
    }
    ui.sel = null; answer(ans);
  }
  function selectCard(id) { if (Date.now() - dragEndAt < 450) return; ui.sel = ui.sel === id ? null : id; render(); }
  let dragEndAt = 0;
  function pname(i) { return i === S.me ? 'dich selbst' : S.players[i].name; }
  function hintCard(id) { return !!(ui.hint && ui.hint.cardIds && ui.hint.cardIds.includes(id)); }
  function hintOpt(id) { return !!(ui.hint && ui.hint.optionIds && ui.hint.optionIds.includes(id)); }
  function others() { const N = S.players.length, a = []; for (let k = 1; k < N; k++) a.push(S.players[(S.me + k) % N]); if (SPEC) a.push(S.players[S.me]); return a; }
  function roleImg(r) { return `assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[r]}.png`; }
  function statusText() {
    const req = S.request, turnP = S.players[S.turn];
    if (S.over) return esc(S.over.text) + (S.over.winners.includes(S.me) ? ' 🏆' : '');
    if (req && req.type === 'turn') return 'Du bist dran!';
    if (drawReq()) return 'Ziehe deine Karten';
    if (req && req.type === 'choose') return 'Du musst reagieren';
    return turnP ? esc(turnP.name) + ' ist am Zug' : '';
  }

  // ---------- Geometrie wie im Original ----------
  // Sektorlinien aus den Original-Texturen (megatexture_aree_<N>players_00): Endpunkte am Bildrand als Anteil von Breite und Höhe.
  // Die Linien laufen vom Rand der Tischmitte (Ellipse) zu diesen Punkten. Schlüssel = Spielerzahl.
  const SEKT = {
    3: [[.999, .935], [0, .932], [.501, 0]],
    4: [[.999, .938], [0, .933], [0, .067], [.999, .069]],
    5: [[.864, .999], [.14, .999], [0, .324], [.501, 0], [.999, .325]],
    6: [[.999, .472], [.864, .999], [.14, .999], [0, .467], [.133, 0], [.869, 0]],
    7: [[.999, .56], [.862, .999], [.138, .999], [0, .559], [0, .006], [.501, 0], [.999, .012]],
    8: [[.999, .616], [.864, .999], [.14, .999], [0, .614], [0, .231], [.266, 0], [.738, 0], [.999, .236]],
  };
  // Aufbau je Anzahl Computergegner. Maße in u = 1 % der Tischhöhe, Lagen als Anteil von Breite/Höhe.
  //  P     = Höhe der Charaktere (weniger Spieler = größer)
  //  ring  = [Mitte y, Halbachse x, Halbachse y] der Tischmitte, pile = Kartenbreite Zieh-/Ablagestapel
  //  me    = [x, y, Größe] eigener Charakter, hand = [linker Rand, Kartenhöhe], mt = Höhe der eigenen ausgelegten Karten
  //  s     = Gegner im Uhrzeigersinn ab links unten: [x, y, ausgelegte Karten nach (1 rechts, -1 links), Fächer nach]
  //  ban   = Lage der Meldung oben (Mitte als Anteil der Breite)
  const LAY = {
    2: { P: 46, ring: [.50, 24, 18], pile: 16, me: [.66, .775, 42], hand: [.12, 30], mt: 21, ban: .5,
      s: [[.17, .33, 1, 1], [.83, .33, -1, -1]] },
    3: { P: 35, ring: [.47, 23, 15], pile: 11.5, me: [.66, .79, 38], hand: [.22, 27], mt: 19.5, ban: .77,
      s: [[.10, .58, 1, 1], [.5, .143, -1, 1], [.90, .58, -1, -1]] },
    4: { P: 38, ring: [.49, 22, 16], pile: 15, me: [.66, .79, 38], hand: [.24, 28], mt: 19.5, ban: .5,
      s: [[.10, .62, 1, 1], [.21, .23, 1, -1], [.79, .23, -1, 1], [.90, .60, -1, -1]] },
    5: { P: 34, ring: [.58, 20, 14], pile: 13.5, me: [.65, .80, 35], hand: [.24, 27], mt: 18.5, ban: .27,
      s: [[.10, .68, 1, 1], [.11, .32, 1, 1], [.5, .22, 1, -1], [.89, .32, -1, -1], [.90, .65, -1, -1]] },
    6: { P: 31, ring: [.50, 20, 15.5], pile: 14, me: [.65, .81, 33], hand: [.24, 26], mt: 18, ban: .5,
      s: [[.09, .70, 1, 1], [.09, .38, 1, 1], [.32, .19, -1, 1], [.68, .19, 1, -1], [.91, .37, -1, -1], [.91, .67, -1, -1]] },
    7: { P: 28, ring: [.57, 18, 13], pile: 12.5, me: [.65, .82, 31], hand: [.24, 25], mt: 17, ban: .5,
      s: [[.09, .73, 1, 1], [.08, .45, 1, 1], [.15, .17, 1, 1], [.5, .22, 1, -1], [.85, .17, -1, -1], [.92, .44, -1, -1], [.91, .70, -1, -1]] },
  };

  // Tischfläche: ohne die Ränder von Notch/Home-Balken; sehr breite Bildschirme bekommen seitlich Filz, schmale (Tablet) oben/unten
  function frame() {
    const W = root.clientWidth, H = root.clientHeight;
    const cs = getComputedStyle(probe);
    let l = parseFloat(cs.paddingLeft) || 0, r = parseFloat(cs.paddingRight) || 0, t = parseFloat(cs.paddingTop) || 0, b = parseFloat(cs.paddingBottom) || 0;
    if (DBG_INSET) [l, r, t, b] = DBG_INSET;
    const cw = W - l - r, ch = H - t - b;
    let h = ch, w = Math.min(cw, ch * 2.35);
    if (w < h * 1.85) h = w / 1.85;
    return { W, H, l, r, t, b, x: l + (cw - w) / 2, y: t + (ch - h) / 2, w, h, u: h / 100 };
  }
  // Sektoren: Winkel der Linien (vom Tischmittelpunkt aus), sortiert im Uhrzeigersinn; "mine" = Sektor unten (eigener Platz)
  function sectors(F, rc, N) {
    const pts = SEKT[N] || SEKT[8];
    const lines = pts.map(([ex, ey]) => Math.atan2(F.y + ey * F.h - rc.y, F.x + ex * F.w - rc.x)).sort((a, b) => a - b);
    const n = lines.length;
    const secs = lines.map((a1, k) => { let a2 = lines[(k + 1) % n]; if (a2 <= a1) a2 += 2 * Math.PI; return [a1, a2]; });
    const down = Math.PI / 2;
    let mine = secs.findIndex(([a1, a2]) => (down >= a1 && down <= a2) || (down + 2 * Math.PI >= a1 && down + 2 * Math.PI <= a2));
    if (mine < 0) mine = 0;
    return { lines, secs, mine };
  }
  function wheelSvg(F, rc, rx, ry, N, activeSeat) {
    const { lines, secs, mine } = sectors(F, rc, N);
    const R = 3 * Math.max(F.W, F.H);
    const ell = (a) => { const t = 1 / Math.sqrt(Math.pow(Math.cos(a) / rx, 2) + Math.pow(Math.sin(a) / ry, 2)); return [rc.x + t * Math.cos(a), rc.y + t * Math.sin(a)]; };
    const far = (a) => [rc.x + R * Math.cos(a), rc.y + R * Math.sin(a)];
    const f = (p) => p[0].toFixed(1) + ',' + p[1].toFixed(1);
    let svg = `<svg class="wheel" width="${F.W}" height="${F.H}" viewBox="0 0 ${F.W} ${F.H}">`;
    if (activeSeat >= 0) {
      const [a1, a2] = secs[(mine + activeSeat) % secs.length];
      const pts = [];
      for (let k = 0; k <= 12; k++) pts.push(far(a1 + (a2 - a1) * k / 12));
      for (let k = 12; k >= 0; k--) pts.push(ell(a1 + (a2 - a1) * k / 12));
      svg += `<polygon class="aw" points="${pts.map(f).join(' ')}"/>`;
    }
    for (const a of lines) { const p = ell(a), q = far(a); svg += `<line class="l1" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/><line class="l2" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`; }
    return svg + '</svg>';
  }
  // Energieleiste: ein eigener Strich pro Lebenspunkt auf einem Bogen
  function arcHtml(life, max) {
    const pt = (t) => { const x = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 50 + t * t * 94, y = (1 - t) * (1 - t) * 5 + 2 * (1 - t) * t * 44 + t * t * 5; return x.toFixed(1) + ' ' + y.toFixed(1); };
    let outl = '', segs = '';
    for (let j = 0; j < max; j++) {
      const t0 = (j + 0.03) / max, t1 = (j + 0.97) / max;
      let d = 'M' + pt(t0);
      for (let k = 1; k <= 6; k++) d += ' L' + pt(t0 + (t1 - t0) * k / 6);
      outl += `<path d="${d}"/>`;
      segs += `<path class="${j < life ? 'on' : 'off'}" d="${d}"/>`;
    }
    return `<span class="lz">${life}/${max}</span><svg class="arc" viewBox="0 0 100 30" aria-hidden="true"><g class="ol">${outl}</g><g class="sg">${segs}</g></svg>`;
  }
  // Handkarten der anderen als Fächer (Rückseiten)
  function fanHtml(n) {
    const c = Math.min(n, 7), span = Math.min(60, 13 * (c - 1));
    let h = '';
    for (let j = 0; j < c; j++) { const r = c > 1 ? -span / 2 + span * j / (c - 1) : 0; h += `<img class="fb" style="--r:${r.toFixed(1)}deg" src="assets/karten/rueckseite.png" alt="">`; }
    return h;
  }

  // ---------- Querformat: Tisch ----------
  function renderTable() {
    const F = frame(), u = F.u, N = S.players.length, n = N - 1;
    const L = LAY[n] || LAY[7];
    const X = (fx) => F.x + fx * F.w, Y = (fy) => F.y + fy * F.h;
    const me = S.players[S.me], req = S.request, opp = others();
    const turnP = S.players[S.turn];
    // Hervorhebung: wer dran ist (größer, heller Sektor) und mit wem er gerade etwas macht oder wer reagieren muss (etwas größer, orange)
    const active = !S.over && turnP && turnP.alive ? S.turn : -1;
    const partners = new Set();
    if (ui.act && Date.now() - ui.act.t < 3000) { partners.add(ui.act.from); partners.add(ui.act.to); }
    if (S.pending && !S.over) partners.add(S.pending.p);
    partners.delete(active);
    const seatOf = (i) => (i - S.me + N) % N;
    const rc = { x: X(.5), y: Y(L.ring[0]) }, rx = L.ring[1] * u, ry = L.ring[2] * u;
    let h = '<div class="felt"></div>' + wheelSvg(F, rc, rx, ry, N, active >= 0 ? seatOf(active) : -1) +
      `<div class="ring" style="left:${rc.x.toFixed(1)}px;top:${rc.y.toFixed(1)}px;width:${(2 * rx).toFixed(1)}px;height:${(2 * ry).toFixed(1)}px"></div>`;
    // Gegner
    const P = L.P * u;
    opp.forEach((q, j) => {
      const own = SPEC && q.i === S.me;   // Fernseher: Spieler 1 sitzt unten rechts
      const sl = own ? [L.me[0], .735, -1, -1] : (L.s[j] || L.s[L.s.length - 1]);
      const d = S.dist[q.i];
      const cls = [q.i === active ? 'turn big' : (partners.has(q.i) ? 'part' : ''), S.pending && S.pending.p === q.i ? 'wait' : '', q.alive ? '' : 'dead',
        ui.hint && ui.hint.target === q.i ? 'hint' : ''].join(' ');
      const rimg = q.role ? `<img class="role" src="${roleImg(q.role)}" title="${B.ROLE[q.role]}" alt="">`
        : (ui.guess[q.i] ? `<span class="role guess"><img src="${roleImg(ui.guess[q.i])}" title="Vermutung: ${B.ROLE[ui.guess[q.i]]}" alt=""><b>?</b></span>` : '');
      h += `<div class="ts opp ${cls}" data-p="${q.i}" data-t="${sl[2]}" data-f="${sl[3]}" style="left:${X(sl[0]).toFixed(1)}px;top:${Y(sl[1]).toFixed(1)}px;--P:${P.toFixed(1)}px"><div class="sin">
        <div class="tcs" data-tc="${q.i}"></div>
        <img class="char${q.alive ? '' : ' tomb'}" src="${q.alive ? B.portrait(q.char) : 'assets/charaktere/grabstein.png'}" alt="">${rimg}
        ${q.alive ? `<div class="fan">${fanHtml(q.hand)}</div><span class="hc">${q.hand}</span>${arcHtml(q.life, q.maxLife)}` : ''}
        ${!S.easy && q.alive && q.char === 'JOURDONNAIS' ? '<span class="vbar" title="Jourdonnais hat von vornherein ein Fass">Fass</span>' : ''}
        <div class="lbl${sl[1] < .3 ? ' row' : ''}"><b>${esc(q.name)}</b>${q.alive && d ? ` <span class="dst ${S.inRange[q.i] ? 'in' : ''}">${S.inRange[q.i] ? '◎ ' : ''}Abstand ${d}</span>${toMeHtml(q.i)}` : ''}</div>
      </div></div>`;
    });
    // Tischmitte: Ziehstapel und Ablage
    const disc = S.discard && ui.hidden.has(S.discard.id) ? ui.discUnder : S.discard;
    h += `<div class="center" style="left:${rc.x.toFixed(1)}px;top:${rc.y.toFixed(1)}px;--pcw:${(L.pile * u).toFixed(1)}px"><div class="pile"><div id="pDeck" class="${drawReq() ? 'drawme' : ''}"></div><span class="cnt" title="Karten im Ziehstapel">${S.deck}</span></div><div class="pile"><div id="pDisc">${disc ? '' : '<div class="card empty"></div>'}</div></div></div>`;
    // Meldung oben (wie der Reiter im Original), antippen = Verlauf
    const last = S.log.length ? S.log[S.log.length - 1] : '';
    h += `<div class="banner ${req && !S.over ? 'mine' : ''}" id="banner" style="left:${X(L.ban).toFixed(1)}px;top:${F.t.toFixed(1)}px"><b>${statusText()}</b><span>${esc(last)}</span></div>`;
    // Ich: Charakter rechts, Handkarten links daneben, ausgelegte Karten darüber (wie im Original)
    const Pm = L.me[2] * u, mx = X(L.me[0]), my = Y(L.me[1]);
    if (SPEC) { h += overlays(); tbl().innerHTML = h; fillCommon(disc, opp); return; }
    h += `<div class="ts me ${S.me === active ? 'turn big' : (partners.has(S.me) ? 'part' : '')} ${me.alive ? '' : 'dead'}" data-t="-1" data-f="-1" style="left:${mx.toFixed(1)}px;top:${my.toFixed(1)}px;--P:${Pm.toFixed(1)}px"><div class="sin">
      <img class="char${me.alive ? '' : ' tomb'}" src="${me.alive ? B.portrait(me.char) : 'assets/charaktere/grabstein.png'}" alt="">
      ${!S.easy && me.alive && me.char === 'JOURDONNAIS' ? '<span class="vbar" title="Jourdonnais hat von vornherein ein Fass">Fass</span>' : ''}
      <button class="rolebadge" id="roleBtn" title="Deine Rolle ansehen"><img src="${roleImg(S.myRole)}" alt=""><span>Rolle</span></button>
      ${me.alive && S.range ? `<span class="rw" title="So weit reicht deine Waffe">Reichweite ${S.range}</span>` : ''}
      ${me.alive ? arcHtml(me.life, me.maxLife) : ''}</div></div>`;
    const hh = L.hand[1] * u, hBottom = F.y + F.h - u * 1.2, hLeft = X(L.hand[0]), hRight = mx - Pm * 0.42;
    // Ausgelegte Karten immer direkt vor dem eigenen Bild: ohne Handkarten ganz unten, sonst darüber
    const mtBottom = S.hand.length ? hBottom - hh - u * 0.3 : hBottom;   // „Vor dir“ schaltet die Handkarten-Reihe auf diese Karten um
    const pileH = L.pile * u / 0.753, pilesBottom = rc.y + pileH / 2;
    const mth = Math.min(L.mt * u, Math.max(L.mt * u * 0.55, mtBottom - pilesBottom - u * 0.5));   // nicht in die Tischmitte ragen
    const mtRight = mx - Pm * 0.5;
    h += `<div class="mydrop" id="mydrop" style="left:${hLeft.toFixed(1)}px;top:${(mtBottom - mth).toFixed(1)}px;width:${(mtRight - hLeft).toFixed(1)}px;height:${mth.toFixed(1)}px"></div>`;
    if (ui.showTbl && !me.table.length) ui.showTbl = false;
    if (me.table.length && !ui.showTbl) h += `<button class="mylbl" id="tblLbl" title="Karten vor dir groß ansehen" style="right:${(F.W - mtRight).toFixed(1)}px;top:${(mtBottom - mth - u * 2.3).toFixed(1)}px">Vor dir ▸ groß</button>`;
    h += `<div class="mytable" id="mytable" ${ui.showTbl ? 'hidden' : ''} style="right:${(F.W - mtRight).toFixed(1)}px;top:${(mtBottom - mth).toFixed(1)}px;max-width:${(mtRight - hLeft).toFixed(1)}px;--mcw:${(mth * 0.753).toFixed(1)}px"></div>`;
    h += `<div class="handrow" id="handrow" style="left:${hLeft.toFixed(1)}px;width:${(hRight - hLeft).toFixed(1)}px;top:${(hBottom - hh * 1.45 - u * 2).toFixed(1)}px;height:${(hh * 1.45 + u * 2).toFixed(1)}px;--hcw:${(hh * 0.753).toFixed(1)}px"><div class="handin" id="handin"></div></div>`;
    // Knöpfe unten rechts
    const abs = req && req.type === 'turn' ? req.moves.filter(m => m.act === 'ability') : [];
    h += `<div class="ctl" style="right:${(F.r + u * 1.2).toFixed(1)}px;bottom:${(F.b + u * 1.2).toFixed(1)}px">`;
    if (req && (req.type === 'turn' || (req.type === 'choose' && req.purpose !== 'notice' && req.purpose !== 'drawpile')) && !S.over) h += '<button class="hintbtn" id="hintBtn">💡 Tipp</button>';
    if (me.table.length || ui.showTbl) h += `<button class="grey" id="tblBtn">${ui.showTbl ? '✋ Handkarten' : '🂠 Vor dir'}</button>`;
    if (abs.length) h += '<button class="grey" id="abBtn">Fähigkeit</button>';
    if (req && req.type === 'turn') h += `<button class="red${ui.hint && ui.hint.end ? ' hint' : ''}" id="endBtn">Zug beenden</button>`;
    h += '</div>';
    if (S.canSkip) h += `<div class="skipbar" style="right:${Math.max(u, F.W - mx - Pm * .45).toFixed(1)}px;top:${(my - Pm * .9).toFixed(1)}px">${skipHtml()}</div>`;
    h += selBar(hBottom - hh * 1.45 - u * 2, hLeft, u);
    if (WS().marker !== 2 && WS().marker !== 3 && (me.table.some(c => c.fresh))) h += `<div class="legend" style="left:${(F.x + u * 0.4).toFixed(1)}px;top:${(F.y + F.h * 0.5).toFixed(1)}px">★ = erst ab deiner nächsten Runde einsetzbar</div>`;
    h += guideHtml();
    if (ui.abOpen && abs.length) h += `<div class="abpanel">${abs.map(m => abilityHtml(m)).join('')}</div>`;
    h += overlays();
    tbl().innerHTML = h;

    // Karten einsetzen
    fillCommon(disc, opp);
    const mt = document.getElementById('mytable');
    const mk3 = WS().marker === 3;
    const tableCards = mk3 ? me.table.filter(c => !c.fresh).concat(me.table.filter(c => c.fresh)) : me.table;
    let prevFresh = false;
    for (const c of tableCards) {
      const e = B.card(c); hideIf(e, c.id);
      if (mk3 && c.fresh && !prevFresh && mt.children.length) e.classList.add('gapl');
      prevFresh = !!c.fresh;
      if (moveFor(c.id)) e.classList.add('playable');
      if (hintCard(c.id)) e.classList.add('hint');
      if (ui.sel === c.id) e.classList.add('sel');
      e.tabIndex = 0; e.onclick = () => selectCard(c.id);
      mt.appendChild(e);
    }
    // alle eigenen ausgelegten Karten nebeneinander, nichts verdeckt: reicht der Platz nicht, werden sie kleiner
    const gap = u * 0.8, km = me.table.length, extra = mk3 && mt.querySelector('.gapl') ? u * 2.5 : 0;
    let mcw = mth * 0.753;
    if (km) mcw = Math.max(u * 6, Math.min(mcw, (mtRight - hLeft - 4 - (km - 1) * gap - extra) / km));
    mt.style.setProperty('--mcw', mcw.toFixed(1) + 'px'); mt.style.setProperty('--mov', gap.toFixed(1) + 'px'); mt.style.setProperty('--gapx', extra.toFixed(1) + 'px');
    const hand = document.getElementById('handin'), hr = document.getElementById('handrow');
    const shown = ui.showTbl ? me.table : S.hand;
    const k = shown.length, cw = hh * 0.753, avail = hRight - hLeft - 8;
    const step = k > 1 ? Math.max(cw * 0.3, Math.min(cw * 1.04, (avail - cw) / (k - 1))) : cw;
    hand.style.setProperty('--ov', (cw - step).toFixed(1) + 'px');
    for (const c of shown) {
      const e = B.card(c); hideIf(e, c.id);
      if (moveFor(c.id)) e.classList.add('playable');
      if (hintCard(c.id)) e.classList.add('hint');
      if (ui.sel === c.id) e.classList.add('sel');
      e.tabIndex = 0; e.onclick = () => selectCard(c.id);
      hand.appendChild(e);
    }
    hr.scrollLeft = hr.scrollWidth;
  }
  function fillCommon(disc, opp) {
    const pd = document.getElementById('pDeck'); if (pd) pd.appendChild(B.card(null));
    const pdi = document.getElementById('pDisc'); if (pdi && disc) { const e = B.card(disc); B.attachBig(e, () => disc, () => 'Oberste Karte des Ablagestapels'); pdi.appendChild(e); }
    opp.forEach(q => {
      const box = root.querySelector(`[data-tc="${q.i}"]`);
      for (const c of q.table) { const e = B.card(c); hideIf(e, c.id); B.attachBig(e, () => c, () => `Liegt vor ${q.name}` + (c.fresh ? ' – grüne Karte: erst ab seinem nächsten Zug einsetzbar' : '')); box.appendChild(e); }
    });
  }
  function hideIf(e, id) { if (ui.hidden.has(id)) e.style.visibility = 'hidden'; }

  // ---------- Hochformat: Textversion zum Weiterspielen ----------
  // erster Satz des Kartentexts ohne Symbole (für die Textversion)
  function shortDesc(t) {
    if (!t) return '';
    const W = { g_bang: 'BANG!', b_bang: 'BANG!', g_missed: 'FEHLSCHUSS!', g_jail: 'Gefängnis', g_barrel: 'Fass' };
    const x = String(t.beschreibung_de || '').replace(/\[[^\]]*\]/g, '').replace(/\*([a-z_0-9]+)\*/g, (m, g) => W[g] || '')
      .replace(/\(\s*\)/g, '').replace(/"/g, '').replace(/\s+([.,!])/g, '$1').replace(/\s+/g, ' ').trim();
    const m = /^(.{12,}?[.!])\s/.exec(x + ' ');
    const r = m ? m[1] : x;
    return r.length > 110 ? r.slice(0, 107) + '…' : r;
  }
  // nach dem eigenen Ausscheiden: Rest überspringen oder (gedrückt halten) sehr schnell zusehen
  function skipHtml() { return `<button class="grey" id="skipBtn">Rest überspringen</button><button class="grey${S.turbo ? ' on' : ''}" id="turboBtn">⏩ Halten: schnell</button>`; }
  function lifeTxt(p) { let s = ''; for (let j = 0; j < p.maxLife; j++) s += `<i class="${j < p.life ? 'on' : ''}"></i>`; return `<span class="tl">${s}</span> <b class="tvlz">${p.life}/${p.maxLife}</b>`; }
  function renderText() {
    const me = S.players[S.me], req = S.request, opp = others();
    const turnP = S.players[S.turn];
    const active = !S.over && turnP && turnP.alive ? S.turn : -1;
    const last = S.log.length ? S.log[S.log.length - 1] : '';
    let h = `<div class="tv"><div class="tvst ${req && !S.over ? 'mine' : ''}" id="banner"><b>${statusText()}</b><span>${esc(last)}</span></div>`;
    h += '<div class="tvsec">Mitspieler <span class="small">(antippen = Rolle vermuten)</span></div>';
    for (const q of opp) {
      const d = S.dist[q.i];
      const role = q.role ? `<span class="tvrole known">${B.ROLE[q.role]}</span>` : (ui.guess[q.i] ? `<span class="tvrole">${B.ROLE[ui.guess[q.i]]}?</span>` : '<span class="tvrole none">Rolle ?</span>');
      h += `<div class="tvo ${q.i === active ? 'turn' : ''} ${q.alive ? '' : 'dead'}" data-p="${q.i}"><img class="tvp" src="${q.alive ? B.portrait(q.char) : 'assets/charaktere/grabstein.png'}" alt="">
        <div class="tvoi"><div><b>${esc(q.name)}</b> <span class="small">${esc(B.charName(q.char))}</span> ${role}</div>
        <div class="tvrow">${q.alive ? `${lifeTxt(q)} <span>✋ ${q.hand}</span>${d ? ` <span class="${S.inRange[q.i] ? 'in' : ''}">${S.inRange[q.i] ? '◎ ' : ''}Abstand ${d}</span>${toMeHtml(q.i)}` : ''}` : '<span>ausgeschieden</span>'}</div>
        <div class="tvchips">${q.table.map(c => `<span class="chip" data-big="${c.id}" data-own="${q.i}">${esc(B.cname(c))}</span>`).join('') || '<span class="small">nichts ausgelegt</span>'}</div></div></div>`;
    }
    h += `${guideHtml()}<div class="tvmid">${me.alive && S.range ? `Reichweite: <b>${S.range}</b> · ` : ''}${drawReq() ? '<button class="green" id="drawBtn">Karten ziehen</button> ' : ''}Ziehstapel: <b>${S.deck}</b> · Ablage: ${S.discard ? `<span class="chip" data-big="disc">${esc(B.cname(S.discard))}</span>` : '–'}</div>`;
    h += `<div class="tvsec">Du: ${esc(me.name)} – ${esc(B.charName(me.char))} <button class="grey tvrb" id="roleBtn">Rolle</button></div>`;
    h += `<div class="tvme ${S.me === active ? 'turn' : ''}">${lifeTxt(me)} <span class="small">Ausgelegt:</span> ${me.table.map(c => `<span class="chip mine ${moveFor(c.id) ? 'playable' : ''}" data-sel="${c.id}">${esc(B.cname(c))}</span>`).join('') || '<span class="small">nichts</span>'}</div>`;
    h += `<div class="tvsec">Deine Handkarten (${S.hand.length}) <span class="small">antippen = groß ansehen und spielen</span></div><div class="tvhand">`;
    for (const c of S.hand) {
      const t = B.types[c.t];
      h += `<div class="tvc ${moveFor(c.id) ? 'playable' : ''} ${hintCard(c.id) ? 'hint' : ''}" data-sel="${c.id}"><div class="cardslot" data-card='${JSON.stringify(c)}'></div>
        <div><b>${esc(B.cname(c))}</b><div class="small">${esc(B.summary(c) || shortDesc(t))}</div></div></div>`;
    }
    h += '</div>';
    const abs = req && req.type === 'turn' ? req.moves.filter(m => m.act === 'ability') : [];
    if (S.canSkip) h += `<div class="tvbtns">${skipHtml()}</div>`;
    h += '<div class="tvbtns">';
    if (req && (req.type === 'turn' || (req.type === 'choose' && req.purpose !== 'notice' && req.purpose !== 'drawpile')) && !S.over) h += '<button class="hintbtn" id="hintBtn">💡 Tipp</button>';
    if (abs.length) h += '<button class="grey" id="abBtn">Fähigkeit</button>';
    if (req && req.type === 'turn') h += `<button class="red${ui.hint && ui.hint.end ? ' hint' : ''}" id="endBtn">Zug beenden</button>`;
    h += '</div>';
    if (ui.abOpen && abs.length) h += `<div class="tvab">${abs.map(m => abilityHtml(m)).join('')}</div>`;
    h += `<div class="tvsec">Verlauf</div><div class="tvlog">${S.log.slice(-14).reverse().map(l => `<div>${esc(l)}</div>`).join('')}</div></div>`;
    h += overlays();
    tbl().innerHTML = h;
    document.querySelectorAll('#board .tvc .cardslot').forEach(s => s.appendChild(B.card(JSON.parse(s.dataset.card))));
    document.querySelectorAll('#board [data-big]').forEach(e => e.onclick = (ev) => {
      ev.stopPropagation();
      const v = e.dataset.big;
      const c = v === 'disc' ? S.discard : (S.players[+e.dataset.own].table.find(x => x.id === +v));
      if (c) B.bigShow(c, true, v === 'disc' ? 'Oberste Karte des Ablagestapels' : `Liegt vor ${S.players[+e.dataset.own].name}`);
    });
    document.querySelectorAll('#board [data-sel]').forEach(e => e.onclick = () => { ui.sel = +e.dataset.sel; render(); });
    root.scrollTop = ui.textScroll;
  }

  // ---------- Überlagerungen (beide Ansichten) ----------
  function overlays() {
    let h = '';
    const req = S.request;
    if (req && req.type === 'choose' && req.purpose !== 'drawpile') h += renderChoose(req);
    if (ui.guessFor != null && S.players[ui.guessFor]) {
      const gi = ui.guessFor, q = S.players[gi], cur = ui.guess[gi], ch = B.chars[q.char];
      const abil = S.easy || !ch ? 'Einfacher Modus: keine Fähigkeiten.' : B.desc(ch.beschreibung_de);
      const roleHtml = q.role
        ? `<div class="irole"><img src="${roleImg(q.role)}" alt=""><b>Rolle: ${esc(B.ROLE[q.role])}${q.alive ? '' : ' (ausgeschieden)'}</b></div>`
        : '<div class="small">Rolle verdeckt. Vermutung markieren:</div><div class="gopts">' +
          ['deputy', 'outlaw', 'renegade'].map(r => `<button data-g="${r}" class="${cur === r ? 'sel' : ''}"><img src="${roleImg(r)}" alt=""><span>${B.ROLE[r]}</span></button>`).join('') +
          '</div>';
      h += `<div class="sheet guesssheet"><div class="guessbox"><img class="gpor" src="${q.alive ? B.portrait(q.char) : 'assets/charaktere/grabstein.png'}" alt="">
        <div class="gtxt"><h3>${esc(pname(gi))} – ${esc(B.charName(q.char))}</h3><div class="gab">${abil}</div>${roleHtml}
        <div class="grow">${q.role ? '' : '<button data-g="">Keine Vermutung</button>'}<button data-g="x">Schließen</button></div></div></div></div>`;
    }
    if (ui.sel != null && isText()) h += renderSheet();
    return h;
  }
  function abilityHtml(m) {
    const names = { CHUCK_WENGAM: '1 Lebenspunkt abgeben, 2 Karten ziehen', DOC_HOLYDAY: '2 Karten abwerfen und schießen', JOSE_DELGADO: 'Blaue Karte abwerfen, 2 Karten ziehen',
      SID_KETCHUM: '2 Karten abwerfen für 1 Lebenspunkt', UNCLE_WILL: 'Eine Karte als General Store spielen' };
    if (m.targets.length) return `<div class="ablbl">${names[m.ability]}:</div>${m.targets.map(t => `<button class="${ui.hint && ui.hint.ability === m.ability && ui.hint.target === t ? 'hint' : ''}" data-ab="${m.ability}" data-t="${t}">auf ${esc(pname(t))}</button>`).join('')}`;
    return `<button class="${ui.hint && ui.hint.ability === m.ability ? 'hint' : ''}" data-ab="${m.ability}">${names[m.ability]}</button>`;
  }
  // „Fähigkeit nutzen“ direkt an der angetippten Handkarte
  function abBtns(id) {
    const r = S.request; if (!r || r.type !== 'turn') return '';
    return r.moves.filter(m => m.act === 'ability' && (m.cards || []).includes(id)).map(m => (m.targets.length
      ? m.targets.map(t => `<button class="green" data-abc="${m.ability}" data-card="${id}" data-t="${t}">Fähigkeit nutzen → ${esc(pname(t))}</button>`).join('')
      : `<button class="green" data-abc="${m.ability}" data-card="${id}">Fähigkeit nutzen</button>`)).join('');
  }
  // Auswahlleiste (Querformat): angetippte Karte ist angehoben und größer, die Leiste zeigt die Möglichkeiten; die anderen Handkarten bleiben benutzbar
  function selBar(handTop, hLeft, u) {
    if (ui.sel == null || isText()) return '';
    const me = S.players[S.me], c = S.hand.concat(me.table).find(x => x.id === ui.sel);
    if (!c) { ui.sel = null; return ''; }
    const m = moveFor(c.id);
    let btns = '';
    if (m) {
      const verb = m.act === 'green' ? 'Benutzen' : 'Spielen';
      if (!m.targets.length) btns = `<button class="green${hintCard(c.id) ? ' hint' : ''}" data-play="${c.id}">${m.act === 'green' ? 'Benutzen' : 'Ausspielen'}</button>`;
      else btns = m.targets.map(ti => `<button class="green${hintCard(c.id) && ui.hint.target === ti ? ' hint' : ''}" data-play="${c.id}" data-t="${ti}">${verb} → ${esc(ti === S.me ? 'dich' : S.players[ti].name)}${ti !== S.me && S.dist[ti] ? ' · ' + S.dist[ti] : ''}</button>`).join('');
      if (m.replaces) btns = `<div class="small warn">⚠ Ersetzt ${esc(B.cname(m.replaces))}</div>` + btns;
    }
    btns += abBtns(c.id);
    if (discardFor(c.id)) btns += `<button class="grey" data-discard="${c.id}" data-quick="1">Abwerfen</button>`;
    if (!m && !discardFor(c.id)) btns += `<div class="small">${S.request && S.request.type === 'turn' ? 'Jetzt nicht spielbar' : 'Nur ansehen'}</div>`;
    btns += `<button class="grey" data-info="${c.id}">ⓘ Info</button>`;
    const desc = WS().info !== false ? `<div class="sdesc">${descHtml(c)}${c.fresh ? '<br><b>Grüne Karte: erst ab deinem nächsten Zug einsetzbar.</b>' : ''}</div>` : '';
    return `<div class="selbar" style="left:${hLeft.toFixed(1)}px;bottom:${(root.clientHeight - handTop - u * 0.5).toFixed(1)}px"><b class="snm">${esc(B.cname(c))}</b>${desc}${btns}</div>`;
  }
  // Große Ansicht einer eigenen Karte mit Text und (wenn möglich) Knöpfen – jederzeit, auch während der Züge der Gegner
  function renderSheet() {
    const me = S.players[S.me];
    const c = S.hand.concat(me.table).find(x => x.id === ui.sel);
    if (!c) { ui.sel = null; return ''; }
    const t = B.types[c.t];
    const m = moveFor(c.id);
    let btns = '', warn = '';
    if (m) {
      if (m.replaces) warn = `<div class="bsum warn">⚠ Ersetzt Waffe ${esc(B.cname(m.replaces))}: ${esc(m.replaces.change)}</div>`;
      if (!m.targets.length) btns = `<button class="green${hintCard(c.id) ? ' hint' : ''}" data-play="${c.id}">${m.act === 'green' ? 'Benutzen' : 'Ausspielen'}</button>`;
      else btns = m.targets.map(ti => `<button class="green${hintCard(c.id) && ui.hint.target === ti ? ' hint' : ''}" data-play="${c.id}" data-t="${ti}">${m.act === 'green' ? 'Benutzen' : 'Spielen'} auf ${esc(pname(ti))}${ti !== S.me && S.dist[ti] ? ' (Abstand ' + S.dist[ti] + ')' : ''}</button>`).join('');
    } else if (S.request && S.request.type === 'turn') btns = '<div class="small">Diese Karte kannst du gerade nicht ausspielen.</div>';
    else btns = '<div class="small">Du kannst die Karte nur ansehen. Ausspielen geht, wenn du dran bist.</div>';
    btns += abBtns(c.id);
    if (discardFor(c.id)) btns += `<button class="grey" data-discard="${c.id}">Karte abwerfen</button>`;
    const sym = c.s ? `<div class="small">Symbol: ${B.SYMBOL[c.s][1]}</div>` : '';
    return `<div class="sheet" id="sheet"><div class="sbox"><div class="scard" id="sheetCard"></div>
      <div class="stxt"><b class="nm">${esc(B.cname(c))}</b>${WS().info !== false ? descHtml(c) : `<button class="grey" data-info="${c.id}">ⓘ Info</button>`}${sym}${B.summary(c) ? `<div class="bsum">${esc(B.summary(c))}</div>` : ''}${warn}</div>
      <div class="sbtn">${btns}<button class="grey" id="sheetClose">Schließen</button></div></div></div>`;
  }
  function renderChoose(req) {
    const counts = req.counts, max = Math.max(...counts);
    let h = `<div class="choose"><div class="cbox"><div class="ctitle">${esc(req.title)}</div><div class="opts">`;
    for (const o of req.options) {
      const sel = ui.picks.includes(o.id);
      if (o.card) h += `<div class="opt ${sel ? 'sel' : ''}${hintOpt(o.id) ? ' hint' : ''}" tabindex="0" data-opt="${esc(o.id)}"><div class="cardslot" data-card='${JSON.stringify(o.card)}'></div>${esc(o.label)}<button class="oinfo" data-info="o" data-card='${JSON.stringify(o.card)}' title="Karteninfo">ⓘ</button></div>`;
      else h += `<div class="opt txt ${sel ? 'sel' : ''}${hintOpt(o.id) ? ' hint' : ''}" tabindex="0" data-opt="${esc(o.id)}">${esc(o.label)}</div>`;
    }
    h += '</div><div class="reqbtns">';
    if (req.back) h += '<button class="grey" id="backBtn">↩ Zurück</button>';
    if (counts.includes(0)) h += `<button class="red" id="none">${esc(req.none || 'Nichts davon')}</button>`;
    const ok = counts.includes(ui.picks.length) && ui.picks.length > 0;
    if (req.options.length) h += `<button class="green" id="okBtn" ${ok ? '' : 'disabled'}>${max > 1 ? `Bestätigen (${ui.picks.length}/${max})` : 'Bestätigen'}</button>`;
    h += '</div>';
    h += `${ui.msg ? `<div class="msg">${esc(ui.msg)}</div>` : ''}</div></div>`;
    return h;
  }
  function showHint() {
    B.post('/api/hint', {}).then(h => {
      ui.hint = h; render();
      B.confirmBox('💡 ' + h.title, h.lines.map(l => esc(l)), 'Verstanden', null);
    }).catch(e => { ui.msg = String(e); render(); });
  }
  function showRole() {
    const me = S.players[S.me];
    B.confirmBox('Deine Rolle: ' + B.ROLE[S.myRole], [`<img src="${roleImg(S.myRole)}" style="width:90px;border-radius:8px;display:block;margin:0 auto 8px">${esc(B.GOAL[S.myRole])}${me.target != null ? '<br><b>Dein Ziel: ' + esc(S.players[me.target].name) + '</b>' : ''}`,
      `<span class="small">${S.easy ? 'Einfacher Modus: keine Fähigkeiten.' : esc(B.chars[me.char].name_de) + ': ' + B.desc(B.chars[me.char].beschreibung_de)}</span>`], 'Verbergen', null);
  }
  function showLog() {
    B.confirmBox('Verlauf', ['<div style="text-align:left;max-height:60vh;overflow:auto">' + S.log.slice().reverse().map(l => `<div>${esc(l)}</div>`).join('') + '</div>'], 'Schließen', null);
  }

  function bind() {
    const q = (id) => document.getElementById(id);
    document.querySelectorAll('#board .opt .cardslot').forEach(s => s.appendChild(B.card(JSON.parse(s.dataset.card))));
    const dc = q('sheetCard'); if (dc) { const c = S.hand.concat(S.players[S.me].table).find(x => x.id === ui.sel); if (c) dc.appendChild(B.card(c)); }
    if (q('roleBtn')) q('roleBtn').onclick = showRole;
    if (q('skipBtn')) q('skipBtn').onclick = () => B.post('/api/skip').catch(() => {});
    const flipTbl = () => { ui.showTbl = !ui.showTbl; ui.sel = null; render(); };
    if (q('tblBtn')) q('tblBtn').onclick = flipTbl;
    if (q('tblLbl')) q('tblLbl').onclick = flipTbl;
    document.querySelectorAll('#board .ts.opp, #board .tvo').forEach(e => e.onclick = () => { const i = +e.dataset.p; if (S.players[i]) { ui.guessFor = i; render(); } });
    const felt = root.querySelector('.felt'); if (felt) felt.onclick = () => { if (ui.sel != null) { ui.sel = null; render(); } };
    document.querySelectorAll('#board [data-info]').forEach(b => b.onclick = (ev) => {
      ev.stopPropagation();
      const id = b.dataset.info;
      if (b.dataset.card) { B.bigShow(JSON.parse(b.dataset.card), true); return; }
      const c = S.hand.concat(S.players[S.me].table).find(x => x.id === +id);
      if (c) B.bigShow(c, true, c.fresh ? 'Grüne Karte: erst ab deinem nächsten Zug einsetzbar' : '');
    });
    bindDrag();
    document.querySelectorAll('#board [data-g]').forEach(b => b.onclick = () => {
      const g = b.dataset.g, i = ui.guessFor;
      if (g === 'x') { ui.guessFor = null; render(); return; }
      if (g === '') delete ui.guess[i]; else ui.guess[i] = g;
      ui.guessFor = null; render();
    });
    if (q('banner')) q('banner').onclick = showLog;
    if (q('drawBtn')) q('drawBtn').onclick = () => answer({ pick: [] });
    if (q('pDeck') && drawReq()) q('pDeck').onclick = () => answer({ pick: [] });
    if (q('hintBtn')) q('hintBtn').onclick = showHint;
    if (q('abBtn')) q('abBtn').onclick = () => { ui.abOpen = !ui.abOpen; render(); };
    if (q('endBtn')) q('endBtn').onclick = () => { ui.sel = null; answer({ act: 'end' }); };
    if (q('sheetClose')) q('sheetClose').onclick = () => { ui.sel = null; render(); };
    const sh = q('sheet'); if (sh) sh.onclick = (e) => { if (e.target === sh) { ui.sel = null; render(); } };
    document.querySelectorAll('#board [data-opt]').forEach(o => o.onclick = () => {
      const id = o.dataset.opt; const max = Math.max(...S.request.counts);
      if (ui.picks.includes(id)) ui.picks = ui.picks.filter(x => x !== id);
      else { if (max === 1) ui.picks = [id]; else if (ui.picks.length < max) ui.picks.push(id); }
      render();
    });
    if (q('okBtn')) q('okBtn').onclick = () => answer({ pick: ui.picks });
    if (q('none')) q('none').onclick = () => answer({ pick: [] });
    if (q('backBtn')) q('backBtn').onclick = () => answer({ pick: ['__back'] });
    document.querySelectorAll('#board [data-abc]').forEach(b => b.onclick = () => {
      const ans = { act: 'ability', ability: b.dataset.abc, card: +b.dataset.card }; if (b.dataset.t != null) ans.target = +b.dataset.t;
      ui.sel = null; answer(ans);
    });
    document.querySelectorAll('#board [data-play]').forEach(b => b.onclick = () => doPlay(+b.dataset.play, b.dataset.t != null ? +b.dataset.t : null));
    document.querySelectorAll('#board [data-discard]').forEach(b => b.onclick = async () => {
      const id = +b.dataset.discard; const c = S.hand.find(x => x.id === id);
      if (!b.dataset.quick) {
        const ok = await B.confirmBox('Karte abwerfen?', [`<b>${esc(c ? B.cname(c) : '')}</b> wird abgeworfen.`], 'Ja, abwerfen', 'Abbrechen');
        if (!ok) return;
      }
      ui.sel = null; answer({ act: 'discard', card: id });
    });
    document.querySelectorAll('#board [data-ab]').forEach(b => b.onclick = () => {
      const ans = { act: 'ability', ability: b.dataset.ab }; if (b.dataset.t != null) ans.target = +b.dataset.t;
      answer(ans);
    });
  }

  // ---------- Karten ziehen: zur Mitte = ausspielen, auf einen Gegner = auf ihn spielen, auf den Ablagestapel = abwerfen ----------
  let drag = null;
  root.addEventListener('dragstart', (e) => e.preventDefault());
  function bindDrag() {
    if (ui.text) return;
    document.querySelectorAll('#handin .card[data-id]').forEach(e => { e.addEventListener('pointerdown', (ev) => dragStart(ev, e, +e.dataset.id)); });
  }
  function dragStart(ev, e, id) {
    if (drag || !S || !S.request || S.request.type !== 'turn' || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    const m = moveFor(id), dm = discardFor(id);
    if (!m && !dm) return;
    drag = { id, e, x0: ev.clientX, y0: ev.clientY, on: false, pid: ev.pointerId, m, dm, ghost: null, zone: null, type: ev.pointerType };
    window.addEventListener('pointermove', dragMove); window.addEventListener('pointerup', dragEnd); window.addEventListener('pointercancel', dragCancel);
  }
  function zoneAt(x, y) {
    const d = drag, inR = (r, pad) => r && x >= r.left - pad && x <= r.left + r.width + pad && y >= r.top - pad && y <= r.top + r.height + pad;
    const u = frame().u;
    if (d.m && d.m.targets.length) for (const t of d.m.targets) {
      if (t === S.me) continue;
      const el = root.querySelector(`.ts.opp[data-p="${t}"]`); if (el && inR(rect(el.querySelector('.char')), u)) return { k: 'opp', t, el };
    }
    if (d.dm) { const el = document.getElementById('pDisc'); if (inR(rect(el), u * 2)) return { k: 'disc', el }; }
    if (d.m && (!d.m.targets.length || d.m.targets.includes(S.me))) {
      const el = document.getElementById('mydrop'), ch = root.querySelector('.ts.me .char');
      if (el && (inR(rect(el), 0) || inR(rect(ch), 0))) return { k: d.m.targets.length ? 'selft' : 'self', el };
    }
    if (d.m) { const el = root.querySelector('.ring'); if (inR(rect(el), 0)) return { k: 'mid', el }; }
    return null;
  }
  function dragMove(ev) {
    const d = drag; if (!d || ev.pointerId !== d.pid) return;
    const dx = ev.clientX - d.x0, dy = ev.clientY - d.y0;
    if (!d.on) {
      if (Math.hypot(dx, dy) < 10) return;
      if (d.type === 'touch' && !(dy < 0 && Math.abs(dy) > Math.abs(dx) * 0.8)) { dragCancel(); return; }   // waagerecht = Hand verschieben
      d.on = true; ui.sel = null;
      const c = S.hand.find(x => x.id === d.id);
      const g = document.createElement('div'); g.className = 'stagecard dragghost';
      const ce = B.card(c); ce.style.setProperty('--cw', (d.e.getBoundingClientRect().width * 1.25).toFixed(1) + 'px'); g.appendChild(ce);
      fxl.appendChild(g); d.ghost = g; d.e.style.opacity = '0.25';
      root.classList.add('dragging');
      document.querySelectorAll('#board .selbar').forEach(x => x.remove());
      if (d.m) root.querySelectorAll('.ring').forEach(x => x.classList.add('dropable'));
      if (d.m && (!d.m.targets.length || d.m.targets.includes(S.me))) { const x = document.getElementById('mydrop'); if (x) x.classList.add('dropable'); }
      if (d.dm) { const x = document.getElementById('pDisc'); if (x) x.classList.add('dropable'); }
      if (d.m) for (const t of d.m.targets) { const el = root.querySelector(`.ts.opp[data-p="${t}"]`); if (el) el.classList.add('dropable'); }
    }
    ev.preventDefault();
    d.ghost.style.transform = TR(ev.clientX, ev.clientY - 20, 1);
    const z = zoneAt(ev.clientX, ev.clientY);
    root.querySelectorAll('.hot').forEach(x => x.classList.remove('hot'));
    if (z && z.el) z.el.classList.add('hot');
    d.zone = z;
  }
  function dragCleanup() {
    const d = drag; drag = null;
    window.removeEventListener('pointermove', dragMove); window.removeEventListener('pointerup', dragEnd); window.removeEventListener('pointercancel', dragCancel);
    root.classList.remove('dragging');
    root.querySelectorAll('.dropable,.hot').forEach(x => x.classList.remove('dropable', 'hot'));
    if (d && d.ghost) d.ghost.remove();
    if (d && d.e) d.e.style.opacity = '';
    return d;
  }
  function dragCancel() { dragCleanup(); }
  function dragEnd(ev) {
    const d = drag; if (!d || ev.pointerId !== d.pid) return;
    const on = d.on, z = d.zone;
    dragCleanup();
    if (!on) return;
    dragEndAt = Date.now();
    if (!z) return;
    if (z.k === 'opp') doPlay(d.id, z.t);
    else if (z.k === 'disc') {
      const c = S.hand.find(x => x.id === d.id);
      B.confirmBox('Karte wirklich abwerfen?', [`<b>${esc(c ? B.cname(c) : '')}</b> kommt auf den Ablagestapel.`], 'Ja, abwerfen', 'Abbrechen').then(ok => { if (ok) { ui.sel = null; answer({ act: 'discard', card: d.id }); } });
    }
    else if (z.k === 'self') doPlay(d.id);
    else if (z.k === 'selft') doPlay(d.id, S.me);
    else if (z.k === 'mid') {
      if (!d.m.targets.length) doPlay(d.id);
      else if (d.m.targets.length === 1) doPlay(d.id, d.m.targets[0]);
      else { ui.sel = d.id; render(); }
    }
  }

  function isText() { return !SPEC && root.clientWidth < root.clientHeight * 1.1; }
  function render() {
    if (!S || S.kind !== 'game' || S.me == null) return;
    if (ui.text) ui.textScroll = root.scrollTop;
    const req = S.request;
    if (req && req.id !== ui.reqId) { ui.reqId = req.id; ui.picks = []; ui.hint = null; ui.msg = ''; ui.abOpen = false; if (navigator.vibrate) navigator.vibrate([120, 60, 120]); }
    if (!req) { ui.reqId = null; ui.abOpen = false; }
    ui.text = isText();
    root.classList.toggle('textmode', ui.text);
    document.body.classList.remove('mk1', 'mk2', 'mk3'); document.body.classList.add('mk' + (WS().marker || 1));
    if (ui.text) renderText(); else renderTable();
    bind();
    if (!SPEC) B.renderAck(S, { onOk: (id) => B.post('/api/ack', { id }).catch(() => {}) });
  }

  // ---------- Animationen ----------
  function sp() { return SPEED_F[S && S.speed != null ? S.speed : 2] || 1; }
  function tFly() { return Math.round(Math.max(140, Math.min(380, 300 * sp()))); }
  function tHold() { return Math.round(Math.max(240, 575 * sp())); }
  function ctr(r) { return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  function TR(x, y, s) { return `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${s.toFixed(3)})`; }
  function rect(e) { if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? { left: r.left, top: r.top, width: r.width, height: r.height } : null; }
  function moveTo(el, t, dur, op) {
    const cs = getComputedStyle(el);
    const from = { transform: cs.transform && cs.transform !== 'none' ? cs.transform : t, opacity: +cs.opacity };
    const to = { transform: t, opacity: op == null ? 1 : op };
    el.style.transform = t; el.style.opacity = String(to.opacity);
    if (!el.animate) return Promise.resolve();
    const a = el.animate([from, to], { duration: dur, easing: 'cubic-bezier(.25,.8,.3,1)' });
    return a.finished.then(() => {}, () => {});
  }
  // Positionen vor dem Neuzeichnen: Karten (nach Id), Plätze (Fächer/Charakter), Stapel
  function snapshot() {
    const o = { cards: {}, seats: {}, deck: null, disc: null };
    if (ui.text || !tb || !tb.firstChild) return o;
    root.querySelectorAll('.card[data-id]').forEach(e => { const r = rect(e); if (r) o.cards[e.dataset.id] = r; });
    root.querySelectorAll('.ts[data-p]').forEach(e => { o.seats[e.dataset.p] = rect(e.querySelector('.fan')) || rect(e.querySelector('.char')); });
    const m = root.querySelector('.ts.me .char'); if (m && S) o.seats[S.me] = rect(m);
    o.deck = rect(root.querySelector('#pDeck .card')); o.disc = rect(root.querySelector('#pDisc .card'));
    return o;
  }
  function seatRect(i) {
    if (!SPEC && i === S.me) return rect(root.querySelector('.ts.me .char')) || rect(root.querySelector('#handrow'));
    const e = root.querySelector(`.ts[data-p="${i}"]`); if (!e) return null;
    return rect(e.querySelector('.fan')) || rect(e.querySelector('.char'));
  }
  // Karten in der Tischmitte: waagerecht über dem Ziehstapel, senkrecht in der Mitte des Tisches (wie im Original 46 %)
  function stageGeo() {
    const F = frame(), r = rect(root.querySelector('.ring'));
    return { x: r ? r.left + r.width / 2 : F.W / 2, y: F.y + F.h * 0.46, cw: F.u * 29 };
  }
  const stage = [];
  function stageAdd(card, src, who, to, fromSeat, sweep) {
    const g = stageGeo();
    const w = document.createElement('div'); w.className = 'stagecard';
    const c = B.card(card); c.style.setProperty('--cw', g.cw.toFixed(1) + 'px'); w.appendChild(c);
    if (who) { const s = document.createElement('div'); s.className = 'who'; s.textContent = who; w.appendChild(s); }
    fxl.appendChild(w);
    const p0 = src ? ctr(src) : { x: g.x, y: g.y }, s0 = src && !fromSeat ? Math.max(0.12, src.width / g.cw) : 0.3;
    w.style.transform = TR(p0.x, p0.y, s0);
    const it = { el: w, id: card ? card.id : null, to, timer: 0, sweep: !!sweep };
    stage.push(it);
    layoutStage(tFly());
    // alle Karten in der Mitte gehen gemeinsam weg (z. B. BANG! und die Antwort FEHLSCHUSS!)
    const wait = tFly() + tHold();
    for (const x of stage) { if (x.open) continue; clearTimeout(x.timer); if (!x.sweep) x.timer = setTimeout(() => stageOut(x), wait); }
    return it;
  }
  function layoutStage(dur) {
    const g = stageGeo(), list = stage.filter(x => !x.visiting), n = list.length; if (!n) return;
    const s = n <= 2 ? 1 : Math.max(0.42, 2.1 / n), step = g.cw * s * 1.1;
    list.forEach((it, k) => moveTo(it.el, TR(g.x + (k - (n - 1) / 2) * step, g.y, s), dur));
  }
  // Ziel einer Karte aus der Mitte: wo sie jetzt liegt (Tisch, eigene Hand, Ablage) oder beim Spieler, der sie auf die Hand bekommt
  function destOf(id, to) {
    const disc = () => rect(root.querySelector('#pDisc .card')) || rect(root.querySelector('#pDisc'));
    if (id != null) {
      if (S.discard && S.discard.id === id) return { r: disc() };
      const r = rect(root.querySelector(`.ts .card[data-id="${id}"], #mytable .card[data-id="${id}"], #handin .card[data-id="${id}"]`)); if (r) return { r };
    }
    if (to != null) { const r = seatRect(to); if (r) return { r, small: true }; }
    return { r: disc() };
  }
  function whereIs(id) {
    if (S.hand.some(c => c.id === id)) return 'hand';
    for (const p of S.players) if (p.table.some(c => c.id === id)) return 'table';
    if (S.discard && S.discard.id === id) return 'disc';
    return 'gone';
  }
  function stageOut(it) {
    const k = stage.indexOf(it); if (k < 0) return;
    stage.splice(k, 1); clearTimeout(it.timer);
    const g = stageGeo(), d = destOf(it.id, it.to);
    const p = d.r ? ctr(d.r) : { x: g.x, y: g.y }, s = d.r ? Math.max(0.1, (d.small ? d.r.width * 0.45 : d.r.width) / g.cw) : 0.2;
    moveTo(it.el, TR(p.x, p.y, s), tFly(), d.r ? 1 : 0).then(() => { it.el.remove(); unhide(it.id); });
    if (stage.length) layoutStage(tFly());
  }
  function unhide(id) {
    if (id == null || !ui.hidden.delete(id)) return;
    if (S && S.discard && S.discard.id === id && !ui.text) { render(); return; }
    const e = root.querySelector(`.card[data-id="${id}"]`); if (e) e.style.visibility = '';
  }
  function flyCard(card, from, to, delay, face, tw) {
    if (!from || !to) { if (face && card) unhide(card.id); return; }
    tw = tw || to.width;
    const w = document.createElement('div'); w.className = 'stagecard fly';
    const c = B.card(face ? card : null); c.style.setProperty('--cw', tw.toFixed(1) + 'px'); w.appendChild(c);
    const p0 = ctr(from), p1 = ctr(to);
    w.style.transform = TR(p0.x, p0.y, Math.max(0.3, from.width / tw)); w.style.opacity = '0';
    fxl.appendChild(w);
    setTimeout(() => { moveTo(w, TR(p1.x, p1.y, 1), Math.round(tFly() * 1.3), 1).then(() => { w.remove(); if (face && card) unhide(card.id); }); }, delay);
  }
  function bubble(i, txt, cls) {
    const r = seatRect(i); if (!r) return;
    const b = document.createElement('div'); b.className = 'bubble ' + cls; b.textContent = txt;
    const p = ctr(r); b.style.left = p.x + 'px'; b.style.top = (p.y - r.height * 0.2) + 'px';
    fxl.appendChild(b); setTimeout(() => b.remove(), 1700);
  }
  function clearFx() { for (const it of stage) clearTimeout(it.timer); stage.length = 0; fxl.innerHTML = ''; }

  // Karte für alle (Gatling, Indianer!, Saloon, Schlägerei): wandert von Charakter zu Charakter, wackelt, dann kommt die Wirkung
  let sweepAt = 0;
  function visitStep() { return tFly() + Math.round(Math.max(260, 420 * sp())); }
  function doVisit(v) {
    if (!S || ui.text) return;
    const it = stage.find(x => x.id === v.card.id); if (!it) return;
    const r = seatRect(v.to); if (!r) return;
    const g = stageGeo(), p = ctr(r);
    it.visiting = true; it.visitAt = v.to;
    moveTo(it.el, TR(p.x, p.y - r.height * 0.05, 0.5), tFly()).then(() => {
      const c = it.el.firstChild;
      if (c && c.animate) c.animate([{ rotate: '0deg' }, { rotate: '-11deg' }, { rotate: '9deg' }, { rotate: '-6deg' }, { rotate: '3deg' }, { rotate: '0deg' }], { duration: Math.round(Math.max(260, 420 * sp())), easing: 'ease-in-out' });
    });
  }
  function endSweep(cardId) {
    const wait = Math.max(0, sweepAt - Date.now()) + tHold();
    for (const x of stage) if (x.sweep && (cardId == null || x.id === cardId)) { x.sweep = false; x.visiting = false; clearTimeout(x.timer); x.timer = setTimeout(() => stageOut(x), wait); }
    layoutStage(tFly());
  }

  // Angriff: Karte fliegt zum Ziel, bleibt dort liegen, bis sie abgerechnet ist, und geht dann von dort weg
  function toTarget(sh, src, who, fromSeat) {
    const it = stageAdd(sh.card, src, who, sh.to, fromSeat, true);
    const r = seatRect(sh.atk), p = ctr(r);
    it.open = true; it.visiting = true; it.visitAt = sh.atk; it.arrive = Date.now() + tFly();
    moveTo(it.el, TR(p.x, p.y - r.height * 0.05, 0.5), tFly());
    layoutStage(tFly());
    it.timer = setTimeout(() => stageOut(it), 90000);   // Sicherheitsnetz, falls die Abrechnung nie ankommt
  }
  function finishAttack(id) {
    for (const x of stage) if (x.open && x.id === id) {
      x.open = false; x.sweep = false; clearTimeout(x.timer);
      x.timer = setTimeout(() => stageOut(x), Math.max(0, x.arrive - Date.now()) + tHold());
    }
  }

  // „Beschleunigen“: solange gedrückt. Der Knopf wird dabei neu gezeichnet, darum hängen die Ereignisse am Fenster.
  let turboOn = false;
  const turbo = (on) => { if (turboOn === on) return; turboOn = on; B.post('/api/turbo', { on }).catch(() => {}); };
  root.addEventListener('pointerdown', (e) => { if (e.target.id === 'turboBtn') { e.preventDefault(); turbo(true); } });
  for (const ev of ['pointerup', 'pointercancel', 'blur']) window.addEventListener(ev, () => turbo(false));
  root.addEventListener('contextmenu', (e) => { if (e.target.id === 'turboBtn') e.preventDefault(); });

  // Neuer Zustand: Ereignisse auswerten, neu zeichnen, dann Animationen starten
  function onState(s) {
    const prev = S;
    s.hand = sortHand(s.hand);
    if (root.style.display !== 'none') B.fxShow(s, !!window.BangSpectator);
    const fx = s.fx || [];
    const top = fx.length ? fx[fx.length - 1].seq : 0;
    if (!prev || prev.kind !== 'game' || s.kind !== 'game' || ui.fxSeq < 0) { S = s; ui.fxSeq = top; clearFx(); ui.hidden.clear(); if (root.style.display !== 'none') render(); return; }
    const evs = fx.filter(f => f.seq > ui.fxSeq);
    ui.fxSeq = top;
    if (!document.hidden && !s.skipping) { let k = 0; for (const f of evs) { if (f.sound) { const d = Math.min(k, 4) * 90; k++; setTimeout(() => playSound(f.sound), d); } } }
    for (const f of evs) {
      if (f.kind !== 'visit' && f.from != null && f.to != null && f.from !== f.to) {
        ui.act = { from: f.from, to: f.to, t: Date.now() };
        clearTimeout(ui.actTimer); ui.actTimer = setTimeout(() => { if (S) render(); }, 3100);
      }
    }
    const animate = root.style.display !== 'none' && !ui.text && !isText() && !document.hidden && !s.skipping;
    const snap = animate ? snapshot() : null;
    S = s;
    if (!animate) { if (s.skipping) { clearFx(); ui.hidden.clear(); } if (root.style.display !== 'none') render(); return; }
    if (S.discard && (!prev.discard || prev.discard.id !== S.discard.id)) ui.discUnder = prev.discard;
    // Karten, die in der Mitte gezeigt werden, und neu gezogene eigene Karten erst nach der Animation einblenden
    const shows = [], received = new Set();
    const hideIfShown = (id) => { if (whereIs(id) !== 'gone') ui.hidden.add(id); };
    for (const f of evs) {
      if (f.kind === 'done') continue;
      if (f.card && f.from != null && (f.kind === 'attack' || f.kind === 'card' || f.kind === 'missed')) {
        // landet die Karte auf der Hand eines Gegners (z. B. Panik!), fliegt sie danach zu ihm, sonst dorthin, wo sie jetzt liegt (Tisch, Ablage)
        const w = whereIs(f.card.id);
        // Antwort (Fehlschuss, Ablegen bei Indianer/Duell, Folge von Panik/Cat Balou) bleibt bei der ausgespielten Karte, sonst neue Gruppe
        const resp = f.kind === 'missed' || / legt .* ab\.$/.test(f.text || '') || / nimmt /.test(f.text || '') || / muss .* abwerfen/.test(f.text || '');
        const atk = !resp && !f.sweep && f.kind !== 'missed' && f.to != null && f.to !== f.from;   // gegen jemanden gespielt: erst zu ihm
        shows.push({ card: f.card, from: f.from, atk: atk ? f.to : null, resp, sweep: !!f.sweep, to: w === 'gone' && f.to != null && f.to !== f.from ? f.to : null }); hideIfShown(f.card.id);
      } else if (f.card && f.from == null && f.to != null && f.kind === 'card') { shows.push({ card: f.card, from: null, to: f.to, pick: true }); hideIfShown(f.card.id); }
      else if (f.kind === 'reveal' && f.cards) { f.cards.forEach((c, k) => { shows.push({ card: c, reveal: true, resp: k > 0 || !/General Store/.test(f.text || ''), to: null }); hideIfShown(c.id); }); }
      else if (!f.card && f.from != null && f.to != null && f.from !== f.to && f.kind === 'card') shows.push({ back: true, from: f.from, to: f.to });
      if (f.kind !== 'visit' && f.to != null && f.from != null && f.from !== f.to) received.add(f.to);
    }
    const visits = evs.filter(f => f.kind === 'visit' && f.card), vstart = {};
    { const base = Math.max(Date.now(), sweepAt) - Date.now() + 80, st = visitStep();
      visits.forEach((v, k) => { const t = base + k * st; vstart[v.to] = t + tFly(); setTimeout(() => doVisit(v), t); sweepAt = Date.now() + t + st; }); }
    const ends = evs.filter(f => f.kind === 'visitend');
    if (ends.length) setTimeout(() => ends.forEach(f => endSweep(f.card ? f.card.id : null)), 20);
    const vd = (seat) => vstart[seat] || 0;
    const oldIds = new Set((prev.hand || []).map(c => c.id));
    const drawnMine = S.hand.filter(c => !oldIds.has(c.id) && !ui.hidden.has(c.id));
    for (const c of drawnMine) ui.hidden.add(c.id);
    render();
    // Ausgespielte Karten groß in die Tischmitte, Antworten daneben
    const fcw = frame().u * (LAY[S.players.length - 1] || LAY[7]).P * 0.34;
    for (const sh of shows) {
      if (sh.back) { flyCard(null, snap.seats[sh.from] || seatRect(sh.from), seatRect(sh.to), 0, false, fcw); continue; }   // verdeckte Handkarte wechselt
      if (sh.pick) {                                            // General Store: Karte aus der Mitte zum Spieler
        const it = stage.find(x => x.id === sh.card.id);
        if (it) { it.to = whereIs(sh.card.id) === 'gone' ? sh.to : null; stageOut(it); } else { unhide(sh.card.id); flyCard(sh.card, stageRect(), seatRect(sh.to), 0, false, fcw); }
        continue;
      }
      if (!sh.resp) for (const it of stage.slice()) if (!it.open) stageOut(it);     // neue Aktion: vorige Karten gehen weg
      const known = sh.reveal ? snap.deck : snap.cards[sh.card.id];
      const src = known || snap.seats[sh.from] || seatRect(sh.from);
      const who = sh.reveal ? 'Aufgedeckt' : (S.players[sh.from] ? S.players[sh.from].name : '');
      if (sh.resp && vd(sh.from)) { const sc = sh; setTimeout(() => { if (S) stageAdd(sc.card, src, who, sc.to, !known); }, vd(sh.from)); continue; }
      if (sh.atk != null && seatRect(sh.atk)) { toTarget(sh, src, who, !known); continue; }
      stageAdd(sh.card, src, who, sh.to, !known, sh.sweep);
    }
    for (const f of evs) if (f.kind === 'done' && f.card) finishAttack(f.card.id);
    // Ziehen: Karten fliegen vom Ziehstapel zur Hand
    const deckR = rect(root.querySelector('#pDeck .card')) || snap.deck;
    if (S.bubbles) window.BangX.speak(evs, S.players, (i) => (!SPEC && i === S.me ? null : seatRect(i)));
    drawnMine.forEach((c, k) => { const e = root.querySelector(`#handin .card[data-id="${c.id}"]`); flyCard(c, deckR, rect(e), k * 140, true); });
    for (const q of S.players) {
      if (!SPEC && q.i === S.me) continue;
      const p0 = prev.players[q.i]; if (!p0) continue;
      const dh = q.hand - p0.hand;
      if (dh > 0 && !received.has(q.i)) for (let k = 0; k < Math.min(dh, 4); k++) flyCard(null, deckR, seatRect(q.i), k * 140, false, fcw);
      if (q.life !== p0.life && q.alive) { const d = q.life - p0.life, qi = q.i; setTimeout(() => bubble(qi, (d > 0 ? '+' : '−') + Math.abs(d) + ' ❤', d > 0 ? 'plus' : 'minus'), vd(qi) + 120); }
    }
    const m0 = prev.players[S.me], m1 = S.players[S.me];
    if (!SPEC && m0 && m1.life !== m0.life && m1.alive) { const d = m1.life - m0.life; setTimeout(() => bubble(S.me, (d > 0 ? '+' : '−') + Math.abs(d) + ' ❤', d > 0 ? 'plus' : 'minus'), vd(S.me) + 120); }
  }
  function stageRect() { const g = stageGeo(); return { left: g.x - g.cw / 2, top: g.y - g.cw * 0.66, width: g.cw, height: g.cw * 1.33 }; }

  B.langHooks.push(() => render());
  let rsz = 0;
  window.addEventListener('resize', () => { clearTimeout(rsz); rsz = setTimeout(() => { if (S && root.style.display !== 'none') { clearFx(); ui.hidden.clear(); render(); } }, 120); });
  root.addEventListener('scroll', () => { if (ui.text) ui.textScroll = root.scrollTop; }, { passive: true });
  if (!SPEC) B.ready.then(() => B.listen('', onState));
  window.BangBoard = { update(v) { onState(Object.assign({}, v, { me: 0, hand: [], request: null, inRange: {}, dist: {}, toMe: {}, hitsMe: {}, canSkip: false })); }, _drag: () => drag, render, audio: { unlock: audioUnlock, sync: audioSync, play: playSound, on(v) { boardOn = !!v; audioSync(); } }, reset() { clearTimeout(ui.actTimer); clearFx(); ui = freshUi(); S = null; tbl().innerHTML = ''; root.classList.remove('textmode'); } };
})();
