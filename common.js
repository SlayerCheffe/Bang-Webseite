'use strict';
// Gemeinsame Hilfsfunktionen für Fernseher und Handy
const B = {
  types: {}, chars: {}, ready: null,
  ROLE: { sheriff: 'Sheriff', deputy: 'Hilfssheriff', outlaw: 'Gesetzloser', renegade: 'Kopfgeldjäger' },
  ROLE_IMG: { sheriff: 'sceriffo', deputy: 'vice', outlaw: 'fuorilegge', renegade: 'rinnegato' },
  GOAL: {
    sheriff: 'Schalte alle Gesetzlosen und den Kopfgeldjäger aus.',
    deputy: 'Hilf dem Sheriff und beschütze ihn um jeden Preis.',
    outlaw: 'Schalte den Sheriff aus.',
    renegade: 'Bleib als Letzter übrig: erst alle anderen, dann den Sheriff ausschalten.',
  },
  SYMBOL: { glueck: ['_glyph_tagFortuna', 'Glück'], dynamit: ['_glyph_tagDinamite', 'Dynamit'], tipi: ['_glyph_tagIndiani', 'Tipi'] },
  GLYPH: {
    g_draw1: '_glyph_1carta', g_draw: '_glyph_1carta', g_draw2: '_glyph_2carte', g_draw3: '_glyph_3carte', g_dplus: '_glyph_allontana', g_dmin: '_glyph_avvicina',
    g_bang: '_glyph_bang', b_bang: '_glyph_bang', g_barrel: '_glyph_barile', g_beer: '_glyph_birra', g_dynamite: '_glyph_dinamite', g_duel: '_glyph_duello',
    g_genstore: '_glyph_emporio', g_target1: '_glyph_gittata1', g_target2: '_glyph_gittata2', g_target3: '_glyph_gittata3', g_target4: '_glyph_gittata4',
    g_target5: '_glyph_gittata5', g_indians: '_glyph_indianiAlt', g_missed: '_glyph_mancato', g_jail: '_glyph_prigione', g_any: '_glyph_qualsiasi',
    g_in_range: '_glyph_raggiungibile', g_saloon: '_glyph_saloon', g_discard1: '_glyph_scarta', g_all: '_glyph_tutti', g_volcanic: '_glyph_volcanic',
    g_whisky: '_glyph_whisky', g_tag_dynamite: '_glyph_tagDinamite', g_tag_luck: '_glyph_tagFortuna', g_tag_tepee: '_glyph_tagIndiani',
  },
  GLYPH_TEXT: { g_hp: '♥', g_can_shoot: '◉', g_red_trg: '◎', g_end_turn: '⏭' },
};
// ---------- Sprache der Kartenbezeichnungen (de = deutscher Name wird eingeblendet, en = nur das Original-Bild) ----------
B.lang = (function () { try { return localStorage.getItem('bangLang') === 'en' ? 'en' : 'de'; } catch (e) { return 'de'; } })();
B.langHooks = [];
B.setLang = function (l) {
  B.lang = l === 'en' ? 'en' : 'de';
  try { localStorage.setItem('bangLang', B.lang); } catch (e) { /* */ }
  B.langHooks.forEach(f => { try { f(); } catch (e) { /* */ } });
};
window.addEventListener('storage', (e) => { if (e.key === 'bangLang') { B.lang = e.newValue === 'en' ? 'en' : 'de'; B.langHooks.forEach(f => { try { f(); } catch (x) { /* */ } }); } });
B.cname = function (c) { const t = B.types[c.t]; return t ? (B.lang === 'en' ? t.name_app_intern : t.name_de) : ''; };
// Kurzes Fazit zu Karten, die auf dem Tisch liegen
B.SUMMARY = {
  MUSTANG: '+1 Abstand: Andere sehen dich 1 weiter weg.', HIDEOUT: '+1 Abstand: Andere sehen dich 1 weiter weg.',
  SCOPE: '−1 Abstand: Du siehst die anderen 1 näher.', BINOCULAR: '−1 Abstand: Du siehst die anderen 1 näher.',
  VOLCANIC: 'Waffe: Reichweite 1, aber beliebig viele BANG! pro Runde.', SCHOFIELD: 'Waffe: Reichweite 2.', REMINGTON: 'Waffe: Reichweite 3.',
  REV_CARABINE: 'Waffe: Reichweite 4.', WINCHESTER: 'Waffe: Reichweite 5.',
  BARREL: 'Wenn du beschossen wirst: Karte ziehen. Glück-Symbol = wie ein Fehlschuss.',
  DYNAMITE: 'Zu Beginn deines Zuges ziehen: Dynamit-Symbol = 3 Schaden, sonst wandert es weiter.',
  JAIL: 'Zu Beginn deines Zuges ziehen: Glück-Symbol = frei, sonst aussetzen.',
  KNIFE: 'Wirkt wie BANG! (Abstand 1), zählt aber nicht als BANG!.', DERRINGER: 'Wirkt wie BANG! (Abstand 1), du ziehst 1 Karte; zählt nicht als BANG!.',
  PEPPERBOX: 'Wirkt wie BANG!, zählt aber nicht als BANG!.', BUFFALO_RIFLE: 'Wirkt wie BANG! auf einen beliebigen Spieler, zählt nicht als BANG!.',
  HOWITZER: 'Wirkt wie Gatling gegen alle anderen, zählt nicht als BANG!.',
  IRON_PLATE: 'Wirkt wie FEHLSCHUSS!.', TEN_GALLON_HAT: 'Wirkt wie FEHLSCHUSS!.', SOMBRERO: 'Wirkt wie FEHLSCHUSS!.', BIBLE: 'Wirkt wie FEHLSCHUSS!, du ziehst 1 Karte.',
  PONY_EXPRESS: 'Benutzen: 3 Karten ziehen.', CANTEEN: 'Benutzen: 1 Lebenspunkt zurück (kein Bier).', CAN_CAN: 'Wirkt wie Cat Balou.',
  CONESTOGA: 'Einem anderen Spieler eine Karte wegnehmen.',
};
B.summary = function (c) { const t = B.types[c.t]; return t && B.SUMMARY[t.schluessel] || ''; };
B.BASE_CHARS = ['BART_CASSIDY', 'BLACK_JACK', 'CALAMITY_JANET', 'EL_GRINGO', 'JESSE_JONES', 'JOURDONNAIS', 'KIT_CARLSON', 'LUCKY_DUKE', 'PAUL_REGRET', 'PEDRO_RAMIREZ', 'ROSE_DOOLAN', 'SID_KETCHUM', 'SLAB_THE_KILLER', 'SUZY_LAFAYETTE', 'VULTURE_SAM', 'WILLY_THE_KID'];
B.ready = fetch('assets/daten/karten.json').then(r => r.json()).then(d => {
  for (const t of d.kartentypen) B.types[t.id] = t;
  for (const c of d.charaktere) B.chars[c.schluessel] = c;
});

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

