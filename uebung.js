'use strict';
// BANG! Übungsspiele: je ein geführtes Spiel pro Rolle. Feste Rollen, Handkarten und Kartenstapel (siehe Game: opts.scenario),
// die Computergegner haben nur harmlose Karten. Der Hilfetext ergibt sich immer aus dem aktuellen Spielstand.
(function (root) {
  const NAMES = ['Django', 'Ringo', 'Sartana', 'Trinity'];
  const ROLE_DE = { sheriff: 'Sheriff', deputy: 'Hilfssheriff', outlaw: 'Gesetzloser', renegade: 'Kopfgeldjäger' };

  // order: in dieser Reihenfolge sollen die Gegner ausgeschaltet werden (Sitzplatznummern, 0 = du)
  // turns: die Karten, die du in deinem 1., 2. … Zug ziehst (immer gleich). lessons: Erklärung dazu.
  // bonus: Karten durch Postkutsche, Wells Fargo, Pony Express, Derringer, Bibel, Ausweichen. store: General Store.
  const SCENARIOS = {
    outlaw: {
      role: 'outlaw', title: 'Übung: Gesetzloser – Reichweite und Entfernung',
      goal: 'Dein Ziel: den Sheriff ausschalten.',
      intro: 'Du bist Gesetzloser und gewinnst, sobald der Sheriff ausgeschaltet ist. Er sitzt dir gegenüber (Abstand 2) und hat ein Fass. Du brauchst also Reichweite oder Karten, die auch aus der Ferne wirken. Die Charakter-Fähigkeiten sind aus.',
      roles: ['outlaw', 'deputy', 'sheriff', 'renegade'],
      hands: [['BANG', 'MISSED', 'BEER', 'SCHOFIELD'], ['BANG', 'MISSED'], ['MISSED', 'MISSED'], []],
      tables: [[], [], ['BARREL'], []],
      life: [4, 3, 5, 3], order: [2],
      turns: [['SCOPE', 'CAT_BALOU'], ['STAGECOACH', 'BANG'], ['DUEL', 'REMINGTON'], ['GATLING', 'BANG'], ['DERRINGER', 'PUNCH'], ['BINOCULAR', 'RAG_TIME'], ['SPRINGFIELD', 'TEQUILA']],
      bonus: ['BANG', 'MISSED', 'BEER', 'BANG'],
      lessons: [
        'Schofield erhöht deine Reichweite auf 2, so triffst du den Sheriff. Zielfernrohr: Du siehst alle 1 näher. Mit Cat Balou wirfst du eine Karte eines Spielers ab, zum Beispiel das Fass.',
        'Die Postkutsche bringt dir 2 neue Karten. Pro Zug darfst du nur ein BANG! spielen.',
        'Beim Duell legt ihr abwechselnd BANG!-Karten ab, die Entfernung ist egal. Remington gibt Reichweite 3 und ersetzt deine Waffe.',
        'Gatling schießt auf alle anderen, egal wie weit sie weg sind.',
        'Derringer ist eine grüne Karte: erst auslegen, ab dem nächsten Zug benutzen. Punch trifft nur Spieler mit Abstand 1.',
        'Fernglas lässt dich alle 1 näher sehen. Rag Time: eine zweite Karte abwerfen und jemandem eine Karte wegnehmen.',
        'Springfield: eine zweite Karte abwerfen und auf einen beliebigen Spieler schießen. Tequila heilt, wen du willst, auch für eine zweite Karte.',
      ],
    },
    sheriff: {
      role: 'sheriff', title: 'Übung: Sheriff – verteidigen gegen viele',
      goal: 'Dein Ziel: alle Gesetzlosen und den Kopfgeldjäger ausschalten.',
      intro: 'Du bist der Sheriff und fängst an. Du gewinnst, wenn alle Gesetzlosen und der Kopfgeldjäger ausgeschaltet sind. Alle drei schießen auf dich, also baue deine Verteidigung auf. Die Charakter-Fähigkeiten sind aus.',
      roles: ['sheriff', 'outlaw', 'renegade', 'outlaw'],
      hands: [['BANG', 'MISSED', 'BARREL', 'REMINGTON'], ['BANG', 'MISSED'], ['BANG', 'MISSED'], ['BANG', 'BANG']],
      tables: [[], [], [], []],
      life: [5, 4, 4, 4], order: [1, 3, 2],
      turns: [['JAIL', 'PANIC'], ['INDIANS', 'BEER'], ['GATLING', 'MUSTANG'], ['SALOON', 'BANG'], ['DODGE', 'IRON_PLATE'], ['BIBLE', 'HIDEOUT'], ['HOWITZER', 'BRAWL']],
      bonus: ['BANG', 'BANG', 'MISSED'],
      lessons: [
        'Lege Fass und Remington aus. Gefängnis: Der Gegner muss zu Beginn seines Zugs ziehen, sonst setzt er aus. Panik! nimmt einem Nachbarn eine Karte weg.',
        'Bei Indianer! muss jeder andere ein BANG! ablegen oder verliert einen Lebenspunkt. Bier gibt dir einen zurück.',
        'Gatling schießt auf alle anderen. Mit dem Mustang sehen dich die anderen 1 weiter weg.',
        'Saloon heilt alle, auch die Gegner. Spiele ihn nur, wenn es dir mehr nützt als ihnen.',
        'Ausweichen wirkt wie Fehlschuss und bringt 1 Karte. Die Eisenplatte legst du aus, sie wehrt ab der nächsten Runde einen Schuss ab.',
        'Bibel: grüner Fehlschuss, beim Benutzen ziehst du 1 Karte. Versteck: Die anderen sehen dich 1 weiter weg.',
        'Haubitze wirkt wie Gatling, erst ab dem nächsten Zug. Schlägerei: eine zweite Karte abwerfen, dann verliert jeder andere eine Karte.',
      ],
    },
    deputy: {
      role: 'deputy', title: 'Übung: Hilfssheriff – dem Sheriff helfen',
      goal: 'Dein Ziel: dem Sheriff helfen und alle Gesetzlosen und den Kopfgeldjäger ausschalten.',
      intro: 'Du bist Hilfssheriff und gehörst zum Sheriff. Ihr gewinnt zusammen. Triff den Sheriff möglichst nicht. Zu fünft sitzen manche Spieler 2 weit weg. Die Charakter-Fähigkeiten sind aus.',
      roles: ['deputy', 'sheriff', 'outlaw', 'renegade', 'outlaw'],
      hands: [['BANG', 'BANG', 'MISSED', 'REV_CARABINE'], ['BEER', 'MISSED'], ['BANG', 'MISSED'], ['BANG', 'MISSED'], ['BANG']],
      tables: [[], [], [], ['MUSTANG'], []],
      life: [4, 5, 4, 3, 4], order: [2, 4, 3],
      turns: [['GENERAL_STORE', 'CAT_BALOU'], ['WELLS_FARGO', 'PANIC'], ['DUEL', 'SALOON'], ['INDIANS', 'BANG'], ['SOMBRERO', 'CANTEEN'], ['PONY_EXPRESS', 'WHISKY'], ['CONESTOGA', 'PEPPERBOX']],
      bonus: ['BEER', 'BANG', 'MISSED', 'BANG', 'BANG', 'BEER'],
      store: ['BANG', 'BEER', 'MISSED', 'BANG', 'MISSED'],
      lessons: [
        'Mit dem Karabiner reichst du 4 weit. Beim General Store liegen Karten offen, jeder nimmt eine. Cat Balou wirft eine Karte weg, auch den Mustang.',
        'Wells Fargo bringt 3 Karten. Panik! nimmt einem Nachbarn eine Karte.',
        'Duell: abwechselnd BANG! ablegen. Saloon heilt alle, also auch den Sheriff.',
        'Achtung: Indianer! treffen auch den Sheriff. Spiele sie nur, wenn er genug Leben hat.',
        'Sombrero ist ein grüner Fehlschuss. Feldflasche: ab dem nächsten Zug 1 Lebenspunkt.',
        'Pony Express bringt ab dem nächsten Zug 3 Karten. Whisky: eine zweite Karte abwerfen, 2 Lebenspunkte.',
        'Conestoga nimmt jemandem eine Karte weg. Pepperbox wirkt wie ein BANG! und zählt nicht zum Limit.',
      ],
    },
    renegade: {
      role: 'renegade', title: 'Übung: Kopfgeldjäger – Gleichgewicht halten',
      goal: 'Dein Ziel: als Letzter übrig bleiben, den Sheriff zuletzt ausschalten.',
      intro: 'Du bist der Kopfgeldjäger und musst als Letzter übrig bleiben. Schalte zuerst die Gesetzlosen aus und den Sheriff ganz zuletzt, sonst gewinnen die Gesetzlosen. Die Charakter-Fähigkeiten sind aus.',
      roles: ['renegade', 'sheriff', 'outlaw', 'outlaw'],
      hands: [['BANG', 'MISSED', 'BARREL', 'VOLCANIC'], ['BANG', 'MISSED'], ['BANG', 'MISSED'], ['BANG']],
      tables: [[], [], [], []],
      life: [4, 5, 4, 4], order: [2, 3, 1],
      turns: [['DYNAMITE', 'BANG'], ['WELLS_FARGO', 'BEER'], ['WINCHESTER', 'DUEL'], ['BANG', 'BEER'], ['KNIFE', 'BUFFALO_RIFLE'], ['CAN_CAN', 'TEN_GALLON_HAT']],
      bonus: ['BANG', 'BANG', 'MISSED'],
      lessons: [
        'Mit der Volcanic darfst du beliebig viele BANG! spielen. Das Dynamit wandert reihum, bis es explodiert (3 Schaden).',
        'Wells Fargo bringt 3 Karten. Bier heilt dich.',
        'Winchester reicht 5 weit, dafür gilt wieder: ein BANG! pro Zug. Duell: abwechselnd BANG! ablegen.',
        'Achtung: Sind nur noch 2 Spieler da, wirkt Bier nicht mehr.',
        'Messer (Abstand 1) und Büffelgewehr (jeder) sind grüne Karten, sie zählen nicht als BANG!.',
        'Can Can wirft eine Karte eines Spielers ab. Der Zehn-Gallonen-Hut wehrt einen Schuss ab.',
      ],
    },
  };
  for (const s of Object.values(SCENARIOS)) { s.filler = ['SCOPE', 'BANG', 'SCOPE', 'SCOPE', 'MISSED', 'SCOPE']; s.names = NAMES; s.chars = ['BART_CASSIDY', 'ROSE_DOOLAN', 'SID_KETCHUM', 'LUCKY_DUKE', 'PAUL_REGRET'].slice(0, s.roles.length); }

  // Optionen für new Game(...): du bist immer Sitz 0
  function gameOpts(role, humanName, token) {
    const sc = SCENARIOS[role];
    const seats = sc.roles.map((r, i) => i === 0 ? { name: humanName || 'Du', ai: false, token, char: sc.chars[0] } : { name: NAMES[i - 1], ai: true, char: sc.chars[i] });
    return { seats, scenario: sc, easy: true, dodgeCity: true, allChars: true, notices: true, aiDelay: 700 };
  }

  // Hilfetext aus dem Spielstand. v = playerView, keyOf(typeId) = Schlüssel der Kartenart.
  function guideText(role, v, keyOf) {
    const sc = SCENARIOS[role]; if (!sc || !v) return '';
    if (v.over) return v.over.winners.includes(v.me) ? 'Geschafft! Du hast das Übungsspiel gewonnen. Du kennst jetzt den Ablauf einer ganzen Partie.' : 'Das Übungsspiel ist zu Ende. Starte es einfach noch einmal.';
    const me = v.players[v.me];
    if (!me.alive) return 'Du bist ausgeschieden. Schau zu, wie die Partie weitergeht.';
    const req = v.request;
    if (!req) return 'Die anderen sind dran. Beobachte, was sie spielen. Im Verlauf (Menü) steht alles nachzulesen.';
    if (req.type === 'turn') {
      const n = v.practiceTurn || 1;
      const lesson = sc.lessons[n - 1] || 'Jetzt ziehst du abwechselnd BANG! und Bier. Bring das Spiel zu Ende.';
      const next = sc.order.find(i => v.players[i] && v.players[i].alive);
      return `Zug ${n}: ${lesson}${next != null ? ' Dein nächstes Ziel: ' + v.players[next].name + '.' : ''} Unsicher? Tippe auf „Tipp“.`;
    }
    if (req.type === 'choose') {
      const t = {
        discard: 'Wähle, welche Karte du abwirfst. Behalte Fehlschuss und BANG!, wenn es geht.',
        drawpile: 'Tippe auf den Ziehstapel in der Mitte, um deine Karten zu ziehen.',
        missed: 'Du wirst beschossen. Mit FEHLSCHUSS! oder einer Karte, die so wirkt, wehrst du ab.',
        indians: 'Indianer! Lege ein BANG! ab oder verliere einen Lebenspunkt.',
        duel: 'Duell: Legst du kein BANG! ab, verlierst du einen Lebenspunkt.',
        store: 'General Store: Nimm die Karte, die du am besten brauchen kannst.',
        target_card: 'Wähle, welche Karte es treffen soll.',
        extremis: 'Du kannst dich noch mit einem Bier retten.',
      };
      return t[req.purpose] || '';
    }
    return '';
  }

  const api = { SCENARIOS, gameOpts, guideText, ROLE_DE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BangUebung = api;
})(typeof window !== 'undefined' ? window : globalThis);
