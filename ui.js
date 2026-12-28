'use strict';
// Gemeinsame Bedienelemente: Fenster, Rückfrage, Großansicht von Karten, Bestätigung, Charakterwahl,
// Bildschirmtastatur und Controller-Steuerung. Wird nach common.js geladen.

const EMBEDDED = window.parent !== window;     // z. B. Spielansicht als Rahmen im Fernseher (PC-Modus)

// ---------- Fenster ----------
B.modal = function (html, opts) {
  opts = opts || {};
  const ov = el('div', 'modal');
  const box = el('div', 'modalbox ' + (opts.cls || ''), html);
  ov.appendChild(box);
  document.body.appendChild(ov);
  const api = { el: ov, box, close() { if (ov.parentNode) ov.parentNode.removeChild(ov); if (opts.onClose) opts.onClose(); } };
  ov.addEventListener('click', (e) => { if (e.target === ov && !opts.sticky) api.close(); });
  return api;
};
// Esc: alle offenen Fenster schließen (wie ihr Knopf „Zurück/Schließen“); true, wenn etwas offen war
B.closeAll = function () {
  let any = false;
  const big = document.getElementById('bigcard');
  if (big && big.classList.contains('pinned')) { B.bigHide(true); any = true; }
  for (const ov of Array.from(document.querySelectorAll('.modal')).reverse()) {
    any = true;
    const b = ov.querySelector('[data-back], [data-xclose], #mBack') || ov.querySelector('[data-yes]');
    if (b) b.click(); else ov.click();
  }
  return any;
};
window.BangCloseAll = () => B.closeAll();
B.confirmBox = function (title, lines, yesText, noText) {
  return new Promise((resolve) => {
    const m = B.modal(`<h2>${esc(title)}</h2>${(lines || []).map(l => `<p>${l}</p>`).join('')}
      <div class="mbtns"><button class="green" data-yes>${esc(yesText || 'Ja')}</button>${noText === null ? '' : `<button class="grey" data-back data-no>${esc(noText || 'Abbrechen')}</button>`}</div>`, { sticky: true, cls: 'confirm' });
    const done = (v) => { m.close(); resolve(v); };
    m.box.querySelector('[data-yes]').onclick = () => done(true);
    const nb = m.box.querySelector('[data-no]'); if (nb) nb.onclick = () => done(false);
    m.box.querySelector('[data-yes]').focus();
  });
};

// ---------- Großansicht einer Karte ----------
let bigPinned = false;
function bigEl() {
  let b = document.getElementById('bigcard');
  if (!b) { b = el('div', ''); b.id = 'bigcard'; document.body.appendChild(b); }
  return b;
}
B.bigShow = function (c, pin, extra) {
  if (!c || !B.types[c.t]) return;
  const t = B.types[c.t];
  const b = bigEl();
  const sum = B.summary(c);
  const symTxt = c.s ? `<div class="bsym">Symbol: ${esc(B.SYMBOL[c.s][1])}</div>` : '';
  b.innerHTML = `<div class="bwrap"><div class="bcard"></div><div class="btxt"><div class="bname">${esc(B.cname(c))}${B.lang === 'de' && t.name_app_intern && t.name_app_intern !== t.name_de ? `<span class="ben">${esc(t.name_app_intern)}</span>` : ''}</div>
    <div class="bdesc">${B.desc(t.beschreibung_de_roh.replace(/\*c_[a-z]+\*/g, '').replace(/\*nl\*/g, '\n'))}</div>${symTxt}
    ${sum ? `<div class="bsum">${esc(sum)}</div>` : ''}${extra ? `<div class="bsum bextra">${esc(extra)}</div>` : ''}
    ${pin ? '<button class="grey" data-back id="bigClose">Schließen</button>' : ''}</div></div>`;
  b.querySelector('.bcard').appendChild(B.card(c));
  b.className = 'show' + (pin ? ' pinned' : '');
  bigPinned = !!pin;
  if (pin) { const x = document.getElementById('bigClose'); if (x) { x.onclick = () => B.bigHide(true); x.focus(); } }
};
B.bigHide = function (force) {
  const b = document.getElementById('bigcard');
  if (!b) return;
  if (bigPinned && force !== true) return;
  b.className = ''; bigPinned = false;
};
B.bigPinned = () => bigPinned;
document.addEventListener('click', (e) => {
  if (!bigPinned) return;
  const b = document.getElementById('bigcard');
  if (b && !b.querySelector('.btxt').contains(e.target) && !b.querySelector('.bcard').contains(e.target)) B.bigHide(true);
}, true);
// Karte (Element) so verdrahten, dass Maus/Antippen/Fokus die Großansicht zeigt. getCard liefert die Kartendaten.
B.attachBig = function (elm, getCard, extra) {
  elm.classList.add('bigable');
  elm.tabIndex = 0;
  elm.addEventListener('mouseenter', () => { if (!bigPinned) B.bigShow(getCard(), false, extra && extra()); });
  elm.addEventListener('mouseleave', () => { if (!bigPinned) B.bigHide(true); });
  elm.addEventListener('focus', () => { if (!bigPinned) B.bigShow(getCard(), false, extra && extra()); });
  elm.addEventListener('blur', () => { if (!bigPinned) B.bigHide(true); });
  elm.addEventListener('click', (e) => { e.stopPropagation(); B.bigShow(getCard(), true, extra && extra()); });
  elm.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); B.bigShow(getCard(), true, extra && extra()); } });
};

