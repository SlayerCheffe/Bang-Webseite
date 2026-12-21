'use strict';
// BANG! Webseite: Tischansicht im Querformat (Einzelspieler). Ersetzt handy.js auf der Webseite.
// Zeigt alle Charaktere um den Tisch, Energieanzeige, Handkarten (Anzahl) der anderen, ausgelegte Karten nebeneinander,
// unten die eigenen Handkarten. Karte antippen = große Ansicht mit Text und Knöpfen (jederzeit, auch bei den Zügen der Gegner).
// Spiellogik und Daten kommen unverändert aus playerView() (engine.js) über webshim.js.
(function () {
  const root = document.getElementById('board');
  let S = null;
  let ui = {guess: {}, guessFor: null, sel: null, reqId: null, picks: [], hint: null, msg: '', abOpen: false, handScroll: 0, fxSeq: -1, act: null };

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
  function pname(i) { return i === S.me ? 'dich selbst' : S.players[i].name; }
  function hintCard(id) { return !!(ui.hint && ui.hint.cardIds && ui.hint.cardIds.includes(id)); }
  function hintOpt(id) { return !!(ui.hint && ui.hint.optionIds && ui.hint.optionIds.includes(id)); }

  // Plätze (Mitte des Charakters in % der Bildschirmgröße, d = Richtung der ausgelegten Karten) nach dem Vorbild des Original-iPad-Spiels.
  // Reihenfolge im Uhrzeigersinn von links unten; ich sitze unten rechts von der Mitte.
  const SLOTS = {
    1: [{ x: 50, y: 25, d: 1 }],
    2: [{ x: 21, y: 22, d: 1 }, { x: 79, y: 22, d: -1 }],
    3: [{ x: 9, y: 52, d: 1 }, { x: 50, y: 24, d: 1 }, { x: 91, y: 52, d: -1 }],
    4: [{ x: 9, y: 52, d: 1 }, { x: 17, y: 21, d: 1 }, { x: 83, y: 21, d: -1 }, { x: 91, y: 52, d: -1 }],
    5: [{ x: 8, y: 54, d: 1 }, { x: 14, y: 24, d: 1 }, { x: 50, y: 22, d: 1 }, { x: 86, y: 24, d: -1 }, { x: 92, y: 54, d: -1 }],
    6: [{ x: 6, y: 66, d: 1 }, { x: 8, y: 31, d: 1 }, { x: 31, y: 19, d: 1 }, { x: 69, y: 19, d: -1 }, { x: 92, y: 31, d: -1 }, { x: 94, y: 66, d: -1 }],
    7: [{ x: 6, y: 68, d: 1 }, { x: 7, y: 41, d: 1 }, { x: 22, y: 17, d: 1 }, { x: 50, y: 16, d: 1 }, { x: 78, y: 17, d: -1 }, { x: 93, y: 41, d: -1 }, { x: 94, y: 68, d: -1 }],
  };
  const ME_POS = { x: 70, y: 68 };
  const CH_SIZE = { 1: 27, 2: 27, 3: 25, 4: 24, 5: 20, 6: 17, 7: 15 };
  // Energieleiste: Segmente auf einem Bogen unter dem Charakter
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
    return `<svg class="arc" viewBox="0 0 100 30" aria-hidden="true"><g class="ol">${outl}</g><g class="sg">${segs}</g></svg>`;
  }
  function fanHtml(n) {
    const c = Math.min(n, 6);
    let h = '';
    for (let j = 0; j < c; j++) h += `<img class="fb" style="--j:${j};--r:${((j - (c - 1) / 2) * 11).toFixed(1)}deg" src="assets/karten/rueckseite.png" alt="">`;
    return h;
  }
  // Tisch in Sektoren wie im Original: Linien zwischen den Spielern, der Sektor des Spielers am Zug ist heller
  function wheelSvg(seatPts, activeIdx) {
    const W = root.clientWidth, H = root.clientHeight, u = H / 100;
    const cx = W * 0.5, cy = H * 0.42, r0 = u * 16;
    const ang = seatPts.map(p => Math.atan2(p.y * H / 100 - cy, p.x * W / 100 - cx));
    const order = ang.map((a, i) => i).sort((i, j) => ang[i] - ang[j]);
    const n = order.length;
    const bounds = [];                                   // Grenze nach dem k-ten Spieler (in Reihenfolge)
    for (let k = 0; k < n; k++) {
      const a1 = ang[order[k]]; let a2 = ang[order[(k + 1) % n]]; if (k === n - 1) a2 += 2 * Math.PI;
      bounds.push((a1 + a2) / 2);
    }
    const P = (a, r) => (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1);
    let svg = `<svg class="wheel" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
    if (activeIdx >= 0) {
      const k = order.indexOf(activeIdx);
      const bEnd = bounds[k], bStart = bounds[(k - 1 + n) % n] + (k === 0 ? -2 * Math.PI : 0);
      const mid = (bStart + bEnd) / 2, R = 3 * Math.max(W, H);
      svg += `<polygon class="aw" points="${P(bStart, r0)} ${P(bStart, R)} ${P(mid, R)} ${P(bEnd, R)} ${P(bEnd, r0)}"/>`;
    }
    for (const b of bounds) svg += `<line x1="${P(b, r0).split(',')[0]}" y1="${P(b, r0).split(',')[1]}" x2="${P(b, 3 * Math.max(W, H)).split(',')[0]}" y2="${P(b, 3 * Math.max(W, H)).split(',')[1]}"/>`;
    return svg + '</svg>';
  }

  function render() {
    if (!S || S.kind !== 'game' || S.me == null) return;
    const hs = document.getElementById('handrow'); if (hs) ui.handScroll = hs.scrollLeft;
    const me = S.players[S.me];
    const req = S.request;
    if (req && req.id !== ui.reqId) { ui.reqId = req.id; ui.picks = []; ui.hint = null; ui.msg = ''; ui.abOpen = false; if (navigator.vibrate) navigator.vibrate([120, 60, 120]); }
    if (!req) { ui.reqId = null; ui.abOpen = false; }
    const opp = S.players.filter(p => p.i !== S.me);
    const slots = SLOTS[opp.length] || SLOTS[7];
    const chu = CH_SIZE[opp.length] || 15;
    const turnP = S.players[S.turn];
    // Hervorhebung: wer dran ist (groß, heller Sektor), und mit wem er gerade etwas macht oder wer reagieren muss (etwas größer, orange)
    const active = !S.over && turnP && turnP.alive ? S.turn : -1;
    const partners = new Set();
    if (ui.act && Date.now() - ui.act.t < 3000) { partners.add(ui.act.from); partners.add(ui.act.to); }
    if (S.pending && !S.over) partners.add(S.pending.p);
    partners.delete(active);
    const seatPts = opp.map((q, j) => slots[j]).concat([ME_POS]);
    const seatIds = opp.map(q => q.i).concat([S.me]);
    let h = '<div class="felt"></div>' + wheelSvg(seatPts, seatIds.indexOf(active)) + '<div class="ring"></div>';
    // Gegner
    opp.forEach((q, j) => {
      const p = slots[j];
      const d = S.dist[q.i];
      const cls = ['ts', 'opp', q.i === active ? 'turn big' : (partners.has(q.i) ? 'part' : ''), S.pending && S.pending.p === q.i ? 'wait' : '', q.alive ? '' : 'dead',
        ui.hint && ui.hint.target === q.i ? 'hint' : ''].join(' ');
      const roleImg = q.role ? `<img class="role" src="assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[q.role]}.png" title="${B.ROLE[q.role]}" alt="">` : (ui.guess[q.i] ? `<img class="role guess" src="assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[ui.guess[q.i]]}.png" title="Vermutung: ${B.ROLE[ui.guess[q.i]]}" alt=""><span class="gq">?</span>` : '');
      h += `<div class="${cls}" style="left:${p.x}%;top:${p.y}%;--ch:${chu};--dir:${p.d}" data-p="${q.i}"><div class="sin">
        <div class="tcs" data-tc="${q.i}"></div>
        <img class="char" src="${B.portrait(q.char)}" alt="">${roleImg}
        ${q.alive ? arcHtml(q.life, q.maxLife) : ''}
        ${q.alive ? `<div class="fan">${fanHtml(q.hand)}<span class="hc">${q.hand}</span></div>` : '<span class="skull">☠</span>'}
        <div class="nm">${esc(q.name)}</div>
        ${q.alive && d ? `<div class="dst ${S.inRange[q.i] ? 'in' : ''}">${S.inRange[q.i] ? '◎ ' : ''}Abstand ${d}</div>` : ''}
      </div></div>`;
    });
    // Mitte
    h += `<div class="center"><div class="pile"><div id="pDeck"></div><span>${S.deck}</span></div><div class="pile"><div id="pDisc">${S.discard ? '' : '<div class="card empty"></div>'}</div><span>Ablage</span></div></div>`;
    // Meldung oben
    const last = S.log.length ? S.log[S.log.length - 1] : '';
    let status = '';
    if (S.over) status = esc(S.over.text) + (S.over.winners.includes(S.me) ? ' 🏆' : '');
    else if (req && req.type === 'turn') status = 'Du bist dran!';
    else if (req && req.type === 'choose') status = 'Du musst reagieren';
    else if (turnP) status = esc(turnP.name) + ' ist am Zug';
    h += `<div class="banner ${req && !S.over ? 'mine' : ''}" id="banner"><b>${status}</b><span>${esc(last)}</span></div>`;
    // Ich: unten, Handkarten links daneben
    h += `<div class="ts me ${S.me === active ? 'turn big' : (partners.has(S.me) ? 'part' : '')} ${me.alive ? '' : 'dead'}" style="left:${ME_POS.x}%;top:${ME_POS.y}%;--ch:27;--dir:-1"><div class="sin">
      <img class="char" src="${B.portrait(me.char)}" alt="">
      <button class="rolebadge" id="roleBtn" title="Deine Rolle ansehen"><img src="assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[S.myRole]}.png" alt=""><span>Rolle</span></button>
      ${arcHtml(me.life, me.maxLife)}
      <div class="nm">${esc(me.name)}</div></div></div>`;
    h += '<div class="mytable" id="mytable"></div>';
    h += `<div class="handrow" id="handrow"><div class="handin" id="handin"></div></div>`;
    // Knöpfe rechts unten
    const abs = req && req.type === 'turn' ? req.moves.filter(m => m.act === 'ability') : [];
    h += '<div class="ctl">';
    if (req && (req.type === 'turn' || req.type === 'choose') && !S.over) h += '<button class="hintbtn" id="hintBtn">💡 Tipp</button>';
    if (abs.length) h += `<button class="grey" id="abBtn">Fähigkeit</button>`;
    if (req && req.type === 'turn') h += `<button class="red${ui.hint && ui.hint.end ? ' hint' : ''}" id="endBtn">Zug beenden</button>`;
    h += '</div>';
    if (ui.abOpen && abs.length) h += `<div class="abpanel">${abs.map(m => abilityHtml(m)).join('')}</div>`;
    if (req && req.type === 'choose') h += renderChoose(req);
    if (ui.guessFor != null && S.players[ui.guessFor]) {
      const gi = ui.guessFor, cur = ui.guess[gi];
      h += `<div class="sheet guesssheet"><div class="guessbox"><h3>${esc(pname(gi))}: Welche Rolle?</h3><div class="gopts">` +
        ['sheriff', 'deputy', 'outlaw', 'renegade'].map(r => `<button data-g="${r}" class="${cur === r ? 'sel' : ''}"><img src="assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[r]}.png" alt=""><span>${B.ROLE[r]}</span></button>`).join('') +
        `</div><div class="grow"><button data-g="">Keine Vermutung</button><button data-g="x">Schließen</button></div></div></div>`;
    }
    if (ui.sel != null) h += renderSheet();
    root.innerHTML = h;

    // Karten einsetzen
    const pd = document.getElementById('pDeck'); if (pd) pd.appendChild(B.card(null));
    const pdi = document.getElementById('pDisc'); if (pdi && S.discard) { const e = B.card(S.discard); B.attachBig(e, () => S.discard, () => 'Oberste Karte des Ablagestapels'); pdi.appendChild(e); }
    opp.forEach(q => {
      const box = root.querySelector(`[data-tc="${q.i}"]`);
      for (const c of q.table) { const e = B.card(c); B.attachBig(e, () => c, () => `Liegt vor ${q.name}`); box.appendChild(e); }
    });
    const mt = document.getElementById('mytable');
    for (const c of me.table) {
      const e = B.card(c);
      if (moveFor(c.id)) e.classList.add('playable');
      if (hintCard(c.id)) e.classList.add('hint');
      e.tabIndex = 0; e.onclick = () => { ui.sel = c.id; render(); };
      mt.appendChild(e);
    }
    const hand = document.getElementById('handin');
    const hr = document.getElementById('handrow');
    const n = S.hand.length;
    const cw = hr.clientHeight * 0.752 * 0.96;          // Kartenbreite aus der Höhe der Handleiste
    const avail = hr.clientWidth - 12;
    const ov = n > 1 && n * cw > avail ? Math.min(cw * 0.7, (n * cw - avail) / (n - 1)) : 0;
    hand.style.setProperty('--ov', ov.toFixed(1) + 'px');
    for (const c of S.hand) {
      const e = B.card(c);
      if (moveFor(c.id)) e.classList.add('playable');
      if (hintCard(c.id)) e.classList.add('hint');
      if (ui.sel === c.id) e.classList.add('sel');
      e.tabIndex = 0; e.onclick = () => { ui.sel = c.id; render(); };
      hand.appendChild(e);
    }
    hr.scrollLeft = ui.handScroll;
    bind();
    B.renderAck(S, { onOk: (id) => B.post('/api/ack', { id }).catch(() => {}) });
  }

  function abilityHtml(m) {
    const names = { CHUCK_WENGAM: '1 Lebenspunkt abgeben, 2 Karten ziehen', DOC_HOLYDAY: '2 Karten abwerfen und schießen', JOSE_DELGADO: 'Blaue Karte abwerfen, 2 Karten ziehen',
      SID_KETCHUM: '2 Karten abwerfen für 1 Lebenspunkt', UNCLE_WILL: 'Eine Karte als General Store spielen' };
    if (m.targets.length) return `<div class="ablbl">${names[m.ability]}:</div>${m.targets.map(t => `<button class="${ui.hint && ui.hint.ability === m.ability && ui.hint.target === t ? 'hint' : ''}" data-ab="${m.ability}" data-t="${t}">auf ${esc(pname(t))}</button>`).join('')}`;
    return `<button class="${ui.hint && ui.hint.ability === m.ability ? 'hint' : ''}" data-ab="${m.ability}">${names[m.ability]}</button>`;
  }

  // Große Ansicht einer Karte mit Text und (wenn möglich) Knöpfen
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
    if (discardFor(c.id)) btns += `<button class="grey" data-discard="${c.id}">Karte abwerfen</button>`;
    const sym = c.s ? `<div class="small">Symbol: ${B.SYMBOL[c.s][1]}</div>` : '';
    return `<div class="sheet" id="sheet"><div class="sbox"><div class="scard" id="sheetCard"></div>
      <div class="stxt"><b class="nm">${esc(B.cname(c))}</b>${B.desc(t.beschreibung_de_roh.replace(/\*c_[a-z]+\*/g, '').replace(/\*nl\*/g, '\n'))}${sym}${B.summary(c) ? `<div class="bsum">${esc(B.summary(c))}</div>` : ''}${warn}</div>
      <div class="sbtn">${btns}<button class="grey" id="sheetClose">Schließen</button></div></div></div>`;
  }

  function renderChoose(req) {
    const counts = req.counts, max = Math.max(...counts);
    let h = `<div class="choose"><div class="cbox"><div class="ctitle">${esc(req.title)}</div><div class="opts">`;
    for (const o of req.options) {
      const sel = ui.picks.includes(o.id);
      if (o.card) h += `<div class="opt ${sel ? 'sel' : ''}${hintOpt(o.id) ? ' hint' : ''}" tabindex="0" data-opt="${esc(o.id)}"><div class="cardslot" data-card='${JSON.stringify(o.card)}'></div>${esc(o.label)}</div>`;
      else h += `<div class="opt txt ${sel ? 'sel' : ''}${hintOpt(o.id) ? ' hint' : ''}" tabindex="0" data-opt="${esc(o.id)}">${esc(o.label)}</div>`;
    }
    h += '</div><div class="reqbtns">';
    if (counts.includes(0)) h += `<button class="red" id="none">${esc(req.none || 'Nichts davon')}</button>`;
    const ok = counts.includes(ui.picks.length) && ui.picks.length > 0;
    h += `<button class="green" id="okBtn" ${ok ? '' : 'disabled'}>${max > 1 ? `Bestätigen (${ui.picks.length}/${max})` : 'Bestätigen'}</button></div>`;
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
    B.confirmBox('Deine Rolle: ' + B.ROLE[S.myRole], [`<img src="assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[S.myRole]}.png" style="width:90px;border-radius:8px;display:block;margin:0 auto 8px">${esc(B.GOAL[S.myRole])}${me.target != null ? '<br><b>Dein Ziel: ' + esc(S.players[me.target].name) + '</b>' : ''}`,
      `<span class="small">${S.easy ? 'Einfacher Modus: keine Fähigkeiten.' : esc(B.chars[me.char].name_de) + ': ' + B.desc(B.chars[me.char].beschreibung_de)}</span>`], 'Verbergen', null);
  }
  function showLog() {
    B.confirmBox('Verlauf', ['<div style="text-align:left;max-height:60vh;overflow:auto">' + S.log.slice().reverse().map(l => `<div>${esc(l)}</div>`).join('') + '</div>'], 'Schließen', null);
  }

  function bind() {
    const q = (id) => document.getElementById(id);
    document.querySelectorAll('.cardslot').forEach(s => s.appendChild(B.card(JSON.parse(s.dataset.card))));
    const dc = q('sheetCard'); if (dc) { const c = S.hand.concat(S.players[S.me].table).find(x => x.id === ui.sel); if (c) dc.appendChild(B.card(c)); }
    if (q('roleBtn')) q('roleBtn').onclick = showRole;
    document.querySelectorAll('.ts.opp').forEach(e => e.onclick = () => { const i = +e.dataset.p; if (S.players[i] && !S.players[i].role) { ui.guessFor = i; render(); } });
    document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = b.dataset.g, i = ui.guessFor;
      if (g === 'x') { ui.guessFor = null; render(); return; }
      if (g === '') delete ui.guess[i]; else ui.guess[i] = g;
      ui.guessFor = null; render();
    });
    if (q('banner')) q('banner').onclick = showLog;
    if (q('hintBtn')) q('hintBtn').onclick = showHint;
    if (q('abBtn')) q('abBtn').onclick = () => { ui.abOpen = !ui.abOpen; render(); };
    if (q('endBtn')) q('endBtn').onclick = () => { ui.sel = null; answer({ act: 'end' }); };
    if (q('sheetClose')) q('sheetClose').onclick = () => { ui.sel = null; render(); };
    const sh = q('sheet'); if (sh) sh.onclick = (e) => { if (e.target === sh) { ui.sel = null; render(); } };
    document.querySelectorAll('[data-opt]').forEach(o => o.onclick = () => {
      const id = o.dataset.opt; const max = Math.max(...S.request.counts);
      if (ui.picks.includes(id)) ui.picks = ui.picks.filter(x => x !== id);
      else { if (max === 1) ui.picks = [id]; else if (ui.picks.length < max) ui.picks.push(id); }
      render();
    });
    if (q('okBtn')) q('okBtn').onclick = () => answer({ pick: ui.picks });
    if (q('none')) q('none').onclick = () => answer({ pick: [] });
    document.querySelectorAll('[data-play]').forEach(b => b.onclick = async () => {
      const id = +b.dataset.play; const m = moveFor(id);
      const ans = { act: m.act, card: id }; if (b.dataset.t != null) ans.target = +b.dataset.t;
      if (m.replaces) {
        const nc = S.hand.concat(S.players[S.me].table).find(x => x.id === id);
        const ok = await B.confirmBox('Waffe ersetzen?', [`Ersetzt Waffe <b>${esc(B.cname(m.replaces))}</b>: ${esc(m.replaces.change)}`, `Die alte Waffe wird abgeworfen. Neue Waffe: <b>${esc(nc ? B.cname(nc) : '')}</b>`], 'Ja, ersetzen', 'Abbrechen');
        if (!ok) return;
      }
      ui.sel = null; answer(ans);
    });
    document.querySelectorAll('[data-discard]').forEach(b => b.onclick = async () => {
      const id = +b.dataset.discard; const c = S.hand.find(x => x.id === id);
      const ok = await B.confirmBox('Karte abwerfen?', [`<b>${esc(c ? B.cname(c) : '')}</b> wird abgeworfen.`], 'Ja, abwerfen', 'Abbrechen');
      if (!ok) return;
      ui.sel = null; answer({ act: 'discard', card: id });
    });
    document.querySelectorAll('[data-ab]').forEach(b => b.onclick = () => {
      const ans = { act: 'ability', ability: b.dataset.ab }; if (b.dataset.t != null) ans.target = +b.dataset.t;
      answer(ans);
    });
  }

  B.langHooks.push(() => render());
  window.addEventListener('resize', () => { if (S && root.style.display !== 'none') render(); });
  function scanFx(s) {
    const fx = s.fx || [];
    const top = fx.length ? fx[fx.length - 1].seq : 0;
    if (ui.fxSeq < 0) { ui.fxSeq = top; return; }                      // alte Ereignisse beim Start nicht beachten
    for (const f of fx) {
      if (f.seq <= ui.fxSeq) continue;
      if (f.from != null && f.to != null && f.from !== f.to) {
        ui.act = { from: f.from, to: f.to, t: Date.now() };
        clearTimeout(ui.actTimer); ui.actTimer = setTimeout(() => { if (S) render(); }, 3100);
      }
    }
    ui.fxSeq = top;
  }
  B.ready.then(() => B.listen('', (s) => { S = s; scanFx(s); if (root.style.display !== 'none') render(); }));
  window.BangBoard = { render, reset() { clearTimeout(ui.actTimer); ui = { guess: {}, guessFor: null, sel: null, reqId: null, picks: [], hint: null, msg: '', abOpen: false, handScroll: 0, fxSeq: -1, act: null }; root.innerHTML = ''; } };
})();
