'use strict';
// ERZEUGT von werkzeuge/webseite_bauen.js. Nicht von Hand ändern: Quelle sind engine.js, ai.js und hint.js im Spielordner.
(function () {
  const KARTEN = "{\n \"quelle\": \"BANG! iOS-App 2.1.6 (SpinVector), ausgelesen aus Programmcode und de.lproj\",\n \"hinweis_symbole\": \"Die App nutzt statt Farbe/Wert ein Symbol unten rechts auf jeder Karte: tipi (Apache Kid), dynamit (Dynamit explodiert), glueck (Fass, Gefaengnis), ohne.\",\n \"kartentypen\": [\n  {\n   \"id\": 1,\n   \"schluessel\": \"BANG\",\n   \"name_de\": \"BANG!\",\n   \"name_app_intern\": \"Bang\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Dies ist die wichtigste Karte, um anderen Spielern Lebenspunkte wegzunehmen [*g_bang* *g_in_range*]. Spieler in Reichweite sind durch [*g_red_trg*] gekennzeichnet! Begrenzung: maximal eine BANG!-Karte pro Runde.\",\n   \"beschreibung_de_roh\": \"Dies ist die wichtigste Karte, um anderen Spielern Lebenspunkte wegzunehmen [*g_bang* *g_in_range*]. Spieler in Reichweite sind durch [*c_red**g_red_trg**c_end*] gekennzeichnet! Begrenzung: maximal eine *c_brown*BANG!*c_end*-Karte pro Runde.\",\n   \"bilder\": [\n    \"karten/bang.png\",\n    \"karten/bang_2.png\"\n   ],\n   \"app_werte_roh\": [\n    1,\n    1,\n    1,\n    0,\n    6,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 2,\n   \"schluessel\": \"MISSED\",\n   \"name_de\": \"FEHLSCHUSS!\",\n   \"name_app_intern\": \"Missed\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wenn du von einem *g_bang* getroffen wirst, kannst du mit dieser Karte Schaden vermeiden [*g_missed*].\",\n   \"beschreibung_de_roh\": \"Wenn du von einem *g_bang* getroffen wirst, kannst du mit dieser Karte Schaden vermeiden [*g_missed*].\",\n   \"bilder\": [\n    \"karten/missed.png\",\n    \"karten/missed_2.png\"\n   ],\n   \"app_werte_roh\": [\n    2,\n    1,\n    4,\n    0,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 3,\n   \"schluessel\": \"BEER\",\n   \"name_de\": \"BIER\",\n   \"name_app_intern\": \"Beer\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Lege sie vor dir aus, um einen Lebenspunkt zurückzuerhalten. BIER kann auch \\\"im Notfall\\\" eingesetzt werden, wenn du deinen letzten Lebenspunkt verlierst. BIER ist wirkungslos, wenn nur noch 2 Spieler im Spiel sind.\",\n   \"beschreibung_de_roh\": \"Lege sie vor dir aus, um einen Lebenspunkt zurückzuerhalten. *c_brown*BIER*c_end* kann auch \\\"im Notfall\\\" eingesetzt werden, wenn du deinen letzten Lebenspunkt verlierst. *c_brown*BIER*c_end* ist wirkungslos, wenn nur noch 2 Spieler im Spiel sind.\",\n   \"bilder\": [\n    \"karten/beer.png\"\n   ],\n   \"app_werte_roh\": [\n    3,\n    1,\n    2,\n    0,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 4,\n   \"schluessel\": \"PANIC\",\n   \"name_de\": \"Panik!\",\n   \"name_app_intern\": \"Panic\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"\\\"Ziehe eine Karte\\\" [*g_draw1*] (wegnehmen) von \\\"einem Spieler im Abstand von 1\\\" [*g_target1*]. Der Abstand wird nur von Karten wie MUSTANG und/oder FERNROHR beeinflusst. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"beschreibung_de_roh\": \"\\\"Ziehe eine Karte\\\" [*g_draw1*] (wegnehmen) von \\\"einem Spieler im Abstand von 1\\\" [*g_target1*]. Der Abstand wird nur von Karten wie *c_blue*MUSTANG*c_end* und/oder *c_blue*FERNROHR*c_end* beeinflusst. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"bilder\": [\n    \"karten/panic.png\"\n   ],\n   \"app_werte_roh\": [\n    4,\n    1,\n    7,\n    0,\n    0,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 5,\n   \"schluessel\": \"CAT_BALOU\",\n   \"name_de\": \"Cat Balou\",\n   \"name_app_intern\": \"Cat Balou\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Spiele diese Karte auf \\\"einen beliebigen Spieler\\\" (*g_any*), damit dieser eine Karte abwirft (*g_discard1*). Die Reichweite spielt keine Rolle. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"beschreibung_de_roh\": \"Spiele diese Karte auf \\\"einen beliebigen Spieler\\\" (*g_any*), damit dieser eine Karte abwirft (*g_discard1*). Die Reichweite spielt keine Rolle. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"bilder\": [\n    \"karten/cat_balou.png\"\n   ],\n   \"app_werte_roh\": [\n    5,\n    1,\n    8,\n    0,\n    0,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 6,\n   \"schluessel\": \"DUEL\",\n   \"name_de\": \"Duell\",\n   \"name_app_intern\": \"Duel\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Fordere einen beliebigen Spieler heraus [*g_any*]. Die Reichweite spielt keine Rolle. Dann legen beide abwechselnd BANG!-Karten ab: Der Spieler, der als Erster keine BANG!-Karte ablegen will oder kann, verliert einen Lebenspunkt.\",\n   \"beschreibung_de_roh\": \"Fordere einen beliebigen Spieler heraus [*g_any*]. Die Reichweite spielt keine Rolle. Dann legen beide abwechselnd *c_brown*BANG!*c_end*-Karten ab: Der Spieler, der als Erster keine *c_brown*BANG!*c_end*-Karte ablegen will oder kann, verliert einen Lebenspunkt.\",\n   \"bilder\": [\n    \"karten/duel.png\"\n   ],\n   \"app_werte_roh\": [\n    6,\n    1,\n    9,\n    0,\n    3,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 7,\n   \"schluessel\": \"INDIANS\",\n   \"name_de\": \"Indianer\",\n   \"name_app_intern\": \"Indians\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus. Jeder Spieler, außer dem Spieler, der diese Karte ausgespielt hat, muss eine BANG!-Karte ablegen oder er verliert einen Lebenspunkt.\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus. Jeder Spieler, außer dem Spieler, der diese Karte ausgespielt hat, muss eine *c_brown*BANG!*c_end*-Karte ablegen oder er verliert einen Lebenspunkt. \",\n   \"bilder\": [\n    \"karten/indians.png\"\n   ],\n   \"app_werte_roh\": [\n    7,\n    1,\n    11,\n    0,\n    5,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 8,\n   \"schluessel\": \"GENERAL_STORE\",\n   \"name_de\": \"General Store\",\n   \"name_app_intern\": \"General Store\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wenn du diese Karte ausspielst, erhält jeder Spieler eine neue Karte. Du darfst als Erster wählen, dann die anderen Spieler in gewohnter Reihenfolge.\",\n   \"beschreibung_de_roh\": \"Wenn du diese Karte ausspielst, erhält jeder Spieler eine neue Karte. Du darfst als Erster wählen, dann die anderen Spieler in gewohnter Reihenfolge.\",\n   \"bilder\": [\n    \"karten/general_store.png\"\n   ],\n   \"app_werte_roh\": [\n    8,\n    1,\n    10,\n    0,\n    4,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 9,\n   \"schluessel\": \"STAGECOACH\",\n   \"name_de\": \"Postkutsche\",\n   \"name_app_intern\": \"Stagecoach\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Ziehe zwei Karten (*g_draw2*) vom Nachziehstapel. (Lege diese Karte vor dir aus.)\",\n   \"beschreibung_de_roh\": \"Ziehe zwei Karten (*g_draw2*) vom Nachziehstapel. (Lege diese Karte vor dir aus.)\",\n   \"bilder\": [\n    \"karten/stagecoach.png\"\n   ],\n   \"app_werte_roh\": [\n    9,\n    1,\n    5,\n    0,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 10,\n   \"schluessel\": \"WELLS_FARGO\",\n   \"name_de\": \"Wells Fargo\",\n   \"name_app_intern\": \"Wells Fargo\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Ziehe drei Karten (*g_draw3*) vom Nachziehstapel. (Lege diese Karte vor dir aus.)\",\n   \"beschreibung_de_roh\": \"Ziehe drei Karten (*g_draw3*) vom Nachziehstapel. (Lege diese Karte vor dir aus.)\",\n   \"bilder\": [\n    \"karten/wells_fargo.png\"\n   ],\n   \"app_werte_roh\": [\n    10,\n    1,\n    6,\n    0,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 11,\n   \"schluessel\": \"GATLING\",\n   \"name_de\": \"Gatling\",\n   \"name_app_intern\": \"Gatling\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wirkt wie eine *g_bang*-Karte gegen \\\"alle anderen Spieler\\\" (*g_all*). Die Reichweite spielt keine Rolle. Es gibt keine Beschränkungen. (Lege diese Karte vor dir aus.)\",\n   \"beschreibung_de_roh\": \"Wirkt wie eine *g_bang*-Karte gegen \\\"alle anderen Spieler\\\" (*g_all*). Die Reichweite spielt keine Rolle. Es gibt keine Beschränkungen. (Lege diese Karte vor dir aus.)\",\n   \"bilder\": [\n    \"karten/gatling.png\"\n   ],\n   \"app_werte_roh\": [\n    11,\n    1,\n    1,\n    0,\n    5,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 12,\n   \"schluessel\": \"SALOON\",\n   \"name_de\": \"Saloon\",\n   \"name_app_intern\": \"Saloon\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Diese Karte bringt allen Spielern, dich eingeschlossen, einen Lebenspunkt zurück! (Lege diese Karte vor dir aus.)\",\n   \"beschreibung_de_roh\": \"Diese Karte bringt allen Spielern, dich eingeschlossen, einen Lebenspunkt zurück! (Lege diese Karte vor dir aus.)\",\n   \"bilder\": [\n    \"karten/saloon.png\"\n   ],\n   \"app_werte_roh\": [\n    12,\n    1,\n    2,\n    0,\n    4,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 13,\n   \"schluessel\": \"DODGE\",\n   \"name_de\": \"Ausweichen\",\n   \"name_app_intern\": \"Dodge\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie FEHLSCHUSS! [*g_missed*], aber du kannst eine Extrakarte [*g_draw1*] ziehen.\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*FEHLSCHUSS!*c_end* [*g_missed*], aber du kannst eine Extrakarte [*g_draw1*] ziehen.\",\n   \"bilder\": [\n    \"karten/dodge.png\"\n   ],\n   \"app_werte_roh\": [\n    13,\n    1,\n    4,\n    0,\n    1,\n    2,\n    1\n   ]\n  },\n  {\n   \"id\": 14,\n   \"schluessel\": \"PUNCH\",\n   \"name_de\": \"Faustschlag\",\n   \"name_app_intern\": \"Punch\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie BANG! [*g_bang*], aber nur mit Reichweite 1; FAUSTSCHLAG zählt nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*BANG!*c_end* [*g_bang*], aber nur mit Reichweite 1; *c_brown*FAUSTSCHLAG*c_end* zählt nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/punch.png\"\n   ],\n   \"app_werte_roh\": [\n    14,\n    1,\n    1,\n    0,\n    7,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 15,\n   \"schluessel\": \"WHISKY\",\n   \"name_de\": \"Whisky\",\n   \"name_app_intern\": \"Whisky\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele die Karte vor dir aus, um 2 Lebenspunkte zurückzuerhalten.\",\n   \"beschreibung_de_roh\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele die Karte vor dir aus, um 2 Lebenspunkte zurückzuerhalten.\",\n   \"bilder\": [\n    \"karten/whisky.png\"\n   ],\n   \"app_werte_roh\": [\n    15,\n    1,\n    3,\n    0,\n    1,\n    2,\n    256\n   ]\n  },\n  {\n   \"id\": 16,\n   \"schluessel\": \"TEQUILA\",\n   \"name_de\": \"Tequila\",\n   \"name_app_intern\": \"Tequila\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele die Karte vor dir oder einem anderen Spieler aus, um 1 Lebenspunkte zurückzuerhalten oder zu vergeben.\",\n   \"beschreibung_de_roh\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele die Karte vor dir oder einem anderen Spieler aus, um 1 Lebenspunkte zurückzuerhalten oder zu vergeben.\",\n   \"bilder\": [\n    \"karten/tequila.png\"\n   ],\n   \"app_werte_roh\": [\n    16,\n    1,\n    2,\n    0,\n    2,\n    2,\n    256\n   ]\n  },\n  {\n   \"id\": 17,\n   \"schluessel\": \"BRAWL\",\n   \"name_de\": \"Schlägerei\",\n   \"name_app_intern\": \"Brawl\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele die Karte vor dir aus, damit alle anderen Spieler eine Karte abwerfen müssen.\",\n   \"beschreibung_de_roh\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele die Karte vor dir aus, damit alle anderen Spieler eine Karte abwerfen müssen.\",\n   \"bilder\": [\n    \"karten/brawl.png\"\n   ],\n   \"app_werte_roh\": [\n    17,\n    1,\n    8,\n    0,\n    5,\n    1,\n    256\n   ]\n  },\n  {\n   \"id\": 18,\n   \"schluessel\": \"SPRINGFIELD\",\n   \"name_de\": \"Springfield\",\n   \"name_app_intern\": \"Springfield\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele diese Karte auf beliebigen Spieler; wirkt wie eine *b_bang*-Karte. SPRINGFIELD zählt nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu nutzen. Spiele diese Karte auf beliebigen Spieler; wirkt wie eine *b_bang*-Karte. *c_brown*SPRINGFIELD*c_end* zählt nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/springfield.png\"\n   ],\n   \"app_werte_roh\": [\n    18,\n    1,\n    1,\n    0,\n    3,\n    1,\n    256\n   ]\n  },\n  {\n   \"id\": 19,\n   \"schluessel\": \"RAG_TIME\",\n   \"name_de\": \"Ragtime\",\n   \"name_app_intern\": \"Ragtime\",\n   \"farbe\": \"braun\",\n   \"beschreibung_de\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu spielen. Karte auf beliebigen Spieler ausspielen, um eine Karte wegzunehmen [*g_draw*]. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"beschreibung_de_roh\": \"Wirf eine zusätzliche Karte ab, um diese Karte zu spielen. Karte auf beliebigen Spieler ausspielen, um eine Karte wegzunehmen [*g_draw*]. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"bilder\": [\n    \"karten/rag_time.png\"\n   ],\n   \"app_werte_roh\": [\n    19,\n    1,\n    7,\n    0,\n    0,\n    1,\n    256\n   ]\n  },\n  {\n   \"id\": 20,\n   \"schluessel\": \"JAIL\",\n   \"name_de\": \"Gefängnis\",\n   \"name_app_intern\": \"Jail\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Spiele diese Karte auf einen beliebigen Spieler (außer gegen den Sheriff), den du ins Gefängnis (*g_jail*) stecken möchtest. Im Gefängnis ziehst du jedes Mal eine Karte, bevor du mit deiner Runde beginnst: Wenn du eine Karte mit einem *g_tag_luck*-Symbol ziehst, entkommst du aus dem Gefängnis und kannst deine Runde normal fortsetzen. Ansonsten musst du aussetzen. Spieler im Gefängnis können beschossen werden und mit eigenen Karten auf Angriffe reagieren.\",\n   \"beschreibung_de_roh\": \"Spiele diese Karte auf einen beliebigen Spieler (außer gegen den Sheriff), den du ins Gefängnis (*g_jail*) stecken möchtest. Im Gefängnis *c_red*ziehst*c_end* du jedes Mal eine Karte, bevor du mit deiner Runde beginnst: Wenn du eine Karte mit einem *g_tag_luck*-Symbol ziehst, entkommst du aus dem Gefängnis und kannst deine Runde normal fortsetzen. Ansonsten musst du aussetzen. Spieler im Gefängnis können beschossen werden und mit eigenen Karten auf Angriffe reagieren.\",\n   \"bilder\": [\n    \"karten/jail.png\"\n   ],\n   \"app_werte_roh\": [\n    20,\n    2,\n    0,\n    6,\n    3,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 21,\n   \"schluessel\": \"BARREL\",\n   \"name_de\": \"Fass\",\n   \"name_app_intern\": \"Barrel\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Wenn diese Karte im Spiel ist, ziehst du eine Karte, wenn du mit einer *g_bang*-Karte beschossen wirst: Im \\\"einfachen\\\" Modus ist das automatisch der Fall, ansonsten ziehst du vom Nachziehstapel. Wenn du eine Karte mit einem *g_tag_luck*-Symbol ziehst, war der Angriff ein *g_missed* – andernfalls fährst du ganz normal fort. Das FASS (*g_barrel*) gewährt dir eine zusätzliche Chance, bevor du auf deine Karten zurückgreifen musst!!! (Spiele diese Karte in die Tischmitte aus.)\",\n   \"beschreibung_de_roh\": \"Wenn diese Karte im Spiel ist, *c_red*ziehst*c_end* du eine Karte, wenn du mit einer *g_bang*-Karte beschossen wirst: Im \\\"einfachen\\\" Modus ist das automatisch der Fall, ansonsten ziehst du vom Nachziehstapel. Wenn du eine Karte mit einem *g_tag_luck*-Symbol ziehst, war der Angriff ein *g_missed* – andernfalls fährst du ganz normal fort. Das *c_blue*FASS*c_end* (*g_barrel*) gewährt dir eine zusätzliche Chance, bevor du auf deine Karten zurückgreifen musst!!! (Spiele diese Karte in die Tischmitte aus.)\",\n   \"bilder\": [\n    \"karten/barrel.png\"\n   ],\n   \"app_werte_roh\": [\n    21,\n    2,\n    0,\n    2,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 22,\n   \"schluessel\": \"MUSTANG\",\n   \"name_de\": \"Mustang\",\n   \"name_app_intern\": \"Mustang\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Ist diese Karte im Spiel, bist du schwerer zu treffen: Die anderen \\\"sehen\\\" dich mit einem um 1 erhöhten Abstand, sodass sie eine größere Reichweite benötigen, um dich treffen zu können. Für dich selbst ändert sich der Abstand zu den anderen Spielern jedoch nicht! (Lege diese Karte vor dir aus.)\",\n   \"beschreibung_de_roh\": \"Ist diese Karte im Spiel, bist du schwerer zu treffen: Die anderen \\\"sehen\\\" dich mit einem um 1 erhöhten *c_red*Abstand*c_end*, sodass sie eine größere *c_red*Reichweite*c_end* benötigen, um dich treffen zu können. Für dich selbst ändert sich der Abstand zu den anderen Spielern jedoch nicht! (Lege diese Karte vor dir aus.)\",\n   \"bilder\": [\n    \"karten/mustang.png\"\n   ],\n   \"app_werte_roh\": [\n    22,\n    2,\n    0,\n    3,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 23,\n   \"schluessel\": \"SCOPE\",\n   \"name_de\": \"Fernrohr\",\n   \"name_app_intern\": \"Scope\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Das FERNROHR vergrößert deine Reichweite: Wenn du ein FERNROHR ausgespielt hast, verringert sich der Abstand zu deinen Mitspielern um 1. Dies betrifft alle Karten, bei denen der Abstand eine Rolle spielt, einschließlich deiner Waffen. Für die anderen Spieler ändert sich der Abstand zu dir jedoch nicht! (Lege diese Karte vor dir aus.)\",\n   \"beschreibung_de_roh\": \"Das *c_blue*FERNROHR*c_end* vergrößert deine *c_red*Reichweite*c_end*: Wenn du ein *c_blue*FERNROHR*c_end* ausgespielt hast, verringert sich der *c_red*Abstand*c_end* zu deinen Mitspielern um 1. Dies betrifft alle Karten, bei denen der Abstand eine Rolle spielt, einschließlich deiner Waffen. Für die anderen Spieler ändert sich der Abstand zu dir jedoch nicht! (Lege diese Karte vor dir aus.)\",\n   \"bilder\": [\n    \"karten/scope.png\"\n   ],\n   \"app_werte_roh\": [\n    23,\n    2,\n    0,\n    4,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 24,\n   \"schluessel\": \"REMINGTON\",\n   \"name_de\": \"Remington\",\n   \"name_app_intern\": \"Remington\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus. Diese Waffe vergrößert deine Reichweite auf 3 (*g_target3*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus. Diese *c_blue*Waffe*c_end* vergrößert deine Reichweite auf 3 (*g_target3*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"bilder\": [\n    \"karten/remington.png\"\n   ],\n   \"app_werte_roh\": [\n    24,\n    2,\n    0,\n    8,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 25,\n   \"schluessel\": \"REV_CARABINE\",\n   \"name_de\": \"Rev. Carabine\",\n   \"name_app_intern\": \"Rev Carabine\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus. Diese Waffe vergrößert deine Reichweite auf 4 (*g_target4*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus. Diese *c_blue*Waffe*c_end* vergrößert deine Reichweite auf 4 (*g_target4*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"bilder\": [\n    \"karten/rev_carabine.png\"\n   ],\n   \"app_werte_roh\": [\n    25,\n    2,\n    0,\n    9,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 26,\n   \"schluessel\": \"DYNAMITE\",\n   \"name_de\": \"Dynamit\",\n   \"name_app_intern\": \"Dynamite\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus: Das DYNAMIT bleibt dort eine ganze Runde. Zu Beginn deiner nächsten Runde (du hast das DYNAMIT bereits ausgespielt) musst du vor deiner ersten Phase eine Karte ziehen: Ziehst du eine Karte mit einem *g_tag_dynamite*-Symbol, explodiert das DYNAMIT und du verlierst 3 Lebenspunkte. Andernfalls wandert das DYNAMIT zum nächsten Spieler weiter ...\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus: Das *c_blue*DYNAMIT*c_end* bleibt dort eine ganze Runde. Zu Beginn deiner nächsten Runde (du hast das *c_blue*DYNAMIT*c_end* bereits ausgespielt) musst du vor deiner ersten Phase eine Karte *c_red*ziehen*c_end*: Ziehst du eine Karte mit einem *g_tag_dynamite*-Symbol, explodiert das *c_blue*DYNAMIT*c_end* und du verlierst 3 Lebenspunkte. Andernfalls wandert das *c_blue*DYNAMIT*c_end* zum nächsten Spieler weiter ...\",\n   \"bilder\": [\n    \"karten/dynamite.png\"\n   ],\n   \"app_werte_roh\": [\n    26,\n    2,\n    0,\n    5,\n    1,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 27,\n   \"schluessel\": \"SCHOFIELD\",\n   \"name_de\": \"Schofield\",\n   \"name_app_intern\": \"Schofield\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus. Diese Waffe vergrößert deine Reichweite auf 2 (*g_target2*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus. Diese *c_blue*Waffe*c_end* vergrößert deine Reichweite auf 2 (*g_target2*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"bilder\": [\n    \"karten/schofield.png\"\n   ],\n   \"app_werte_roh\": [\n    27,\n    2,\n    0,\n    7,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 28,\n   \"schluessel\": \"VOLCANIC\",\n   \"name_de\": \"Volcanic\",\n   \"name_app_intern\": \"Volcanic\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus. Hast du diese Waffe ausgespielt, kannst du in deiner Runde eine beliebige Anzahl von BANG!-Karten ausspielen. DieseBANG!-Karten können auf dasselbe Ziel oder auf verschiedene Ziele ausgespielt werden, haben allerdings nur eine Reichweite von 1 (*g_target1*). Sämtliche Modifikatoren (z. B. FERNROHR oder MUSTANG) gelten normal.\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus. Hast du diese *c_blue*Waffe*c_end* ausgespielt, kannst du in deiner Runde eine beliebige Anzahl von *c_brown*BANG!*c_end*-Karten ausspielen. Diese*c_brown*BANG!*c_end*-Karten können auf dasselbe Ziel oder auf verschiedene Ziele ausgespielt werden, haben allerdings nur eine Reichweite von 1 (*g_target1*). Sämtliche Modifikatoren (z. B. *c_blue*FERNROHR*c_end* oder *c_blue*MUSTANG*c_end*) gelten normal.\",\n   \"bilder\": [\n    \"karten/volcanic.png\"\n   ],\n   \"app_werte_roh\": [\n    28,\n    2,\n    0,\n    1,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 29,\n   \"schluessel\": \"WINCHESTER\",\n   \"name_de\": \"Winchester\",\n   \"name_app_intern\": \"Winchester\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Lege diese Karte vor dir aus. Diese Waffe vergrößert deine Reichweite auf 5 (*g_target5*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"beschreibung_de_roh\": \"Lege diese Karte vor dir aus. Diese *c_blue*Waffe*c_end* vergrößert deine Reichweite auf 5 (*g_target5*). Du darfst nur eine Waffe vor dir ausliegen haben: Wenn du eine neue Waffe ausspielst, musst du die alte ablegen.\",\n   \"bilder\": [\n    \"karten/winchester.png\"\n   ],\n   \"app_werte_roh\": [\n    29,\n    2,\n    0,\n    10,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 30,\n   \"schluessel\": \"HIDEOUT\",\n   \"name_de\": \"Versteck\",\n   \"name_app_intern\": \"Hideout\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Wie MUSTANG, aber du kannst beides haben!\",\n   \"beschreibung_de_roh\": \"Wie *c_blue*MUSTANG*c_end*, aber du kannst beides haben!\",\n   \"bilder\": [\n    \"karten/hideout.png\"\n   ],\n   \"app_werte_roh\": [\n    30,\n    2,\n    0,\n    3,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 31,\n   \"schluessel\": \"BINOCULAR\",\n   \"name_de\": \"Fernglas\",\n   \"name_app_intern\": \"Binocular\",\n   \"farbe\": \"blau\",\n   \"beschreibung_de\": \"Wie FERNROHR, aber du kannst beides haben!\",\n   \"beschreibung_de_roh\": \"Wie *c_blue*FERNROHR*c_end*, aber du kannst beides haben!\",\n   \"bilder\": [\n    \"karten/binocular.png\"\n   ],\n   \"app_werte_roh\": [\n    31,\n    2,\n    0,\n    4,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 32,\n   \"schluessel\": \"KNIFE\",\n   \"name_de\": \"Messer\",\n   \"name_app_intern\": \"Knife\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"[*g_bang*] mit Reichweite 1; MESSER zählt nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"[*g_bang*] mit Reichweite 1; *c_green*MESSER*c_end* zählt nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/knife.png\"\n   ],\n   \"app_werte_roh\": [\n    32,\n    3,\n    1,\n    0,\n    7,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 33,\n   \"schluessel\": \"DERRINGER\",\n   \"name_de\": \"Derringer\",\n   \"name_app_intern\": \"Derringer\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"[*g_bang*] mit Reichweite 1, plus Extrakarte [*g_draw*]; DERRINGER zählt nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"[*g_bang*] mit Reichweite 1, plus Extrakarte [*g_draw*]; *c_green*DERRINGER*c_end* zählt nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/derringer.png\"\n   ],\n   \"app_werte_roh\": [\n    33,\n    3,\n    1,\n    0,\n    7,\n    1,\n    1\n   ]\n  },\n  {\n   \"id\": 34,\n   \"schluessel\": \"PEPPERBOX\",\n   \"name_de\": \"Pepperbox\",\n   \"name_app_intern\": \"Pepperbox\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie BANG!, zählt aber nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*BANG!*c_end*, zählt aber nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/pepperbox.png\"\n   ],\n   \"app_werte_roh\": [\n    34,\n    3,\n    1,\n    0,\n    6,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 35,\n   \"schluessel\": \"BUFFALO_RIFLE\",\n   \"name_de\": \"Jagdgewehr\",\n   \"name_app_intern\": \"Buffalo Rifle\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Karte auf einen beliebigen Spieler spielen; wirkt wie eine *g_bang*-Karte; JAGDGEWEHR zählt nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"Karte auf einen beliebigen Spieler spielen; wirkt wie eine *g_bang*-Karte; *c_green*JAGDGEWEHR*c_end* zählt nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/buffalo_rifle.png\"\n   ],\n   \"app_werte_roh\": [\n    35,\n    3,\n    1,\n    0,\n    3,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 36,\n   \"schluessel\": \"HOWITZER\",\n   \"name_de\": \"Haubitze\",\n   \"name_app_intern\": \"Howitzer\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Karte auf Tischmitte spielen; wirkt wie eine *g_bang*-Karte gegen alle anderen Spieler [*g_all*]; HAUBITZE zählt nicht als BANG!.\",\n   \"beschreibung_de_roh\": \"Karte auf Tischmitte spielen; wirkt wie eine *g_bang*-Karte gegen alle anderen Spieler [*g_all*]; *c_green*HAUBITZE*c_end* zählt nicht als *c_brown*BANG!*c_end*.\",\n   \"bilder\": [\n    \"karten/howitzer.png\"\n   ],\n   \"app_werte_roh\": [\n    36,\n    3,\n    1,\n    0,\n    5,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 37,\n   \"schluessel\": \"IRON_PLATE\",\n   \"name_de\": \"Eisenplatte\",\n   \"name_app_intern\": \"Iron Plate\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie FEHLSCHUSS! [*g_missed*].\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*FEHLSCHUSS!*c_end* [*g_missed*].\",\n   \"bilder\": [\n    \"karten/iron_plate.png\"\n   ],\n   \"app_werte_roh\": [\n    37,\n    3,\n    4,\n    0,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 38,\n   \"schluessel\": \"BIBLE\",\n   \"name_de\": \"Bibel\",\n   \"name_app_intern\": \"Bible\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie FEHLSCHUSS! [*g_missed*], aber ermöglicht das Ziehen einer Extrakarte [*g_draw*].\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*FEHLSCHUSS!*c_end* [*g_missed*], aber ermöglicht das Ziehen einer Extrakarte [*g_draw*].\",\n   \"bilder\": [\n    \"karten/bible.png\"\n   ],\n   \"app_werte_roh\": [\n    38,\n    3,\n    4,\n    0,\n    1,\n    2,\n    1\n   ]\n  },\n  {\n   \"id\": 39,\n   \"schluessel\": \"TEN_GALLON_HAT\",\n   \"name_de\": \"Stetson\",\n   \"name_app_intern\": \"Ten Gallon Hat\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie FEHLSCHUSS! [*g_missed*].\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*FEHLSCHUSS!*c_end* [*g_missed*].\",\n   \"bilder\": [\n    \"karten/ten_gallon_hat.png\"\n   ],\n   \"app_werte_roh\": [\n    39,\n    3,\n    4,\n    0,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 40,\n   \"schluessel\": \"SOMBRERO\",\n   \"name_de\": \"Sombrero\",\n   \"name_app_intern\": \"Sombrero\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie FEHLSCHUSS! [*g_missed*].\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*FEHLSCHUSS!*c_end* [*g_missed*].\",\n   \"bilder\": [\n    \"karten/sombrero.png\"\n   ],\n   \"app_werte_roh\": [\n    40,\n    3,\n    4,\n    0,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 41,\n   \"schluessel\": \"PONY_EXPRESS\",\n   \"name_de\": \"Pony Express\",\n   \"name_app_intern\": \"Pony Express\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Ziehe drei Karten [*g_draw3*] vom Nachziehstapel.\",\n   \"beschreibung_de_roh\": \"Ziehe drei Karten [*g_draw3*] vom Nachziehstapel.\",\n   \"bilder\": [\n    \"karten/pony_express.png\"\n   ],\n   \"app_werte_roh\": [\n    41,\n    3,\n    6,\n    0,\n    1,\n    3,\n    0\n   ]\n  },\n  {\n   \"id\": 42,\n   \"schluessel\": \"CANTEEN\",\n   \"name_de\": \"Kantine\",\n   \"name_app_intern\": \"Canteen\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Einen Lebenspunkt zurückerhalten. Karte kann nicht \\\"im Notfall\\\" eingesetzt werden, sie ist kein BIER.\",\n   \"beschreibung_de_roh\": \"Einen Lebenspunkt zurückerhalten. Karte kann nicht \\\"im Notfall\\\" eingesetzt werden, sie ist kein *c_brown*BIER*c_end*.\",\n   \"bilder\": [\n    \"karten/canteen.png\"\n   ],\n   \"app_werte_roh\": [\n    42,\n    3,\n    2,\n    0,\n    1,\n    2,\n    0\n   ]\n  },\n  {\n   \"id\": 43,\n   \"schluessel\": \"CAN_CAN\",\n   \"name_de\": \"Can Can\",\n   \"name_app_intern\": \"Can Can\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Gleiche Wirkung wie CAT BALOU. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"beschreibung_de_roh\": \"Gleiche Wirkung wie *c_brown*CAT BALOU*c_end*. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"bilder\": [\n    \"karten/can_can.png\"\n   ],\n   \"app_werte_roh\": [\n    43,\n    3,\n    8,\n    0,\n    0,\n    1,\n    0\n   ]\n  },\n  {\n   \"id\": 44,\n   \"schluessel\": \"CONESTOGA\",\n   \"name_de\": \"Conestoga\",\n   \"name_app_intern\": \"Conestoga\",\n   \"farbe\": \"gruen\",\n   \"beschreibung_de\": \"Einem anderen Spieler [*g_any*] eine Karte \\\"wegnehmen\\\" [*g_draw*]. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"beschreibung_de_roh\": \"Einem anderen Spieler [*g_any*] eine Karte \\\"wegnehmen\\\" [*g_draw*]. Im \\\"normalen\\\" Modus kannst du diese Karte auch auf dich selbst spielen, indem du sie in die Tischmitte ausspielst.\",\n   \"bilder\": [\n    \"karten/conestoga.png\"\n   ],\n   \"app_werte_roh\": [\n    44,\n    3,\n    7,\n    0,\n    0,\n    1,\n    0\n   ]\n  }\n ],\n \"deck_teile\": [\n  {\n   \"teil\": \"grundspiel\",\n   \"titel\": \"Grundspiel\",\n   \"karten\": [\n    {\n     \"id\": 1,\n     \"name_de\": \"BANG!\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 25,\n     \"symbole\": {\n      \"tipi\": 13,\n      \"dynamit\": 0,\n      \"glueck\": 3,\n      \"ohne\": 9\n     }\n    },\n    {\n     \"id\": 2,\n     \"name_de\": \"FEHLSCHUSS!\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 12,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 7,\n      \"glueck\": 0,\n      \"ohne\": 5\n     }\n    },\n    {\n     \"id\": 3,\n     \"name_de\": \"BIER\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 6,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 6,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 6,\n     \"name_de\": \"Duell\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 3,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 2\n     }\n    },\n    {\n     \"id\": 7,\n     \"name_de\": \"Indianer\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 2,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 9,\n     \"name_de\": \"Postkutsche\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 2,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 10,\n     \"name_de\": \"Wells Fargo\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 11,\n     \"name_de\": \"Gatling\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 12,\n     \"name_de\": \"Saloon\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 20,\n     \"name_de\": \"Gefängnis\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 3,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 2\n     }\n    },\n    {\n     \"id\": 21,\n     \"name_de\": \"Fass\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 2\n     }\n    },\n    {\n     \"id\": 22,\n     \"name_de\": \"Mustang\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 2,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 23,\n     \"name_de\": \"Fernrohr\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 24,\n     \"name_de\": \"Remington\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 25,\n     \"name_de\": \"Rev. Carabine\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 26,\n     \"name_de\": \"Dynamit\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 27,\n     \"name_de\": \"Schofield\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 3,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 3\n     }\n    },\n    {\n     \"id\": 28,\n     \"name_de\": \"Volcanic\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 2\n     }\n    },\n    {\n     \"id\": 29,\n     \"name_de\": \"Winchester\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 1,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 4,\n     \"name_de\": \"Panik!\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 4,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 3,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 5,\n     \"name_de\": \"Cat Balou\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 4,\n     \"symbole\": {\n      \"tipi\": 3,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 8,\n     \"name_de\": \"General Store\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 2\n     }\n    }\n   ],\n   \"summe\": 80\n  },\n  {\n   \"teil\": \"dodge_city_a\",\n   \"titel\": \"Dodge City (braune/blaue Karten)\",\n   \"karten\": [\n    {\n     \"id\": 15,\n     \"name_de\": \"Whisky\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 14,\n     \"name_de\": \"Faustschlag\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 18,\n     \"name_de\": \"Springfield\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 16,\n     \"name_de\": \"Tequila\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 19,\n     \"name_de\": \"Ragtime\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 17,\n     \"name_de\": \"Schlägerei\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 13,\n     \"name_de\": \"Ausweichen\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 1,\n     \"name_de\": \"BANG!\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 4,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 1,\n      \"glueck\": 0,\n      \"ohne\": 3\n     }\n    },\n    {\n     \"id\": 2,\n     \"name_de\": \"FEHLSCHUSS!\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 3,\n     \"name_de\": \"BIER\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 1,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 7,\n     \"name_de\": \"Indianer\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 4,\n     \"name_de\": \"Panik!\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 5,\n     \"name_de\": \"Cat Balou\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 8,\n     \"name_de\": \"General Store\",\n     \"farbe\": \"braun\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 26,\n     \"name_de\": \"Dynamit\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 21,\n     \"name_de\": \"Fass\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 22,\n     \"name_de\": \"Mustang\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 31,\n     \"name_de\": \"Fernglas\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 30,\n     \"name_de\": \"Versteck\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 25,\n     \"name_de\": \"Rev. Carabine\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 1,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 24,\n     \"name_de\": \"Remington\",\n     \"farbe\": \"blau\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    }\n   ],\n   \"summe\": 26\n  },\n  {\n   \"teil\": \"dodge_city_b\",\n   \"titel\": \"Dodge City (gruene Karten)\",\n   \"karten\": [\n    {\n     \"id\": 32,\n     \"name_de\": \"Messer\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 33,\n     \"name_de\": \"Derringer\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 1,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 34,\n     \"name_de\": \"Pepperbox\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 35,\n     \"name_de\": \"Jagdgewehr\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 36,\n     \"name_de\": \"Haubitze\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 1,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 37,\n     \"name_de\": \"Eisenplatte\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 2,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 38,\n     \"name_de\": \"Bibel\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 39,\n     \"name_de\": \"Stetson\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 40,\n     \"name_de\": \"Sombrero\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 41,\n     \"name_de\": \"Pony Express\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     },\n     \"symbole_tabelle_roh\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 1\n     }\n    },\n    {\n     \"id\": 42,\n     \"name_de\": \"Kantine\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 1,\n      \"ohne\": 0\n     }\n    },\n    {\n     \"id\": 43,\n     \"name_de\": \"Can Can\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 0,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 1\n     }\n    },\n    {\n     \"id\": 44,\n     \"name_de\": \"Conestoga\",\n     \"farbe\": \"gruen\",\n     \"anzahl\": 1,\n     \"symbole\": {\n      \"tipi\": 1,\n      \"dynamit\": 0,\n      \"glueck\": 0,\n      \"ohne\": 0\n     }\n    }\n   ],\n   \"summe\": 14\n  }\n ],\n \"charaktere\": [\n  {\n   \"id\": 0,\n   \"schluessel\": \"BART_CASSIDY\",\n   \"name_de\": \"Bart Cassidy\",\n   \"name_app_intern\": \"Bart Cassidy\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Für jeden Lebenspunkt, den er verliert, zieht er eine Karte vom Nachziehstapel.\",\n   \"bild\": \"charaktere/BartCassidy.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_BartCassidy.png\"\n  },\n  {\n   \"id\": 1,\n   \"schluessel\": \"BLACK_JACK\",\n   \"name_de\": \"Black Jack\",\n   \"name_app_intern\": \"Black Jack\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Er zeigt allen die zweite Karte, die er nimmt. Bei Herz oder Caro darf er noch eine Karte nehmen.\",\n   \"bild\": \"charaktere/BlackJack.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_BlackJack.png\"\n  },\n  {\n   \"id\": 2,\n   \"schluessel\": \"CALAMITY_JANET\",\n   \"name_de\": \"Calamity Janet\",\n   \"name_app_intern\": \"Calamity Janet\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Sie kann \\\"BANG!\\\"-Karten (*g_bang*) als \\\"FEHLSCHUSS!\\\"-Karten (*g_missed*) benutzen und umgekehrt.\\nSie darf jedoch weiterhin nur eine \\\"BANG!\\\"-Karte pro Runde spielen.\",\n   \"bild\": \"charaktere/CalamityJanet.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_CalamityJanet.png\"\n  },\n  {\n   \"id\": 3,\n   \"schluessel\": \"EL_GRINGO\",\n   \"name_de\": \"El Gringo\",\n   \"name_app_intern\": \"El Gringo\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Jedes Mal, wenn er von einem Spieler verletzt wird, darf er aus dessen Handkarte 1 Karte nehmen.\",\n   \"bild\": \"charaktere/ElGringo.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_ElGringo.png\"\n  },\n  {\n   \"id\": 4,\n   \"schluessel\": \"JESSE_JONES\",\n   \"name_de\": \"Jesse Jones\",\n   \"name_app_intern\": \"Jesse Jones\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Er darf seine erste Karte aus den Handkarten eines Mitspielers nehmen.\",\n   \"bild\": \"charaktere/JesseJones.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_JesseJones.png\"\n  },\n  {\n   \"id\": 5,\n   \"schluessel\": \"JOURDONNAIS\",\n   \"name_de\": \"Jourdonnais\",\n   \"name_app_intern\": \"Jourdonnais\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Hat von vornherein immer ein FASS im Spiel. Wenn er ein FASS im Spiel hat, kann er zwei Karten ziehen.\",\n   \"bild\": \"charaktere/Jourdonnais.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_Jourdonnais.png\"\n  },\n  {\n   \"id\": 6,\n   \"schluessel\": \"KIT_CARLSON\",\n   \"name_de\": \"Kit Carlson\",\n   \"name_app_intern\": \"Kit Carlson\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"In Phase 1 seines Zuges sieht er sich die obersten 3 Karten des Stapels an, wählt 2 Karten davon aus und legt eine Karte oben auf den Stapel zurück.\",\n   \"bild\": \"charaktere/KitCarlson.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_KitCarlson.png\"\n  },\n  {\n   \"id\": 7,\n   \"schluessel\": \"LUCKY_DUKE\",\n   \"name_de\": \"Luky Duke\",\n   \"name_app_intern\": \"Luky Duke\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Jedes Mal, wenn er \\\"zieht\\\", deckt er die 2 obersten Karten auf und wählt eine aus.\",\n   \"bild\": \"charaktere/LuckyDuke.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_LuckyDuke.png\"\n  },\n  {\n   \"id\": 8,\n   \"schluessel\": \"PAUL_REGRET\",\n   \"name_de\": \"Paul Regret\",\n   \"name_app_intern\": \"Paul Regret\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Seine Mitspieler sehen ihn in einem um 1 vergrößerten Abstand.\\nHat er außerdem eine \\\"Mustang\\\"-Karte vor sich ausliegen, gilt diese normal und vergrößert den Abstand auf insgesamt 2.\",\n   \"bild\": \"charaktere/PaulRegret.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_PaulRegret.png\"\n  },\n  {\n   \"id\": 9,\n   \"schluessel\": \"PEDRO_RAMIREZ\",\n   \"name_de\": \"Pedro Ramirez\",\n   \"name_app_intern\": \"Pedro Ramirez\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Anstatt seine erste Karte vom Nachziehstapel zu nehmen, darf er in Phase 1 die oberste Karte vom Ablagestapel auf die Hand nehmen.\",\n   \"bild\": \"charaktere/PedroRamirez.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_PedroRamirez.png\"\n  },\n  {\n   \"id\": 10,\n   \"schluessel\": \"ROSE_DOOLAN\",\n   \"name_de\": \"Rose Doolan\",\n   \"name_app_intern\": \"Rose Doolan\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Für sie verringert sich der Abstand zu ihren Mitspielern um 1.\\nHat sie ein \\\"Fernrohr\\\" im Spiel, gilt dies normal und verringert den Abstand um insgesamt 2.\",\n   \"bild\": \"charaktere/RoseDoolan.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_RoseDoolan.png\"\n  },\n  {\n   \"id\": 11,\n   \"schluessel\": \"SID_KETCHUM\",\n   \"name_de\": \"Sid Ketchum\",\n   \"name_app_intern\": \"Sid Ketchum\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Er darf 2 Handkarten ablegen, um 1 Lebenspunkt zu erhalten (in seinem Zug oder \\\"in höchster Not\\\").\",\n   \"bild\": \"charaktere/SidKetchum.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_SidKetchum.png\"\n  },\n  {\n   \"id\": 12,\n   \"schluessel\": \"SLAB_THE_KILLER\",\n   \"name_de\": \"Slab the Killer\",\n   \"name_app_intern\": \"Slab The Killer\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Der andere Spieler braucht 2 *g_missed*, um seine BANG!-Karte abzuwehren.\",\n   \"bild\": \"charaktere/SlabtheKiller.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_SlabtheKiller.png\"\n  },\n  {\n   \"id\": 13,\n   \"schluessel\": \"SUZY_LAFAYETTE\",\n   \"name_de\": \"Suzy Lafayette\",\n   \"name_app_intern\": \"Suzy LaFayette\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Wenn sie am Ende einer Aktion keine Handkarten mehr hat, nimmt sie sich 1 Karte.\",\n   \"bild\": \"charaktere/SuzyLafayette.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_SuzyLafayette.png\"\n  },\n  {\n   \"id\": 14,\n   \"schluessel\": \"VULTURE_SAM\",\n   \"name_de\": \"Vulture Sam\",\n   \"name_app_intern\": \"Vulture Sam\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Immer wenn ein Charakter im Spiel ausgeschaltet wird, nimmt Sam dessen Karten auf die eigene Hand.\",\n   \"bild\": \"charaktere/VultureSam.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_VultureSam.png\"\n  },\n  {\n   \"id\": 15,\n   \"schluessel\": \"WILLY_THE_KID\",\n   \"name_de\": \"Willy the Kid\",\n   \"name_app_intern\": \"Willy The Kid\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Er darf in seiner Runde beliebig viele \\\"BANG!\\\"-Karten (*g_bang*) ausspielen.\",\n   \"bild\": \"charaktere/WillytheKid.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_WillytheKid.png\"\n  },\n  {\n   \"id\": 16,\n   \"schluessel\": \"APACHE_KID\",\n   \"name_de\": \"Apache Kid\",\n   \"name_app_intern\": \"Apache Kid\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Karten mit einem *g_tag_tepee*-Symbol, die von anderen ausgespielt werden, haben keine Wirkung auf ihn.\",\n   \"bild\": \"charaktere/ApacheKid.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_ApacheKid.png\"\n  },\n  {\n   \"id\": 17,\n   \"schluessel\": \"BELLE_STAR\",\n   \"name_de\": \"Belle Star\",\n   \"name_app_intern\": \"Belle Star\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"In ihrem Zug haben alle offen ausliegenden Karten der anderen Spieler keine Wirkung.\",\n   \"bild\": \"charaktere/BelleStar.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_BelleStar.png\"\n  },\n  {\n   \"id\": 18,\n   \"schluessel\": \"BILL_NOFACE\",\n   \"name_de\": \"Bill Noface\",\n   \"name_app_intern\": \"Bill Noface\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"In Phase 1 nimmt er eine Karte plus 1 weitere Karte für jede Verletzung (verlorenen Lebenspunkt *g_hp*), die er aktuell erlitten hat.\",\n   \"bild\": \"charaktere/BillNoface.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_BillNoface.png\"\n  },\n  {\n   \"id\": 19,\n   \"schluessel\": \"CHUCK_WENGAM\",\n   \"name_de\": \"Chuck Wengam\",\n   \"name_app_intern\": \"Chuck Wengam\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"In seinem Zug kann er freiwillig 1 Lebenspunkt verlieren, um 2 Karten zu ziehen.\",\n   \"bild\": \"charaktere/ChuckWengam.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_ChuckWengam.png\"\n  },\n  {\n   \"id\": 20,\n   \"schluessel\": \"DOC_HOLYDAY\",\n   \"name_de\": \"Doc Holyday\",\n   \"name_app_intern\": \"Doc Holyday\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"In seinem Zug darf er 2 beliebige Karten abwerfen, um einen *g_bang* zu spielen.\",\n   \"bild\": \"charaktere/DocHolyday.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_DocHolyday.png\"\n  },\n  {\n   \"id\": 21,\n   \"schluessel\": \"ELENA_FUENTE\",\n   \"name_de\": \"Elena Fuente\",\n   \"name_app_intern\": \"Elena Fuente\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Sie darf jede Karte von ihrer Hand als \\\"FEHLSCHUSS!\\\"-Karte (*g_missed*) ausspielen.\",\n   \"bild\": \"charaktere/ElenaFuente.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_ElenaFuente.png\"\n  },\n  {\n   \"id\": 22,\n   \"schluessel\": \"GREG_DIGGER\",\n   \"name_de\": \"Greg Digger\",\n   \"name_app_intern\": \"Greg Digger\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Immer wenn ein Charakter im Spiel ausgeschaltet wird, erhält Greg 2 Lebenspunkt zurück.\",\n   \"bild\": \"charaktere/GregDigger.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_GregDigger.png\"\n  },\n  {\n   \"id\": 23,\n   \"schluessel\": \"HERB_HUNTER\",\n   \"name_de\": \"Herb Hunter\",\n   \"name_app_intern\": \"Herb Hunter\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Immer wenn ein Charakter im Spiel ausgeschaltet wird, zieht er 2 Extrakarten.\",\n   \"bild\": \"charaktere/HerbHunter.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_HerbHunter.png\"\n  },\n  {\n   \"id\": 24,\n   \"schluessel\": \"JOSE_DELGADO\",\n   \"name_de\": \"Josè Delgado\",\n   \"name_app_intern\": \"Josè Delgado\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Bis zu 2 Mal darf er in seinem Zug eine Karte mit blauem Rand abwerfen, um 2 neue Karten zu nehmen.\",\n   \"bild\": \"charaktere/JoseDelgado.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_JoseDelgado.png\"\n  },\n  {\n   \"id\": 25,\n   \"schluessel\": \"MOLLY_STARK\",\n   \"name_de\": \"Molly Stark\",\n   \"name_app_intern\": \"Molly Stark\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Für jede Karte, die sie außerhalb ihres Zuges spielt, zieht sie 1 Karte, nachdem deren Aktion beendet ist.\",\n   \"bild\": \"charaktere/MollyStark.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_MollyStark.png\"\n  },\n  {\n   \"id\": 26,\n   \"schluessel\": \"PAT_BRENNAN\",\n   \"name_de\": \"Pat Brennan\",\n   \"name_app_intern\": \"Pat Brennan\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Er darf eine Karte nehmen, die offen vor einem anderen Spieler liegt.\",\n   \"bild\": \"charaktere/PatBrennan.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_PatBrennan.png\"\n  },\n  {\n   \"id\": 27,\n   \"schluessel\": \"PIXIE_PETE\",\n   \"name_de\": \"Pixie Pete\",\n   \"name_app_intern\": \"Pixie Pete\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"In Phase 1 erhält er 3 Karten statt der üblichen 2.\",\n   \"bild\": \"charaktere/PixiePete.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_PixiePete.png\"\n  },\n  {\n   \"id\": 28,\n   \"schluessel\": \"SEAN_MALLORY\",\n   \"name_de\": \"Sean Mallory\",\n   \"name_app_intern\": \"Sean Mallory\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Am Ende seiner Runde kann er bis zu 10 Karten auf der Hand halten (statt der Anzahl von Lebenspunkten *g_hp*).\",\n   \"bild\": \"charaktere/SeanMallory.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_SeanMallory.png\"\n  },\n  {\n   \"id\": 29,\n   \"schluessel\": \"TEQUILA_JOE\",\n   \"name_de\": \"Tequila Joe\",\n   \"name_app_intern\": \"Tequila Joe\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Für jede \\\"Bier\\\"-Karte, die er ausspielt, erhält er 2 Lebenspunkte zurück statt 1.\\nVon ähnlichen Karten wie dem \\\"Saloon\\\" erhält er nur 1 Lebenspunkt zurück.\",\n   \"bild\": \"charaktere/TequilaJoe.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_TequilaJoe.png\"\n  },\n  {\n   \"id\": 30,\n   \"schluessel\": \"VERA_CUSTER\",\n   \"name_de\": \"Vera Custer\",\n   \"name_app_intern\": \"Vera Custer\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Eine Runde lang erhält sie die Fähigkeit eines anderen Charakters ihrer Wahl, der sich im Spiel befindet.\",\n   \"bild\": \"charaktere/VeraCuster.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_VeraCuster.png\"\n  },\n  {\n   \"id\": 31,\n   \"schluessel\": \"CLAUS_THE_SAINT\",\n   \"name_de\": \"Claus the Saint\",\n   \"name_app_intern\": \"Claus The Saint\",\n   \"leben\": 3,\n   \"beschreibung_de\": \"Er zieht eine Karte mehr als die Anzahl der Spieler, behält 2 und gibt 1 Karte an jeden anderen Spieler weiter.\",\n   \"bild\": \"charaktere/ClausTheSaint.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_ClausTheSaint.png\"\n  },\n  {\n   \"id\": 32,\n   \"schluessel\": \"JOHNNY_KISCH\",\n   \"name_de\": \"Johnny Kisch\",\n   \"name_app_intern\": \"Johnny Kisch\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Jedes Mal, wenn er eine Karte ausspielt, werden alle anderen Karten mit derselben Bezeichnung abgeworfen.\",\n   \"bild\": \"charaktere/JohnnyKisch.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_JohnnyKisch.png\"\n  },\n  {\n   \"id\": 33,\n   \"schluessel\": \"UNCLE_WILL\",\n   \"name_de\": \"Uncle Will\",\n   \"name_app_intern\": \"Uncle Will\",\n   \"leben\": 4,\n   \"beschreibung_de\": \"Einmal in seinem Zug kann er eine beliebige Karte als GENERAL STORE ausspielen.\",\n   \"bild\": \"charaktere/UncleWill.png\",\n   \"bild_klein\": \"grafiken/_encyclopedia_personaggio_UncleWill.png\"\n  }\n ]\n}";
  class EventEmitter {
    constructor() { this._ev = {}; }
    on(n, f) { (this._ev[n] = this._ev[n] || []).push(f); return this; }
    addListener(n, f) { return this.on(n, f); }
    once(n, f) { const w = (...a) => { this.off(n, w); f(...a); }; return this.on(n, w); }
    off(n, f) { this._ev[n] = (this._ev[n] || []).filter(x => x !== f); return this; }
    removeListener(n, f) { return this.off(n, f); }
    removeAllListeners(n) { if (n) delete this._ev[n]; else this._ev = {}; return this; }
    emit(n, ...a) { for (const f of (this._ev[n] || []).slice()) f(...a); return true; }
  }
  const shim = {
    events: EventEmitter,
    fs: { readFileSync(p) { if (/karten\.json$/.test(String(p))) return KARTEN; throw new Error('Datei nicht vorhanden: ' + p); } },
    path: { join: (...a) => a.join('/') },
  };
  if (!window.setImmediate) window.setImmediate = (f) => setTimeout(f, 0);
  const defs = {}, cache = {};
  function def(n, f) { defs[n] = f; }
  function req(name) {
    if (shim[name]) return shim[name];
    const n = name.replace(/^\.\//, '');
    if (cache[n]) return cache[n].exports;
    if (!defs[n]) throw new Error('Modul fehlt: ' + name);
    const m = { exports: {} }; cache[n] = m;
    defs[n](m, m.exports, req, '.');
    return m.exports;
  }
def("engine", function (module, exports, require, __dirname) {
'use strict';
// BANG! Regel-Engine. Regeln nach den Texten und dem Code der iOS-App 2.1.6.
const EventEmitter = require('events');
const fs = require('fs');
const path = require('path');

const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'assets', 'daten', 'karten.json'), 'utf8'));
const TYPES = {};          // id -> Kartentyp
const KEY = {};            // Schlüssel -> id
for (const t of DATA.kartentypen) { TYPES[t.id] = t; KEY[t.schluessel] = t.id; }
const CHARS = {};          // Schlüssel -> Charakter
for (const c of DATA.charaktere) CHARS[c.schluessel] = c;

const ROLE_NAMES = { sheriff: 'Sheriff', deputy: 'Hilfssheriff', outlaw: 'Gesetzloser', renegade: 'Kopfgeldjäger' };
// Rollenverteilung aus der App (Funktion 0x307CC): 3 Spieler Sonderregel, sonst schrittweise
function rolesFor(n) {
  if (n === 3) return ['deputy', 'renegade', 'outlaw'];
  const r = ['sheriff', 'renegade', 'outlaw', 'outlaw'];
  if (n >= 5) r.push('deputy');
  if (n >= 6) r.push('outlaw');
  if (n >= 7) r.push('deputy');
  if (n >= 8) r.push('renegade');
  return r;
}

const WEAPON_RANGE = { VOLCANIC: 1, SCHOFIELD: 2, REMINGTON: 3, REV_CARABINE: 4, WINCHESTER: 5 };
const MISSED_HAND = ['MISSED', 'DODGE'];
const MISSED_GREEN = ['IRON_PLATE', 'TEN_GALLON_HAT', 'SOMBRERO', 'BIBLE'];
const ACTIVE_GREEN = ['KNIFE', 'DERRINGER', 'PEPPERBOX', 'BUFFALO_RIFLE', 'HOWITZER', 'PONY_EXPRESS', 'CANTEEN', 'CAN_CAN', 'CONESTOGA'];
const EXTRA_DISCARD = ['WHISKY', 'TEQUILA', 'BRAWL', 'SPRINGFIELD', 'RAG_TIME'];
const SYMBOL_NAMES = { glueck: 'Glück', dynamit: 'Dynamit', tipi: 'Tipi' };

// Spieler mit dem Namen „Du“: Verlaufstexte in die zweite Person setzen („Du ziehst“, „auf dich“).
const DU_VERB = { zieht: 'ziehst', spielt: 'spielst', erhält: 'erhältst', wirft: 'wirfst', ist: 'bist', entkommt: 'entkommst', bleibt: 'bleibst', nutzt: 'nutzt', übernimmt: 'übernimmst', deckt: 'deckst', nimmt: 'nimmst', sieht: 'siehst', verteilt: 'verteilst', zeigt: 'zeigst', darf: 'darfst', steckt: 'steckst', legt: 'legst', gibt: 'gibst', trinkt: 'trinkst', benutzt: 'benutzt', fordert: 'forderst', muss: 'musst', verliert: 'verlierst', hat: 'hast', entkam: 'entkamst' };
const DU_OBJ = { auf: 'dich', gegen: 'dich', für: 'dich', von: 'dir', bei: 'dir', zu: 'dir', fordert: 'dich', steckt: 'dich', schützt: 'dich' };
function duText(t) {
  if (!/\bDu\b/.test(t)) return t;
  t = t.replace(/(^|[.!?] )Du (\(.*?\) )?([a-zäöü]+)/g, (m, a, k, v) => {
    return DU_VERB[v] ? `${a}Du ${k || ''}${DU_VERB[v]}` : m;
  });
  t = t.replace(/\b(auf|gegen|für|von|bei|zu|fordert|forderst|steckt|steckst|schützt) Du\b/g, (m, w) => `${w} ${DU_OBJ[w.replace('forderst', 'fordert').replace('steckst', 'steckt')]}`);
  if (/(^|[.!?] )Du /.test(t)) t = t.replace(/ und zieht\b/g, ' und ziehst').replace(/ und erhält\b/g, ' und erhältst').replace(/ und behält\b/g, ' und behältst').replace(/ und gewinnt\b/g, ' und gewinnst').replace(/ und verliert\b/g, ' und verlierst').replace(/\bsein(e|en)? (?=Fähigkeit|Ziel|zweite|Karte)/g, (m, e) => `dein${e || ''} `);
  return t;
}

class GameOver extends Error {}
// Karten, die gezielt einen Gegner treffen (Turnier: „Schießkarten“)
const SHOOT_CARDS = ['BANG', 'PUNCH', 'SPRINGFIELD', 'KNIFE', 'DERRINGER', 'PEPPERBOX', 'BUFFALO_RIFLE'];

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function k(c) { return TYPES[c.t].schluessel; }
function cname(c) { return TYPES[c.t].name_de; }

function buildDeck(dodgeCity) {
  const cards = [];
  let id = 0;
  for (const part of DATA.deck_teile) {
    if (part.teil !== 'grundspiel' && !dodgeCity) { id += part.summe; continue; }
    for (const row of part.karten) {
      const ctr = [0, row.symbole.tipi, row.symbole.dynamit, row.symbole.glueck];
      for (let n = 0; n < row.anzahl; n++) {
        let s = null;
        for (let j = 1; j < 4; j++) if (ctr[j] > 0) { ctr[j]--; s = [null, 'tipi', 'dynamit', 'glueck'][j]; break; }
        cards.push({ id: id++, t: row.id, s });
      }
    }
  }
  return shuffle(cards);
}

const BASE_CHARS = ['BART_CASSIDY', 'BLACK_JACK', 'CALAMITY_JANET', 'EL_GRINGO', 'JESSE_JONES', 'JOURDONNAIS', 'KIT_CARLSON',
  'LUCKY_DUKE', 'PAUL_REGRET', 'PEDRO_RAMIREZ', 'ROSE_DOOLAN', 'SID_KETCHUM', 'SLAB_THE_KILLER', 'SUZY_LAFAYETTE',
  'VULTURE_SAM', 'WILLY_THE_KID'];

class Game extends EventEmitter {
  constructor(opts) {
    super();
    this.easy = !!opts.easy;
    this.dodgeCity = !!opts.dodgeCity;
    this.baseDelay = opts.aiDelay == null ? 1100 : opts.aiDelay;
    this.aiDelay = this.baseDelay;
    this.confirmAI = !!opts.confirmAI;     // nach jeder Computer-Karte bestätigen lassen
    this.ack = null; this.ackSeq = 0;
    this.ackKeys = () => [];               // vom Server gesetzt: wer bestätigen muss
    this.allChars = !!opts.allChars;
    this.notices = !!opts.notices;         // Einzelspieler-Webseite: Mensch muss Angriffe ohne Abwehrmöglichkeit mit OK bestätigen
    this.hard = !!opts.hard;               // Schwer-Modus: Computer zählen Karten mit und stimmen sich besser ab
    this.manualDraw = !!opts.manualDraw;   // Mensch zieht seine Karten selbst (Klick auf den Ziehstapel)
    this.onSave = null;                    // Rückruf(Spielstand) zu Beginn jedes Zugs und nach jeder eigenen Karte (Autosave)
    this.startIdx = 0;
    this.deck = buildDeck(this.dodgeCity);
    this.discard = [];
    this.log = [];
    this.fxList = [];
    this.fxSeq = 0;
    this.reqSeq = 0;
    this.pending = null;
    this.turnIdx = -1;
    this.round = 0;
    this.over = null;
    this.hostility = {};
    this.rec = { turnNo: 0, plays: [], elim: [], stats: {}, events: [] };   // Protokoll für „Letzte Züge“, Auswertung, Turnier
    this.paused = false; this.turbo = false; this.skipping = false;
    this.readers = new Map();   // wer gerade etwas liest: Gerät -> { i: Spieler oder null, until }
    this.scenario = opts.scenario || null;
    if (opts.restore) { this.applySnapshot(opts.restore); return; }
    const sc = this.scenario;
    const seats = (sc || opts.noShuffle) ? opts.seats.slice() : shuffle(opts.seats.slice());
    const roles = sc ? sc.roles.slice() : shuffle(rolesFor(seats.length));
    const allowed = this.dodgeCity || this.allChars ? Object.keys(CHARS) : BASE_CHARS.slice();
    const chosen = new Set(seats.map(s => s.char).filter(c => c && CHARS[c] && allowed.includes(c)));
    const pool = shuffle(allowed.filter(c => !chosen.has(c)));
    const used = new Set();
    this.players = seats.map((s, i) => {
      let key = s.char && CHARS[s.char] && allowed.includes(s.char) && !used.has(s.char) ? s.char : null;
      while (!key) { const c = pool.shift(); if (!used.has(c)) key = c; }
      used.add(key);
      const ch = CHARS[key];
      const role = roles[i];
      const maxLife = ch.leben + (role === 'sheriff' ? 1 : 0);
      return {
        i, name: s.name, ai: !!s.ai, token: s.token || null, role, char: ch.schluessel,
        maxLife, life: maxLife, hand: [], table: [], alive: true, revealed: role === 'sheriff' || seats.length === 3,
        bangs: 0, flags: {}, vera: null, target: null,
      };
    });
    if (this.players.length === 3) {
      const by = r => this.players.find(p => p.role === r);
      by('deputy').target = by('renegade').i;
      by('renegade').target = by('outlaw').i;
      by('outlaw').target = by('deputy').i;
    }
    for (const p of this.players) this.hostility[p.i] = {};
    if (sc) this.applyScenario(sc);
    else for (const p of this.players) this.draw(p, p.life);   // Startkarten = Lebenspunkte
  }

  // ---------- Übungsspiel: feste Rollen, Charaktere, Handkarten und Kartenstapel ----------
  applyScenario(sc) {
    let id = 2000;
    const mk = key => ({ id: id++, t: KEY[key], s: null });
    this.players.forEach((p, i) => {
      p.hand = ((sc.hands && sc.hands[i]) || []).map(mk);
      p.table = ((sc.tables && sc.tables[i]) || []).map(mk);
      if (sc.life && sc.life[i]) p.life = Math.min(sc.life[i], p.maxLife);
    });
    // Feste Stapel: Zugkarten, Zusatzkarten (Postkutsche usw.) und General Store gehören dem Übungsspiel,
    // damit die eigenen Karten in jedem Durchgang gleich kommen – egal, was die Gegner tun.
    this.mine = (sc.turns || []).flat().map(mk);
    this.bonus = (sc.bonus || []).map(mk);
    this.store = (sc.store || []).map(mk);
    this.after = 0; this.mineMk = mk; this.myTurns = 0; this.barrelNo = 0; this.dynNo = 0;
    const filler = []; let fid = 1000;
    for (let n = 0; n < 300; n++) filler.push({ id: 3000 + fid++, t: KEY[sc.filler[n % sc.filler.length]], s: null });
    this.deck = filler;
  }
  // Zufall nur außerhalb der Übungsspiele
  rnd(n) { return this.scenario ? 0 : Math.floor(Math.random() * n); }
  ownCard(p, queue) {
    if (!this.scenario || p.i !== 0 || !queue) return null;
    if (queue.length) return queue.shift();
    if (queue === this.mine) return this.mineMk(this.after++ % 2 ? 'BEER' : 'BANG');   // nach dem Plan: immer abwechselnd BANG! und Bier
    return null;
  }

  // ---------- Spielstand (Autosave) und Neustart ----------
  // mid = mitten im Zug (Karten sind schon gezogen): Beim Fortsetzen geht es mit dem Ausspielen weiter
  snapshot(mid) {
    return JSON.parse(JSON.stringify({
      v: 1, mid: !!mid, dodgeCity: this.dodgeCity, easy: this.easy, allChars: this.allChars, deck: this.deck, discard: this.discard,
      players: this.players, turnIdx: this.turnIdx, round: this.round, hostility: this.hostility, log: this.log.slice(-30),
      startIdx: this.startIdx, fxSeq: this.fxSeq, rec: this.rec,
    }));
  }
  applySnapshot(sn) {
    this.deck = sn.deck; this.discard = sn.discard; this.players = sn.players; this.turnIdx = sn.turnIdx; this.round = sn.round;
    this.hostility = sn.hostility; this.log = sn.log || []; this.startIdx = sn.startIdx || 0; this.fxSeq = sn.fxSeq || 0;
    this.dodgeCity = !!sn.dodgeCity; this.easy = !!sn.easy; this.allChars = !!sn.allChars;
    for (const p of this.players) p.flags = sn.mid ? p.flags || {} : {};
    this.midTurn = !!sn.mid;
    if (sn.rec) this.rec = sn.rec;
  }
  // Optionen für „Neustart“: gleiche Spieler und Charaktere, Rollen werden neu gemischt
  restartOpts() {
    return {
      seats: this.players.map(p => ({ name: p.name, ai: p.ai, token: p.token, char: p.char })), noShuffle: true, allChars: true,
      dodgeCity: this.dodgeCity, easy: this.easy, confirmAI: this.confirmAI, notices: this.notices, hard: this.hard, manualDraw: this.manualDraw,
      aiDelay: this.baseDelay,
    };
  }

  // ---------- Protokoll ----------
  stat(i) { return this.rec.stats[i] || (this.rec.stats[i] = { cards: 0, shoot: 0, missed: 0, beer: 0, lost: 0 }); }
  // Vollständiges Protokoll: alles, was am Tisch sichtbar passiert (Karten und Meldungen), in der Reihenfolge
  ev(o) {
    if (!this.rec || !this.rec.turnNo) return;
    const list = this.rec.events || (this.rec.events = []);
    list.push(Object.assign({ n: this.rec.turnNo, turn: this.turnIdx }, o));
    if (list.length > 3000) list.shift();
  }
  owned(c, p, table) { if (c) (this._own || (this._own = {}))[c.id] = { i: p.i, table: !!table }; return c; }
  // Alles fürs Fenster „Letzte Züge“ und „Protokoll kopieren“; Rollen nur, soweit aufgedeckt
  protocol() {
    const card = (c) => ({ id: c.id, t: c.t, s: c.s });
    return {
      players: this.players.map(p => ({ i: p.i, name: p.name, ai: p.ai, char: p.char, life: p.life, maxLife: p.maxLife, alive: p.alive, role: p.revealed || this.over ? p.role : null, table: p.table.map(card), cards: p.hand.length })),
      events: this.rec.events || [], over: this.over, review: this.over ? this.review() : null, turnNo: this.rec.turnNo,
      easy: this.easy, dodgeCity: this.dodgeCity,
    };
  }
  played(p, c, to, info) {
    const list = this.rec.events || [];
    for (let j = list.length - 1; j >= 0 && j >= list.length - 10; j--) if (list[j].d && list[j].c.id === c.id) { list.splice(j, 1); break; }
    this.ev({ c: { id: c.id, t: c.t, s: c.s }, who: p.i, to: to && to !== p ? to.i : null });
    const st = this.stat(p.i); st.cards++;
    if (info && info.shoot) st.shoot++;
    if (info && info.missed) st.missed++;
    if (k(c) === 'BEER') st.beer++;
    this.rec.plays.push({ n: this.rec.turnNo, who: p.i, card: { id: c.id, t: c.t, s: c.s }, to: to && to !== p ? to.i : null });
    if (this.rec.plays.length > 120) this.rec.plays.shift();
  }
  // Auswertung je Spieler (nach Spielende vollständig)
  review() {
    const first = this.rec.elim.length ? this.rec.elim[0].p : null;
    return this.players.map(p => {
      const out = this.rec.elim.find(e => e.p === p.i);
      return Object.assign({ i: p.i, name: p.name, ai: p.ai, role: p.role, char: p.char, alive: p.alive, won: !!(this.over && this.over.winners.includes(p.i)),
        killedBy: out && out.killer != null ? out.killer : null, out: !!out, first: first === p.i,
        kills: this.rec.elim.filter(e => e.killer === p.i).map(e => ({ p: e.p, n: e.n })) }, this.stat(p.i));
    });
  }

  // ---------- Grundfunktionen ----------
  get alive() { return this.players.filter(p => p.alive); }
  get turnPlayer() { return this.players[this.turnIdx]; }
  changed() { this.emit('change'); }
  say(text) { text = duText(text); this.ev({ x: text }); this.log.push(text); if (this.log.length > 60) this.log.shift(); this.changed(); }
  fx(o) { if (o.text) o.text = duText(o.text); o.seq = ++this.fxSeq; this.fxList.push(o); if (this.fxList.length > 30) this.fxList.shift(); if (o.text) this.say(o.text); else this.changed(); }
  pname(p) { return p.name; }

  ability(p, key) {
    if (this.easy || !p.alive) return false;
    if (p.char === 'VERA_CUSTER' && p.vera) return p.vera === key || key === 'VERA_CUSTER';
    return p.char === key;
  }
  belleActive() { const t = this.turnPlayer; return t && t.alive && this.ability(t, 'BELLE_STAR'); }
  tableWorks(owner) { return !(this.belleActive() && owner !== this.turnPlayer); }
  hasCard(p, key) { return p.table.some(c => k(c) === key); }
  weapon(p) { return p.table.find(c => WEAPON_RANGE[k(c)]); }
  range(p) { const w = this.weapon(p); return w ? WEAPON_RANGE[k(w)] : 1; }

  distance(a, b) {
    if (a === b) return 0;
    const al = this.alive;
    const ia = al.indexOf(a), ib = al.indexOf(b);
    const n = al.length;
    const d1 = (ib - ia + n) % n, d2 = (ia - ib + n) % n;
    let d = Math.min(d1, d2);
    if (this.tableWorks(b)) {
      if (this.hasCard(b, 'MUSTANG')) d++;
      if (this.hasCard(b, 'HIDEOUT')) d++;
    }
    if (this.ability(b, 'PAUL_REGRET')) d++;
    if (this.tableWorks(a)) {
      if (this.hasCard(a, 'SCOPE')) d--;
      if (this.hasCard(a, 'BINOCULAR')) d--;
    }
    if (this.ability(a, 'ROSE_DOOLAN')) d--;
    return Math.max(1, d);
  }
  inRange(a, b) { return a !== b && b.alive && this.distance(a, b) <= this.range(a); }
  others(p) { return this.alive.filter(q => q !== p); }
  orderFrom(p) {   // lebende Spieler ab p im Uhrzeigersinn
    const res = [];
    for (let j = 0; j < this.players.length; j++) {
      const q = this.players[(p.i + j) % this.players.length];
      if (q.alive) res.push(q);
    }
    return res;
  }

  drawCard() {
    if (!this.deck.length) {
      if (this.discard.length <= 1) return null;
      const top = this.discard.pop();
      this.deck = shuffle(this.discard);
      this.discard = [top];
      this.fx({ sound: 'card_mescola', text: 'Der Ablagestapel wird neu gemischt.' });
    }
    const c = this.deck.pop() || null;
    if (c && this._own) delete this._own[c.id];
    return c;
  }
  draw(p, n) {
    let got = 0;
    for (let j = 0; j < n; j++) { const c = this.ownCard(p, this.bonus) || this.drawCard(); if (!c) break; p.hand.push(c); got++; }
    return got;
  }
  toDiscard(c) {
    if (!c) return;
    delete c.fresh; this.discard.push(c);
    const own = this._own && this._own[c.id];
    if (!own) return;
    delete this._own[c.id];
    // eine gerade ausgespielte Handkarte steht schon im Protokoll
    if (!own.table && (this.rec.events || []).slice(-10).some(e => e.c && !e.d && e.c.id === c.id)) return;
    this.ev({ c: { id: c.id, t: c.t, s: c.s }, who: own.i, d: 1 });
  }
  takeFromHand(p, id) { const j = p.hand.findIndex(c => c.id === id); return j < 0 ? null : this.owned(p.hand.splice(j, 1)[0], p); }
  takeFromTable(p, id) { const j = p.table.findIndex(c => c.id === id); return j < 0 ? null : this.owned(p.table.splice(j, 1)[0], p, true); }
  findCard(p, id) { return p.hand.find(c => c.id === id) || p.table.find(c => c.id === id); }
  hostile(a, b) { if (a && b && a !== b) this.hostility[a.i][b.i] = (this.hostility[a.i][b.i] || 0) + 1; }
  heal(p, n) {
    const before = p.life;
    p.life = Math.min(p.maxLife, p.life + n);
    if (p.life > before) this.fx({ sound: 'life_plus', kind: 'heal', to: p.i, text: `${p.name} erhält ${p.life - before} Lebenspunkt${p.life - before > 1 ? 'e' : ''}.` });
  }
  immune(src, tgt, card) {
    return !!(card && card.s === 'tipi' && src && tgt !== src && this.ability(tgt, 'APACHE_KID'));
  }

  // ---------- Anfragen an Spieler ----------
  ask(p, req) {
    return new Promise((resolve) => {
      const id = ++this.reqSeq;
      req.id = id;
      this.pending = { id, p: p.i, req, resolve };
      this.changed();
      if (p.ai) this.scheduleAI(p, id, req);
    });
  }
  scheduleAI(p, id, req) {
    const AI = require('./ai');
    let delay = req.type === 'turn' ? this.aiDelay : Math.round(this.aiDelay * 0.7);
    if (this.turbo) delay = Math.min(delay, 90);
    const run = () => {
      this._aiTimer = null;
      if (!this.pending || this.pending.id !== id) return;
      if (this.paused || this.readers.size) return;   // wird neu geplant, sobald Pause bzw. Lesen endet
      let ans;
      try { ans = AI.decide(this, p, req); } catch (e) { console.error('KI-Fehler', e); ans = null; }
      if (!this.answer(p.i, id, ans)) this.answer(p.i, id, this.fallback(req));
    };
    if (this._aiTimer) clearTimeout(this._aiTimer);
    if (delay > 0) this._aiTimer = setTimeout(run, delay);
    else { this._aiTimer = null; setImmediate(run); }
  }
  replan() { const pd = this.pending; if (pd && this.players[pd.p].ai) this.scheduleAI(this.players[pd.p], pd.id, pd.req); }
  // Liest jemand (Karteninfo, Meldung, Fenster), steht das Spiel. Das Gerät meldet sich alle 2 s, sonst verfällt die Meldung.
  setReading(cid, pi, on) {
    const before = this.readers.size;
    if (on) this.readers.set(String(cid), { i: Number.isInteger(pi) && this.players[pi] ? pi : null, until: Date.now() + 6000 });
    else this.readers.delete(String(cid));
    if (this.readers.size && !this._readTimer) this._readTimer = setInterval(() => this.expireReaders(), 1000);
    if (this.readers.size !== before) this.readersChanged();
  }
  expireReaders() {
    const now = Date.now(), before = this.readers.size;
    for (const [c, r] of this.readers) if (r.until < now) this.readers.delete(c);
    if (this.readers.size !== before) this.readersChanged();
  }
  readersChanged() {
    if (!this.readers.size) { clearInterval(this._readTimer); this._readTimer = null; this.replan(); }
    this.changed();
  }
  heldFor(pi) { for (const r of this.readers.values()) if (r.i !== pi) return true; return false; }   // wer selbst liest, darf weiter handeln
  readingInfo() { return [...this.readers.values()].map(r => r.i); }
  setPaused(v) { v = !!v; if (this.paused === v) return; this.paused = v; if (!v) this.replan(); this.changed(); }
  setTurbo(v) { v = !!v; if (this.turbo === v) return; this.turbo = v; this.replan(); this.changed(); }
  // „Rest überspringen“: nur wenn kein Mensch mehr mitspielt
  canSkip() { return !this.over && !this.players.some(p => !p.ai && p.alive); }
  fastForward() {
    if (!this.canSkip()) return false;
    this.skipping = true; this.paused = false; this.aiDelay = 0; this.turbo = false; this.confirmAI = false;
    this.ackAll(); this.replan(); this.changed();
    return true;
  }
  makeAI(i) {   // PC übernimmt für einen Spieler (z. B. wenn jemand gehen muss)
    const p = this.players[i];
    if (!p || p.ai) return false;
    p.ai = true; p.token = null;
    this.say(`Der PC spielt ab jetzt für ${p.name}.`);
    if (this.pending && this.pending.p === i) this.scheduleAI(p, this.pending.id, this.pending.req);
    return true;
  }
  setSpeed(factor) { if (this.skipping) return; this.aiDelay = Math.round(this.baseDelay * factor); }
  // Wartet, bis alle nötigen Bestätigungen da sind (nur wenn confirmAI an ist)
  waitAck(info) {
    if (!this.confirmAI) return Promise.resolve();
    const need = this.ackKeys();
    if (!need.length) return Promise.resolve();
    return new Promise((resolve) => {
      this.ack = { id: ++this.ackSeq, need: new Set(need), info, resolve };
      this.changed();
    });
  }
  ackFrom(key, id) {
    const a = this.ack;
    if (!a || (id != null && a.id !== id)) return false;
    a.need.delete(key);
    if (!a.need.size) this.ackAll();
    else this.changed();
    return true;
  }
  ackAll() {
    const a = this.ack; if (!a) return false;
    this.ack = null; a.resolve(); this.changed();
    return true;
  }
  fallback(req) {
    if (req.type === 'turn') return { act: 'end' };
    const c = req.counts.slice().sort((a, b) => a - b);
    return { pick: req.options.slice(0, c[0]).map(o => o.id) };
  }
  answer(pi, id, ans) {
    const pd = this.pending;
    if (!pd || pd.id !== id || pd.p !== pi || !ans) return false;
    if (this.paused && !this.players[pi].ai) return false;
    if (!this.players[pi].ai && this.heldFor(pi)) return false;
    const req = pd.req;
    if (req.type === 'choose') {
      if (!Array.isArray(ans.pick)) return false;
      if (req.back && ans.pick.length === 1 && ans.pick[0] === '__back') { this.pending = null; pd.resolve(ans); return true; }
      const ids = new Set(req.options.map(o => o.id));
      const uniq = new Set(ans.pick);
      if (uniq.size !== ans.pick.length || !ans.pick.every(x => ids.has(x))) return false;
      if (!req.counts.includes(ans.pick.length)) return false;
    } else if (req.type === 'turn') {
      if (ans.act !== 'end') {
        const m = req.moves.find(m => m.act === ans.act && (m.act === 'ability' ? (ans.card == null || (m.cards || []).includes(ans.card)) : m.card === ans.card) && m.ability === ans.ability);
        if (!m) return false;
        if (m.targets && m.targets.length && !m.targets.includes(ans.target)) return false;
      }
    }
    this.pending = null;
    pd.resolve(ans);
    return true;
  }
  async choose(p, title, options, counts, extra) {
    if (!options.length && counts.includes(0)) return [];
    const ans = await this.ask(p, Object.assign({ type: 'choose', title, options, counts }, extra || {}));
    if (p.ai && this.confirmAI && ans.pick.length && extra && ['missed', 'indians', 'duel', 'extremis'].includes(extra.purpose)) {
      const cards = ans.pick.map(id => options.find(o => o.id === id)).filter(o => o && o.card).map(o => o.card);
      if (cards.length) await this.waitAck({ cards, text: `${p.name} spielt ${cards.map(c => cname(c)).join(' und ')}.`, who: p.i });
    }
    return ans.pick;
  }
  // Hinweis an einen Menschen (nur wenn aktiviert): Angriff, bei dem er nichts tun kann, mit OK bestätigen
  async notice(p, title) {
    if (!this.notices || p.ai || !p.alive) return;
    await this.ask(p, { type: 'choose', title, options: [], counts: [0], purpose: 'notice', none: 'OK' });
  }
  cardOpt(c, extra) { return Object.assign({ id: 'c' + c.id, label: cname(c), card: { id: c.id, t: c.t, s: c.s } }, extra || {}); }

  // ---------- Spielablauf ----------
  async run(resume) {
    try {
      let start;
      if (resume) { start = this.players[this.startIdx] || this.players[0]; this.say('Das Spiel geht weiter.'); }
      else {
        this.say('Das Spiel beginnt!');
        start = this.players.find(p => p.role === 'sheriff') || this.players.find(p => p.role === 'deputy');
        this.turnIdx = start.i;
      }
      this.startIdx = start.i;
      for (;;) {
        const p = this.turnPlayer;
        if (p.alive) await this.turn(p);
        this.checkSuzy();
        let n = this.turnIdx;
        do { n = (n + 1) % this.players.length; } while (!this.players[n].alive);
        if (n === start.i || this.players[start.i].alive === false) this.round++;
        this.turnIdx = n;
      }
    } catch (e) {
      if (!(e instanceof GameOver)) { console.error(e); this.say('Fehler im Spiel: ' + e.message); }
      this.pending = null;
      this.changed();
    }
  }

  autosave(mid) { if (this.onSave) { try { this.onSave(this.snapshot(mid)); } catch (e) { /* Speichern ist nur eine Zugabe */ } } }
  async turn(p) {
    if (this.midTurn) { this.midTurn = false; return this.turnPlay(p); }   // Spielstand mitten im Zug
    this.autosave(false);
    p.bangs = 0; p.flags = {}; this.rec.turnNo++;
    if (this.scenario && p.i === 0) this.myTurns++;
    for (const c of p.table) delete c.fresh;
    this.fx({ sound: 'pass_turn', kind: 'turn', to: p.i, text: `${p.name} ist am Zug.` });
    if (p.char === 'VERA_CUSTER' && !this.easy) await this.veraChoose(p);
    // Dynamit
    const dyn = p.table.find(c => k(c) === 'DYNAMITE');
    if (dyn) {
      const c = await this.extract(p, 'Dynamit');
      if (c.s === 'dynamit') { this.fx({ kind: 'boom', to: p.i, who: p.name }); await this.pause(1500); }
      if (c.s === 'dynamit') {
        this.takeFromTable(p, dyn.id); this.toDiscard(dyn);
        this.fx({ sound: 'dynamite_fuse_blow', kind: 'explode', to: p.i, text: `Das Dynamit explodiert bei ${p.name}!` });
        await this.damage(p, 3, null);
        if (!p.alive) return;
      } else {
        this.takeFromTable(p, dyn.id);
        let q = p;
        const order = this.orderFrom(p).slice(1).concat([p]);
        q = order.find(x => !this.hasCard(x, 'DYNAMITE')) || p;
        q.table.push(dyn);
        this.fx({ sound: 'dynamite_passed', kind: 'card', card: dyn, from: p.i, to: q.i, text: `Das Dynamit wandert zu ${q.name}.` });
      }
    }
    // Gefängnis
    const jail = p.table.find(c => k(c) === 'JAIL');
    if (jail) {
      const c = await this.extract(p, 'Gefängnis');
      this.takeFromTable(p, jail.id); this.toDiscard(jail);
      if (c.s === 'glueck') {
        this.fx({ sound: 'jail_unlock', kind: 'info', to: p.i, text: `${p.name} entkommt aus dem Gefängnis!` });
      } else {
        this.fx({ sound: 'jail_lock', kind: 'info', to: p.i, text: `${p.name} bleibt im Gefängnis und setzt aus.` });
        return;
      }
    }
    await this.phase1(p);
    this.checkSuzy();
    this.ev({ x: `${p.name} hat nach dem Ziehen ${p.hand.length} Karten und ${p.life} Leben.` });
    return this.turnPlay(p);
  }
  async turnPlay(p) {
    // Phase 2
    for (let guard = 0; guard < 500 && p.alive; guard++) {
      if (!p.ai) this.autosave(true);
      const moves = this.legalMoves(p);
      const ans = await this.ask(p, { type: 'turn', moves, title: 'Du bist dran: Karte ausspielen oder Zug beenden' });
      if (ans.act === 'end') break;
      if (p.ai && this.confirmAI) await this.ackTurnMove(p, ans);
      await this.doMove(p, ans);
      this.checkSuzy();
      if (!p.alive) return;
    }
    // Phase 3: überzählige Karten abwerfen
    const limit = this.ability(p, 'SEAN_MALLORY') ? 10 : p.life;
    if (p.hand.length > limit) {
      const n = p.hand.length - limit;
      const pick = await this.choose(p, `Du musst ${n} Karte${n > 1 ? 'n' : ''} abwerfen.`, p.hand.map(c => this.cardOpt(c)), [n], { purpose: 'discard' });
      for (const id of pick) this.toDiscard(this.takeFromHand(p, +id.slice(1)));
      this.fx({ sound: 'card_goes_away', text: `${p.name} wirft ${n} Karte${n > 1 ? 'n' : ''} ab.` });
    }
  }

  // Bestätigung vor dem Ausführen eines Computerzugs: Karte, Text und Ziel anzeigen
  async ackTurnMove(p, ans) {
    const tgt = ans.target != null ? this.players[ans.target] : null;
    if (ans.act === 'ability') {
      const nm = (CHARS[p.char] || {}).name_de || ans.ability;
      return this.waitAck({ cards: [], text: `${p.name} (${nm}) nutzt seine Fähigkeit${tgt ? ' auf ' + tgt.name : ''}.`, who: p.i });
    }
    const c = this.findCard(p, ans.card);
    if (!c) return;
    const verb = ans.act === 'green' ? 'benutzt' : (TYPES[c.t].farbe === 'braun' ? 'spielt' : 'legt aus:');
    let text = `${p.name} ${verb} ${cname(c)}`;
    if (tgt) text += tgt === p ? ' auf sich selbst' : ` auf ${tgt.name}`;
    text += '.';
    return this.waitAck({ cards: [{ id: c.id, t: c.t, s: c.s }], text, who: p.i });
  }

  async veraChoose(p) {
    const opts = this.others(p).filter(q => q.char !== 'VERA_CUSTER').map(q => ({ id: 'v' + q.char, label: `${CHARS[q.char].name_de}: ${CHARS[q.char].beschreibung_de.replace(/\*[a-z_]+\*/g, '')}` }));
    if (!opts.length) return;
    const pick = await this.choose(p, 'Vera Custer: Wessen Fähigkeit übernimmst du für diese Runde?', opts, [1], { purpose: 'vera' });
    p.vera = pick[0].slice(1);
    this.fx({ sound: 'character_ability_on', text: `${p.name} übernimmt die Fähigkeit von ${CHARS[p.vera].name_de}.` });
  }

  // Pause, damit die Anzeige (Ziehen!, Boom) zu sehen ist; in Simulationen (aiDelay 0) keine
  async pause(ms) {
    if (this.baseDelay <= 0 || this.skipping) return;
    await new Promise(r => setTimeout(r, this.turbo ? 200 : ms));
    while (this.readers.size && !this.skipping) await new Promise(r => setTimeout(r, 200));
  }
  async check(p, reason, cards, ok) {
    this.fx({ sound: 'card_turn', kind: 'check', cards: cards.map(c => ({ id: c.id, t: c.t, s: c.s })), to: p.i, who: p.name, reason, ok });
    await this.pause(2700);
  }
  lostCard(tgt, by, card, how, src) {
    if (tgt !== by) this.fx({ kind: 'loss', to: tgt.i, priv: { i: tgt.i, who: by.name, steal: how === 'steal', card: { id: card.id, t: card.t, s: card.s }, by: src ? { id: src.id, t: src.t, s: src.s } : null } });
  }
  async extract(p, reason) {
    if (this.scenario) {   // Übung: Ziehkontrollen laufen immer gleich ab
      let s = null;
      if (reason === 'Dynamit') { if (++this.dynNo === 3) s = 'dynamit'; }
      else if (p.i === 0 && reason !== 'Gefängnis' && ++this.barrelNo % 2 === 1) s = 'glueck';
      const c = { id: 2900, t: KEY.BEER, s };
      const good = reason === 'Dynamit' ? s !== 'dynamit' : s === 'glueck';
      await this.check(p, reason, [c], good);
      this.fx({ sound: good ? 'good_luck' : 'bad_luck', to: p.i, text: `${p.name} zieht für ${reason}: ${cname(c)} (Symbol: ${SYMBOL_NAMES[s] || 'keins'}).` });
      return c;
    }
    let card;
    if (this.ability(p, 'LUCKY_DUKE')) {
      const a = this.drawCard(), b = this.drawCard();
      const both = [a, b].filter(Boolean);
      if (both.length === 2) {
        this.fx({ text: `${p.name} deckt zwei Karten auf (${reason}).` });
        await this.check(p, reason, both, null);
        const pick = await this.choose(p, `${reason}: Welche Karte soll gelten?`, both.map(c => this.cardOpt(c, { label: `${cname(c)} – Symbol: ${SYMBOL_NAMES[c.s] || 'keins'}` })), [1], { purpose: 'extract' });
        card = both.find(c => 'c' + c.id === pick[0]);
      } else card = both[0];
      both.forEach(c => this.toDiscard(c));
    } else {
      card = this.drawCard();
      this.toDiscard(card);
    }
    if (!card) card = { id: -1, t: 1, s: null };
    const ok = (reason === 'Dynamit') ? card.s !== 'dynamit' : card.s === 'glueck';
    if (!this.ability(p, 'LUCKY_DUKE')) await this.check(p, reason, [card], ok);
    this.fx({ sound: ok ? 'good_luck' : 'bad_luck', to: p.i,
      text: `${p.name} zieht für ${reason}: ${cname(card)} (Symbol: ${SYMBOL_NAMES[card.s] || 'keins'}).` });
    return card;
  }

  async phase1(p) {
    const ab = (key) => this.ability(p, key);
    if (this.manualDraw && !p.ai) await this.ask(p, { type: 'choose', title: 'Tippe auf den Ziehstapel, um deine Karten zu ziehen.', options: [], counts: [0], purpose: 'drawpile', none: 'Karten ziehen' });
    if (ab('PAT_BRENNAN')) {
      const opts = [{ id: 'normal', label: 'Normal 2 Karten ziehen' }];
      for (const q of this.others(p)) for (const c of q.table) opts.push(this.cardOpt(c, { label: `${cname(c)} von ${q.name}`, owner: q.i }));
      if (opts.length > 1) {
        const pick = await this.choose(p, 'Pat Brennan: 2 Karten ziehen oder eine ausliegende Karte nehmen?', opts, [1], { purpose: 'pat' });
        if (pick[0] !== 'normal') {
          const id = +pick[0].slice(1);
          const q = this.players.find(x => x.table.some(c => c.id === id));
          const c = this.takeFromTable(q, id);
          p.hand.push(c);
          this.hostile(p, q);
          this.fx({ sound: 'card_raise', kind: 'card', card: c, from: q.i, to: p.i, text: `${p.name} nimmt ${cname(c)} von ${q.name}.` });
          return;
        }
      }
    }
    if (ab('KIT_CARLSON')) {
      const cs = [this.drawCard(), this.drawCard(), this.drawCard()].filter(Boolean);
      const keep = Math.min(2, cs.length);
      const pick = await this.choose(p, 'Kit Carlson: Welche 2 Karten behältst du?', cs.map(c => this.cardOpt(c)), [keep], { purpose: 'keep' });
      for (const c of cs) { if (pick.includes('c' + c.id)) p.hand.push(c); else this.deck.push(c); }
      this.fx({ sound: 'card_comes', to: p.i, text: `${p.name} sieht sich 3 Karten an und behält 2.` });
      return;
    }
    if (ab('CLAUS_THE_SAINT')) {
      const n = this.alive.length + 1;
      const cs = []; for (let j = 0; j < n; j++) { const c = this.drawCard(); if (c) cs.push(c); }
      const keep = Math.min(2, cs.length);
      const pick = await this.choose(p, 'Claus the Saint: Welche 2 Karten behältst du?', cs.map(c => this.cardOpt(c)), [keep], { purpose: 'keep' });
      let rest = cs.filter(c => !pick.includes('c' + c.id));
      cs.filter(c => pick.includes('c' + c.id)).forEach(c => p.hand.push(c));
      for (const q of this.orderFrom(p).slice(1)) {
        if (!rest.length) break;
        const g = await this.choose(p, `Welche Karte gibst du ${q.name}?`, rest.map(c => this.cardOpt(c)), [1], { purpose: 'give' });
        const c = rest.find(x => 'c' + x.id === g[0]); rest = rest.filter(x => x !== c);
        q.hand.push(c);
      }
      rest.forEach(c => p.hand.push(c));
      this.fx({ sound: 'card_comes', to: p.i, text: `${p.name} verteilt Karten an alle.` });
      return;
    }
    if (ab('BILL_NOFACE')) {
      const n = 1 + (p.maxLife - p.life);
      this.draw(p, n);
      this.fx({ sound: 'card_comes', to: p.i, text: `${p.name} zieht ${n} Karte${n > 1 ? 'n' : ''}.` });
      return;
    }
    if (ab('PIXIE_PETE')) { this.draw(p, 3); this.fx({ sound: 'card_comes', to: p.i, text: `${p.name} zieht 3 Karten.` }); return; }
    let first = false;
    if (ab('JESSE_JONES')) {
      const opts = [{ id: 'deck', label: 'Vom Nachziehstapel' }].concat(this.others(p).filter(q => q.hand.length).map(q => ({ id: 'p' + q.i, label: `Aus der Hand von ${q.name}` })));
      if (opts.length > 1) {
        const pick = await this.choose(p, 'Jesse Jones: Woher nimmst du die erste Karte?', opts, [1], { purpose: 'jesse' });
        if (pick[0] !== 'deck') {
          const q = this.players[+pick[0].slice(1)];
          const c = q.hand.splice(this.rnd(q.hand.length), 1)[0];
          p.hand.push(c); first = true; this.hostile(p, q); this.lostCard(q, p, c, 'steal', null);
          this.fx({ sound: 'card_raise', from: q.i, to: p.i, text: `${p.name} nimmt eine Karte aus der Hand von ${q.name}.` });
        }
      }
    } else if (ab('PEDRO_RAMIREZ') && this.discard.length) {
      const top = this.discard[this.discard.length - 1];
      const pick = await this.choose(p, 'Pedro Ramirez: Erste Karte vom Ablagestapel nehmen?', [
        { id: 'discard', label: `Vom Ablagestapel: ${cname(top)}`, card: { id: top.id, t: top.t, s: top.s } }, { id: 'deck', label: 'Vom Nachziehstapel' }], [1], { purpose: 'pedro' });
      if (pick[0] === 'discard') { p.hand.push(this.discard.pop()); first = true; this.fx({ sound: 'card_raise', to: p.i, text: `${p.name} nimmt ${cname(top)} vom Ablagestapel.` }); }
    }
    if (!first) { const c = this.ownCard(p, this.mine) || this.drawCard(); if (c) p.hand.push(c); }
    const second = this.ownCard(p, this.mine) || this.drawCard();
    if (second) {
      p.hand.push(second);
      if (ab('BLACK_JACK')) {
        await this.check(p, 'Black Jack', [second], second.s === 'glueck' || second.s === 'tipi');
        this.fx({ text: `${p.name} zeigt seine zweite Karte: ${cname(second)} (Symbol: ${SYMBOL_NAMES[second.s] || 'keins'}).` });
        if (second.s === 'glueck' || second.s === 'tipi') { this.draw(p, 1); this.fx({ sound: 'good_luck', to: p.i, text: `${p.name} darf noch eine Karte ziehen.` }); }
      }
    }
    if (!(ab('BLACK_JACK'))) this.fx({ sound: 'card_comes', to: p.i, text: `${p.name} zieht 2 Karten.` });
  }

  // ---------- Erlaubte Züge ----------
  canPlaceOnTable(p, c) {
    const key = k(c);
    if (WEAPON_RANGE[key]) return !p.table.some(x => k(x) === key);
    return !p.table.some(x => k(x) === key);
  }
  legalMoves(p) {
    const moves = [];
    const others = this.others(p);
    const withCards = q => q.hand.length + q.table.length > 0;
    const hurt = q => q.life < q.maxLife;
    const canBang = p.bangs < 1 || this.ability(p, 'WILLY_THE_KID') || (this.tableWorks(p) && this.hasCard(p, 'VOLCANIC'));
    const inRange = others.filter(q => this.inRange(p, q)).map(q => q.i);
    const dist1 = others.filter(q => this.distance(p, q) <= 1).map(q => q.i);
    const anyOther = others.map(q => q.i);
    const selfOK = !this.easy;
    const hasExtra = p.hand.length >= 2;
    for (const c of p.hand) {
      const key = k(c); const color = TYPES[c.t].farbe;
      let targets = null;  // null = nicht spielbar, [] = ohne Ziel
      if (key === 'BANG' || (key === 'MISSED' && this.ability(p, 'CALAMITY_JANET'))) { if (canBang && inRange.length) targets = inRange; }
      else if (key === 'BEER') { if (this.alive.length > 2 && hurt(p)) targets = []; }
      else if (key === 'PANIC') { const t = others.filter(q => this.distance(p, q) <= 1 && withCards(q)).map(q => q.i); if (selfOK && p.table.length) t.push(p.i); if (t.length) targets = t; }
      else if (key === 'CAT_BALOU') { const t = others.filter(withCards).map(q => q.i); if (selfOK && p.table.length) t.push(p.i); if (t.length) targets = t; }
      else if (key === 'DUEL') targets = anyOther;
      else if (['INDIANS', 'GATLING', 'GENERAL_STORE', 'STAGECOACH', 'WELLS_FARGO', 'SALOON'].includes(key)) targets = [];
      else if (key === 'PUNCH') { if (dist1.length) targets = dist1; }
      else if (key === 'WHISKY') { if (hasExtra && hurt(p)) targets = []; }
      else if (key === 'TEQUILA') { if (hasExtra) { const t = this.alive.filter(hurt).map(q => q.i); if (t.length) targets = t; } }
      else if (key === 'BRAWL') { if (hasExtra && others.some(withCards)) targets = []; }
      else if (key === 'SPRINGFIELD') { if (hasExtra) targets = anyOther; }
      else if (key === 'RAG_TIME') { if (hasExtra) { const t = others.filter(withCards).map(q => q.i); if (selfOK && p.table.length) t.push(p.i); if (t.length) targets = t; } }
      else if (key === 'JAIL') { const t = others.filter(q => q.role !== 'sheriff' && !this.hasCard(q, 'JAIL')).map(q => q.i); if (t.length) targets = t; }
      else if (color === 'blau' || color === 'gruen') { if (this.canPlaceOnTable(p, c)) targets = []; }
      if (targets) {
        const m = { act: 'play', card: c.id, targets };
        if (WEAPON_RANGE[key]) { const old = this.weapon(p); if (old) m.replaces = this.replaceInfo(old, c); }
        moves.push(m);
      }
    }
    if (!p.ai) for (const c of p.hand) moves.push({ act: 'discard', card: c.id, targets: [] });
    if (this.tableWorks(p)) {
      for (const c of p.table) {
        if (TYPES[c.t].farbe !== 'gruen' || c.fresh) continue;
        const key = k(c); let targets = null;
        if (!ACTIVE_GREEN.includes(key)) continue;
        if (key === 'KNIFE' || key === 'DERRINGER') { if (dist1.length) targets = dist1; }
        else if (key === 'PEPPERBOX') { if (inRange.length) targets = inRange; }
        else if (key === 'BUFFALO_RIFLE') targets = anyOther;
        else if (key === 'HOWITZER' || key === 'PONY_EXPRESS') targets = [];
        else if (key === 'CANTEEN') { if (hurt(p)) targets = []; }
        else if (key === 'CAN_CAN' || key === 'CONESTOGA') { const t = others.filter(withCards).map(q => q.i); if (selfOK && p.table.length > 1) t.push(p.i); if (t.length) targets = t; }
        if (targets) moves.push({ act: 'green', card: c.id, targets });
      }
    }
    if (this.ability(p, 'CHUCK_WENGAM') && p.life > 1) moves.push({ act: 'ability', ability: 'CHUCK_WENGAM', targets: [] });
    if (this.ability(p, 'DOC_HOLYDAY') && p.hand.length >= 2 && inRange.length) moves.push({ act: 'ability', ability: 'DOC_HOLYDAY', targets: inRange, cards: p.hand.map(c => c.id) });
    if (this.ability(p, 'JOSE_DELGADO') && (p.flags.jose || 0) < 2 && p.hand.some(c => TYPES[c.t].farbe === 'blau')) moves.push({ act: 'ability', ability: 'JOSE_DELGADO', targets: [], cards: p.hand.filter(c => TYPES[c.t].farbe === 'blau').map(c => c.id) });
    if (this.ability(p, 'SID_KETCHUM') && p.hand.length >= 2 && hurt(p)) moves.push({ act: 'ability', ability: 'SID_KETCHUM', targets: [], cards: p.hand.map(c => c.id) });
    if (this.ability(p, 'UNCLE_WILL') && !p.flags.uncle && p.hand.length) moves.push({ act: 'ability', ability: 'UNCLE_WILL', targets: [], cards: p.hand.map(c => c.id) });
    return moves;
  }

  // Was ändert sich, wenn eine neue Waffe die ausliegende ersetzt?
  replaceInfo(old, neu) {
    const ko = k(old), kn = k(neu);
    const part = (key) => key === 'VOLCANIC' ? 'Dauerschuss (Reichweite 1)' : `Reichweite ${WEAPON_RANGE[key]}`;
    let change;
    if (ko === 'VOLCANIC' || kn === 'VOLCANIC') change = `${part(ko)} → ${part(kn)}`;
    else change = `Reichweite ${WEAPON_RANGE[ko]} → ${WEAPON_RANGE[kn]}`;
    return { id: old.id, t: old.t, s: old.s, change };
  }

  // Auswahl nach dem Aktivieren: mit „Zurück“, solange noch nichts abgelegt oder aufgedeckt ist
  async chooseBack(p, title, options, counts, extra) {
    const pick = await this.choose(p, title, options, counts, Object.assign({ back: true }, extra || {}));
    return pick[0] === '__back' ? null : pick;
  }
  async payExtra(p, exceptId, what) {
    const opts = p.hand.filter(c => c.id !== exceptId).map(c => this.cardOpt(c));
    const pick = await this.chooseBack(p, `${what}: Welche zusätzliche Karte wirfst du ab?`, opts, [1], { purpose: 'discard' });
    return pick ? +pick[0].slice(1) : null;
  }
  takeOptions(p, tgt, c) {
    const opts = [];
    if (tgt !== p && tgt.hand.length) opts.push({ id: 'hand', label: `Zufällige Handkarte von ${tgt.name} (${tgt.hand.length})` });
    for (const x of tgt.table) if (x.id !== c.id) opts.push(this.cardOpt(x, { label: `${cname(x)} (ausliegend bei ${tgt.name})` }));
    return opts;
  }
  // Bei Panik, Cat Balou usw. die Zielkarte wählen, bevor die eigene Karte abgelegt ist
  async preTake(p, tgt, c, key) {
    if (!['PANIC', 'RAG_TIME', 'CONESTOGA', 'CAT_BALOU', 'CAN_CAN'].includes(key) || !tgt || this.immune(p, tgt, c)) return true;
    const opts = this.takeOptions(p, tgt, c);
    if (!opts.length) return true;
    const steal = ['PANIC', 'RAG_TIME', 'CONESTOGA'].includes(key);
    const pick = await this.chooseBack(p, `${cname(c)}: Welche Karte von ${tgt.name} willst du ${steal ? 'nehmen' : 'abwerfen lassen'}?`, opts, [1], { purpose: 'target_card', mode: steal ? 'steal' : 'discard', owner: tgt.i });
    if (!pick) return false;
    this._pre = { card: c.id, pick: pick[0] };
    return true;
  }

  async doMove(p, ans) {
    try { return await this.doMoveNow(p, ans); }
    finally { if (ans.card != null && ans.target != null) this.fx({ kind: 'done', card: { id: ans.card } }); }
  }
  async doMoveNow(p, ans) {
    const tgt = ans.target != null ? this.players[ans.target] : null;
    if (ans.act === 'ability') return this.useAbility(p, ans.ability, tgt, ans.card);
    if (ans.act === 'green') {
      const g = p.table.find(x => x.id === ans.card);
      if (g && !(await this.preTake(p, tgt, g, k(g)))) return;
      const c = this.takeFromTable(p, ans.card);
      this.toDiscard(c);
      this.played(p, c, tgt, { shoot: SHOOT_CARDS.includes(k(c)) });
      return this.effect(p, c, tgt, true);
    }
    if (ans.act === 'discard') {
      const dc = this.takeFromHand(p, ans.card);
      if (dc) { this.toDiscard(dc); this.fx({ sound: 'card_goes_away', kind: 'card', card: dc, from: p.i, to: p.i, text: `${p.name} wirft ${cname(dc)} ab.` }); }
      return;
    }
    const c = p.hand.find(x => x.id === ans.card);
    const key = k(c); const color = TYPES[c.t].farbe;
    let extraId = null;
    if (EXTRA_DISCARD.includes(key)) { extraId = await this.payExtra(p, c.id, cname(c)); if (extraId == null) return; }
    if (!(await this.preTake(p, tgt, c, key))) return;
    if (extraId != null) this.toDiscard(this.takeFromHand(p, extraId));
    this.takeFromHand(p, c.id);
    this.played(p, c, tgt, { shoot: SHOOT_CARDS.includes(key) || key === 'MISSED' });
    if (color === 'blau' || color === 'gruen') {
      if (key === 'JAIL') {
        if (this.immune(p, tgt, c)) { this.toDiscard(c); this.fx({ sound: 'fufu', text: `Das Gefängnis hat keine Wirkung auf ${tgt.name} (Tipi).` }); return; }
        tgt.table.push(c); this.hostile(p, tgt);
        this.fx({ sound: 'jail_played', kind: 'card', card: c, from: p.i, to: tgt.i, text: `${p.name} steckt ${tgt.name} ins Gefängnis.` });
        return;
      }
      if (WEAPON_RANGE[key]) { const old = this.weapon(p); if (old) { this.takeFromTable(p, old.id); this.toDiscard(old); } }
      if (color === 'gruen') c.fresh = true;
      p.table.push(c);
      const snd = { VOLCANIC: 'cock_volcanic', SCHOFIELD: 'cock_schofield', REMINGTON: 'cock_remington', REV_CARABINE: 'cock_rev_carabine', WINCHESTER: 'cock_winchester',
        MUSTANG: 'horse', SCOPE: 'scope', BINOCULAR: 'binocular', HIDEOUT: 'hideout', BARREL: 'card_switch', DYNAMITE: 'dynamite_fuse_off' }[key] || 'card_switch';
      this.fx({ sound: snd, kind: 'card', card: c, from: p.i, to: p.i, text: `${p.name} legt ${cname(c)} aus.` });
      if (this.ability(p, 'JOHNNY_KISCH')) {
        for (const q of this.others(p)) for (const x of q.table.slice()) if (k(x) === key) { this.takeFromTable(q, x.id); this.toDiscard(x); this.fx({ sound: 'card_goes_away', text: `Johnny Kisch: ${cname(x)} von ${q.name} wird abgeworfen.` }); }
      }
      return;
    }
    this.toDiscard(c);
    if (key === 'BANG' || key === 'MISSED') p.bangs++;
    await this.effect(p, c, tgt, false, key === 'MISSED' ? 'BANG' : null);
  }

  async useAbility(p, name, tgt, cardId) {
    const sel = cardId != null ? p.hand.find(c => c.id === cardId) : null;
    const drop = (id) => this.toDiscard(this.takeFromHand(p, id));
    if (name === 'CHUCK_WENGAM') {
      p.life -= 1; this.stat(p.i).lost++; this.draw(p, 2);
      this.fx({ sound: 'life_minus', to: p.i, text: `${p.name} gibt 1 Lebenspunkt ab und zieht 2 Karten.` });
    } else if (name === 'SID_KETCHUM') {
      await this.sidPay(p, true, sel);
    } else if (name === 'JOSE_DELGADO') {
      let id = sel && TYPES[sel.t].farbe === 'blau' ? sel.id : null;
      if (id == null) {
        const pick = await this.chooseBack(p, 'José Delgado: Welche blaue Karte wirfst du ab?', p.hand.filter(c => TYPES[c.t].farbe === 'blau').map(c => this.cardOpt(c)), [1], { purpose: 'discard' });
        if (!pick) return;
        id = +pick[0].slice(1);
      }
      drop(id);
      p.flags.jose = (p.flags.jose || 0) + 1; this.draw(p, 2);
      this.fx({ sound: 'card_comes', to: p.i, text: `${p.name} wirft eine blaue Karte ab und zieht 2 Karten.` });
    } else if (name === 'DOC_HOLYDAY') {
      const opts = p.hand.filter(c => !sel || c.id !== sel.id).map(c => this.cardOpt(c));
      const pick = await this.chooseBack(p, sel ? `Doc Holyday: Welche Karte wirfst du zusammen mit ${cname(sel)} ab?` : 'Doc Holyday: Welche 2 Karten wirfst du ab?', opts, [sel ? 1 : 2], { purpose: 'discard' });
      if (!pick) return;
      if (sel) drop(sel.id);
      for (const id of pick) drop(+id.slice(1));
      this.fx({ sound: 'shot_colt45', kind: 'attack', from: p.i, to: tgt.i, text: `${p.name} wirft 2 Karten ab und schießt auf ${tgt.name}.` });
      await this.attack(p, tgt, null, false);
    } else if (name === 'UNCLE_WILL') {
      let id = sel ? sel.id : null;
      if (id == null) {
        const pick = await this.chooseBack(p, 'Uncle Will: Welche Karte spielst du als General Store?', p.hand.map(c => this.cardOpt(c)), [1], { purpose: 'discard' });
        if (!pick) return;
        id = +pick[0].slice(1);
      }
      drop(id);
      p.flags.uncle = true;
      await this.generalStore(p);
    }
  }

  async sidPay(p, canBack, sel) {
    const opts = p.hand.filter(c => !sel || c.id !== sel.id).map(c => this.cardOpt(c));
    const title = sel ? `Sid Ketchum: Welche Karte wirfst du zusammen mit ${cname(sel)} für 1 Lebenspunkt ab?` : 'Sid Ketchum: Welche 2 Karten wirfst du für 1 Lebenspunkt ab?';
    const pick = await this.choose(p, title, opts, [sel ? 1 : 2], { purpose: 'discard', back: !!canBack });
    if (pick[0] === '__back') return;
    if (sel) this.toDiscard(this.takeFromHand(p, sel.id));
    for (const id of pick) this.toDiscard(this.takeFromHand(p, +id.slice(1)));
    p.life = Math.min(p.maxLife, p.life + 1);
    this.fx({ sound: 'life_plus', to: p.i, text: `${p.name} wirft 2 Karten ab und erhält 1 Lebenspunkt.` });
  }

  // Wirkung einer gespielten Karte (braun oder grün benutzt)
  async effect(p, c, tgt, green, asKey) {
    const key = asKey || k(c);
    const name = cname(c);
    const shotSound = { BANG: 'shot_colt45', PUNCH: 'punch', SPRINGFIELD: 'shot_springfield', KNIFE: 'knife', DERRINGER: 'shot_derringer', PEPPERBOX: 'shot_pepperbox', BUFFALO_RIFLE: 'shot_hound_rifle' };
    if (shotSound[key]) {
      let snd = shotSound[key];
      if (key === 'BANG') { const w = this.weapon(p); snd = w ? ('shot_' + k(w).toLowerCase()) : 'shot_colt45'; }
      this.hostile(p, tgt);
      this.fx({ sound: snd, kind: 'attack', card: c, from: p.i, to: tgt.i, text: `${p.name} spielt ${name} auf ${tgt.name}.` });
      if (key === 'DERRINGER') this.draw(p, 1);
      return this.attack(p, tgt, c, key === 'BANG');
    }
    switch (key) {
      case 'BEER': this.fx({ sound: 'beer', kind: 'card', card: c, from: p.i, to: p.i, text: `${p.name} trinkt ein Bier.` }); this.heal(p, this.ability(p, 'TEQUILA_JOE') ? 2 : 1); return;
      case 'WHISKY': this.fx({ sound: 'beer', kind: 'card', card: c, from: p.i, to: p.i, text: `${p.name} trinkt Whisky.` }); this.heal(p, 2); return;
      case 'CANTEEN': this.fx({ sound: 'beer', kind: 'card', card: c, from: p.i, to: p.i, text: `${p.name} benutzt die Kantine.` }); this.heal(p, 1); return;
      case 'TEQUILA': this.fx({ sound: 'beer', kind: 'card', card: c, from: p.i, to: tgt.i, text: `${p.name} spielt Tequila für ${tgt.name}.` }); this.heal(tgt, 1); return;
      case 'SALOON':
        this.fx({ sound: 'beer', kind: 'card', card: c, from: p.i, sweep: true, text: `${p.name} spielt Saloon: alle erhalten einen Lebenspunkt.` });
        try { for (const q of this.alive) { this.fx({ kind: 'visit', card: c, from: p.i, to: q.i }); this.heal(q, 1); } } finally { this.fx({ kind: 'visitend', card: c }); }
        return;
      case 'STAGECOACH': this.draw(p, 2); this.fx({ sound: 'stagecoach', kind: 'card', card: c, from: p.i, text: `${p.name} spielt Postkutsche und zieht 2 Karten.` }); return;
      case 'WELLS_FARGO': this.draw(p, 3); this.fx({ sound: 'stagecoach', kind: 'card', card: c, from: p.i, text: `${p.name} spielt Wells Fargo und zieht 3 Karten.` }); return;
      case 'PONY_EXPRESS': this.draw(p, 3); this.fx({ sound: 'horse', kind: 'card', card: c, from: p.i, text: `${p.name} benutzt Pony Express und zieht 3 Karten.` }); return;
      case 'GATLING': case 'HOWITZER':
        this.fx({ sound: key === 'GATLING' ? 'shot_gatling' : 'shot_howitzer', kind: 'card', card: c, from: p.i, sweep: true, text: `${p.name} spielt ${name} auf alle anderen!` });
        try { for (const q of this.orderFrom(p).slice(1)) { if (!q.alive) continue; this.fx({ kind: 'visit', card: c, from: p.i, to: q.i }); this.hostile(p, q); await this.attack(p, q, c, false); if (this.over) return; } } finally { this.fx({ kind: 'visitend', card: c }); }
        return;
      case 'INDIANS':
        this.fx({ sound: 'indians', kind: 'card', card: c, from: p.i, sweep: true, text: `${p.name} spielt Indianer!` });
        try { for (const q of this.orderFrom(p).slice(1)) { if (!q.alive) continue; this.fx({ kind: 'visit', card: c, from: p.i, to: q.i }); this.hostile(p, q); await this.indians(p, q, c); } } finally { this.fx({ kind: 'visitend', card: c }); }
        return;
      case 'DUEL':
        this.hostile(p, tgt);
        this.fx({ sound: 'duel', kind: 'attack', card: c, from: p.i, to: tgt.i, text: `${p.name} fordert ${tgt.name} zum Duell!` });
        return this.duel(p, tgt, c);
      case 'GENERAL_STORE':
        this.fx({ sound: 'emporio', kind: 'card', card: c, from: p.i, text: `${p.name} spielt General Store.` });
        return this.generalStore(p);
      case 'PANIC': case 'RAG_TIME': case 'CONESTOGA':
        return this.takeCard(p, tgt, c, 'steal');
      case 'CAT_BALOU': case 'CAN_CAN':
        return this.takeCard(p, tgt, c, 'discard');
      case 'BRAWL':
        this.fx({ sound: 'brawl', kind: 'card', card: c, from: p.i, sweep: true, text: `${p.name} spielt Schlägerei!` });
        try { for (const q of this.orderFrom(p).slice(1)) if (q.hand.length + q.table.length) { this.fx({ kind: 'visit', card: c, from: p.i, to: q.i }); await this.takeCard(p, q, c, 'discard', true); } } finally { this.fx({ kind: 'visitend', card: c }); }
        return;
    }
  }

  async takeCard(p, tgt, c, mode, silentIntro) {
    // ausgespielte Karte (Panik!, Cat Balou …) zeigen: für Verlauf und Animation in der Tischmitte
    if (!silentIntro) this.fx({ sound: 'card_switch', kind: 'attack', card: c, from: p.i, to: tgt.i, text: `${p.name} spielt ${cname(c)} auf ${tgt === p ? 'sich selbst' : tgt.name}.` });
    if (this.immune(p, tgt, c)) { this.fx({ sound: 'fufu', text: `${cname(c)} hat keine Wirkung auf ${tgt.name} (Tipi).` }); return; }
    const opts = this.takeOptions(p, tgt, c);
    const pre = this._pre && this._pre.card === c.id ? this._pre.pick : null; this._pre = null;
    if (!opts.length) return;
    if (tgt !== p) this.hostile(p, tgt);
    const verb = mode === 'steal' ? 'nehmen' : 'abwerfen lassen';
    const pick = pre && opts.some(o => o.id === pre) ? [pre] : await this.choose(p, `${cname(c)}: Welche Karte von ${tgt.name} willst du ${verb}?`, opts, [1], { purpose: 'target_card', mode, owner: tgt.i });
    let card;
    if (pick[0] === 'hand') card = this.owned(tgt.hand.splice(this.rnd(tgt.hand.length), 1)[0], tgt);
    else card = this.takeFromTable(tgt, +pick[0].slice(1));
    this.lostCard(tgt, p, card, mode, c);
    if (mode === 'steal') {
      p.hand.push(card);
      this.fx({ sound: 'card_raise', kind: 'card', card: pick[0] === 'hand' ? null : card, from: tgt.i, to: p.i, text: `${p.name} nimmt ${tgt === p ? 'seine Karte' : pick[0] === 'hand' ? 'eine Handkarte' : cname(card)} ${tgt === p ? '' : 'von ' + tgt.name} (${cname(c)}).` });
    } else {
      this.toDiscard(card);
      this.fx({ sound: 'card_goes_away', kind: 'card', card, from: tgt.i, text: `${tgt.name} muss ${cname(card)} abwerfen (${cname(c)}).` });
    }
  }

  async generalStore(p) {
    const n = this.alive.length;
    let cs = []; for (let j = 0; j < n; j++) { const c = (this.scenario && this.store.length ? this.store.shift() : null) || this.drawCard(); if (c) cs.push(c); }
    this.fx({ sound: 'card_turn', kind: 'reveal', cards: cs.slice(), text: `General Store: ${cs.length} Karten liegen aus.` });
    for (const q of this.orderFrom(p)) {
      if (!cs.length) break;
      let c = cs[0];
      if (cs.length > 1) {
        const pick = await this.choose(q, 'General Store: Welche Karte nimmst du?', cs.map(x => this.cardOpt(x)), [1], { purpose: 'store' });
        c = cs.find(x => 'c' + x.id === pick[0]);
      }
      cs = cs.filter(x => x !== c);
      q.hand.push(c);
      this.fx({ sound: 'card_raise', kind: 'card', card: c, to: q.i, text: `${q.name} nimmt ${cname(c)}.` });
    }
  }

  missedOptions(q, forDuelBang) {
    const opts = [];
    for (const c of q.hand) {
      const key = k(c);
      if (MISSED_HAND.includes(key) || (key === 'BANG' && this.ability(q, 'CALAMITY_JANET')) || this.ability(q, 'ELENA_FUENTE'))
        opts.push(this.cardOpt(c, { label: cname(c) + (key === 'DODGE' ? ' (+1 Karte)' : (MISSED_HAND.includes(key) ? '' : ' als Fehlschuss')) }));
    }
    if (this.tableWorks(q)) for (const c of q.table) if (MISSED_GREEN.includes(k(c)) && !c.fresh) opts.push(this.cardOpt(c, { label: cname(c) + ' (ausliegend)' + (k(c) === 'BIBLE' ? ' (+1 Karte)' : '') }));
    return opts;
  }

  // BANG-Wirkung auf ein Ziel
  async attack(src, tgt, card, isBangCard) {
    if (!tgt.alive) return;
    if (this.immune(src, tgt, card)) { this.fx({ sound: 'fufu', text: `Die Karte hat keine Wirkung auf ${tgt.name} (Tipi).` }); return; }
    let need = (isBangCard && this.ability(src, 'SLAB_THE_KILLER')) ? 2 : 1;
    const barrels = [];
    if (this.tableWorks(tgt) && this.hasCard(tgt, 'BARREL')) barrels.push('Fass');
    if (this.ability(tgt, 'JOURDONNAIS')) barrels.push('Fass (Jourdonnais)');
    for (const b of barrels) {
      if (need <= 0) break;
      const c = await this.extract(tgt, b);
      if (c.s === 'glueck') { need--; this.fx({ sound: 'missed', kind: 'missed', to: tgt.i, text: `Das Fass schützt ${tgt.name}!` }); }
    }
    let forced = false;
    if (need > 0) {
      const opts = this.missedOptions(tgt);
      let pick = [];
      if (opts.length < need) forced = true;
      if (opts.length >= need) {
        pick = await this.choose(tgt, need === 2 ? `${src ? src.name : 'Jemand'} schießt auf dich (Slab the Killer): 2 Fehlschuss-Karten nötig!` : `${src ? src.name : 'Jemand'} schießt auf dich! Fehlschuss spielen?`,
          opts, [0, need], { purpose: 'missed', none: 'Treffer hinnehmen' });
      }
      if (pick.length) {
        let extra = 0;
        for (const id of pick) {
          const cid = +id.slice(1);
          let c = this.takeFromHand(tgt, cid) || this.takeFromTable(tgt, cid);
          if (k(c) === 'DODGE' || k(c) === 'BIBLE') extra++;
          this.toDiscard(c);
          this.played(tgt, c, null, { missed: true });
          const hat = ['TEN_GALLON_HAT', 'SOMBRERO'].includes(k(c)) ? 'missed_hat' : k(c) === 'IRON_PLATE' ? 'ironplate' : k(c) === 'BIBLE' ? 'bible' : 'missed';
          this.fx({ sound: hat, kind: 'missed', card: c, from: tgt.i, text: `${tgt.name} spielt ${cname(c)}.` });
        }
        if (extra) this.draw(tgt, extra);
        this.molly(tgt, pick.length);
        need = 0;
      }
    }
    if (need > 0 && forced) await this.notice(tgt, `${src ? src.name : 'Jemand'} greift dich an (${card ? cname(card) : 'BANG!'}). Du kannst nichts dagegen tun und verlierst 1 Lebenspunkt.`);
    if (need > 0) await this.damage(tgt, 1, src);
  }

  molly(q, n) {
    if (n > 0 && this.ability(q, 'MOLLY_STARK') && q !== this.turnPlayer && q.alive) { this.draw(q, n); this.fx({ sound: 'card_comes', to: q.i, text: `Molly Stark zieht ${n} Karte${n > 1 ? 'n' : ''}.` }); }
  }

  bangOptions(q) {
    return q.hand.filter(c => k(c) === 'BANG' || (k(c) === 'MISSED' && this.ability(q, 'CALAMITY_JANET'))).map(c => this.cardOpt(c));
  }

  async indians(src, q, card) {
    if (this.immune(src, q, card)) { this.fx({ sound: 'fufu', text: `Die Indianer haben keine Wirkung auf ${q.name} (Tipi).` }); return; }
    const opts = this.bangOptions(q);
    let pick = [];
    if (opts.length) pick = await this.choose(q, 'Indianer! BANG!-Karte ablegen oder 1 Lebenspunkt verlieren?', opts, [0, 1], { purpose: 'indians', none: 'Lebenspunkt verlieren' });
    if (pick.length) {
      const c = this.takeFromHand(q, +pick[0].slice(1)); this.toDiscard(c);
      this.played(q, c, null);
      this.fx({ sound: 'card_goes_away', kind: 'card', card: c, from: q.i, text: `${q.name} legt ${cname(c)} ab.` });
      this.molly(q, 1);
    } else {
      if (!opts.length) await this.notice(q, `${src ? src.name : 'Jemand'} spielt Indianer! Du hast keine BANG!-Karte und verlierst 1 Lebenspunkt.`);
      await this.damage(q, 1, src);
    }
  }

  async duel(src, tgt, card) {
    if (this.immune(src, tgt, card)) { this.fx({ sound: 'fufu', text: `Das Duell hat keine Wirkung auf ${tgt.name} (Tipi).` }); return; }
    let cur = tgt, other = src, firstRound = true;
    for (;;) {
      const opts = this.bangOptions(cur);
      let pick = [];
      if (opts.length) pick = await this.choose(cur, `Duell gegen ${other.name}: BANG!-Karte ablegen?`, opts, [0, 1], { purpose: 'duel', none: 'Aufgeben (1 Lebenspunkt verlieren)' });
      if (!pick.length) {
        if (!opts.length) await this.notice(cur, firstRound ? `${other.name} fordert dich zum Duell heraus! Du hast keine BANG!-Karte und verlierst 1 Lebenspunkt.` : `Duell gegen ${other.name}: Du hast keine BANG!-Karte mehr und verlierst 1 Lebenspunkt.`);
        await this.damage(cur, 1, other); return;
      }
      firstRound = false;
      const c = this.takeFromHand(cur, +pick[0].slice(1)); this.toDiscard(c);
      this.played(cur, c, other, { shoot: true });
      this.fx({ sound: 'shot_colt45', kind: 'card', card: c, from: cur.i, text: `${cur.name} legt ${cname(c)} ab.` });
      this.molly(cur, 1);
      [cur, other] = [other, cur];
    }
  }

  async damage(p, n, src) {
    if (!p.alive) return;
    p.life -= n;
    this.stat(p.i).lost += n;
    this.fx({ sound: 'life_minus', kind: 'damage', to: p.i, from: src ? src.i : null, text: `${p.name} verliert ${n} Lebenspunkt${n > 1 ? 'e' : ''}.` });
    if (p.life <= 0) await this.extremis(p);
    if (p.life <= 0) { await this.eliminate(p, src); return; }
    if (this.ability(p, 'BART_CASSIDY')) { this.draw(p, n); this.fx({ sound: 'card_comes', to: p.i, text: `Bart Cassidy zieht ${n} Karte${n > 1 ? 'n' : ''}.` }); }
    if (this.ability(p, 'EL_GRINGO') && src && src !== p && src.alive && src.hand.length) {
      const c = src.hand.splice(this.rnd(src.hand.length), 1)[0];
      p.hand.push(c);
      this.lostCard(src, p, c, 'steal', null);
      this.fx({ sound: 'card_raise', from: src.i, to: p.i, text: `El Gringo nimmt eine Karte aus der Hand von ${src.name}.` });
    }
  }

  async extremis(p) {
    let played = 0;
    while (p.life <= 0) {
      const opts = [];
      if (this.alive.length > 2) for (const c of p.hand) if (k(c) === 'BEER') opts.push(this.cardOpt(c, { label: 'Bier trinken' }));
      if (this.ability(p, 'SID_KETCHUM') && p.hand.length >= 2) opts.push({ id: 'sid', label: 'Sid Ketchum: 2 Karten abwerfen für 1 Lebenspunkt' });
      if (!opts.length) break;
      const pick = await this.choose(p, `Du bist tödlich getroffen (${p.life} Leben)! Bier "im Notfall" spielen?`, opts, [0, 1], { purpose: 'extremis', none: 'Ausscheiden' });
      if (!pick.length) break;
      if (pick[0] === 'sid') { await this.sidPay(p); continue; }
      const c = this.takeFromHand(p, +pick[0].slice(1)); this.toDiscard(c);
      p.life += this.ability(p, 'TEQUILA_JOE') ? 2 : 1;
      played++;
      this.played(p, c, null);
      this.fx({ sound: 'beer', kind: 'card', card: c, from: p.i, text: `${p.name} trinkt im Notfall ein Bier!` });
    }
    this.molly(p, played);
  }

  async eliminate(p, killer) {
    p.alive = false; p.revealed = true; p.life = 0;
    this.rec.elim.push({ p: p.i, killer: killer && killer !== p ? killer.i : null, n: this.rec.turnNo });
    this.fx({ sound: 'death', kind: 'death', to: p.i, text: `${p.name} ist ausgeschaltet! Rolle: ${ROLE_NAMES[p.role]}.` });
    const cards = p.hand.concat(p.table); p.hand = []; p.table = [];
    cards.forEach(c => this.owned(c, p));
    const vulture = this.alive.find(q => this.ability(q, 'VULTURE_SAM'));
    if (vulture) { cards.forEach(c => { delete c.fresh; vulture.hand.push(c); }); if (cards.length) this.fx({ sound: 'card_raise', to: vulture.i, text: `Vulture Sam nimmt die Karten von ${p.name}.` }); }
    else cards.forEach(c => this.toDiscard(c));
    for (const q of this.alive) {
      if (this.ability(q, 'GREG_DIGGER')) this.heal(q, 2);
      if (this.ability(q, 'HERB_HUNTER')) { this.draw(q, 2); this.fx({ sound: 'card_comes', to: q.i, text: `Herb Hunter zieht 2 Karten.` }); }
    }
    if (this.players.length === 3) {
      if (killer && killer.alive && killer.target === p.i) return this.finish([killer], `${killer.name} hat sein Ziel ausgeschaltet und gewinnt!`);
      for (const q of this.alive) if (q.target === p.i) q.target = (killer && killer !== q && killer.alive) ? killer.i : null;
      if (killer && killer.alive && killer !== p) { this.draw(killer, 3); this.fx({ sound: 'jingle_unlock', to: killer.i, text: `Ein Gegner wurde ausgeschaltet! ${killer.name} erhält 3 Karten.` }); }
      if (this.alive.length === 1) return this.finish(this.alive, `${this.alive[0].name} ist als Letzter übrig und gewinnt!`);
      return;
    }
    if (killer && killer.alive && killer !== p) {
      if (p.role === 'outlaw') { this.draw(killer, 3); this.fx({ sound: 'jingle_unlock', to: killer.i, text: `Ein Gesetzloser wurde ausgeschaltet! ${killer.name} erhält 3 Karten.` }); }
      if (p.role === 'deputy' && killer.role === 'sheriff') {
        killer.hand.concat(killer.table).forEach(c => this.toDiscard(this.owned(c, killer))); killer.hand = []; killer.table = [];
        this.fx({ sound: 'bad_luck', to: killer.i, text: 'NEEEIN! Der Sheriff hat einen Hilfssheriff ausgeschaltet und verliert alle Karten!' });
      }
    }
    this.checkWin();
  }

  checkWin() {
    const al = this.alive;
    const sheriff = this.players.find(p => p.role === 'sheriff');
    if (!sheriff.alive) {
      if (al.length === 1 && al[0].role === 'renegade') return this.finish(al, 'Der Kopfgeldjäger gewinnt!');
      return this.finish(this.players.filter(p => p.role === 'outlaw'), 'Die Gesetzlosen gewinnen!');
    }
    if (!al.some(p => p.role === 'outlaw' || p.role === 'renegade'))
      return this.finish(this.players.filter(p => p.role === 'sheriff' || p.role === 'deputy'), 'Die Gesetzeshüter gewinnen!');
  }

  finish(winners, text) {
    for (const p of this.players) p.revealed = true;
    this.over = { winners: winners.map(p => p.i), text };
    this.fx({ sound: 'jingle_win', kind: 'win', text });
    this.emit('over');
    throw new GameOver(text);
  }

  checkSuzy() {
    for (const q of this.alive) if (this.ability(q, 'SUZY_LAFAYETTE') && q.hand.length === 0) {
      this.draw(q, 1); this.fx({ sound: 'card_comes', to: q.i, text: 'Suzy Lafayette zieht eine Karte.' });
    }
  }

  // ---------- Ansichten ----------
  publicPlayer(p) {
    return {
      i: p.i, name: p.name, ai: p.ai, char: p.char, life: p.life, maxLife: p.maxLife, alive: p.alive,
      role: p.revealed ? p.role : null, hand: p.hand.length,
      table: p.table.map(c => ({ id: c.id, t: c.t, s: c.s, fresh: !!c.fresh })),
      vera: p.vera, target: this.players.length === 3 ? p.target : undefined,
    };
  }
  pendingInfo() {
    if (!this.pending) return null;
    const p = this.players[this.pending.p];
    return { p: p.i, type: this.pending.req.type, title: this.pending.req.title };
  }
  tvView() {
    return {
      kind: 'game', practiceTurn: this.scenario ? this.myTurns : undefined, players: this.players.map(p => this.publicPlayer(p)), turn: this.turnIdx, deck: this.deck.length,
      discard: this.discard.length ? (({ id, t, s }) => ({ id, t, s }))(this.discard[this.discard.length - 1]) : null,
      log: this.log.slice(-14), fx: this.fxList.slice(-12).map(f => (f.priv ? Object.assign({}, f, { priv: null }) : f)), pending: this.pendingInfo(), over: this.over,
      easy: this.easy, dodgeCity: this.dodgeCity, round: this.round,
      paused: this.paused, reading: this.readingInfo(), turbo: this.turbo, skipping: this.skipping, canSkip: this.canSkip(), turnNo: this.rec.turnNo,
      plays: this.rec.plays.slice(-60), review: this.over ? this.review() : null,
      ack: this.ack ? { id: this.ack.id, cards: this.ack.info.cards, text: this.ack.info.text, who: this.ack.info.who, left: this.ack.need.size } : null,
    };
  }
  playerView(pi) {
    const p = this.players[pi];
    const v = this.tvView();
    v.me = pi;
    v.fx = this.fxList.slice(-12).map(f => (f.priv && f.priv.i !== pi ? Object.assign({}, f, { priv: null }) : f));
    v.myRole = p.role;
    v.hand = p.hand.map(c => ({ id: c.id, t: c.t, s: c.s }));
    v.dist = {}; v.inRange = {}; v.toMe = {}; v.hitsMe = {};
    for (const q of this.players) if (q !== p && q.alive && p.alive) { v.dist[q.i] = this.distance(p, q); v.inRange[q.i] = this.inRange(p, q); v.toMe[q.i] = this.distance(q, p); v.hitsMe[q.i] = this.inRange(q, p); }
    v.range = this.range(p);
    if (this.pending && this.pending.p === pi) v.request = this.pending.req;
    return v;
  }
}

module.exports = { Game, buildDeck, BASE_CHARS, TYPES, KEY, CHARS, ROLE_NAMES, DATA, rolesFor, k, cname, WEAPON_RANGE, MISSED_HAND, MISSED_GREEN, ACTIVE_GREEN };

});
def("ai", function (module, exports, require, __dirname) {
'use strict';
// Computergegner für BANG!
const { TYPES, WEAPON_RANGE, k, rolesFor, buildDeck, MISSED_HAND } = require('./engine');

const BASE_VALUE = {
  BANG: 6, MISSED: 6, BEER: 7, PANIC: 7, CAT_BALOU: 6, DUEL: 5, INDIANS: 6, GENERAL_STORE: 4, STAGECOACH: 7, WELLS_FARGO: 8,
  GATLING: 8, SALOON: 5, DODGE: 7, PUNCH: 5, WHISKY: 6, TEQUILA: 5, BRAWL: 5, SPRINGFIELD: 6, RAG_TIME: 5, JAIL: 6, BARREL: 8,
  MUSTANG: 7, SCOPE: 6, REMINGTON: 5, REV_CARABINE: 5, DYNAMITE: 2, SCHOFIELD: 4, VOLCANIC: 4, WINCHESTER: 5, HIDEOUT: 6,
  BINOCULAR: 5, KNIFE: 5, DERRINGER: 6, PEPPERBOX: 6, BUFFALO_RIFLE: 6, HOWITZER: 7, IRON_PLATE: 6, BIBLE: 7, TEN_GALLON_HAT: 6,
  SOMBRERO: 6, PONY_EXPRESS: 7, CANTEEN: 6, CAN_CAN: 6, CONESTOGA: 6,
};
function cardValue(g, p, c) {
  const key = k(c);
  let v = BASE_VALUE[key] || 4;
  if (key === 'BEER' && p.life < p.maxLife) v += 2;
  if (key === 'BEER' && p.life <= 1) v += 3;
  if ((key === 'MISSED' || key === 'DODGE') && p.life <= 2) v += 2;
  return v;
}

// ---------- Schwer-Modus: Karten mitzählen (nur mit Infos, die am Tisch für alle sichtbar sind + eigene Hand) ----------
// Alle noch nicht gesehenen Karten = ganzes Deck minus Ablagestapel, ausliegende Karten und eigene Hand.
function unseen(g, p) {
  const seen = new Set();
  for (const c of g.discard) seen.add(c.id);
  for (const q of g.players) for (const c of q.table) seen.add(c.id);
  for (const c of p.hand) seen.add(c.id);
  const all = g.fullDeckCache || (g.fullDeckCache = buildDeck(g.dodgeCity));
  return all.filter(c => !seen.has(c.id));
}
// Wahrscheinlichkeit, dass q mindestens eine Karte aus keys auf der Hand hat (Ziehen ohne Zurücklegen)
function probHas(g, p, q, keys) {
  const u = unseen(g, p); const N = u.length; const h = q.hand.length;
  if (!h || !N) return 0;
  const m = u.filter(c => keys.includes(k(c))).length;
  let none = 1;
  for (let j = 0; j < Math.min(h, N); j++) none *= Math.max(0, (N - m - j)) / (N - j);
  return 1 - none;
}
function probGlueck(g, p) { const u = unseen(g, p); return u.length ? u.filter(c => c.s === 'glueck').length / u.length : 0.25; }
// Wie wahrscheinlich ist es, dass ein BANG! auf q durchkommt?
function hitChance(g, p, q) {
  let pass = 1 - probHas(g, p, q, MISSED_HAND);
  if (q.table.some(c => k(c) === 'BARREL') || g.ability(q, 'JOURDONNAIS')) pass *= (1 - probGlueck(g, p));
  if (q.table.some(c => ['IRON_PLATE', 'TEN_GALLON_HAT', 'SOMBRERO', 'BIBLE'].includes(k(c)))) pass *= 0.8;
  return pass;
}

// Wie feindlich ist q aus Sicht von p? > 0 = Gegner
function outlawish(g, q) {
  const sh = g.players.find(x => x.role === 'sheriff');
  if (!sh) return 0;
  const H = g.hostility;
  let s = 2 * ((H[q.i] || {})[sh.i] || 0);
  for (const r of g.players) if (r !== q && ((H[r.i] || {})[sh.i] || 0) > 0) s -= ((H[q.i] || {})[r.i] || 0);
  return s;
}
function enemyScore(g, p, q) {
  if (q === p || !q.alive) return -100;
  if (g.players.length === 3) {
    if (p.target === q.i) return 10;
    if (p.target == null) return 5;
    return q.target === p.i ? 3 : 1;
  }
  const known = q.revealed ? q.role : null;
  const os = outlawish(g, q);
  if (g.alive.length === 2) return 10;   // nur noch zwei übrig: immer Gegner
  const totalOutlaws = rolesFor(g.players.length).filter(r => r === 'outlaw').length;
  const outlawsLeft = totalOutlaws - g.players.filter(x => !x.alive && x.role === 'outlaw').length;
  switch (p.role) {
    case 'sheriff':
      if (known === 'deputy') return -50;
      if (!outlawsLeft) return 1 + Math.max(0, os);
      return os > 0 ? 3 + os : (os < 0 ? -2 : 0.5);
    case 'deputy':
      if (q.role === 'sheriff') return -100;
      if (!outlawsLeft) return 2 + Math.max(0, os);
      return os > 0 ? 3 + os : (os < 0 ? -2 : 0.2);
    case 'outlaw':
      if (q.role === 'sheriff') return 10;
      if (known === 'outlaw') return -50;
      if (g.hard && os >= 2) return -8;              // Schwer: wer den Sheriff beschossen hat, gehört zum eigenen Team
      return os < 0 ? 2 - os : (os > 0 ? -2 : 0.5);
    case 'renegade': {
      const othersAlive = g.alive.filter(x => x !== p && x.role !== 'sheriff').length;
      if (q.role === 'sheriff') return othersAlive ? (q.life <= 2 ? -10 : -1) : 10;
      return 1 + (os > 0 ? 1 : 0);
    }
  }
  return 0;
}
function bestTarget(g, p, ids, wantEnemy = true) {
  let best = null, bv = 0;
  for (const i of ids) {
    const q = g.players[i];
    let v = enemyScore(g, p, q);
    if (wantEnemy && v <= 0) continue;
    v += (q.maxLife - q.life) * 0.4 + (q.life <= 1 ? 2 : 0);
    if (g.hard && wantEnemy) v += hitChance(g, p, q) * 3 + (q.life <= 1 ? 2 : 0);   // Schwer: lieber dort schießen, wo es trifft und tötet
    if (!best || v > bv) { best = i; bv = v; }
  }
  return best == null ? null : { i: best, v: bv };
}

function decideTurn(g, p, req) {
  const cands = [];
  const hand = p.hand;
  const byId = id => hand.find(c => c.id === id) || p.table.find(c => c.id === id);
  const curRange = g.range(p);
  const others = g.others(p);
  const bangsInHand = hand.filter(c => k(c) === 'BANG').length;
  for (const m of req.moves) {
    if (m.act === 'discard') continue;
    if (m.act === 'ability') {
      let v = -1, target;
      if (m.ability === 'SID_KETCHUM' && p.life < p.maxLife && hand.length >= 3) v = 5;
      if (m.ability === 'CHUCK_WENGAM' && p.life >= 3 && hand.length < 3) v = 4;
      if (m.ability === 'JOSE_DELGADO') {
        const blues = hand.filter(c => TYPES[c.t].farbe === 'blau' && (!g.canPlaceOnTable(p, c) || (WEAPON_RANGE[k(c)] && WEAPON_RANGE[k(c)] <= curRange)));
        if (blues.length) v = 6;
      }
      if (m.ability === 'DOC_HOLYDAY' && hand.length >= 4) { const t = bestTarget(g, p, m.targets); if (t) { v = 4 + t.v * 0.3; target = t.i; } }
      if (m.ability === 'UNCLE_WILL' && hand.some(c => cardValue(g, p, c) <= 4)) v = 3.5;
      if (v > 0) cands.push({ v, a: { act: 'ability', ability: m.ability, target } });
      continue;
    }
    const c = byId(m.card); if (!c) continue;
    const key = k(c); const color = TYPES[c.t].farbe;
    let v = -1, target;
    const attackT = () => { const t = bestTarget(g, p, m.targets); if (t) { target = t.i; return t.v; } return null; };
    if (m.act === 'play' && (color === 'blau' || color === 'gruen') && key !== 'JAIL') {
      if (WEAPON_RANGE[key]) {
        const r = WEAPON_RANGE[key];
        if (key === 'VOLCANIC') v = bangsInHand >= 2 ? 8 : (curRange <= 1 && !g.weapon(p) ? 2 : -1);
        else v = r > curRange || (g.weapon(p) && k(g.weapon(p)) === 'VOLCANIC' && bangsInHand < 2) ? 5 + r : -1;
      } else if (key === 'DYNAMITE') v = (['outlaw', 'renegade'].includes(p.role) && p.life >= 4) ? 2 : -1;
      else v = { BARREL: 9, MUSTANG: 8, HIDEOUT: 7, SCOPE: 6, BINOCULAR: 5 }[key] || (color === 'gruen' ? 5.5 : 3);
    } else if (key === 'JAIL') { const t = attackT(); if (t != null) v = 6 + t * 0.3; }
    else if (['BANG', 'MISSED', 'PUNCH', 'SPRINGFIELD', 'KNIFE', 'DERRINGER', 'PEPPERBOX', 'BUFFALO_RIFLE'].includes(key)) {
      if (key === 'MISSED' && hand.filter(x => k(x) === 'MISSED').length <= 1 && bangsInHand === 0 && p.life <= 2) continue;
      const t = attackT(); if (t != null) {
        v = 7 + t * 0.4 - (key === 'SPRINGFIELD' ? 1 : 0);
        if (g.hard && target != null && ['BANG', 'PUNCH', 'SPRINGFIELD', 'KNIFE', 'DERRINGER', 'PEPPERBOX', 'BUFFALO_RIFLE'].includes(key)) {
          const hc = hitChance(g, p, g.players[target]);
          v += hc * 3 - 2;                           // wahrscheinliche Treffer zuerst, sicher abgewehrte nach hinten
          if (hc < 0.25 && p.hand.length <= 4) v -= 3;
        }
      }
    } else if (key === 'DUEL') {
      const t = attackT();
      if (t != null) {
        v = bangsInHand >= 1 ? 5 + t * 0.3 : 2;
        if (g.hard && target != null) { const qq = g.players[target]; v += (bangsInHand - 1) * 1.2 - probHas(g, p, qq, ['BANG']) * 3 * (qq.hand.length > bangsInHand ? 1.3 : 0.6); }
      }
    }
    else if (['GATLING', 'HOWITZER', 'INDIANS'].includes(key)) {
      let s = 0; for (const q of others) { const e = enemyScore(g, p, q); s += e > 0 ? 3 : (e < -1 ? -3 : 0); }
      if (s > 0) v = 6 + s * 0.5;
    } else if (['STAGECOACH', 'WELLS_FARGO', 'PONY_EXPRESS'].includes(key)) v = key === 'STAGECOACH' ? 10 : 11;
    else if (key === 'BEER' || key === 'CANTEEN') v = 9 + (p.life <= 1 ? 5 : 0);
    else if (key === 'WHISKY') v = (p.maxLife - p.life >= 1 && hand.length >= 3) ? 8 : -1;
    else if (key === 'TEQUILA') {
      if (hand.length >= 3) { if (m.targets.includes(p.i)) { v = 7; target = p.i; } else { const fr = m.targets.find(i => enemyScore(g, p, g.players[i]) < -1); if (fr != null) { v = 4; target = fr; } } }
    } else if (key === 'SALOON') {
      let s = 0; for (const q of g.alive) if (q.life < q.maxLife) s += q === p ? 2 : (enemyScore(g, p, q) > 0 ? -1 : 1);
      if (s > 0) v = 5 + s;
    } else if (['PANIC', 'CAT_BALOU', 'CAN_CAN', 'CONESTOGA', 'RAG_TIME'].includes(key)) {
      if (m.targets.includes(p.i) && p.table.some(x => ['JAIL', 'DYNAMITE'].includes(k(x)))) { v = 9; target = p.i; }
      else { const t = attackT(); if (t != null) v = 6 + t * 0.3 - (key === 'RAG_TIME' ? 1 : 0); }
    } else if (key === 'BRAWL') {
      let s = 0; for (const q of others) if (q.hand.length + q.table.length) s += enemyScore(g, p, q) > 0 ? 2 : -1;
      if (s > 0) v = 5 + s * 0.5;
    } else if (key === 'GENERAL_STORE') v = 4;
    if (v > 0) cands.push({ v, a: { act: m.act, card: m.card, target } });
  }
  cands.sort((a, b) => b.v - a.v);
  if (!cands.length) return { act: 'end' };
  const a = cands[0].a;
  const m = req.moves.find(x => x.act === a.act && x.card === a.card && x.ability === a.ability);
  if (m && m.targets.length && !m.targets.includes(a.target)) a.target = m.targets[0];
  return a;
}

function pickN(opts, n, score) {
  return opts.slice().sort((a, b) => score(b) - score(a)).slice(0, n).map(o => o.id);
}

function decideChoose(g, p, req) {
  const want = Math.max(...req.counts);
  const min = Math.min(...req.counts);
  const cardOf = o => o.card ? { id: o.card.id, t: o.card.t, s: o.card.s } : null;
  const val = o => { const c = cardOf(o); return c ? cardValue(g, p, c) : 0; };
  switch (req.purpose) {
    case 'discard': return { pick: pickN(req.options, want, o => -val(o)) };
    case 'give': return { pick: pickN(req.options, want, o => -val(o)) };
    case 'keep': case 'store': return { pick: pickN(req.options, want, val) };
    case 'missed': case 'indians': case 'extremis': {
      if (req.options.length >= want) return { pick: pickN(req.options, want, o => -val(o)) };
      return { pick: [] };
    }
    case 'duel': {
      if (!req.options.length) return { pick: [] };
      return { pick: pickN(req.options, 1, o => -val(o)) };
    }
    case 'extract': {
      const dyn = /Dynamit/.test(req.title);
      return { pick: pickN(req.options, 1, o => { const s = o.card && o.card.s; return dyn ? (s === 'dynamit' ? -1 : 1) : (s === 'glueck' ? 1 : 0); }) };
    }
    case 'target_card': {
      const owner = g.players[req.owner];
      if (owner === p) return { pick: pickN(req.options, 1, o => { const c = cardOf(o); return c && ['JAIL', 'DYNAMITE'].includes(k(c)) ? 10 : -val(o); }) };
      return { pick: pickN(req.options, 1, o => o.id === 'hand' ? 5.5 : (val(o) + (['BARREL', 'MUSTANG', 'HIDEOUT', 'SCOPE'].includes(k(cardOf(o))) ? 2 : 0) - (k(cardOf(o)) === 'JAIL' || k(cardOf(o)) === 'DYNAMITE' ? 8 : 0))) };
    }
    case 'vera': {
      const pref = ['SLAB_THE_KILLER', 'WILLY_THE_KID', 'PIXIE_PETE', 'JOURDONNAIS', 'BILL_NOFACE', 'BART_CASSIDY', 'ELENA_FUENTE'];
      return { pick: pickN(req.options, 1, o => { const j = pref.indexOf(o.id.slice(1)); return j < 0 ? 0 : 10 - j; }) };
    }
    case 'jesse': return { pick: pickN(req.options, 1, o => o.id === 'deck' ? 0.5 : (enemyScore(g, p, g.players[+o.id.slice(1)]) > 0 ? 2 + g.players[+o.id.slice(1)].hand.length * 0.1 : -1)) };
    case 'pedro': return { pick: pickN(req.options, 1, o => o.id === 'deck' ? 5.5 : val(o)) };
    case 'pat': return { pick: pickN(req.options, 1, o => o.id === 'normal' ? 6 : val(o) + (enemyScore(g, p, g.players[o.owner]) > 0 ? 2 : -3)) };
  }
  return { pick: req.options.slice(0, min).map(o => o.id) };
}

function decide(g, p, req) {
  if (req.type === 'turn') return decideTurn(g, p, req);
  return decideChoose(g, p, req);
}

module.exports = { decide, enemyScore, cardValue };

});
def("hint", function (module, exports, require, __dirname) {
'use strict';
// Tipp für Neulinge: nutzt die Entscheidung des Computergegners (ai.js) und erklärt sie verständlich.
// Läuft im Server und im Browser (gleicher Code). Der Tipp wird nur auf Klick berechnet, nie automatisch.
const AI = require('./ai');
const { TYPES, WEAPON_RANGE, k, cname, ROLE_NAMES } = require('./engine');

const ABILITY_TXT = {
  CHUCK_WENGAM: 'Mit deiner Fähigkeit gibst du 1 Lebenspunkt ab und ziehst dafür 2 Karten. Du hast genug Lebenspunkte und wenig Handkarten.',
  DOC_HOLYDAY: 'Mit deiner Fähigkeit wirfst du 2 Karten ab und schießt dafür auf einen Gegner. Du hast viele Handkarten.',
  JOSE_DELGADO: 'Mit deiner Fähigkeit wirfst du eine blaue Karte ab und ziehst 2 Karten. Du hast blaue Karten, die dir gerade wenig nützen.',
  SID_KETCHUM: 'Mit deiner Fähigkeit wirfst du 2 Karten ab und bekommst 1 Lebenspunkt. Du hast Lebenspunkte verloren und genug Karten.',
  UNCLE_WILL: 'Mit deiner Fähigkeit spielst du eine Karte mit geringem Wert als General Store.',
};

// Warum ist q ein Gegner? Nur mit Wissen, das auch ein Mensch am Tisch hat (offene Rollen, bisherige Schüsse).
function whyTarget(g, p, q) {
  const sh = g.players.find(x => x.role === 'sheriff');
  if (g.players.length === 3) return p.target === q.i ? `Im Spiel zu dritt hat jeder ein festes Ziel: deins ist ${q.name}.` : `${q.name} hat dich als Ziel oder ist ein möglicher Gegner.`;
  if (g.alive.length === 2) return `Nur noch ihr zwei seid übrig, ${q.name} ist dein Gegner.`;
  if (p.role === 'outlaw' && q.role === 'sheriff') return 'Du bist Gesetzloser: Dein Ziel ist der Sheriff.';
  if (p.role === 'renegade') {
    if (q.role === 'sheriff') return 'Nur noch du und der Sheriff sind übrig, jetzt musst du ihn ausschalten.';
    return `Als Kopfgeldjäger musst du erst die anderen ausschalten, bevor der Sheriff drankommt. ${q.name} ist ein möglicher Gegner.`;
  }
  const H = g.hostility;
  if (sh && ((H[q.i] || {})[sh.i] || 0) > 0 && (p.role === 'sheriff' || p.role === 'deputy')) return `${q.name} hat auf den Sheriff geschossen und wirkt deshalb wie ein Gegner.`;
  if (p.role === 'outlaw') return `${q.name} wirkt nach dem bisherigen Spielverlauf nicht wie ein Verbündeter.`;
  return `${q.name} wirkt nach dem bisherigen Spielverlauf wie ein Gegner.`;
}

function cardName(c) { return c ? cname(c) : ''; }

function turnHint(g, p, req, ans) {
  const lines = []; const out = { cardIds: [], optionIds: [], target: null };
  const limitTxt = () => `Am Ende deines Zuges darfst du nur so viele Karten behalten, wie du Lebenspunkte hast (${p.life}). Du hast ${p.hand.length}.`;
  if (ans.act === 'end') {
    out.end = true;
    lines.push('Mein Rat: Beende deinen Zug. Keine deiner spielbaren Karten bringt dir gerade einen Vorteil.');
    if (p.hand.length > p.life) lines.push(limitTxt() + ' Das Spiel fragt dich danach, welche du abwirfst.');
    else lines.push('Deine Handkarten bleiben für den nächsten Zug erhalten.');
    return { title: 'Tipp: Zug beenden', lines, ...out };
  }
  if (ans.act === 'ability') {
    lines.push(ABILITY_TXT[ans.ability] || 'Nutze deine Fähigkeit.');
    out.ability = ans.ability;
    if (ans.target != null) { out.target = ans.target; lines.push(whyTarget(g, p, g.players[ans.target])); }
    return { title: 'Tipp: Fähigkeit nutzen', lines, ...out };
  }
  const c = g.findCard(p, ans.card);
  if (!c) return null;
  const key = k(c); const farbe = TYPES[c.t].farbe;
  out.cardIds.push(c.id);
  const tg = ans.target != null ? g.players[ans.target] : null;
  if (tg) out.target = tg.i;
  const verb = tg && tg !== p ? ` auf ${tg.name}` : '';
  const title = `Tipp: ${cardName(c)}${verb} spielen`;
  const cur = g.range(p);
  const bangs = p.hand.filter(x => k(x) === 'BANG').length;
  const att = () => tg ? (tg === p ? 'Du spielst sie auf dich selbst.' : whyTarget(g, p, tg) + (g.inRange(p, tg) ? ` ${tg.name} ist in deiner Reichweite.` : '')) : '';
  if ((farbe === 'blau' || farbe === 'gruen') && key !== 'JAIL' && ans.act === 'play') {
    if (WEAPON_RANGE[key]) {
      if (key === 'VOLCANIC') lines.push(bangs >= 2 ? 'Du hast mehrere BANG! auf der Hand. Mit Volcanic darfst du beliebig viele davon in einem Zug spielen.' : 'Volcanic erlaubt beliebig viele BANG! pro Zug.');
      else lines.push(`Diese Waffe hat Reichweite ${WEAPON_RANGE[key]}, deine jetzige ${cur}. Mit größerer Reichweite erreichst du mehr Mitspieler.`);
    } else if (key === 'BARREL') lines.push('Das Fass schützt dich: Wirst du beschossen, ziehst du eine Karte. Bei einem Glück-Symbol zählt es wie ein FEHLSCHUSS!. Es bleibt liegen.');
    else if (key === 'MUSTANG' || key === 'HIDEOUT') lines.push('Die anderen sehen dich einen Platz weiter weg und treffen dich schwerer. Die Karte bleibt vor dir liegen.');
    else if (key === 'SCOPE' || key === 'BINOCULAR') lines.push('Alle anderen sind für dich einen Platz näher, du erreichst sie leichter. Die Karte bleibt vor dir liegen.');
    else if (key === 'DYNAMITE') lines.push('Dynamit explodiert mit 3 Schaden, wenn du beim Ziehen ein Dynamit-Symbol erwischst, sonst wandert es weiter. Nur sinnvoll, wenn du viele Lebenspunkte hast. Das ist ein Risiko.');
    else lines.push('Diese Karte bleibt vor dir liegen und hilft dir dauerhaft. Sie hat nach meiner Einschätzung gerade einen guten Wert.');
    if (farbe === 'gruen') lines.push('Grüne Karten sind erst ab deinem nächsten Zug benutzbar.');
    return { title: `Tipp: ${cardName(c)} auslegen`, lines, ...out };
  }
  if (ans.act === 'green') lines.push('Diese grüne Karte kannst du jetzt benutzen.');
  switch (key) {
    case 'JAIL': lines.push(`Das Gefängnis setzt ${tg ? tg.name : 'den Gegner'} aus: Er zieht zu Beginn seines Zuges eine Karte. Nur bei einem Glück-Symbol ist er frei.`); lines.push(att()); break;
    case 'BEER': case 'CANTEEN': lines.push(p.life < p.maxLife ? `Du hast nur ${p.life} von ${p.maxLife} Lebenspunkten. ${cardName(c)} gibt dir 1 Lebenspunkt zurück.` : `${cardName(c)} gibt 1 Lebenspunkt zurück.`); break;
    case 'WHISKY': lines.push('Whisky gibt dir 2 Lebenspunkte zurück. Dafür wirfst du eine zusätzliche Karte ab. Du hast genug Karten und fehlende Lebenspunkte.'); break;
    case 'TEQUILA': lines.push('Tequila gibt 1 Lebenspunkt zurück. Dafür wirfst du eine zusätzliche Karte ab.'); if (tg) lines.push(tg === p ? 'Du heilst dich selbst.' : `${tg.name} ist ein Verbündeter, den du heilst.`); break;
    case 'SALOON': lines.push('Saloon gibt allen Spielern 1 Lebenspunkt, auch dir. Es hilft mehr deinen Verbündeten als deinen Gegnern.'); break;
    case 'DUEL': lines.push(bangs >= 1 ? 'Du hast BANG! auf der Hand. Das gibt dir im Duell gute Chancen: Abwechselnd werft ihr BANG! ab, wer zuerst keines hat, verliert 1 Lebenspunkt.' : 'Ein Duell ist riskant ohne BANG! auf der Hand.'); lines.push(att()); break;
    case 'GATLING': case 'HOWITZER': case 'INDIANS': lines.push(`${cardName(c)} trifft alle anderen Spieler. Nach meiner Einschätzung sind unter ihnen mehr Gegner als Verbündete.`); break;
    case 'STAGECOACH': case 'WELLS_FARGO': case 'PONY_EXPRESS': lines.push('Neue Karten ziehen kostet dich nichts und gibt dir mehr Auswahl.'); break;
    case 'GENERAL_STORE': lines.push('Jeder bekommt eine Karte, du wählst als Erster.'); break;
    case 'PANIC': case 'CAT_BALOU': case 'CAN_CAN': case 'CONESTOGA': case 'RAG_TIME': {
      if (tg === p) lines.push('Du hast Gefängnis oder Dynamit vor dir liegen. Damit wirfst oder nimmst du es dir selbst weg.');
      else { lines.push(key === 'PANIC' || key === 'CONESTOGA' || key === 'RAG_TIME' ? 'Du nimmst dem Gegner eine Karte weg.' : 'Der Gegner muss eine Karte abwerfen.'); lines.push(att()); }
      break;
    }
    case 'BRAWL': lines.push('Schlägerei: Alle anderen müssen eine Karte abwerfen. Das trifft mehr Gegner als Verbündete.'); break;
    default:
      if (['BANG', 'MISSED', 'PUNCH', 'SPRINGFIELD', 'KNIFE', 'DERRINGER', 'PEPPERBOX', 'BUFFALO_RIFLE'].includes(key)) {
        lines.push('Damit schießt du: Dein Gegner verliert 1 Lebenspunkt, wenn er sich nicht mit FEHLSCHUSS! verteidigt.'); lines.push(att());
      } else lines.push('Diese Karte hat nach der Computer-Logik gerade den höchsten Wert.');
  }
  if (TYPES[c.t].farbe === 'braun' && !['BANG'].includes(key)) lines.push('Braune Karten wirken einmal und gehen danach auf den Ablagestapel.');
  return { title, lines: lines.filter(Boolean), ...out };
}

function chooseHint(g, p, req, ans) {
  const lines = []; const optionIds = ans.pick || [];
  const names = optionIds.map(id => { const o = req.options.find(x => x.id === id); return o ? o.label : id; });
  const out = { cardIds: [], optionIds, target: null };
  const none = !optionIds.length;
  switch (req.purpose) {
    case 'missed':
      if (none) { lines.push('Du hast keine Karte, mit der du dich verteidigen kannst. Wähle „' + (req.none || 'Nichts davon') + '“ und nimm den Schaden hin.'); return { title: 'Tipp: Schaden hinnehmen', lines, ...out }; }
      lines.push(`Du wirst beschossen. Mit ${names.join(' und ')} verhinderst du den Schaden und behältst 1 Lebenspunkt. Du hast die Karte auf der Hand, nutze sie.`);
      return { title: 'Tipp: verteidigen', lines, ...out };
    case 'indians':
      if (none) { lines.push('Du hast kein BANG!. Wähle „' + (req.none || 'Nichts davon') + '“ und verliere 1 Lebenspunkt.'); return { title: 'Tipp: Schaden hinnehmen', lines, ...out }; }
      lines.push(`Wirf ${names.join(' und ')} ab, dann verlierst du keinen Lebenspunkt.`); return { title: 'Tipp: BANG! abwerfen', lines, ...out };
    case 'duel':
      if (none) { lines.push('Du hast kein BANG! mehr. Gib auf und verliere 1 Lebenspunkt.'); return { title: 'Tipp: aufgeben', lines, ...out }; }
      lines.push(`Lege ${names.join(' und ')} ab, dann muss dein Gegner reagieren. Wer zuerst kein BANG! hat, verliert 1 Lebenspunkt.`); return { title: 'Tipp: im Duell weiterspielen', lines, ...out };
    case 'discard':
      lines.push(`Du musst Karten abwerfen. Ich würde ${names.join(' und ')} abwerfen, denn das sind nach meiner Einschätzung deine Karten mit dem geringsten Nutzen.`); return { title: 'Tipp: abwerfen', lines, ...out };
    case 'give': lines.push(`Gib ${names.join(' und ')} ab: Das sind deine Karten mit dem geringsten Nutzen.`); return { title: 'Tipp: Karte abgeben', lines, ...out };
    case 'keep': case 'store': lines.push(`Wähle ${names.join(' und ')}: Das sind die Karten mit dem höchsten Nutzen für dich.`); return { title: 'Tipp: Karte wählen', lines, ...out };
    case 'extract': lines.push('Hier entscheidet das Symbol der gezogenen Karte. Ich würde die Karte wählen, die für dich am besten ausgeht: ' + names.join(', ') + '.'); return { title: 'Tipp: Karte ziehen', lines, ...out };
    case 'target_card': lines.push(`Ich würde ${names.join(' und ')} nehmen. Eine Handkarte ist unbekannt, eine ausliegende Karte siehst du. Gefängnis und Dynamit wirft man sich am besten selbst weg.`); return { title: 'Tipp: Karte wählen', lines, ...out };
    default:
      lines.push(none ? 'Ich würde hier nichts wählen.' : `Meine Wahl wäre: ${names.join(', ')}.`);
      lines.push('Das ist die Wahl, die der Computer an deiner Stelle treffen würde.');
      return { title: 'Tipp', lines, ...out };
  }
}

// Gibt den Tipp für Spieler pi zurück oder null, wenn der Spieler gerade nichts entscheiden muss.
function hintFor(g, pi) {
  const pd = g.pending;
  if (!pd || pd.p !== pi) return null;
  const p = g.players[pi];
  const ans = AI.decide(g, p, pd.req);
  if (!ans) return null;
  const res = pd.req.type === 'turn' ? turnHint(g, p, pd.req, ans) : chooseHint(g, p, pd.req, ans);
  if (!res) return null;
  res.id = pd.id;
  return res;
}

module.exports = { hintFor };

});
  window.BangMods = { engine: req('engine'), ai: req('ai'), hint: req('hint') };
})();