// ---------- Bestätigung nach Computer-Karte ----------
// opts: { onOk(), onAll(), override (Knopf "Weiter für alle" zeigen), hide (nicht zeigen) }
let ackKey = '';
B.renderAck = function (S, opts) {
  let ov = document.getElementById('ackov');
  if (!S || !S.ack || (opts && opts.hide)) { if (ov) ov.remove(); ackKey = ''; return; }
  const a = S.ack;
  const key = [a.id, S.ackMe, a.left, B.lang, !!(opts && opts.override)].join('|');
  if (ov && key === ackKey) return;
  ackKey = key;
  if (!ov) { ov = el('div', ''); ov.id = 'ackov'; document.body.appendChild(ov); }
  const parts = (a.cards || []).map((c, j) => `<div class="acard" data-j="${j}"></div>`).join('');
  const descs = (a.cards || []).map(c => {
    const t = B.types[c.t]; if (!t) return '';
    const sum = B.summary(c);
    return `<div class="adesc"><b>${esc(B.cname(c))}</b><br>${B.desc(t.beschreibung_de_roh.replace(/\*c_[a-z]+\*/g, '').replace(/\*nl\*/g, '\n'))}${sum ? `<div class="bsum">${esc(sum)}</div>` : ''}</div>`;
  }).join('');
  ov.innerHTML = `<div class="abox"><div class="atext">${esc(a.text)}</div><div class="acards">${parts}</div>${descs}
    <div class="abtns">${S.ackMe ? '<button class="green" id="ackOk">OK</button>' : `<span class="await">Warte auf Bestätigung (${a.left})</span>`}
    ${opts && opts.override ? '<button class="grey" id="ackAll">Weiter (für alle)</button>' : ''}</div></div>`;
  (a.cards || []).forEach((c, j) => ov.querySelector(`.acard[data-j="${j}"]`).appendChild(B.card(c)));
  const ok = document.getElementById('ackOk'); if (ok) { ok.onclick = () => opts.onOk && opts.onOk(a.id); ok.focus(); }
  const all = document.getElementById('ackAll'); if (all) all.onclick = () => opts.onAll && opts.onAll();
};

