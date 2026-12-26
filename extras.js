'use strict';
// Gemeinsames für alle Varianten (Webseite, Fernseher, Handy/Tablet/PC, Server):
// Letzte Züge, Auswertung, Statistik, Erfolge, Turnier und Sprüche der Computerspieler.
(function () {
  const ROLES = ['sheriff', 'deputy', 'outlaw', 'renegade'];
  const RN = { sheriff: 'Sheriff', deputy: 'Hilfssheriff', outlaw: 'Gesetzloser', renegade: 'Kopfgeldjäger' };
  const WIN_PTS = { sheriff: 3, deputy: 2, outlaw: 2, renegade: 5 };
  const h = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const UI = () => (typeof B !== 'undefined' ? B : null);
  const cardName = (t) => { const B = UI(); return B && B.types[t] ? B.cname({ t }) : ''; };
  const charName = (k) => { const B = UI(); return B ? B.charName(k) : k; };

  // ---------- Letzte Züge ----------
  // Neuester Zug oben; innerhalb eines Zuges von links nach rechts in der Reihenfolge, in der es passiert ist.
  function turnsOf(pr) {
    const turns = [];
    for (const e of pr.events || []) {
      let t = turns[turns.length - 1];
      if (!t || t.n !== e.n) turns.push(t = { n: e.n, turn: e.turn, list: [] });
      t.list.push(e);
    }
    return turns;
  }
  function playsHtml(pr) {
    const B = UI(), P = pr.players, out = [];
    for (const t of turnsOf(pr).reverse()) {
      out.push(`<h3 class="xhead">Zug von ${h(P[t.turn].name)} <small>(Zug ${t.n})</small></h3><div class="xturn">`);
      for (const e of t.list) {
        if (e.c) out.push(`<div class="xplay" data-card='${JSON.stringify(e.c)}' title="${h(cardText(e.c))}">${B.card(e.c).outerHTML}<b>${h(P[e.who].name)}</b>` +
          `${e.d ? '<span>→ Ablagestapel</span>' : e.to != null ? `<span>→ ${h(P[e.to].name)}</span>` : ''}</div>`);
        else out.push(`<div class="xnote">${h(e.x)}</div>`);
      }
      out.push('</div>');
    }
    const end = pr.over ? `<div class="xend"><b>${h(pr.over.text)}</b></div><h3>Wer hatte welche Rolle</h3><div class="xscroll">${reviewHtml(pr)}</div>` : '';
    return end + (out.length ? `<p class="xsmall">Neuester Zug oben, im Zug von links nach rechts. Karte antippen für Info.</p>${out.join('')}` : '<p>Es ist noch nichts passiert.</p>');
  }
  function cardText(c) {
    const B = UI(), t = B.types[c.t]; if (!t) return '';
    return B.cname(c) + (B.summary(c) ? ': ' + B.summary(c) : '') + (c.s ? ' (Symbol: ' + B.SYMBOL[c.s][1] + ')' : '');
  }
  // Das ganze Spiel als reiner Text (zum Weiterschicken bei Fehlern)
  function protocolText(pr) {
    const B = UI(), P = pr.players;
    const cn = (c) => B.types[c.t] ? B.types[c.t].name_de + (c.s ? ' [' + B.SYMBOL[c.s][1] + ']' : '') : '?';
    const L = ['BANG! Protokoll' + (pr.version ? ' – Version ' + pr.version : ''), 'Erweiterung Dodge City: ' + (pr.dodgeCity ? 'ja' : 'nein') + ', einfacher Modus: ' + (pr.easy ? 'ja' : 'nein'), '', 'Spieler (Sitzreihenfolge):'];
    for (const p of P) L.push(`${p.i + 1}. ${p.name}${p.ai ? ' (Computer)' : ''} – ${charName(p.char)}, Rolle: ${p.role ? RN[p.role] : 'noch verdeckt'}, Leben ${p.life}/${p.maxLife}${p.alive ? '' : ' (ausgeschieden)'}, Handkarten ${p.cards}, vor sich: ${p.table.map(cn).join(', ') || 'nichts'}`);
    for (const t of turnsOf(pr)) {
      L.push('', `--- Zug ${t.n}: ${P[t.turn].name} ---`);
      for (const e of t.list) L.push(e.c ? `${P[e.who].name}: ${e.d ? 'Karte ' + cn(e.c) + ' → Ablagestapel' : 'spielt ' + cn(e.c) + (e.to != null ? ' → ' + P[e.to].name : '')}` : e.x);
    }
    if (pr.over) L.push('', 'Ende: ' + pr.over.text, 'Gewonnen: ' + pr.over.winners.map(i => P[i].name).join(', '));
    return L.join('\n');
  }
  function copyText(text, btn) {
    const done = () => { btn.textContent = '✓ Kopiert'; };
    const manual = () => {   // ohne https (Handy im WLAN) gibt es keine Zwischenablage-Schnittstelle
      const a = document.createElement('textarea'); a.className = 'xcopy'; a.value = text; a.readOnly = true;
      btn.parentNode.parentNode.insertBefore(a, btn.parentNode.nextSibling);
      a.focus(); a.select(); a.setSelectionRange(0, text.length);
      let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      if (ok) { a.remove(); done(); } else btn.textContent = 'Text unten markieren und kopieren';
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, manual); else manual();
  }
  function openPlays(onClose) {
    const B = UI();
    const version = fetch('version.json').then(r => r.json()).catch(() => fetch('version.json').then(r => r.json())).then(j => j.version).catch(() => '');
    return Promise.all([B.protocol(), version]).then(([pr, ver]) => {
      pr.version = ver;
      const m = B.modal(`<div class="xtop"><h2>Letzte Züge</h2><button class="grey" data-copy>📋 Protokoll kopieren</button><button class="green" data-back data-xclose>Schließen</button></div>${playsHtml(pr)}`, { cls: 'xbox', onClose });
      m.box.querySelector('[data-xclose]').onclick = () => m.close();
      m.box.querySelector('[data-copy]').onclick = (e) => copyText(protocolText(pr), e.target);
      m.box.querySelectorAll('[data-card]').forEach(x => { x.onclick = () => B.bigShow(JSON.parse(x.dataset.card), true); });
      return m;
    }).catch(() => { if (onClose) onClose(); });
  }

  // ---------- Auswertung nach dem Spiel ----------
  function reviewHtml(v) {
    const R = v.review; if (!R) return '';
    const name = (i) => h(R[i].name);
    return `<table class="xtab"><tr><th>Spieler</th><th>Rolle</th><th>Charakter</th><th>Ausgeschaltet von</th><th>Hat ausgeschaltet</th><th>Karten</th></tr>${R.map(r =>
      `<tr class="${r.won ? 'win' : ''}"><td>${r.won ? '🏆 ' : ''}${name(r.i)}</td><td>${RN[r.role]}</td><td>${h(charName(r.char))}</td>` +
      `<td>${r.out ? (r.killedBy != null ? name(r.killedBy) : 'ohne Gegner (z. B. Dynamit)') : '–'}</td><td>${r.kills.map(k => name(k.p)).join(', ') || '–'}</td><td>${r.cards}</td></tr>`).join('')}</table>`;
  }

  // ---------- Statistik ----------
  // Ein Eintrag je beendetem Spiel und menschlichem Spieler
  function records(v, t) {
    return (v.review || []).filter(r => !r.ai).map(r => ({ t: t || Date.now(), name: r.name, role: r.role, char: r.char, won: r.won }));
  }
  function statsHtml(list, earned) {
    const n = list.length, w = list.filter(g => g.won).length;
    const pct = (a, b) => b ? Math.round(100 * a / b) + ' %' : '–';
    const group = (key) => { const o = {}; for (const g of list) { const e = o[g[key]] || (o[g[key]] = [0, 0]); e[0]++; if (g.won) e[1]++; } return o; };
    const table = (title, o, label) => `<h3>${title}</h3><table class="xtab"><tr><th></th><th>Spiele</th><th>Siege</th><th>Quote</th></tr>${Object.keys(o).sort((a, b) => o[b][0] - o[a][0]).map(k =>
      `<tr><td>${h(label(k))}</td><td>${o[k][0]}</td><td>${o[k][1]}</td><td>${pct(o[k][1], o[k][0])}</td></tr>`).join('')}</table>`;
    let out = `<p>${n} Spiele · ${w} Siege (${pct(w, n)})</p>`;
    if (n) out += table('Nach Rolle', group('role'), k => RN[k]) + table('Nach Charakter', group('char'), charName);
    return out + `<h3>Erfolge</h3>` + achievementsHtml(earned || []);
  }

  // ---------- Erfolge ----------
  const ACHIEVEMENTS = [
    ['win_sheriff', 'Gesetz im Westen', 'Als Sheriff gewinnen'],
    ['win_deputy', 'Rechte Hand', 'Als Hilfssheriff gewinnen'],
    ['win_outlaw', 'Gesucht', 'Als Gesetzloser gewinnen'],
    ['win_renegade', 'Einsamer Wolf', 'Als Kopfgeldjäger gewinnen'],
    ['last_outlaw', 'Der letzte Gesetzlose', 'Als letzter verbliebener Gesetzloser gewinnen'],
    ['clean_sheriff', 'Unverwundbar', 'Als Sheriff gewinnen, ohne ein Leben zu verlieren'],
    ['double', 'Doppelschlag', 'Zwei Spieler in einem Zug ausschalten'],
  ];
  // Welche Erfolge hat jeder menschliche Spieler in diesem Spiel erreicht? -> { Name: [id] }
  function earnedIn(v) {
    const R = v.review || [], res = {};
    for (const r of R) {
      if (r.ai) continue;
      const got = [];
      if (r.won) got.push('win_' + r.role);
      if (r.won && r.role === 'outlaw' && r.alive && R.filter(x => x.role === 'outlaw').length > 1 && R.filter(x => x.role === 'outlaw' && x.alive).length === 1) got.push('last_outlaw');
      if (r.won && r.role === 'sheriff' && r.lost === 0) got.push('clean_sheriff');
      if (r.kills.some(k => r.kills.filter(x => x.n === k.n).length >= 2)) got.push('double');
      res[r.name] = got;
    }
    return res;
  }
  function achievementsHtml(earned) {
    return `<div class="xach">${ACHIEVEMENTS.map(([id, t, d]) => `<div class="${earned.includes(id) ? 'on' : ''}"><b>${earned.includes(id) ? '★' : '☆'} ${t}</b><span>${d}</span></div>`).join('')}</div>`;
  }

  // ---------- Turnier ----------
  const BONUS = [
    ['shoot', 5, 'Meiste Schießkarten', 'Revolverheld', 'Schießkarten'],
    ['cards', 1, 'Meiste gespielte Karten', 'Vielspieler', 'Karten'],
    ['kills', 1, 'Meiste ausgeschaltete Gegner', 'Totengräber', 'Gegner'],
    ['missed', 1, 'Meiste Fehlschüsse', 'Aal', 'Fehlschüsse'],
    ['beer', 1, 'Meistes Bier', 'Wirt', 'Bier'],
    ['survived', 1, 'Meiste Spiele überlebt', 'Überlebenskünstler', 'Spiele überlebt'],
    ['streak', 1, 'Längste Siegesserie', 'Glückspilz', 'Siege in Folge'],
    ['unlucky', 1, 'Am häufigsten zuerst ausgeschieden', 'Pechvogel', 'Mal zuerst raus'],
  ];
  function newTournament(games) { return { target: games | 0, names: [], ai: [], rows: [], done: false, t: Date.now() }; }
  // Punkte einer Runde (v = Ansicht nach Spielende)
  function roundScore(v) {
    const R = v.review, three = R.length === 3;
    return R.map(r => {
      let pts = r.won ? WIN_PTS[r.role] : 0, bonus = 0, opp = 0;
      for (const k of r.kills) {
        const x = R[k.p];
        if (!three && ((r.role === 'sheriff' && x.role === 'deputy') || (r.role === 'outlaw' && x.role === 'outlaw'))) { pts -= 1; continue; }
        const friend = !three && ((r.role === 'deputy' && (x.role === 'sheriff' || x.role === 'deputy')));
        if (friend) continue;
        pts += 1; opp += 1;
        if (!three && r.role === 'outlaw' && x.role === 'sheriff') bonus += 1;
      }
      return { name: r.name, role: r.role, char: r.char, won: r.won, pts, bonus, shoot: r.shoot, cards: r.cards, kills: opp, missed: r.missed, beer: r.beer, survived: r.alive ? 1 : 0, first: r.first ? 1 : 0 };
    });
  }
  function addRound(t, v) {
    if (t.done || !v.review) return t;
    if (!t.names.length) { t.names = v.review.map(r => r.name); t.ai = v.review.map(r => !!r.ai); }
    const sc = roundScore(v);
    t.rows.push(t.names.map(n => sc.find(x => x.name === n) || null));
    if (t.target && t.rows.length >= t.target) t.done = true;
    return t;
  }
  function fits(t, names) { return !t.names.length || (t.names.length === names.length && t.names.every(n => names.includes(n))); }
  function sums(t) {
    return t.names.map((n, i) => {
      const s = { name: n, ai: t.ai[i], pts: 0, bonus: 0, shoot: 0, cards: 0, kills: 0, missed: 0, beer: 0, survived: 0, unlucky: 0, streak: 0 };
      let run = 0;
      for (const row of t.rows) {
        const e = row[i]; if (!e) continue;
        for (const k of ['pts', 'bonus', 'shoot', 'cards', 'kills', 'missed', 'beer', 'survived']) s[k] += e[k];
        s.unlucky += e.first;
        run = e.won ? run + 1 : 0; s.streak = Math.max(s.streak, run);
      }
      return s;
    });
  }
  // Bonus am Turnierende; bei Gleichstand bekommen alle den Bonus
  function awards(t) {
    const S = sums(t);
    return BONUS.map(([key, pts, label, title, unit]) => {
      const max = Math.max(0, ...S.map(s => s[key]));
      return { key, pts, label, title, unit, winners: max > 0 ? S.filter(s => s[key] === max).map(s => s.name) : [], ranking: S.map(s => ({ name: s.name, v: s[key] })).sort((a, b) => b.v - a.v) };
    });
  }
  function result(t) {
    const S = sums(t), A = t.done ? awards(t) : [];
    const list = S.map(s => {
      const end = A.filter(a => a.winners.includes(s.name)).reduce((x, a) => x + a.pts, 0);
      return { name: s.name, points: s.pts, bonus: s.bonus + end, total: s.pts + s.bonus + end, titles: A.filter(a => a.winners.includes(s.name)).map(a => a.title) };
    });
    const best = Math.max(...list.map(x => x.total));
    return { list, awards: A, winners: t.done ? list.filter(x => x.total === best).map(x => x.name) : [] };
  }
  function tournamentHtml(t, photos) {
    if (!t) return '<p>Kein Turnier aktiv.</p>';
    const head = `<p>${t.done ? 'Turnier beendet' : `Spiel ${t.rows.length} ${t.target ? 'von ' + t.target : '(offenes Ende)'} gewertet`}</p>`;
    if (!t.rows.length) return head + '<p>Die Tabelle füllt sich nach dem ersten Spiel.</p>';
    const R = result(t);
    let out = head;
    if (t.done) out += `<div class="xwin">${R.winners.map(n => `${photos && photos[n] ? `<img src="${h(photos[n])}" alt="">` : ''}<b>🏆 ${h(n)}</b>`).join('')}<span>${R.winners.length > 1 ? 'Geteilter Sieg' : 'Turniersieg'}</span></div>`;
    out += `<div class="xscroll"><table class="xtab"><tr><th>Spiel</th>${t.names.map(n => `<th>${h(n)}</th>`).join('')}</tr>` +
      t.rows.map((row, i) => `<tr><td>${i + 1}</td>${row.map(e => e ? `<td class="${e.won ? 'win' : ''}"><b>${e.pts}${e.bonus ? ' +' + e.bonus : ''}</b><small>${RN[e.role]}<br>${h(charName(e.char))}</small></td>` : '<td>–</td>').join('')}</tr>`).join('') +
      `<tr><th>Punkte</th>${R.list.map(x => `<th>${x.points}</th>`).join('')}</tr><tr><th>Bonus</th>${R.list.map(x => `<th>${x.bonus}</th>`).join('')}</tr>` +
      `<tr class="total"><th>Gesamt</th>${R.list.map(x => `<th>${x.total}</th>`).join('')}</tr></table></div>`;
    if (t.done) out += '<h3>Bonuspunkte – antippen zeigt die Zahlen</h3>' + R.awards.map((a, i) =>
      `<button class="grey xaw" data-aw="${i}">${a.title}: ${a.winners.map(h).join(', ') || 'niemand'} (+${a.pts})</button>`).join('');
    else out += '<p class="xsmall">Sieg: Sheriff 3, Hilfssheriff 2, Gesetzloser 2, Kopfgeldjäger 5. Je ausgeschaltetem Gegner 1 Punkt.</p>';
    return out;
  }
  function awardHtml(t, i) {
    const a = awards(t)[i];
    return `<p>${a.label} (+${a.pts})</p><table class="xtab">${a.ranking.map(r => `<tr class="${a.winners.includes(r.name) ? 'win' : ''}"><td>${h(r.name)}</td><td>${r.v} ${a.unit}</td></tr>`).join('')}</table>`;
  }

  // ---------- Sprüche der Computerspieler ----------
  const SAY = {
    damage: ['Autsch!', 'Das wirst du bereuen!', 'Nur ein Kratzer!', 'Mein schöner Hut!', 'Verflixt!', 'Na warte!'],
    missed: ['Daneben!', 'Zu langsam, Partner!', 'Übe noch mal!', 'Knapp vorbei!'],
    attack: ['Zieh!', 'Nimm das!', 'Für dich, Partner!', 'Hände hoch!'],
    death: ['Das war’s wohl …', 'Grüßt den Saloon von mir!'],
    heal: ['Prost!', 'Schon besser!'],
  };
  function saying(e, players) {
    let who = null, key = null;
    if (e.kind === 'damage' || e.kind === 'death' || e.kind === 'heal') { who = e.to; key = e.kind; }
    else if (e.kind === 'missed') { who = e.from != null ? e.from : e.to; key = 'missed'; }
    else if (e.kind === 'attack') { who = e.from; key = 'attack'; }
    const p = who != null && players[who];
    if (!p || !p.ai || !SAY[key]) return null;
    const n = e.seq || 0;
    if (key !== 'death' && (n + who) % 2) return null;   // nicht bei jedem Ereignis
    return { who, text: SAY[key][(n * 7 + who) % SAY[key].length] };
  }

  // ---------- Fenster (nur im Browser) ----------
  // buttons: [[Text, Klasse, Funktion]] ; „Schließen“ wird immer angehängt
  function open(title, html, buttons, onClose) {
    const B = UI(), list = buttons || [];
    const m = B.modal(`<h2>${h(title)}</h2>${html}<div class="mbtns">${list.map((b, i) => `<button class="${b[1] || 'grey'}" data-x="${i}">${h(b[0])}</button>`).join('')}<button class="green" data-back data-xclose>Schließen</button></div>`, { sticky: true, cls: 'xbox', onClose });
    m.box.querySelector('[data-xclose]').onclick = () => m.close();
    list.forEach((b, i) => { m.box.querySelector(`[data-x="${i}"]`).onclick = () => { m.close(); b[2](); }; });
    return m;
  }
  function openTournament(t, photos, buttons) {
    const m = open('Turnier', tournamentHtml(t, photos), buttons);
    m.box.querySelectorAll('[data-aw]').forEach(b => b.onclick = () => open(awards(t)[+b.dataset.aw].title, awardHtml(t, +b.dataset.aw)));
    return m;
  }

  // Sprechblasen über den Computerspielern; rectOf(i) liefert das Rechteck des Platzes
  function speak(evs, players, rectOf) {
    for (const e of evs) {
      const s = saying(e, players); if (!s) continue;
      const r = rectOf(s.who); if (!r) continue;
      const old = document.querySelector(`.xsay[data-who="${s.who}"]`); if (old) old.remove();
      const b = document.createElement('div'); b.className = 'xsay'; b.dataset.who = s.who; b.textContent = s.text;
      document.body.appendChild(b);
      const half = b.offsetWidth / 2 + 4;
      b.style.left = Math.max(half, Math.min(window.innerWidth - half, r.left + r.width / 2)) + 'px';
      b.style.top = Math.max(b.offsetHeight + 8, r.top) + 'px';
      setTimeout(() => b.remove(), 2200);
    }
  }

  const X = { speak, open, openPlays, protocolText, openTournament, ROLES, playsHtml, reviewHtml, records, statsHtml, ACHIEVEMENTS, earnedIn, achievementsHtml, newTournament, roundScore, addRound, fits, sums, awards, result, tournamentHtml, awardHtml, saying };
  if (typeof module !== 'undefined' && module.exports) module.exports = X; else window.BangX = X;
})();
