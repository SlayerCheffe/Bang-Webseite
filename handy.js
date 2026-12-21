'use strict';
const TABLET = location.pathname === '/tablet';          // ein Gerät (Tablet oder PC) für alle Menschen, wird weitergereicht
let token = localStorage.getItem('bangToken') || '';
let tabToken = localStorage.getItem('bangTabletToken') || '';
let unlocked = null;                                      // Spieler, dessen Karten gerade aufgedeckt sind
let S = null;
let ui = { showRole: false, sel: null, reqId: null, picks: [], msg: '' };
const app = document.getElementById('app');
const bar = document.getElementById('bar');

function answer(ans) {
  const body = TABLET ? { tablet: tabToken, player: S.me, id: S.request.id, answer: ans } : { token, id: S.request.id, answer: ans };
  if (TABLET && ans.act === 'end' && S.humans > 1) { // Zug zu Ende: sofort verdecken, bevor die nächste Sicht kommt
    unlocked = null; ui.showRole = false; bar.style.display = 'none';
    app.innerHTML = '<div class="box"><h1 class="bang" style="font-size:36px">Zug beendet</h1><p>Bitte einen Moment …</p></div>';
  }
  B.post('/api/answer', body).catch(e => { ui.msg = String(e); render(); });
}

function render() {
  if (!S) return;
  const ae = document.activeElement;
  const fk = ae && ae !== document.body ? (ae.dataset && ae.dataset.fk) || ae.id || '' : '';
  const fkAttr = ae && ae.dataset && ae.dataset.fk ? 'fk' : 'id';
  bar.style.display = 'none'; bar.innerHTML = '';
  if (TABLET) renderTablet();
  else if (S.kind === 'lobby') renderLobby();
  else if (S.me == null) {
    app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:40px">BANG!</h1><p>Das Spiel läuft gerade. Du kannst in der nächsten Runde mitspielen.</p></div>`;
  } else renderGame();
  if (fk && !document.querySelector('.modal')) {
    const e = fkAttr === 'fk' ? document.querySelector(`[data-fk="${fk}"]`) : document.getElementById(fk);
    if (e) e.focus({ preventScroll: true });
  }
}
B.langHooks.push(() => render());