// ---------- Charakter-Übersicht und -Wahl ----------
// opts: { allowed: [Schlüssel] (null = alle), taken: [Schlüssel], current, pick: true/false, onPick(key|null) }
B.charGrid = function (box, opts) {
  opts = opts || {};
  const keys = Object.keys(B.chars).filter(k => !opts.allowed || opts.allowed.includes(k));
  const taken = new Set(opts.taken || []);
  box.innerHTML = '';
  if (opts.pick) {
    const rnd = el('button', 'cgrand' + (!opts.current ? ' sel' : ''), '<b>Zufall</b><br><span class="small">Charakter wird gelost</span>');
    rnd.onclick = () => opts.onPick && opts.onPick(null);
    box.appendChild(rnd);
  }
  for (const k of keys) {
    const c = B.chars[k];
    const cell = el('button', 'cgcell' + (opts.current === k ? ' sel' : '') + (taken.has(k) && opts.current !== k ? ' taken' : ''),
      `<img src="assets/${c.bild_klein ? c.bild_klein.replace('grafiken/', 'grafik/') : c.bild}" alt=""><span>${esc(c.name_de)}</span><span class="small">${c.leben} ♥${B.BASE_CHARS.includes(k) ? '' : ' · Dodge City'}${taken.has(k) && opts.current !== k ? ' · vergeben' : ''}</span>`);
    cell.onclick = () => B.charDetail(k, opts, taken.has(k) && opts.current !== k);
    box.appendChild(cell);
  }
};
B.charDetail = function (k, opts, isTaken) {
  const c = B.chars[k];
  const m = B.modal(`<div class="cdet"><img src="assets/${c.bild}" alt=""><div><h2>${esc(c.name_de)}</h2><div class="small">${c.leben} Lebenspunkte</div>
    <p>${B.desc(c.beschreibung_de)}</p>
    <div class="mbtns">${opts.pick ? (isTaken ? '<span class="msg">Schon von jemand anderem gewählt.</span>' : '<button class="green" data-take>Diesen Charakter wählen</button>') : ''}<button class="grey" data-back data-close>${opts.pick ? 'Zurück' : 'Schließen'}</button></div></div></div>`, { sticky: true, cls: 'cdetbox' });
  const t = m.box.querySelector('[data-take]');
  if (t) { t.onclick = () => { m.close(); if (opts.afterPick) opts.afterPick(); if (opts.onPick) opts.onPick(k); }; t.focus(); }
  m.box.querySelector('[data-close]').onclick = () => m.close();
  if (!t) m.box.querySelector('[data-close]').focus();
};
// Wahl-Fenster (Raster in einem Fenster)
B.pickChar = function (opts) {
  const m = B.modal('<h2>Charakter wählen</h2><div class="cgrid" id="cgpick"></div><div class="mbtns"><button class="grey" data-back data-close>Schließen</button></div>', { sticky: true, cls: 'cgbox' });
  const o = Object.assign({}, opts, { pick: true, afterPick: () => m.close() });
  const origPick = opts.onPick;
  o.onPick = (key) => { m.close(); origPick && origPick(key); };
  B.charGrid(m.box.querySelector('#cgpick'), o);
  m.box.querySelector('[data-close]').onclick = () => m.close();
  const first = m.box.querySelector('.cgcell, .cgrand'); if (first) first.focus();
};

// ---------- Namensformular (PC- und Tablet-Modus) ----------
// o: { humans, names[], chars[], allowed[], profiles[{name,photo}], saveText, onSave(names, chars) -> Promise }
B.nameForm = function (box, o) {
  const names = Array.from({ length: o.humans }, (_, j) => (o.names || [])[j] || '');
  const chars = Array.from({ length: o.humans }, (_, j) => (o.chars || [])[j] || null);
  let msg = '';
  function draw() {
    box.innerHTML = '';
    box.appendChild(el('div', 'nhead', 'Namen der Menschen (in der Reihenfolge, in der weitergereicht wird):'));
    names.forEach((n, j) => {
      const row = el('div', 'nrow');
      const inp = el('input'); inp.type = 'text'; inp.className = 'pname'; inp.maxLength = 16; inp.placeholder = `Spieler ${j + 1}`; inp.value = n;
      inp.addEventListener('input', () => { names[j] = inp.value; });
      row.appendChild(inp);
      const cb = el('button', 'grey charbtn', 'Charakter: ' + (chars[j] && B.chars[chars[j]] ? esc(B.chars[chars[j]].name_de) : 'Zufall'));
      cb.onclick = () => B.pickChar({ allowed: o.allowed, taken: chars.filter((c, i) => c && i !== j), current: chars[j], onPick: (k) => { chars[j] = k; draw(); } });
      row.appendChild(cb);
      box.appendChild(row);
    });
    if (o.profiles && o.profiles.length) {
      box.appendChild(el('div', 'nhead small', 'Zuletzt gespielt (antippen übernimmt den Namen):'));
      const chips = el('div', 'chips');
      for (const p of o.profiles) {
        const c = el('button', 'chip', (p.photo ? `<img src="${esc(p.photo)}" alt="">` : '') + esc(p.name));
        c.onclick = () => { if (names.some(x => x.trim().toLowerCase() === p.name.toLowerCase())) return; let j = names.findIndex(x => !x.trim()); if (j < 0) j = names.length - 1; names[j] = p.name; draw(); };
        chips.appendChild(c);
      }
      box.appendChild(chips);
    }
    const sv = el('button', 'green nsave', o.saveText || 'Namen speichern');
    sv.onclick = () => { msg = ''; o.onSave(names.map(x => x.trim()), chars).catch(e => { msg = String(e); draw(); }); };
    box.appendChild(sv);
    box.appendChild(el('div', 'msg', esc(msg)));
  }
  draw();
};

