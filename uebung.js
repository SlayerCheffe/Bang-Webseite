'use strict';
// BANG! Übungsspiele: je ein geführtes Spiel pro Rolle. Feste Rollen, Handkarten und Kartenstapel (siehe Game: opts.scenario),
// die Computergegner haben nur harmlose Karten. Der Hilfetext ergibt sich immer aus dem aktuellen Spielstand.
(function (root) {
  const NAMES = ['Django', 'Ringo', 'Sartana', 'Trinity'];
  const ROLE_DE = { sheriff: 'Sheriff', deputy: 'Hilfssheriff', outlaw: 'Gesetzloser', renegade: 'Kopfgeldjäger' };

  // order: in dieser Reihenfolge sollen die Gegner ausgeschaltet werden (Sitzplatznummern, 0 = du)
  const SCENARIOS = {
    outlaw: {
      role: 'outlaw', title: 'Übung: Gesetzloser',
      goal: 'Dein Ziel: den Sheriff ausschalten.',
      intro: 'Du bist Gesetzloser. Du gewinnst, sobald der Sheriff ausgeschaltet ist. Der Sheriff ist immer offen sichtbar (Sheriff-Stern). In diesem Übungsspiel haben alle Karten ihre normale Wirkung, die Charakter-Fähigkeiten sind aus. Du hast ein BANG! und eine Waffe mit Reichweite 2.',
      roles: ['outlaw', 'sheriff', 'deputy', 'renegade'],
      hands: [['BANG', 'BANG', 'BANG', 'BEER'], ['SCOPE'], ['SCOPE'], ['SCOPE']],
      tables: [['SCHOFIELD'], [], [], []],
      life: [4, 2, 2, 2], order: [1],
      chars: ['BART_CASSIDY', 'ROSE_DOOLAN', 'SID_KETCHUM', 'LUCKY_DUKE'],
    },
    sheriff: {
      role: 'sheriff', title: 'Übung: Sheriff',
      goal: 'Dein Ziel: alle Gesetzlosen und den Kopfgeldjäger ausschalten.',
      intro: 'Du bist der Sheriff und fängst an. Du gewinnst, wenn alle Gesetzlosen und der Kopfgeldjäger ausgeschaltet sind. Der Sheriff hat ein Lebenspunkt mehr. Du hast drei BANG! und eine Waffe mit Reichweite 2. Pro Zug darfst du nur ein BANG! spielen.',
      roles: ['sheriff', 'outlaw', 'renegade', 'outlaw'],
      hands: [['BANG', 'BANG', 'BANG', 'BEER'], ['SCOPE'], ['SCOPE'], ['SCOPE']],
      tables: [['SCHOFIELD'], [], [], []],
      life: [5, 1, 1, 1], order: [1, 2, 3],
      chars: ['BART_CASSIDY', 'ROSE_DOOLAN', 'SID_KETCHUM', 'LUCKY_DUKE'],
    },
    deputy: {
      role: 'deputy', title: 'Übung: Hilfssheriff',
      goal: 'Dein Ziel: dem Sheriff helfen und alle Gesetzlosen und den Kopfgeldjäger ausschalten.',
      intro: 'Du bist Hilfssheriff und gehörst zum Sheriff. Ihr gewinnt zusammen, wenn alle Gesetzlosen und der Kopfgeldjäger ausgeschaltet sind. Schieße nie auf den Sheriff! Du hast drei BANG! und eine Waffe mit Reichweite 2. Pro Zug darfst du nur ein BANG! spielen.',
      roles: ['deputy', 'sheriff', 'outlaw', 'renegade', 'outlaw'],
      hands: [['BANG', 'BANG', 'BANG', 'BEER'], ['SCOPE'], ['SCOPE'], ['SCOPE'], ['SCOPE']],
      tables: [['SCHOFIELD'], [], [], [], []],
      life: [4, 5, 1, 1, 1], order: [2, 3, 4],
      chars: ['BART_CASSIDY', 'ROSE_DOOLAN', 'SID_KETCHUM', 'LUCKY_DUKE', 'PAUL_REGRET'],
    },
    renegade: {
      role: 'renegade', title: 'Übung: Kopfgeldjäger',
      goal: 'Dein Ziel: als Letzter übrig bleiben, den Sheriff zuletzt ausschalten.',
      intro: 'Du bist der Kopfgeldjäger und willst der neue Sheriff werden. Du musst als Letzter im Spiel bleiben. Schalte zuerst die Gesetzlosen aus und den Sheriff ganz zuletzt, sonst gewinnen die Gesetzlosen. Du hast drei BANG! und eine Waffe mit Reichweite 2. Pro Zug darfst du nur ein BANG! spielen.',
      roles: ['renegade', 'sheriff', 'outlaw', 'outlaw'],
      hands: [['BANG', 'BANG', 'BANG', 'BEER'], ['SCOPE'], ['SCOPE'], ['SCOPE']],
      tables: [['SCHOFIELD'], [], [], []],
      life: [4, 2, 1, 1], order: [2, 3, 1],
      chars: ['BART_CASSIDY', 'ROSE_DOOLAN', 'SID_KETCHUM', 'LUCKY_DUKE'],
      top: ['BANG', 'BANG'],   // die ersten beiden gezogenen Karten sind BANG!, damit die Übung nicht ins Stocken gerät
    },
  };
  for (const s of Object.values(SCENARIOS)) { s.filler = ['SCOPE']; s.names = NAMES; }

  // Optionen für new Game(...): du bist immer Sitz 0
  function gameOpts(role, humanName, token) {
    const sc = SCENARIOS[role];
    const seats = sc.roles.map((r, i) => i === 0 ? { name: humanName || 'Du', ai: false, token, char: sc.chars[0] } : { name: NAMES[i - 1], ai: true, char: sc.chars[i] });
    return { seats, scenario: sc, easy: true, dodgeCity: false, allChars: true, notices: true, aiDelay: 700 };
  }

  // Hilfetext aus dem Spielstand. v = playerView, keyOf(typeId) = Schlüssel der Kartenart.
  function guideText(role, v, keyOf) {
    const sc = SCENARIOS[role]; if (!sc || !v) return '';
    if (v.over) return v.over.winners.includes(v.me) ? 'Geschafft! Du hast das Übungsspiel gewonnen. Du kennst jetzt den Ablauf einer ganzen Partie.' : 'Das Übungsspiel ist zu Ende. Starte es einfach noch einmal.';
    const me = v.players[v.me];
    if (!me.alive) return 'Du bist ausgeschieden. Schau zu, wie die Partie weitergeht.';
    const next = sc.order.find(i => v.players[i] && v.players[i].alive);
    const nextName = next != null ? v.players[next].name : '';
    const req = v.request;
    if (!req) return 'Die anderen sind dran. Beobachte, was sie spielen. Im Verlauf (Menü) steht alles nachzulesen.';
    if (req.type === 'turn') {
      const bang = req.moves.find(m => m.act === 'play' && m.card != null && keyOf(((v.hand.find(c => c.id === m.card)) || {}).t) === 'BANG');
      if (bang) {
        const inRange = bang.targets && bang.targets.includes(next);
        return inRange
          ? `Du bist dran. Tippe dein BANG! an und wähle „Spielen → ${nextName}“. Du kannst die Karte auch mit dem Finger auf ${nextName} ziehen. ${sc.goal}`
          : `Du bist dran. ${nextName} ist gerade nicht in Reichweite. Spiele ein BANG! auf jemand anderen, der in Reichweite ist, oder beende den Zug.`;
      }
      const hasBang = v.hand.some(c => keyOf(c.t) === 'BANG');
      if (hasBang) return 'Du hast in diesem Zug schon ein BANG! gespielt, mehr ist nicht erlaubt. Tippe auf „Zug beenden“.';
      return 'Du hast kein BANG! mehr. Tippe auf „Zug beenden“ und ziehe im nächsten Zug neue Karten.';
    }
    if (req.type === 'choose') {
      if (req.purpose === 'discard') return 'Du hast mehr Handkarten als Lebenspunkte. Wirf die überzähligen Karten ab, aber behalte deine BANG!-Karten.';
      if (req.purpose === 'drawpile') return 'Tippe auf den Ziehstapel in der Mitte, um deine zwei Karten zu ziehen.';
      if (req.purpose === 'missed') return 'Du wirst beschossen. Mit FEHLSCHUSS! wehrst du ab, sonst verlierst du einen Lebenspunkt.';
    }
    return '';
  }

  const api = { SCENARIOS, gameOpts, guideText, ROLE_DE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BangUebung = api;
})(typeof window !== 'undefined' ? window : globalThis);