// ---------- Tablet-Modus ----------
function renderTablet() {
  if (S.kind === 'lobby') return renderTabletLobby();
  if (S.over) {
    app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:40px">Spiel zu Ende</h1><p style="font-size:20px">${esc(S.over.text)}</p><p class="small">Weiteres siehe Fernseher.</p></div>`;
    return;
  }
  if (S.humans === 1 && S.me != null) unlocked = S.me;       // nur ein Mensch: nichts zu verbergen
  if (S.me != null && unlocked === S.me) return renderGame();
  unlocked = unlocked === S.me ? unlocked : null;
  if (S.me == null) {
    const t = S.players[S.turn];
    app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:40px">BANG!</h1><p style="font-size:20px">${t ? esc(t.name) + ' ist am Zug.' : 'Der Computer spielt.'}</p><p class="small">Bitte auf den Fernseher schauen. Die Karten bleiben verdeckt.</p></div>`;
    return;
  }
  const me = S.players[S.me];
  const req = S.request;
  if (req && req.id !== ui.reqId) { ui.reqId = req.id; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
  let why = '';
  if (req) why = S.turn === S.me ? `${esc(me.name)} ist am Zug.` : `${esc(me.name)} muss reagieren.`;
  app.innerHTML = `<div class="box req" style="text-align:center"><div class="title" style="font-size:30px">Bitte weitergeben an<br><b style="font-size:46px;color:#fff">${esc(me.name)}</b></div>
    <p>${why || 'Bitte einen Moment warten …'}</p>
    <p class="small">Alle anderen schauen bitte weg. ${esc(me.name)} tippt unten, sobald er dran ist.</p>
    ${req ? `<button class="green" id="unlockBtn" style="width:100%;font-size:22px;padding:16px">Ich bin ${esc(me.name)} – Karten aufdecken</button>` : ''}</div>`;
  const ub = document.getElementById('unlockBtn');
  if (ub) ub.onclick = () => { unlocked = S.me; ui.showRole = false; ui.sel = null; ui.picks = []; render(); };
}

function charLine(keys) {
  return keys.map(k => (k && B.chars[k]) ? B.chars[k].name_de : 'Zufall');
}
function renderTabletLobby() {
  if (S.mode !== 'tablet') {
    app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:44px">BANG!</h1><p>Das Tablet ist noch nicht eingestellt.</p><p>Am Fernseher bei der Eingabeart <b>„Ein Tablet weiterreichen“</b> wählen.</p></div>`;
    return;
  }
  const n = S.humans;
  const registered = S.tabletOk && S.tabletNames.length === n;
  const key = JSON.stringify([S.humans, registered, S.tabletNames, S.tabletChars, (S.allowedChars || []).length, !!ui.editNames, B.lang]);
  if (ui.lobbyKey === key && document.getElementById('nf')) return;
  ui.lobbyKey = key;
  if (registered && !ui.editNames) {
    const cl = charLine(S.tabletChars || []);
    app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:44px">BANG!</h1><p>Angemeldet: <b>${S.tabletNames.map((nm, j) => esc(nm) + ' (' + esc(cl[j]) + ')').join(', ')}</b></p>
      <p>Warte, bis am Fernseher das Spiel gestartet wird. Danach das Gerät immer an den Spieler weitergeben, der genannt wird.</p>
      <button class="grey" id="editNames">Namen und Charaktere ändern</button></div>`;
    document.getElementById('editNames').onclick = () => { ui.editNames = true; render(); };
    return;
  }
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('bangTabletNames') || '[]'); } catch (e) { saved = []; }
  app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:44px">BANG!</h1><p>Trage die Namen aller <b>${n}</b> menschlichen Spieler ein, in der Reihenfolge, in der das Tablet weitergereicht wird.</p><div id="nf"></div></div>`;
  B.nameForm(document.getElementById('nf'), {
    humans: n, names: registered ? S.tabletNames : saved, chars: registered ? S.tabletChars : [], allowed: S.allowedChars, profiles: S.profiles,
    onSave: (names, chars) => {
      localStorage.setItem('bangTabletNames', JSON.stringify(names));
      return B.post('/api/tabletjoin', { names, chars }).then(r => {
        tabToken = r.token; localStorage.setItem('bangTabletToken', tabToken); localStorage.setItem('bangTabletId', r.id); ui.editNames = false; location.reload();
      });
    },
  });
}

function renderLobby() {
  if (S.joined) {
    app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:44px">BANG!</h1>
      <p>Du bist dabei als <b>${esc(S.myName)}</b>.</p><p>Warte, bis am Fernseher das Spiel gestartet wird.</p>
      <p class="small">Dabei: ${S.seats.map(esc).join(', ')} (${S.seats.length} von ${S.humans} Menschen)</p>
      <button class="grey" id="pickc" style="width:100%;font-size:18px;padding:12px;margin-bottom:8px">Charakter: ${S.myChar && B.chars[S.myChar] ? esc(B.chars[S.myChar].name_de) : 'Zufall'}</button>
      <button class="grey" id="leave">Wieder austreten</button>
      <p class="small"><a href="charaktere.html" style="color:#ffe17a">Alle Charaktere ansehen</a> · <a href="/profile" style="color:#ffe17a">Profil &amp; Statistik</a> · <a href="anleitung.html" style="color:#ffe17a">Anleitung für Neulinge</a></p></div>`;
    document.getElementById('pickc').onclick = () => B.pickChar({ allowed: S.allowedChars, taken: (S.seatChars || []).filter(c => c && c !== S.myChar), current: S.myChar,
      onPick: (k) => B.post('/api/setchar', { token, char: k }).catch(e => alert(e)) });
    document.getElementById('leave').onclick = () => B.post('/api/leave', { token }).then(() => { token = ''; localStorage.removeItem('bangToken'); location.reload(); });
    return;
  }
  app.innerHTML = `<div class="box"><h1 class="bang" style="font-size:44px">BANG!</h1>
    <p>Gib deinen Namen ein und tritt dem Spiel bei.</p>
    <input type="text" id="name" maxlength="16" placeholder="Dein Name" value="${esc(localStorage.getItem('bangName') || '')}">
    <button id="join" style="width:100%;font-size:20px;padding:12px">Beitreten</button>
    <div class="msg" id="msg">${esc(ui.msg)}</div>
    <p class="small">Plätze für Menschen: ${S.seats.length} von ${S.humans} belegt.</p></div>`;
  document.getElementById('join').onclick = () => {
    const name = document.getElementById('name').value.trim();
    localStorage.setItem('bangName', name);
    B.post('/api/join', { name, token }).then(r => {
      token = r.token; localStorage.setItem('bangToken', token); ui.msg = '';
      location.reload();
    }).catch(e => { ui.msg = String(e); render(); });
  };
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

function renderGame() {
  const me = S.players[S.me];
  const req = S.request;
  if (req && req.id !== ui.reqId) {
    ui.reqId = req.id; ui.picks = []; ui.sel = null; ui.msg = ''; ui.hint = null;
    if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
  }
  if (!req) ui.reqId = null;
  let h = '';
  // Kopf
  const ch = B.chars[me.char];
  const turnP = S.players[S.turn];
  h += `<div class="box"><div class="mehead"><img class="por" src="${B.portrait(me.char)}" alt="">
    <div><div class="n">${esc(me.name)}</div><div class="c">${esc(ch.name_de)}${me.vera ? ' → ' + esc(B.charName(me.vera)) : ''}</div>
    <div>${B.lifeHtml(me.life, me.maxLife)}</div></div>
    <button class="rolebtn grey" id="roleBtn">${ui.showRole ? 'Rolle verbergen' : 'Rolle zeigen'}</button></div>
    ${ui.showRole ? `<div class="rolecard"><img src="assets/grafik/_encyclopedia_neutro_${B.ROLE_IMG[S.myRole]}.png"><div><b style="font-size:20px">${B.ROLE[S.myRole]}</b><br>${esc(B.GOAL[S.myRole])}${me.target != null ? '<br><b>Dein Ziel: ' + esc(S.players[me.target].name) + '</b>' : ''}</div></div>` : ''}
    <div class="ability">${S.easy ? 'Einfacher Modus: keine Fähigkeiten.' : B.desc(ch.beschreibung_de)}</div>
    ${TABLET && S.humans > 1 ? '<button class="grey" id="lockBtn" style="width:100%;margin:8px 0 6px">Karten verdecken (weitergeben)</button>' : ''}
    ${!me.alive ? '<div class="msg">Du bist ausgeschaltet.</div>' : ''}
    ${S.over ? `<div class="msg" style="color:#ffe17a">${esc(S.over.text)} ${S.over.winners.includes(S.me) ? '🏆 Du hast gewonnen!' : ''}</div>` : (turnP && S.turn !== S.me ? `<div class="small">${esc(turnP.name)} ist am Zug.</div>` : '')}
  </div>`;
  // Anfrage
  if (req && req.type === 'choose') h += renderChoose(req);
  if (req && req.type === 'turn') h += `<div class="box req"><button class="hintbtn" id="hintBtn" title="Tipp: Was könnte ich jetzt spielen?">💡 Tipp</button><div class="title">Du bist dran!</div>Tippe eine grün umrandete Karte an, um sie auszuspielen. Wenn du fertig bist: „Zug beenden“.${ui.msg ? `<div class="msg">${esc(ui.msg)}</div>` : ''}</div>`;
  // Auswahl-Details
  if (ui.sel != null) h += renderDetail();
  // Fähigkeiten
  if (req && req.type === 'turn') {
    const abs = req.moves.filter(m => m.act === 'ability');
    if (abs.length) h += `<div class="box"><h2>Fähigkeit</h2>${abs.map(m => abilityHtml(m)).join('')}</div>`;
  }
  // Stapel
  h += `<div class="box"><div class="pilebox"><div id="pileDeck"></div><div class="small">Nachziehstapel: ${S.deck}</div><div id="pileDisc">${S.discard ? '' : '<span class="small">–</span>'}</div><div class="small">Ablagestapel</div></div></div>`;
  // Hand
  h += `<div class="box"><h2>Deine Handkarten (${S.hand.length})</h2><div class="hand" id="hand"></div></div>`;
  h += `<div class="box"><h2>Vor dir ausliegend</h2><div class="mytable" id="mytable">${me.table.length ? '' : '<span class="small">nichts</span>'}</div></div>`;
  // Mitspieler
  h += `<div class="box"><h2>Mitspieler <span class="small">(deine Reichweite: ${S.range})</span></h2>`;
  for (const q of S.players) {
    if (q.i === S.me) continue;
    const d = S.dist[q.i];
    h += `<div class="oth ${q.alive ? '' : 'dead'}"><img class="p" src="${B.portrait(q.char)}"><div><div class="n">${esc(q.name)}${q.role ? ' – ' + B.ROLE[q.role] : ''}</div>
      <div class="s">${esc(B.charName(q.char))} · ${q.alive ? B.lifeHtml(q.life, q.maxLife) : 'ausgeschaltet'} · ${q.hand} Karten${q.alive && d ? ` · Abstand ${d}${S.inRange[q.i] ? ' <span class="inrange">in Reichweite</span>' : ''}` : ''}</div></div>
      <div class="tc" data-p="${q.i}"></div></div>`;
  }
  h += `</div><div class="box settings"><h2>Einstellungen</h2>
    <label>Tempo: <b id="spTxt">${SPEED_NAMES[S.speed] || 'normal'}</b></label>
    <input type="range" id="spR" min="0" max="4" step="1" value="${S.speed == null ? 2 : S.speed}">
    <label><input type="checkbox" id="cfC" ${S.confirmAI ? 'checked' : ''}> Computer-Karten bestätigen</label>
    <button class="grey" id="langB" style="width:100%">Karten: ${B.lang === 'de' ? 'Deutsch' : 'English'}</button></div>
    <div class="box"><h2>Verlauf</h2><div class="loglist">${S.log.slice().reverse().map(l => `<div>${esc(l)}</div>`).join('')}</div></div>`;
  app.innerHTML = h;
  // Karten einsetzen
  const hand = document.getElementById('hand');
  for (const c of S.hand) {
    const e = B.card(c);
    if (moveFor(c.id)) e.classList.add('playable');
    if (hintCard(c.id)) e.classList.add('hint');
    if (ui.sel === c.id) e.classList.add('sel');
    e.tabIndex = 0; e.dataset.fk = 'h' + c.id;
    e.onclick = () => { ui.sel = ui.sel === c.id ? null : c.id; render(); };
    hand.appendChild(e);
  }
  const mt = document.getElementById('mytable');
  for (const c of me.table) {
    const e = B.card(c);
    if (moveFor(c.id)) e.classList.add('playable');
    if (hintCard(c.id)) e.classList.add('hint');
    e.tabIndex = 0; e.dataset.fk = 't' + c.id;
    e.onclick = () => { ui.sel = ui.sel === c.id ? null : c.id; render(); };
    e.addEventListener('mouseenter', () => { if (!B.bigPinned()) B.bigShow(c, false, 'Liegt vor dir'); });
    e.addEventListener('mouseleave', () => { if (!B.bigPinned()) B.bigHide(true); });
    mt.appendChild(e);
  }
  document.querySelectorAll('.oth .tc').forEach(div => { const q = S.players[+div.dataset.p]; for (const c of q.table) { const e = B.card(c); B.attachBig(e, () => c, () => `Liegt vor ${q.name}`); div.appendChild(e); } });
  const pd = document.getElementById('pileDeck'); if (pd) pd.appendChild(B.card(null));
  const pdi = document.getElementById('pileDisc'); if (pdi && S.discard) { const e = B.card(S.discard); B.attachBig(e, () => S.discard, () => 'Oberste Karte des Ablagestapels'); pdi.appendChild(e); }
  const spR = document.getElementById('spR');
  spR.oninput = () => { document.getElementById('spTxt').textContent = SPEED_NAMES[+spR.value]; B.post('/api/setup', { speed: +spR.value }).catch(() => {}); };
  document.getElementById('cfC').onchange = (ev) => B.post('/api/setup', { confirmAI: ev.target.checked }).catch(() => {});
  document.getElementById('langB').onclick = () => B.setLang(B.lang === 'de' ? 'en' : 'de');
  document.getElementById('roleBtn').onclick = () => { ui.showRole = !ui.showRole; render(); };
  const lb = document.getElementById('lockBtn');
  if (lb) lb.onclick = () => { unlocked = null; ui.showRole = false; ui.sel = null; render(); };
  bindDynamic();
  // Untere Leiste
  if (req && req.type === 'turn') {
    bar.style.display = ''; const b = el('button', 'red' + (ui.hint && ui.hint.end ? ' hint' : ''), 'Zug beenden'); b.onclick = () => { ui.sel = null; answer({ act: 'end' }); }; bar.appendChild(b);
  }
}

function abilityHtml(m) {
  const names = { CHUCK_WENGAM: '1 Lebenspunkt abgeben, 2 Karten ziehen', DOC_HOLYDAY: '2 Karten abwerfen und schießen', JOSE_DELGADO: 'Blaue Karte abwerfen, 2 Karten ziehen',
    SID_KETCHUM: '2 Karten abwerfen für 1 Lebenspunkt', UNCLE_WILL: 'Eine Karte als General Store spielen' };
  if (m.targets.length) return `<div style="margin-bottom:6px">${names[m.ability]}:</div><div class="targets">${m.targets.map(t => `<button class="${ui.hint && ui.hint.ability === m.ability && ui.hint.target === t ? 'hint' : ''}" data-ab="${m.ability}" data-t="${t}">auf ${esc(pname(t))}</button>`).join('')}</div>`;
  return `<div class="targets"><button class="${ui.hint && ui.hint.ability === m.ability ? 'hint' : ''}" data-ab="${m.ability}">${names[m.ability]}</button></div>`;
}

function renderDetail() {
  const all = S.hand.concat(S.players[S.me].table);
  const c = all.find(x => x.id === ui.sel);
  if (!c) { ui.sel = null; return ''; }
  const t = B.types[c.t];
  const m = moveFor(c.id);
  let btns = '';
  let warn = '';
  if (m) {
    if (m.replaces) warn = `<div class="bsum warn">⚠ Ersetzt Waffe ${esc(B.cname(m.replaces))}: ${esc(m.replaces.change)}</div>`;
    if (!m.targets.length) btns = `<button class="green${hintCard(c.id) ? ' hint' : ''}" data-fk="p${c.id}" data-play="${c.id}">${m.act === 'green' ? 'Benutzen' : 'Ausspielen'}</button>`;
    else btns = m.targets.map(ti => `<button class="green${hintCard(c.id) && ui.hint.target === ti ? ' hint' : ''}" data-fk="p${c.id}_${ti}" data-play="${c.id}" data-t="${ti}">${m.act === 'green' ? 'Benutzen' : 'Spielen'} auf ${esc(pname(ti))}${ti !== S.me && S.dist[ti] ? ' (Abstand ' + S.dist[ti] + ')' : ''}</button>`).join('');
  } else if (S.request && S.request.type === 'turn') btns = '<div class="small">Diese Karte kannst du gerade nicht ausspielen.</div>';
  if (discardFor(c.id)) btns += `<button class="grey" data-fk="d${c.id}" data-discard="${c.id}">Karte abwerfen</button>`;
  const sym = c.s ? `<div class="small">Symbol: ${B.SYMBOL[c.s][1]}</div>` : '';
  return `<div class="box"><div class="detail"><div id="detailCard"></div><div class="txt"><b class="nm">${esc(B.cname(c))}</b>${B.desc(t.beschreibung_de_roh.replace(/\*c_[a-z]+\*/g, '').replace(/\*nl\*/g, '\n'))}${sym}${B.summary(c) ? `<div class="bsum">${esc(B.summary(c))}</div>` : ''}${warn}</div></div>
    <div class="targets">${btns}</div></div>`;
}

function renderChoose(req) {
  const counts = req.counts;
  const max = Math.max(...counts);
  let h = `<div class="box req"><button class="hintbtn" id="hintBtn" title="Tipp: Was könnte ich jetzt wählen?">💡 Tipp</button><div class="title">${esc(req.title)}</div><div class="opts">`;
  for (const o of req.options) {
    const sel = ui.picks.includes(o.id);
    if (o.card) h += `<div class="opt ${sel ? 'sel' : ''}${hintOpt(o.id) ? ' hint' : ''}" tabindex="0" data-fk="o${esc(o.id)}" data-opt="${esc(o.id)}"><div class="cardslot" data-card='${JSON.stringify(o.card)}'></div>${esc(o.label)}</div>`;
    else h += `<div class="opt txt ${sel ? 'sel' : ''}${hintOpt(o.id) ? ' hint' : ''}" tabindex="0" data-fk="o${esc(o.id)}" data-opt="${esc(o.id)}">${esc(o.label)}</div>`;
  }
  h += '</div><div class="reqbtns">';
  if (counts.includes(0)) h += `<button class="red" id="none">${esc(req.none || 'Nichts davon')}</button>`;
  const ok = counts.includes(ui.picks.length) && ui.picks.length > 0;
  h += `<button class="green" id="okBtn" ${ok ? '' : 'disabled'}>${max > 1 ? `Bestätigen (${ui.picks.length}/${max})` : 'Bestätigen'}</button>`;
  h += `</div>${ui.msg ? `<div class="msg">${esc(ui.msg)}</div>` : ''}</div>`;
  return h;
}

function hintCard(id) { return !!(ui.hint && ui.hint.cardIds && ui.hint.cardIds.includes(id)); }
function hintOpt(id) { return !!(ui.hint && ui.hint.optionIds && ui.hint.optionIds.includes(id)); }
// Tipp: nur auf Klick. Rat des Computers (ai.js), verständlich erklärt. Der empfohlene Zug wird nicht ausgeführt.
function showHint() {
  const body = TABLET ? { tablet: tabToken, player: S.me } : { token };
  B.post('/api/hint', body).then(h => {
    ui.hint = h; render();
    B.confirmBox('💡 ' + h.title, h.lines.map(l => esc(l)), 'Verstanden', null);
  }).catch(e => { ui.msg = String(e); render(); });
}
function bindDynamic() {
  const hb = document.getElementById('hintBtn'); if (hb) hb.onclick = showHint;
  document.querySelectorAll('.cardslot').forEach(s => s.appendChild(B.card(JSON.parse(s.dataset.card))));
  const dc = document.getElementById('detailCard');
  if (dc) { const c = S.hand.concat(S.players[S.me].table).find(x => x.id === ui.sel); if (c) dc.appendChild(B.card(c)); }
  document.querySelectorAll('[data-opt]').forEach(o => o.onclick = () => {
    const id = o.dataset.opt; const max = Math.max(...S.request.counts);
    if (ui.picks.includes(id)) ui.picks = ui.picks.filter(x => x !== id);
    else { if (max === 1) ui.picks = [id]; else if (ui.picks.length < max) ui.picks.push(id); }
    render();
  });
  const ok = document.getElementById('okBtn'); if (ok) ok.onclick = () => answer({ pick: ui.picks });
  const none = document.getElementById('none'); if (none) none.onclick = () => answer({ pick: [] });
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
    const id = +b.dataset.discard;
    const c = S.hand.find(x => x.id === id);
    const ok = await B.confirmBox('Karte abwerfen?', [`<b>${esc(c ? B.cname(c) : '')}</b> wird abgeworfen.`], 'Ja, abwerfen', 'Abbrechen');
    if (!ok) return;
    ui.sel = null; answer({ act: 'discard', card: id });
  });
  document.querySelectorAll('[data-ab]').forEach(b => b.onclick = () => {
    const ans = { act: 'ability', ability: b.dataset.ab }; if (b.dataset.t != null) ans.target = +b.dataset.t;
    answer(ans);
  });
}

const SPEED_NAMES = ['sehr langsam', 'langsam', 'normal', 'schnell', 'sehr schnell'];
let sliding = false;
document.addEventListener('pointerdown', (e) => { if (e.target && e.target.id === 'spR') sliding = true; });
document.addEventListener('pointerup', () => { if (sliding) { sliding = false; render(); } });
B.ready.then(() => B.listen(TABLET ? '?tablet=' + encodeURIComponent(tabToken) : (token ? '?token=' + encodeURIComponent(token) : ''), (s) => {
  S = s;
  B.renderAck(S, { hide: EMBEDDED && S.mode === 'pc', onOk: (id) => B.post('/api/ack', TABLET ? { id, tablet: tabToken } : { id, token }).catch(() => {}) });
  if (sliding) return;
  if (TABLET) {
    if (s.kind === 'lobby' && tabToken && !s.tabletOk) { tabToken = ''; localStorage.removeItem('bangTabletToken'); }
    if (s.kind === 'lobby') unlocked = null;
    render(); return;
  }
  if (s.kind === 'lobby' && token && !s.joined) { /* Token unbekannt (Server neu gestartet) */ token = ''; localStorage.removeItem('bangToken'); }
  render();
}));

fetch('version.json').then(r => r.json()).then(v => { const d = document.createElement('div'); d.className = 'small'; d.style.cssText = 'text-align:center;margin:6px 0 90px'; d.textContent = 'BANG! Version ' + v.version; document.body.appendChild(d); }).catch(() => {});