// ---------- Bildschirmtastatur ----------
B.keyboard = function (input) {
  const max = +input.maxLength > 0 ? +input.maxLength : 16;
  let text = input.value || '', shift = !text;
  const rows = [['1','2','3','4','5','6','7','8','9','0'], ['q','w','e','r','t','z','u','i','o','p','ü'], ['a','s','d','f','g','h','j','k','l','ö','ä'], ['⇧','y','x','c','v','b','n','m','ß','-','⌫']];
  const m = B.modal('<h2>Name eingeben</h2><div class="kbtext"></div><div class="kbrows"></div><div class="mbtns"><button class="grey" data-sp>Leertaste</button><button class="grey" data-back data-cancel>Abbrechen</button><button class="green" data-ok>OK</button></div>', { sticky: true, cls: 'kbbox' });
  const show = m.box.querySelector('.kbtext'), wrap = m.box.querySelector('.kbrows');
  let focusAt = [0, 0];
  function draw() {
    show.textContent = text + '|';
    wrap.innerHTML = '';
    rows.forEach((r, ri) => {
      const line = el('div', 'kbrow');
      r.forEach((k, ci) => {
        const label = k.length === 1 && /[a-zäöüß]/.test(k) ? (shift ? k.toUpperCase() : k) : k;
        const b = el('button', 'kbkey' + (k === '⇧' && shift ? ' on' : ''), esc(label));
        b.onclick = () => {
          if (k === '⌫') text = text.slice(0, -1);
          else if (k === '⇧') shift = !shift;
          else if (text.length < max) { text += label; shift = false; }
          focusAt = [ri, ci]; draw();
        };
        line.appendChild(b);
      });
      wrap.appendChild(line);
    });
    const rowEls = wrap.querySelectorAll('.kbrow');
    const f = rowEls[focusAt[0]] && rowEls[focusAt[0]].children[focusAt[1]]; if (f) f.focus();
  }
  draw();
  m.box.querySelector('[data-sp]').onclick = () => { if (text.length < max && text && !text.endsWith(' ')) { text += ' '; draw(); } };
  m.box.querySelector('[data-cancel]').onclick = () => { m.close(); input.focus(); };
  m.box.querySelector('[data-ok]').onclick = () => { input.value = text.trim(); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); m.close(); input.focus(); };
};