B.desc = function (text) {
  return esc(text).replace(/\n/g, '<br>').replace(/\*([a-z_0-9]+)\*/g, (m, g) => {
    if (B.GLYPH[g]) return `<img class="glyph" src="assets/grafik/${B.GLYPH[g]}.png" alt="">`;
    if (B.GLYPH_TEXT[g]) return `<b>${B.GLYPH_TEXT[g]}</b>`;
    return '';
  });
};
B.cardSrc = function (c) {
  const t = B.types[c.t]; if (!t) return 'assets/karten/rueckseite.png';
  return 'assets/' + (t.bilder.length > 1 ? t.bilder[c.id % 2] : t.bilder[0]);
};
B.card = function (c, cls) {
  const d = el('div', 'card ' + (cls || ''));
  if (!c) { d.innerHTML = '<img src="assets/karten/rueckseite.png" alt="">'; return d; }
  const t = B.types[c.t];
  d.innerHTML = `<img src="${B.cardSrc(c)}" alt="${esc(t ? t.name_de : '')}">` +
    (t && B.lang === 'de' ? `<span class="cname">${esc(t.name_de)}</span>` : '') +
    (c.s ? `<span class="sym sym-${c.s}" title="${B.SYMBOL[c.s][1]}"><img src="assets/grafik/${B.SYMBOL[c.s][0]}.png" alt=""></span>` : '') +
    (c.fresh ? '<span class="fresh">ab nächster Runde</span>' : '');
  d.dataset.id = c.id;
  if (c.fresh) d.classList.add('isfresh');
  return d;
};
// Handkarten sortieren: Angriff, Abwehr, Heilung, Karten ziehen, Eingriff in andere, blaue, grüne Karten; gleiche Karten zusammen
B.SORT_GROUPS = [['BANG', 'PUNCH', 'SPRINGFIELD'], ['MISSED', 'DODGE'], ['BEER', 'SALOON', 'WHISKY', 'TEQUILA'], ['STAGECOACH', 'WELLS_FARGO', 'GENERAL_STORE'], ['PANIC', 'CAT_BALOU', 'DUEL', 'INDIANS', 'GATLING', 'BRAWL', 'RAG_TIME']];
B.sortHand = function (h) {
  const key = (c) => { const t = B.types[c.t]; if (!t) return 999; for (let g = 0; g < B.SORT_GROUPS.length; g++) { const k = B.SORT_GROUPS[g].indexOf(t.schluessel); if (k >= 0) return g * 100 + k; } return (t.farbe === 'blau' ? 5 : t.farbe === 'gruen' ? 6 : 4) * 100 + t.id; };
  return (h || []).slice().sort((a, b) => key(a) - key(b) || a.id - b.id);
};
B.portrait = function (key) { const c = B.chars[key]; return c ? 'assets/' + c.bild : ''; };
B.charName = function (key) { const c = B.chars[key]; return c ? c.name_de : key; };
B.lifeHtml = function (life, max) {
  let h = '';
  for (let j = 0; j < max; j++) h += `<span class="bullet ${j < life ? 'on' : ''}"></span>`;
  return h;
};
B.post = function (url, body) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
    .then(r => r.json().then(j => (r.ok ? j : Promise.reject(j.error || 'Fehler'))));
};
B.protocol = function () { return fetch('/api/protocol').then(r => r.json().then(j => (r.ok ? j : Promise.reject(j.error || 'Fehler')))); };
B.listen = function (query, onState) {
  let es;
  const open = () => {
    es = new EventSource('/api/events' + (query || ''));
    es.onmessage = (e) => onState(JSON.parse(e.data));
    es.onerror = () => { es.close(); setTimeout(open, 1500); };
  };
  open();
};