// ---------- Controller (Gamepad) ----------
B.pad = {
  type: (function () { try { return localStorage.getItem('bangPad') || ''; } catch (e) { return ''; } })(),   // '', 'xbox', 'ps'
  getRoot: null,        // Funktion, die das Dokument liefert, das gerade gesteuert wird
  onMenu: null,         // Start-Taste
  onSwitch: null,       // Y/Dreieck: zwischen Menü und Spielansicht wechseln
};
B.pad.setType = function (t) {
  B.pad.type = t || '';
  try { localStorage.setItem('bangPad', B.pad.type); } catch (e) { /* */ }
  B.pad.updateHint();
};
B.pad.labels = function () {
  return B.pad.type === 'ps' ? { a: '✕', b: '○', x: '□', y: '△' } : { a: 'A', b: 'B', x: 'X', y: 'Y' };
};
B.pad.updateHint = function () {
  if (EMBEDDED) return;
  let h = document.getElementById('padhint');
  if (!B.pad.type) { if (h) h.remove(); return; }
  if (!h) { h = el('div', ''); h.id = 'padhint'; document.body.appendChild(h); }
  const l = B.pad.labels();
  h.innerHTML = `<b>${l.a}</b> Auswählen &nbsp; <b>${l.b}</b> Zurück &nbsp; <b>${l.x}</b> Zug beenden / OK &nbsp; <b>${l.y}</b> Menü ⇄ Spielansicht &nbsp; <span class="small">Steuerkreuz oder Stick: bewegen</span>`;
};
(function () {
  if (EMBEDDED) return;    // der Rahmen wird vom Fernseher aus gesteuert
  const SEL = 'button, input:not([type=hidden]), select, textarea, a[href], [tabindex="0"], [data-pad]';
  function root() { return (B.pad.getRoot && B.pad.getRoot()) || document; }
  function visible(e) { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; const cs = (e.ownerDocument.defaultView || window).getComputedStyle(e); return cs.visibility !== 'hidden' && cs.display !== 'none' && !e.disabled; }
  function scope(doc) {
    const modals = doc.querySelectorAll('.modal, #ackov, #bigcard.pinned');
    return modals.length ? modals[modals.length - 1] : doc;
  }
  function items(doc) {
    const sc = scope(doc);
    return Array.from(sc.querySelectorAll(SEL)).filter(visible);
  }
  function move(dir) {
    const doc = root();
    const ac = doc.activeElement;
    if (ac && ac.tagName === 'INPUT' && ac.type === 'range' && (dir === 'left' || dir === 'right')) {
      ac.value = String(+ac.value + (dir === 'right' ? 1 : -1));
      ac.dispatchEvent(new Event('input', { bubbles: true })); ac.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    const list = items(doc);
    if (!list.length) return;
    let cur = doc.activeElement && list.includes(doc.activeElement) ? doc.activeElement : null;
    if (!cur) { list[0].focus(); list[0].scrollIntoView({ block: 'nearest' }); return; }
    const cr = cur.getBoundingClientRect(); const cx = cr.left + cr.width / 2, cy = cr.top + cr.height / 2;
    let best = null, bs = 1e12;
    for (const e of list) {
      if (e === cur) continue;
      const r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const dx = x - cx, dy = y - cy;
      let ok, score;
      if (dir === 'right') { ok = dx > 4; score = dx + 2.5 * Math.abs(dy); }
      else if (dir === 'left') { ok = dx < -4; score = -dx + 2.5 * Math.abs(dy); }
      else if (dir === 'down') { ok = dy > 4; score = dy + 2.5 * Math.abs(dx); }
      else { ok = dy < -4; score = -dy + 2.5 * Math.abs(dx); }
      if (ok && score < bs) { bs = score; best = e; }
    }
    if (best) { best.focus(); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    else { const w = doc.defaultView || window; const sy = dir === 'down' ? 160 : dir === 'up' ? -160 : 0; if (sy) w.scrollBy(0, sy); }
  }
  function press(name) {
    const doc = root();
    const act = doc.activeElement;
    if (name === 'a') {
      if (act && act !== doc.body && act.matches && act.matches(SEL)) {
        if (act.tagName === 'INPUT' && /text|search/.test(act.type || 'text')) B.keyboard(act);
        else act.click();
      } else move('down');
    } else if (name === 'b') {
      const d = document;
      const ack = d.getElementById('ackov');
      const modals = d.querySelectorAll('.modal');
      if (modals.length) { const bk = modals[modals.length - 1].querySelector('[data-back]'); if (bk) bk.click(); else modals[modals.length - 1].remove(); }
      else if (B.bigPinned()) B.bigHide(true);
      else if (!ack && /^\/(profile|charaktere)/.test(location.pathname)) location.href = '/';
    } else if (name === 'x') {
      const d = document;
      const ok = d.getElementById('ackOk'); if (ok) return ok.click();
      const rd = root();
      const b = rd.querySelector('.bottombar button, #okBtn:not(:disabled), #startBtn:not(:disabled)'); if (b && visible(b)) b.click();
    } else if (name === 'y') { if (B.pad.onSwitch) B.pad.onSwitch(); }
    else if (name === 'start') { if (B.pad.onMenu) B.pad.onMenu(); }
  }
  const state = { held: {}, next: {} };
  function edge(id, down, now, repeat) {
    if (!down) { state.held[id] = false; return false; }
    if (!state.held[id]) { state.held[id] = true; state.next[id] = now + 380; return true; }
    if (repeat && now >= state.next[id]) { state.next[id] = now + 130; return true; }
    return false;
  }
  function detect(gp) {
    const id = (gp.id || '').toLowerCase();
    return /playstation|dualshock|dualsense|054c|sony|wireless controller/.test(id) ? 'ps' : 'xbox';
  }
  function loop(now) {
    const pads = (navigator.getGamepads && navigator.getGamepads()) || [];
    for (const gp of pads) {
      if (!gp || !gp.connected) continue;
      const b = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
      const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
      const any = gp.buttons.some(x => x.pressed);
      if (any && !B.pad.type) B.pad.setType(detect(gp));
      if (!B.pad.type) continue;
      if (edge('up', b(12) || ay < -0.6, now, true)) move('up');
      if (edge('down', b(13) || ay > 0.6, now, true)) move('down');
      if (edge('left', b(14) || ax < -0.6, now, true)) move('left');
      if (edge('right', b(15) || ax > 0.6, now, true)) move('right');
      if (edge('a', b(0), now)) press('a');
      if (edge('b', b(1), now)) press('b');
      if (edge('x', b(2), now)) press('x');
      if (edge('y', b(3), now)) press('y');
      if (edge('start', b(9), now)) press('start');
    }
    requestAnimationFrame(loop);
  }
  window.addEventListener('gamepadconnected', () => { if (!B.pad.type) { /* Auswahl erfolgt bei der ersten Taste */ } });
  requestAnimationFrame(loop);
  document.addEventListener('DOMContentLoaded', B.pad.updateHint);
  if (document.readyState !== 'loading') B.pad.updateHint();
})();

// ---------- „Ziehen!“, Boom und „dir wurde eine Karte genommen“ ----------
(function () {
  let last = -1, queue = [], busy = false;
  const esc2 = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const info = (c) => { const t = B.types[c.t]; return t ? B.desc(t.beschreibung_de_roh.replace(/\*c_[a-z]+\*/g, '').replace(/\*nl\*/g, '\n')) : ''; };
  function overlay(cls, html, ms) {
    const o = document.createElement('div'); o.className = 'fxov ' + cls; o.innerHTML = html; document.body.appendChild(o);
    let done = false; const end = () => { if (done) return; done = true; o.remove(); busy = false; next(); };
    o.onclick = end; setTimeout(end, ms);
    return o;
  }
  function showCheck(f) {
    const two = f.cards.length > 1;
    const o = overlay('fxcheck', `<div class="fxbox"><div class="fxtitle">Ziehen! ${esc2(f.who)} – ${esc2(f.reason)}</div><div class="fxcards"></div><div class="fxres">&nbsp;</div></div>`, 3900);
    const row = o.querySelector('.fxcards');
    for (const c of f.cards) {
      const w = document.createElement('div'); w.className = 'fxcard';
      const card = B.card(c); const s = card.querySelector('.sym'); if (s) s.remove();
      w.appendChild(card);
      const corner = document.createElement('div'); corner.className = 'fxcorner';
      corner.innerHTML = `<div class="fxsym">${c.s ? `<img src="assets/grafik/${B.SYMBOL[c.s][0]}.png" alt="">` : '<b>–</b>'}</div><div class="fxflap">?</div>`;
      w.appendChild(corner); row.appendChild(w);
    }
    setTimeout(() => o.classList.add('open'), 2300);
    setTimeout(() => {
      const names = f.cards.map(c => (c.s ? B.SYMBOL[c.s][1] : 'kein Symbol')).join(' / ');
      o.querySelector('.fxres').textContent = names + (two || f.ok == null ? '' : f.reason === 'Dynamit' ? (f.ok ? ' – keine Explosion' : ' – explodiert!') : f.ok ? ' – Glück gehabt!' : ' – leider nicht');
      if (f.ok != null) o.classList.add(f.ok ? 'good' : 'bad');
    }, 2700);
  }
  function showBoom(f) {
    overlay('fxboom', `<div class="fxburst"></div><div class="fxword">BOOM!</div><div class="fxwho">${esc2(f.who)} – 3 Leben weg</div>`, 2200);
  }
  function showLoss(p) {
    busy = false;
    const one = (c, label) => `<div class="fxitem"><div class="small">${label}</div><div class="fxslot" data-c='${JSON.stringify(c)}'></div><b>${esc2(B.cname(c))}</b><div class="small">${info(c)}</div></div>`;
    const title = p.steal ? `${esc2(p.who)} hat dir ${esc2(B.cname(p.card))} weggenommen` : `${esc2(p.who)} hat dich ${esc2(B.cname(p.card))} abwerfen lassen`;
    const m = B.modal(`<h2>${title}</h2><div class="fxitems">${p.by ? one(p.by, 'Gespielt') : ''}${one(p.card, 'Verloren')}</div><button class="green" data-xclose>OK</button>`, { cls: 'xbox fxloss' });
    m.box.querySelectorAll('.fxslot').forEach(s => s.appendChild(B.card(JSON.parse(s.dataset.c))));
    m.box.querySelector('[data-xclose]').onclick = () => m.close();
    next();
  }
  function next() {
    if (busy || !queue.length) return;
    busy = true; const f = queue.shift();
    if (f.kind === 'check') showCheck(f); else if (f.kind === 'boom') showBoom(f); else showLoss(f.priv);
  }
  B.fxShow = function (s, spectator) {
    B.readState(s, spectator);
    if (!s || s.kind !== 'game') { last = -1; queue = []; return; }
    const fx = s.fx || [], top = fx.length ? fx[fx.length - 1].seq : 0;
    const from = last; last = top;
    if (from < 0 || top < from || document.hidden || s.skipping) return;
    for (const f of fx) if (f.seq > from && (f.kind === 'check' || f.kind === 'boom' || (f.kind === 'loss' && !spectator && f.priv && f.priv.i === s.me))) queue.push(f);
    next();
  };
})();

// ---------- Wer liest, hält das Spiel an ----------
(function () {
  const cid = 'r' + Math.random().toString(36).slice(2, 10);
  const hover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  const SEL = '.modal, #bigcard.pinned, .sheet, .selbar, #detailCard' + (hover ? ', #bigcard.show' : '');
  let sent = false, at = 0, inGame = false, me = null;
  const visible = (e) => e.getClientRects().length > 0;
  function tick() {
    const on = inGame && !document.hidden && Array.from(document.querySelectorAll(SEL)).some(visible);
    if (on !== sent || (on && Date.now() - at > 2000)) {
      sent = on; at = Date.now();
      Promise.resolve(B.post('/api/reading', { cid, me, on })).catch(() => {});
    }
  }
  setInterval(tick, 200);
  B.readState = function (s, spectator) {
    inGame = !!s && s.kind === 'game' && !s.over;
    me = !spectator && s && s.me != null ? s.me : null;
    const others = inGame ? (s.reading || []).filter((i) => me == null || i !== me) : [];
    let bar = document.getElementById('readBar');
    if (!others.length || sent) { if (bar) bar.remove(); return; }
    if (!bar) { bar = document.createElement('div'); bar.id = 'readBar'; document.body.appendChild(bar); }
    const names = others.map((i) => (i != null && s.players[i] ? s.players[i].name : null)).filter(Boolean);
    bar.textContent = '⏸ ' + (names.length ? names.join(', ') + ' liest' : 'Jemand liest') + ' – kurz warten';
  };
})();
