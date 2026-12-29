// Regeln: Nordpfad, Polarstern-Cup, Karrierebuch, Spielzeit
"use strict";
const PTH = 300, PST = 400; // Gegnernummern: 48 Teams am Nordpfad, sieben Klubs im Polarstern-Cup

/* ---------- Besondere Regeln am Nordpfad ---------- */
const NRULE = {
  kurz:   { n: "Kurze Drittel",    t: "Jedes Drittel dauert nur zehn Minuten.", rule: { len: 600 } },
  luft:   { n: "Dünne Luft",       t: "Alle Blöcke ermüden fast doppelt so schnell.", rule: { drain: 1.8 } },
  feuer:  { n: "Offenes Visier",   t: "Beide Teams schießen aus allen Lagen.", rule: { storm: 1 } },
  straf:  { n: "Volle Strafbank",  t: "Dreimal so viele Strafzeiten wie sonst.", rule: { pen: 3 } },
  schnee: { n: "Schneetreiben",    t: "Schnee bremst die Scheibe. Einmal pro Drittel darfst du räumen lassen.", rule: { snow: 1 } },
  nebel:  { n: "Dichter Nebel",    t: "Pässe kommen schlechter an, und Torhüter sehen Schüsse spät.", rule: { fog: 1 } },
  glatt:  { n: "Spiegelglatt",     t: "Die Scheibe ist schwer zu halten. Fast jeder Scheibengewinn wird zum Konter.", rule: { slick: 1 } },
  still:  { n: "Stille Bande",     t: "Taktiken sind für beide Teams verboten.", rule: { nt: 1 } },
  rueck:  { n: "Kalter Start",     t: "Ihr beginnt mit einem Rückstand von 0:1.", rule: { lead: [0, 1] } },
  rueck2: { n: "Eiskalter Start",  t: "Ihr beginnt mit einem Rückstand von 0:2.", rule: { lead: [0, 2] } },
  drei:   { n: "Wer zuerst drei hat", t: "Das dritte Tor eines Teams beendet das Spiel.", rule: { first: 3 } },
  eins:   { n: "Nur ein Drittel",  t: "Nach zwanzig Minuten ist Schluss. Bei Gleichstand gibt es Verlängerung.", rule: { per: 1 } },
  so:     { n: "Penaltykönig",     t: "Es gibt nur das Penaltyschießen.", rule: { so: 1 } },
  laut:   { n: "Tobende Ränge",    t: "Der Gegner startet mit vollem Momentum.", rule: { mom: -80 } },
  wand:   { n: "Riese im Tor",     t: "Der Torhüter des Gegners ist deutlich stärker als sein Team.", co: { gk: 8 } },
  mauer:  { n: "Beton angerührt",  t: "Der Gegner verteidigt mit allem, was er hat.", co: { def: 6, off: -3 } },
  sturm:  { n: "Angriffswelle",    t: "Der Gegner stürmt und lässt hinten Lücken.", co: { off: 6, def: -4 } },
  jung:   { n: "Junges Gemüse",    t: "Nur Spieler unter 23 Jahren.", f: p => p.age > 0 && p.age < 23 },
  alt:    { n: "Alte Haudegen",    t: "Nur Spieler ab 29 Jahren.", f: p => p.age >= 29 },
  rost:   { n: "Ohne Glanz",       t: "Nur Stahl- und Frost-Karten.", f: p => p.ovr < 80 && !p.legend },
  zwei:   { n: "Zweite Reihe",     t: "Niemand aus deiner Stammaufstellung.", f: p => !S.line.b.flat().includes(p.id) && S.line.g !== p.id },
  tundra: { n: "Tundra-Trikots",   t: "Nur Karten aus Klubs der Tundra-Seite.", f: p => p.club > 7 },
  nord:   { n: "Nordlandtreue",    t: "Nur Spieler aus Skarland, Routavia und Firnland.", f: p => [0, 1, 3].includes(p.nat) },
  neu:    { n: "Frische Gesichter", t: "Nur Karten mit höchstens zehn Einsätzen.", f: p => !S.own[p.id] || S.own[p.id].gp <= 10 },
};
// Zusatzziele: q fasst das Spiel zusammen
const NGOAL = {
  diff:  { t: n => `Gewinne mit mindestens ${n} Toren Vorsprung`, f: (q, n) => q.me - q.op >= n },
  goals: { t: n => `Erziele mindestens ${n} Tore`, f: (q, n) => q.me >= n },
  ga:    { t: n => n ? n === 1 ? "Kassiere höchstens ein Gegentor" : `Kassiere höchstens ${n} Gegentore` : "Kassiere kein Gegentor", f: (q, n) => q.op <= n },
  hits:  { t: n => `Fahre ${n} Checks`, f: (q, n) => q.hits >= n },
  saves: { t: n => `Halte ${n} Schüsse`, f: (q, n) => q.saves >= n },
  shots: { t: n => `Schieße ${n}-mal aufs Tor`, f: (q, n) => q.shots >= n },
  pim:   { t: n => n ? `Sammle höchstens ${n} Strafminuten` : "Bleib ohne Strafe", f: (q, n) => q.pim <= n },
  pp:    { t: n => n === 1 ? "Triff in Überzahl" : `Triff ${n}-mal in Überzahl`, f: (q, n) => q.g.filter(g => g.pp).length >= n },
  b3:    { t: () => "Triff, während Block 3 auf dem Eis ist", f: (q, n) => q.g.filter(g => g.blk === 2).length >= n },
  def:   { t: () => "Lass einen Verteidiger treffen", f: (q, n) => q.g.filter(g => g.pos === "V").length >= n },
  scor:  { t: n => `Lass ${n} verschiedene Spieler treffen`, f: (q, n) => new Set(q.g.map(g => g.by)).size >= n },
  first: { t: () => "Schieß das erste Tor des Spiels", f: q => !!q.all[0] && q.all[0].team === 0 },
  p1:    { t: () => "Führe nach dem ersten Drittel", f: q => !!q.p[0] && q.p[0][0] > q.p[0][1] },
  reg:   { t: () => "Gewinne ohne Verlängerung", f: q => !q.ot },
  nt:    { t: () => "Gewinne ohne eine einzige Taktik", f: q => !q.tac },
  two:   { t: n => n === 2 ? "Lass einen Spieler zweimal treffen" : "Lass einen Spieler dreimal treffen", f: (q, n) => { const c = {}; q.g.forEach(g => c[g.by] = (c[g.by] || 0) + 1); return Math.max(0, ...Object.values(c)) >= n; } },
  late:  { t: () => "Triff im letzten Drittel", f: q => q.g.some(g => g.per === 3) },
  so:    { t: () => "Gewinne das Penaltyschießen mit zwei Treffern Vorsprung", f: (q, n) => !!q.ps && q.ps[0] - q.ps[1] >= n },
  so1:   { t: () => "Lass höchstens einen Penalty rein", f: (q, n) => !!q.ps && q.ps[1] <= n },
};
const ngText = ([k, n]) => NGOAL[k].t(n);

/* ---------- Die sechs Gegenden ---------- */
const REG = [
  { n: "Birkenbucht",   lo: 64, hi: 70,   d: "Kleine Häfen, dünnes Eis und viel Herz",
    t: "Hier hat alles angefangen. Früher zog eine Mannschaft von Bucht zu Bucht und spielte um die Krone des Nordens. Als sie zerbrach, nahm jede Gegend einen Splitter mit.",
    c: { fn: "Ragna", ln: "Kielholt" }, q: ["Den Splitter? Den hatten schon meine Großeltern im Netz. Hol ihn dir, wenn du kannst.", "Sauber gespielt. Nimm ihn mit, bei uns hat er lange genug nach Fisch gerochen."] },
  { n: "Nebelwald",     lo: 72, hi: 78,   d: "Wo man die Scheibe erst hört und dann sieht",
    t: "Im Nebelwald brennen die Laternen auch am Mittag. Verlass dich auf deine Blöcke, nicht auf deine Augen.",
    c: { fn: "Ansgar", ln: "Moosrain" }, q: ["Wir haben euch schon gehört, da wart ihr noch zwei Täler entfernt.", "Der Wald hat zugesehen und nickt. Der zweite Splitter gehört euch."] },
  { n: "Kupfertal",     lo: 79, hi: 84.5,   d: "Funken, Dampf und Schultern wie Schränke",
    t: "Unter Tage wird jede Schicht mit einem Spiel beendet. Die Leute hier sind freundlich, ihre Checks sind es nicht.",
    c: { fn: "Griet", ln: "Stollenbeck" }, q: ["Wer hier gewinnt, hat sich den Helm verdient. Setz schon mal einen auf.", "Das war ehrliche Arbeit. Der Splitter liegt in der Werkzeugkiste, ganz unten."] },
  { n: "Gletscherpass", lo: 85, hi: 90,   d: "Dünne Luft und blankes Blau",
    t: "Über den Pass kommt nur, wer sich seine Kraft einteilt. Wechsle früh, atme tief und schau nicht nach unten.",
    c: { fn: "Loris", ln: "Spaltenweit" }, q: ["Man sagt, uns gibt es gar nicht. Frag nach dem Spiel noch einmal.", "Ihr dürft allen erzählen, dass es uns gibt. Und dass ihr gewonnen habt."] },
  { n: "Donnerküste",   lo: 89.5, hi: 94, d: "Jede Welle klatscht Beifall, nur nicht für euch",
    t: "Draußen an den Klippen spielen sie, bis die Gischt gefriert. Fünf Splitter klirren schon in meiner Tasche, wenn wir hier fertig sind.",
    c: { fn: "Malin", ln: "Brecher" }, q: ["Der Sturm steht auf unserer Seite. Wir haben ihn gefragt.", "Sogar der Donner ist kurz still. Hier ist euer Splitter, haltet ihn gut fest."] },
  { n: "Lichterfeld",   lo: 94, hi: 98,   d: "Am Ende der Karte beginnt das Nordlicht",
    t: "Hinter dem letzten Zaun liegt das älteste Eis der Welt. Hier wartet das Team, das die Krone zuletzt getragen hat.",
    c: { fn: "Isbrand", ln: "Urfrost" }, q: ["Wir haben sehr lange auf jemanden gewartet, der so spielt wie ihr. Zeigt es uns.", "Dann ist die Krone wieder ganz. Tragt sie nicht im Schrank, sondern aufs Eis."] },
];
// Ort, Name, Wappen, zwei Farben, Regeln, zwei Zusatzziele, ein Satz von Hilde
const ST = (city, nick, crest, a, b, r, g1, g2, t) => ({ city, nick, crest, a, b, r: r ? r.split(" ") : [], g: [g1, g2], t });
const STN = [
  ST("Birkensteg",   "Netzflicker",     "anker",     "#2f6b7d", "#f3e6c8", "",            ["goals", 3], ["diff", 2], "Zum Warmwerden ein Freundschaftsspiel zwischen zwei Fischkuttern."),
  ST("Kräuteracker", "Stachler",        "igel",      "#5f7a2a", "#f7ebc0", "kurz",        ["first", 1], ["ga", 1], "Die haben noch Heu im Stall, also geht es schnell."),
  ST("Mühlbach",     "Nachtwächter",    "laterne",   "#3c3f52", "#ffd36b", "",            ["b3", 1], ["hits", 9], "Sie sind immer wach, aber selten schnell."),
  ST("Fischerkai",   "Scherenhände",    "hummer",    "#b5433f", "#ffe8cf", "rueck",       ["reg", 1], ["scor", 3], "Hier zählt der Fang vom Vortag als Führung. Frag nicht."),
  ST("Weidengrund",  "Quakfrösche",     "kroete",    "#4f8a3c", "#f0f2b8", "feuer",       ["goals", 5], ["saves", 20], "Laut, fröhlich und aus jeder Lage gefährlich."),
  ST("Föhrenhag",    "Waldschrate",     "tanne",     "#2e5a4a", "#e9dcae", "drei",        ["ga", 1], ["p1", 1], "Drei Tore, dann ruft die Suppe."),
  ST("Postbrücke",   "Schlepper",       "lok",       "#7b4a3a", "#ffd98a", "schnee",      ["goals", 4], ["def", 1], "Bei Schnee fährt hier kein Zug, aber gespielt wird immer."),
  ST("Birkenbucht",  "Treibholzer",     "steuer",    "#1d4f6e", "#f0d9a8", "laut",        ["diff", 2], ["ga", 2], "Der ganze Hafen steht am Rand und singt."),

  ST("Käuzchenried", "Nachtrufer",      "eule",      "#4d3f6b", "#e6dcc0", "nebel",       ["first", 1], ["shots", 26], "Sie rufen sich die Scheibe zu, statt hinzusehen."),
  ST("Fuchsgraben",  "Rotschwänze",     "fuchs",     "#b8562a", "#fff0d8", "jung",        ["goals", 3], ["two", 2], "Hier spielen nur die Jungen, die Alten kochen Punsch."),
  ST("Sumpfkate",    "Moorgeister",     "irrlicht",  "#2b5b52", "#cdf27a", "still",       ["reg", 1], ["b3", 1], "Wer an der Bande ruft, weckt den Sumpf. Also bleibt es still."),
  ST("Pechhütte",    "Köhler",          "laterne",   "#2d2a2a", "#ff9d4a", "luft",        ["p1", 1], ["goals", 4], "Rauch in der Lunge, Kohle unter den Kufen."),
  ST("Igelloh",      "Borstenvieh",     "igel",      "#6d4b34", "#f3d9a0", "straf",       ["pp", 1], ["pim", 6], "Sie halten, haken und entschuldigen sich danach."),
  ST("Krähenhorst",  "Rabauken",        "dohle",     "#39424f", "#d8dfe8", "tundra",      ["hits", 10], ["diff", 2], "Die lassen nur Leute von der Tundra-Seite aufs Eis."),
  ST("Farnkuhle",    "Unken",           "kroete",    "#5a6b2a", "#ffd9a0", "nebel rueck", ["reg", 1], ["saves", 24], "Eine Unke hat das Ergebnis schon vorhergesagt."),
  ST("Nebelwald",    "Geweihwächter",   "hirsch",    "#24473a", "#e9c987", "nebel",       ["ga", 2], ["scor", 3], "Zwölf Laternen, elf Schatten und ein sehr großer Hirsch."),

  ST("Schachtende",  "Grubenlampen",    "laterne",   "#43352b", "#ffcf4a", "eins",        ["diff", 2], ["ga", 0], "Die Pause zwischen zwei Schichten dauert genau ein Drittel."),
  ST("Schlackenhof", "Feuermolche",     "salamander", "#c0401f", "#2a1c1c", "feuer",      ["goals", 6], ["pp", 1], "Hier wird geschossen, bis das Eis glüht."),
  ST("Erzwaage",     "Schmiedegesellen", "amboss",   "#4b4f58", "#f0a45c", "straf",       ["hits", 14], ["pp", 2], "Sie schlagen nur auf Metall. Meistens."),
  ST("Lorengleis",   "Stellwärter",     "lok",       "#5c6e3a", "#ffe6a6", "rost",        ["reg", 1], ["b3", 1], "Glänzende Karten kommen hier nicht durch die Schranke."),
  ST("Gussheim",     "Klöppler",        "glocke",    "#a8742a", "#fff0cc", "wand",        ["goals", 3], ["shots", 30], "Im Tor steht ein Kerl, der sonst Glocken trägt."),
  ST("Funkenschlucht", "Zündler",       "blitz",     "#7a2f5a", "#ffd23f", "drei",        ["ga", 0], ["first", 1], "Kurze Lunte, kurzes Spiel."),
  ST("Haldenkopf",   "Steiger",         "gipfel",    "#5a4a3c", "#e8d6b4", "alt",         ["saves", 24], ["diff", 2], "Unter dreißig gilt man hier noch als Lehrling."),
  ST("Kupfertal",    "Wühlmäuse",       "maulwurf",  "#8a4a26", "#ffdca8", "mauer laut",  ["hits", 12], ["ga", 2], "Sie graben sich vor dem Tor ein. Wortwörtlich."),

  ST("Firnsattel",   "Seilschaft",      "gipfel",    "#2c6a9a", "#f4f8fb", "luft",        ["late", 1], ["diff", 2], "Oben ist die Luft dünn, und die Beine werden schwer."),
  ST("Steilkamm",    "Kraxler",         "steinbock", "#6a5a4a", "#e6eef2", "glatt",       ["goals", 4], ["scor", 4], "Hier fällt sogar der Schiedsrichter um."),
  ST("Schneeloch",   "Wiesel",          "hermelin",  "#e4ecef", "#2c6a7a", "zwei",        ["reg", 1], ["goals", 3], "Eure Stars tragen heute das Gepäck. Andere sind dran."),
  ST("Eisgrotte",    "Blaulichter",     "irrlicht",  "#1f5f8a", "#a8f0f2", "so",          ["so", 2], ["so1", 1], "In der Grotte ist nur Platz für einen Schützen und ein Tor."),
  ST("Lawinenhang",  "Donnerer",        "blitz",     "#3f4c7a", "#ffe07a", "rueck2",      ["reg", 1], ["diff", 2], "Bis ihr oben seid, haben die schon zweimal getroffen."),
  ST("Dohlenjoch",   "Segler",          "dohle",     "#4a5a6a", "#f2f6f8", "nord",        ["hits", 10], ["two", 2], "Nur wer Schnee in der Stimme hat, darf hier spielen."),
  ST("Himmelssteig", "Sterngucker",     "meteor",    "#2a2f6a", "#ffe9a0", "schnee",      ["def", 1], ["ga", 2], "Sie sehen den Schnee kommen. Ihr spürt ihn nur."),
  ST("Gletscherpass", "Zottelbrüder",   "yeti",      "#3d87a8", "#f2fbff", "glatt luft",  ["goals", 4], ["hits", 12], "Große Fußspuren führen aufs Eis. Keine führt wieder herunter."),

  ST("Klippenrand",  "Brandungsreiter", "walross",   "#1f5a6a", "#f0e2c4", "laut",        ["first", 1], ["diff", 2], "Die Wellen brüllen für sie. Brüllt zurück."),
  ST("Krabbenriff",  "Zwicker",         "hummer",    "#a8322c", "#ffd8b8", "straf sturm", ["pp", 2], ["pim", 8], "Einmal gezwickt, zwei Minuten draußen."),
  ST("Leuchtfeuer",  "Strandwächter",   "laterne",   "#234a78", "#ffdf7a", "neu",         ["goals", 3], ["reg", 1], "Sie wollen neue Gesichter sehen, die alten kennen sie schon."),
  ST("Hornbucht",    "Stoßzähne",       "narwal",    "#46608a", "#dfe9f8", "kurz rueck",  ["diff", 2], ["ga", 1], "Wenig Zeit, ein Tor zurück und Gischt im Gesicht."),
  ST("Wrackmole",    "Klabauter",       "anker",     "#3a4a4a", "#c8f0d8", "nebel sturm", ["saves", 28], ["goals", 4], "Man hört sie kichern, lange bevor man sie sieht."),
  ST("Glockenboje",  "Heuler",          "glocke",    "#6a4a7a", "#ffe2b0", "still",       ["ga", 1], ["b3", 1], "Der Wind heult so laut, dass jede Ansage verweht."),
  ST("Blitzklippe",  "Wetterleuchten",  "blitz",     "#1b2a4a", "#9fe8ff", "feuer luft",  ["goals", 6], ["scor", 4], "Schießen, umfallen, aufstehen, schießen."),
  ST("Donnerküste",  "Kraken",          "krake",     "#5a2f6a", "#ffc8a8", "laut sturm",  ["ga", 3], ["diff", 2], "Acht Arme, und in jedem ein Schläger."),

  ST("Polarhof",     "Silberfüchse",    "fuchs",     "#7a8a94", "#f8fbfc", "",            ["reg", 1], ["shots", 30], "Kein Trick, keine Ausrede. Einfach verdammt gut."),
  ST("Weißkuppe",    "Schneekäuze",     "eule",      "#dfe8ec", "#6a4a8a", "jung",        ["goals", 4], ["diff", 2], "Ihre Jüngsten fliegen schon wie die Großen."),
  ST("Kraterrand",   "Einschläger",     "meteor",    "#8a3a2a", "#ffd86a", "drei",        ["ga", 1], ["p1", 1], "Drei Einschläge, dann ist es wieder dunkel."),
  ST("Kronsaal",     "Hofgarde",        "hermelin",  "#f0e8d8", "#8a2a4a", "wand mauer",  ["goals", 3], ["pp", 1], "Sie bewachen einen leeren Thron und ein volles Tor."),
  ST("Ewigtann",     "Baumriesen",      "tanne",     "#1a4a3a", "#bfe8c8", "schnee straf", ["hits", 14], ["ga", 2], "Älter als jede Tabelle und auch so stur."),
  ST("Glutkessel",   "Ascheläufer",     "salamander", "#3a2a2a", "#ff8a3a", "luft feuer", ["goals", 6], ["late", 1], "Unter dem Eis brodelt es. Bleibt nicht stehen."),
  ST("Spiegeltor",   "Eisritter",       "narwal",    "#2a5a8a", "#e8f4ff", "so",          ["so", 2], ["so1", 1], "Ein Tor aus Eis, davor ein Ritter. Mehr braucht es nicht."),
  ST("Lichterfeld",  "Kronenbären",     "kronbaer",  "#1b2f5a", "#ffe9b0", "laut",        ["diff", 2], ["reg", 1], "Sie haben die Krone zuletzt getragen. Heute tragen sie ihre alten Trikots."),
];
// Die Kapitäne der sechs Bossteams stehen im ersten Block in der Mitte
REG.forEach((R, r) => Object.assign(base(poolId(39 + r * 8, 0, "C")), R.c));
const pathClub = i => { const s = STN[i]; return { k: "pt" + i, city: s.city, nick: s.nick, ab: s.city.slice(0, 3).toUpperCase(), a: s.a, b: s.b, crest: s.crest, arena: s.city }; };
const regOf = i => Math.floor(i / 8), isBoss = i => i % 8 === 7, BOSS_NEED = 12, STARS_ALL = STN.length * 3;
const bitN = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
const pathWon = i => !!(S.np.st[i] & 1), regStars = r => S.np.st.slice(r * 8, r * 8 + 8).reduce((a, v) => a + bitN(v), 0), pathStars = () => S.np.st.reduce((a, v) => a + bitN(v), 0);
const pathWins = () => S.np.st.filter(v => v & 1).length, shards = () => REG.filter((_, r) => pathWon(r * 8 + 7)).length;
const bossStars = i => S.np.st.slice(i - 7, i).reduce((a, v) => a + bitN(v), 0);
const pathOpen = i => pathWon(i) || (i === 0 || pathWon(i - 1)) && (!isBoss(i) || bossStars(i) >= BOSS_NEED);
// Die nächste sinnvolle Station: die erste offene ohne Sieg
const pathNext = () => { for (let i = 0; i < STN.length; i++) if (!pathWon(i)) return i; return -1; };
const pathRule = i => Object.assign({}, ...STN[i].r.map(k => NRULE[k].rule || {})), pathFilter = i => { const k = STN[i].r.find(k => NRULE[k].f); return k ? NRULE[k].f : null; };
const pathLevel = i => { const R = REG[regOf(i)], k = i % 8, off = { rueck2: -1.6, rueck: -.8, wand: -1, straf: 0 }; return R.lo + (R.hi - R.lo) * (k === 7 ? 1 : k / 7 * .82) + STN[i].r.reduce((a, r) => a + (off[r] || 0), 0); };

// Aufstellung aus erlaubten Karten, Leihspieler füllen die Lücken
function loanLine(fit) {
  const ids = Object.keys(S.own).map(Number).filter(fit), n = q => ids.filter(q).length, add = [];
  const need = (pos, k) => { for (let i = 0; i < k; i++) add.push(poolId(80, i, pos)); };
  for (const pos of ["C", "LF", "RF"]) need(pos, 3 - n(id => base(id).pos === pos)); need("V", 6 - n(id => base(id).pos === "V")); need("T", 1 - n(id => base(id).pos === "T"));
  return autoLine(ids.concat(add), 3);
}
const pathFits = (i, id) => { const f = pathFilter(i); return !f || !!f(player(id)); };
let _pa = null;
function pathAuto(i) { const k = [i, S.seed, S.st.gp, Object.keys(S.own).length, S.ct.lv, S.chips, S.season.n, S.line.g, ...S.line.b.flat()].join(); if (!_pa || _pa.k !== k) _pa = { k, l: loanLine(id => pathFits(i, id)) }; return { b: _pa.l.b.map(x => x.slice()), g: _pa.l.g }; }
// Ohne Kartenregel spielt die Stammaufstellung, sonst eine eigene für diese Station
function pathLine(i) {
  if (!pathFilter(i)) return S.line; const N = S.np, L = N.lk === i && N.line, ids = L && [...L.b.flat(), L.g];
  if (!ids || ids.length !== 16 || !ids.every(id => id != null && (isLoan(id) || S.own[id] && pathFits(i, id)))) { N.line = pathAuto(i); N.lk = i; }
  return N.line;
}
function pathUser(i) { const c = userClub(); return teamFrom(pathLine(i), { idx: USER, club: c, ab: c.ab, name: c.nick, user: true, co: coachFx() }); }
function pathTeam(i) {
  const c = pathClub(i), co = Object.assign({}, ...STN[i].r.map(k => NRULE[k].co || {})), r = regOf(i), lv = pathLevel(i);
  // Mit Kartenregel richtet sich der Gegner nach deinen besten erlaubten Karten
  const t = pathFilter(i) ? Math.min(lv, ratingOf(pathAuto(i)) - .6 + r * .35) : lv, line = poolLine(32 + i), get = worldPlayer;
  const g0 = { idx: PTH + i, club: c, ab: c.ab, name: c.nick, co }, T = tunedTeam(line, g0, t, get); T.rating = Math.round(t); return T;
}
const PATH_MS = [9, 16, 24];
const pathMsReward = (r, k) => [{ t: 120 * (r + 1) }, { p: ["eisen", "eisen", "gletscher", "gletscher", "gletscher", "polarlicht"][r] }, { s: 20 + 8 * r }][k];
const pathFirst = i => { const r = regOf(i), k = i % 8; return [{ c: 100 + 50 * r + (k === 7 ? 200 + 150 * r : 0) }, k === 3 ? { p: ["holz", "eisen", "eisen", "gletscher", "gletscher", "gletscher"][r] } : null, k === 7 ? { p: ["kabine", "flut", "flut", "nacht", "nacht", "nacht"][r] } : null].filter(Boolean); };
const REG_DECO = ["fsteuer", "hnebel", "fkupfer", "hspalt", "fwelle", "hkrone"];
const pathMsOpen = r => PATH_MS.map((n, k) => k).filter(k => regStars(r) >= PATH_MS[k] && !S.np.ms.includes(r * 3 + k));
const pathGifts = () => REG.reduce((a, _, r) => a + pathMsOpen(r).length, 0);
function pathMsClaim(r, k) { if (!pathMsOpen(r).includes(k)) return null; S.np.ms.push(r * 3 + k); const w = pathMsReward(r, k); reward(w); return w; }
const pathSum = m => ({ me: m.score[0], op: m.score[1], g: m.goals.filter(g => g.team === 0), all: m.goals, p: m.perScore, hits: m.hits[0], saves: m.saves[0], shots: m.shots[0], pim: m.pim[0], tac: m.s[0].tacN, ot: m.ot, ps: m.soScore });
function finishPath(i, m) {
  const q = pathSum(m), win = q.me > q.op, N = S.np, old = N.st[i], hit = STN[i].g.map(([k, n]) => NGOAL[k].f(q, n)), now = win ? 1 | (hit[0] ? 2 : 0) | (hit[1] ? 4 : 0) : 0, add = now & ~old;
  const out = { i, win, hit, old, add, first: !!(add & 1), r: [] }; N.tr++; N.st[i] = old | now;
  if (out.first) { out.r = pathFirst(i); out.r.forEach(reward); if (isBoss(i)) { out.boss = 1; out.shard = shards(); } } else if (win) { out.r = [{ c: 40 + 15 * regOf(i) }]; out.r.forEach(reward); }
  if (add) { out.chips = bitN(add) * (2 + Math.floor(regOf(i) / 2)); S.chips += out.chips; }
  return out;
}

/* ---------- Polarstern-Cup: die besten Klubs aus acht Ländern ---------- */
const STAR = "Polarstern-Cup", STAR_DAYS = [3, 6, 9, 12, 14], STAR_PRIZE = [300, 300, 350, 900, 2600];
const STARS = [
  { city: "Skarholm",   nick: "Drachenboote", a: "#1a4a5e", b: "#f2dfb4", crest: "drache",  nat: 0 }, { city: "Routala",   nick: "Luchse",      a: "#b06a2c", b: "#fff2dc", crest: "luchs",   nat: 1 },
  { city: "Mirkograd",  nick: "Greife",       a: "#7a1f3a", b: "#ffd87a", crest: "greif",   nat: 2 }, { city: "Firnhaus",  nick: "Murmeltiere", a: "#2f6a4a", b: "#f4ead0", crest: "murmel",  nat: 3 },
  { city: "Thornwick",  nick: "Dachse",       a: "#23292e", b: "#e8eef0", crest: "dachs",   nat: 4 }, { city: "Valclair",  nick: "Schwäne",     a: "#3a78b8", b: "#fffaf0", crest: "schwan",  nat: 5 },
  { city: "Yukimori",   nick: "Kraniche",     a: "#33407e", b: "#f6eedd", crest: "kranich", nat: 7 },
].map((c, i) => ({ ...c, k: "ps" + i, ab: c.city.slice(0, 3).toUpperCase(), arena: c.city }));
const starClub = i => i === USER ? userClub() : STARS[i];
function newStar() {
  if (!S.psq) { if (S.ps && S.ps.n !== S.season.n) S.ps = null; return; }
  const r = RNG(hash(S.seed, S.season.n * 1213)), t = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]);
  S.ps = { n: S.season.n, g: [t.slice(0, 4), t.slice(4)], st: t.map(() => Math.round((r() * 4 - 2) * 10) / 10), r: 0, gm: [], ko: [], on: 1, win: -1, med: 0, paid: 0 }; S.psq = 0;
}
// Wer darf im nächsten Jahr mitspielen?
const starQual = () => { const s = S.season; return s.my === 0 && s.phase !== "reg" && (s.rank <= 2 || s.po && s.po.champ === USER) || !!S.cup && S.cup.win === USER; };
const starLevel = () => Math.max(...S.season.lg[0].filter(isPro).map(i => aiTeam(i).rating));
function starFoeTeam(i) { const c = STARS[i]; return tunedTeam(poolLine(8 + i), { idx: PST + i, club: c, ab: c.ab, name: c.nick }, starLevel() - .8 + S.ps.st[i] * .8 + S.ps.r * .5); }
const starTeam = i => i === USER ? userTeam() : starFoeTeam(i);
const starPairs = (r = S.ps.r) => r < 3 ? S.ps.g.flatMap(g => [[[0, 1], [2, 3]], [[2, 0], [1, 3]], [[0, 3], [1, 2]]][r].map(([a, b]) => [g[a], g[b]])) : S.ps.ko[r - 3] || [];
const starLive = () => !!S.ps && S.ps.n === S.season.n;
const starOpen = () => starLive() && !!S.ps.on && S.ps.win < 0 && (S.season.phase !== "reg" || S.season.day >= STAR_DAYS[S.ps.r]);
const starPair = () => starPairs().find(p => p.includes(USER)), starFoe = () => { const p = starPair(); return p[0] === USER ? p[1] : p[0]; };
function groupTable(ids, gm) {
  const T = Object.fromEntries(ids.map(i => [i, { i, ...newRow() }]));
  gm.slice(0, 3).flat().forEach(([a, b, x, y, ot]) => { const A = T[a], B = T[b]; if (!A || !B) return; const w = x > y ? A : B, l = w === A ? B : A; A.gp++; B.gp++; A.gf += x; A.ga += y; B.gf += y; B.ga += x; if (ot) { w.ow++; w.p += 2; l.ol++; l.p++; } else { w.w++; w.p += 3; l.l++; } });
  return Object.values(T).sort((a, b) => b.p - a.p || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.i - b.i);
}
const starTable = g => groupTable(S.ps.g[g], S.ps.gm);
function starRound(res) {
  const N = S.ps, day = starPairs().map(([a, b], i) => {
    if (res && (a === USER || b === USER)) return a === USER ? [a, b, res.me, res.op, res.ot ? 1 : 0] : [a, b, res.op, res.me, res.ot ? 1 : 0];
    const m = simulate(starFoeTeam(a), starFoeTeam(b), hash(S.seed + N.n * 521, N.r * 10 + i)); return [a, b, m.score[0], m.score[1], m.ot ? 1 : 0];
  });
  N.gm.push(day); N.r++; const W = day.map(g => g[2] > g[3] ? g[0] : g[1]);
  if (N.r === 3) { const [A, B] = [starTable(0), starTable(1)]; N.ko = [[[A[0].i, B[1].i], [B[0].i, A[1].i]]]; if (!N.ko[0].flat().includes(USER)) N.on = 0; }
  else if (N.r === 4) { N.ko.push([W]); if (!W.includes(USER)) { if (N.on) N.med = 3; N.on = 0; } }
  else if (N.r === 5) { N.win = W[0]; if (N.on) N.med = N.win === USER ? 1 : 2; N.on = 0; }
}
function finishStar(res) {
  const N = S.ps, r = N.r, win = res.me > res.op, foe = starFoe(), out = { r, win, foe, coins: win ? STAR_PRIZE[r] : Math.round(STAR_PRIZE[r] / 4) };
  S.coins += out.coins; if (win) S.ct.pw++; starRound(res); while (N.win < 0 && !N.on) starRound(); S.kb.ps = Math.max(S.kb.ps, Math.min(3, Math.max(0, r - 1 + (win ? 1 : 0))));
  if (N.med && !N.paid) { N.paid = 1; out.med = N.med; out.p = ["polarlicht", "nacht", "flut"][N.med - 1]; S.inv.push(out.p); if (N.med === 1) { S.ct.pc++; trophy("stern"); out.title = 1; } }
  out.over = !N.on; return out;
}

/* ---------- Karrierebuch: zehn Kapitel vom Dorfteich bis zur Krone ---------- */
const upWins = () => S.hist.filter(h => !h.l).reduce((a, h) => a + (h.w || 0), 0) + (S.season.my ? 0 : S.season.tab[USER].w + S.season.tab[USER].ow);
const inPO = s => s.phase !== "reg" && s.rank <= 4, poAny = () => S.hist.some(h => h.rank <= 4) || inPO(S.season) ? 1 : 0, poUp = () => S.hist.some(h => !h.l && h.rank <= 4) || !S.season.my && inPO(S.season) ? 1 : 0;
const cupBest = () => S.st.cups ? 4 : S.kb.cup, teamR = () => Math.round(ratingOf(S.line, undefined, coachFx().chem)), arSum = () => Object.values(S.ar).reduce((a, b) => a + b, 0), cardN = () => Object.keys(S.own).length;
const KG = {
  wins: [n => `Gewinne ${n} Spiele`, () => S.st.w], team: [n => `Bring dein Team auf Stärke ${n}`, teamR], cards: [n => `Besitze ${n} verschiedene Karten`, cardN], build: [n => `Erreiche zusammen ${n} Stadionstufen`, arSum],
  coach: [n => n === 1 ? "Verpflichte einen Trainer" : `Verpflichte ${n} Trainer`, () => Object.keys(S.co.own).length], star2: [() => "Bring einen Trainer auf zwei Sterne", () => Object.values(S.co.own).some(s => s > 1) ? 1 : 0],
  path: [n => `Gewinne ${n} Stationen am Nordpfad`, pathWins], stars: [n => `Sammle ${n} Sterne am Nordpfad`, pathStars], boss: [n => `Hol dir den Splitter aus: ${REG[n - 1].n}`, n => pathWon(n * 8 - 1) ? n : 0, 1],
  cup: [n => ["", "Gewinne ein Spiel im Nordlicht-Pokal", "Erreiche das Halbfinale im Nordlicht-Pokal", "Erreiche das Finale im Nordlicht-Pokal", "Gewinne den Nordlicht-Pokal"][n], cupBest, 1], po: [() => "Erreiche die Playoffs", poAny, 1], poup: [() => "Erreiche die Playoffs der Polarkreis-Liga", poUp, 1],
  up: [() => "Spiele in der Polarkreis-Liga", () => !S.season.my || S.ct.up > 0 || S.st.titles > 0 ? 1 : 0, 1], upw: [n => `Gewinne ${n} Spiele in der Polarkreis-Liga`, upWins], level: [n => `Steigere deine Spieler um ${n} Level`, () => S.ct.lv], ev: [n => `Schaffe ${n} Siege in einem Wochenevent`, () => S.ct.ev ? 5 : S.kb.ev],
  derby: [n => `Gewinne ${n} Derbys`, () => S.ct.db], hero: [n => `Lass einen Spieler ${n} Tore für dich schießen`, () => Math.max(0, ...Object.values(S.own).map(o => o.g), ...S.hall.map(h => h.g || 0))], leg: [n => n === 1 ? "Besitze eine Legende" : `Besitze ${n} Legenden`, () => Object.keys(S.own).filter(i => base(+i).legend).length],
  tits: [n => `Gewinne zusammen ${n} große Titel in Liga, Pokal und Polarstern-Cup`, () => S.st.titles + (S.st.cups || 0) + S.ct.pc],
  title: [n => n === 1 ? "Werde Meister der Polarkreis-Liga" : `Werde ${n}-mal Meister der Polarkreis-Liga`, () => S.st.titles], psw: [n => n === 1 ? "Gewinne ein Spiel im Polarstern-Cup" : `Gewinne ${n} Spiele im Polarstern-Cup`, () => S.ct.pw], psr: [n => n === 3 ? "Gewinne den Polarstern-Cup" : n === 2 ? "Erreiche das Finale im Polarstern-Cup" : "Erreiche das Halbfinale im Polarstern-Cup", () => S.ct.pc ? 3 : S.kb.ps, 1],
  goals: [n => `Erziele ${n} Tore`, () => S.st.gf], ach: [n => `Hol dir ${n} Abzeichen in Gold`, () => Object.keys(ACH).filter(k => ACH[k].s.length === 3 && achTier(k) === 3).length], so: [n => `Gewinne ${n}-mal ohne Gegentor`, () => S.ct.so], sig: [n => `Verdiene ${n} Sonderkarten`, () => ACH.sonder.v()],
};
const CHAP = [
  { n: "Ein Teich, ein Traum", t: "Jeder große Klub hat einmal auf einem Teich angefangen. Ich schreibe ab jetzt mit, was wir erleben.", g: [["wins", 5], ["path", 3], ["coach", 1], ["build", 2], ["cards", 30]], r: [{ c: 400 }, { p: "kabine" }] },
  { n: "Die Halle wird voll", t: "Letzte Woche musste ich Stühle aus der Schule holen. So viele wollten euch sehen.", g: [["team", 75], ["boss", 1], ["cup", 1], ["po", 1], ["level", 40]], r: [{ c: 600 }, { p: "eisen" }] },
  { n: "Nach oben", t: "Oben in der Polarkreis-Liga kennt uns noch niemand. Das ist der beste Moment, um anzukommen.", g: [["up", 1], ["boss", 2], ["stars", 40], ["ev", 3], ["build", 8]], r: [{ t: 400 }, { p: "flut" }] },
  { n: "Neue Nachbarn", t: "Die Hallen sind größer, die Checks härter und der Kakao ist teurer. Willkommen in der ersten Liga.", g: [["team", 85], ["boss", 3], ["upw", 8], ["derby", 3], ["cards", 100]], r: [{ c: 1000 }, { p: "gletscher" }] },
  { n: "Ein Name, den man kennt", t: "Heute hat mich am Markt jemand gefragt, ob ich die Zeugwartin von diesem Klub bin. Ich bin sehr gewachsen.", g: [["team", 88], ["stars", 75], ["poup", 1], ["cup", 2], ["hero", 40]], r: [{ s: 60 }, { p: "flut" }, { p: "flut" }] },
  { n: "Silber im Schrank", t: "Der Schrank im Vereinsheim ist noch ziemlich leer. Ich habe trotzdem schon Staub gewischt.", g: [["boss", 4], ["cup", 3], ["build", 16], ["sig", 10], ["cards", 140]], r: [{ c: 2000 }, { p: "gletscher" }, { p: "nacht" }] },
  { n: "Meister", t: "Alle reden von der Krone der Liga. Ich rede nur noch davon, wer nach der Feier aufräumt.", g: [["title", 1], ["team", 92], ["stars", 95], ["leg", 1], ["star2", 1]], r: [{ t: 1200 }, { p: "polarlicht" }] },
  { n: "Über alle Grenzen", t: "Ein Brief mit acht Briefmarken aus acht Ländern. Der Polarstern-Cup ruft, und wir packen Mützen ein.", g: [["psw", 3], ["boss", 5], ["derby", 10], ["ach", 3], ["build", 21]], r: [{ c: 3500 }, { p: "nacht" }, { p: "nacht" }] },
  { n: "Unter dem Polarstern", t: "Nachts leuchtet er genau über der Halle. Ich glaube nicht an Zeichen, aber ich habe ein Foto gemacht.", g: [["psr", 1], ["tits", 3], ["team", 96], ["goals", 700], ["leg", 2]], r: [{ s: 150 }, { p: "polarlicht" }, { p: "polarlicht" }] },
  { n: "Die Krone des Nordens", t: "Sechs Splitter, ein Klub und eine Zeugwartin mit nassen Augen. Bringt es zu Ende.", g: [["boss", 6], ["psr", 2], ["stars", 125], ["wins", 150], ["build", 25]], r: [{ c: 10000 }, { p: "polarlicht" }] },
];
const kgText = ([k, n]) => KG[k][0](n), kgNow = ([k, n]) => k === "boss" ? KG[k][1](n) : KG[k][1](), kgOnce = ([k]) => !!KG[k][2];
// Erreichte Ziele des laufenden Kapitels bleiben abgehakt. Gibt die neuen zurück.
function kbCheck() {
  const K = S.kb, C = CHAP[K.c]; if (!C) return []; const L = [];
  C.g.forEach((g, i) => { if (!(K.d >> i & 1) && kgNow(g) >= g[1]) { K.d |= 1 << i; L.push(g); } }); return L;
}
const kbDone = () => !!CHAP[S.kb.c] && S.kb.d === (1 << CHAP[S.kb.c].g.length) - 1;
function kbClaim() {
  kbCheck(); if (!kbDone()) return null; const c = S.kb.c, C = CHAP[c]; C.r.forEach(reward); S.kb.c++; S.kb.d = 0; if (S.kb.c === CHAP.length) { trophy("krone"); S.kb.end = S.season.n; }
  kbCheck(); return { c, C, end: S.kb.c === CHAP.length };
}
// Gesamtfortschritt der Reise in Prozent: Kapitel und Sterne
const journey = () => Math.floor((Math.min(CHAP.length, S.kb.c) + (CHAP[S.kb.c] ? bitN(S.kb.d & 7) / 5 + bitN(S.kb.d >> 3) / 5 : 0)) / CHAP.length * 70 + pathStars() / STARS_ALL * 30);

/* ---------- Spielstand prüfen ---------- */
function pathState(o) {
  const int = (v, lo, hi) => clamp(Math.round(+v || 0), lo, hi), arr = v => Array.isArray(v) ? v : [], obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const N = obj(o.np), st = arr(N.st); o.np = { st: STN.map((_, i) => { const v = int(st[i], 0, 7); return v & 1 ? v : 0; }), tr: int(N.tr, 0, 99999), ms: [...new Set(arr(N.ms).filter(i => Number.isInteger(i) && i >= 0 && i < REG.length * 3))], line: null, lk: -1, seen: arr(N.seen).filter(i => Number.isInteger(i) && i >= 0 && i < 20).slice(0, 20) };
  // Stationen gehen nur der Reihe nach auf, Lücken in einer Sicherung werden geschlossen
  { const gap = o.np.st.findIndex(v => !(v & 1)); if (gap >= 0) for (let i = gap; i < STN.length; i++) o.np.st[i] = 0; }
  const L = N.line; if (L && Array.isArray(L.b) && L.b.length === 3 && L.b.every(b => Array.isArray(b) && b.length === 5 && b.every(knownId)) && knownId(L.g) && Number.isInteger(N.lk) && STN[N.lk]) { o.np.line = { b: L.b, g: L.g }; o.np.lk = N.lk; }
  const fresh = !o.kb, K = obj(o.kb); o.kb = { c: int(K.c, 0, CHAP.length), d: int(K.d, 0, 31), t: int(K.t, 0, 1e8), cup: int(K.cup, 0, 4), ev: int(K.ev, 0, 5), ps: int(K.ps, 0, 3), end: int(K.end, 0, 9999) };
  if (K.old || fresh && o.st && o.st.gp) o.kb.old = 1; // Zeit vor der Einführung der Uhr ist unbekannt
  o.psq = o.psq ? 1 : 0; const P = o.ps, s = o.season, i8 = v => Number.isInteger(v) && v >= 0 && v < 8;
  if (P && !(s && P.n === s.n && Array.isArray(P.g) && P.g.length === 2 && P.g.every(g => Array.isArray(g) && g.length === 4) && new Set(P.g.flat().filter(i8)).size === 8 && Array.isArray(P.st) && P.st.length === 8 && Array.isArray(P.gm) && P.gm.length === P.r && P.r <= 5 && P.gm.every(d => Array.isArray(d) && d.every(g => Array.isArray(g) && g.length === 5 && i8(g[0]) && i8(g[1]) && g.every(Number.isInteger))) && Array.isArray(P.ko) && P.ko.length === Math.max(0, Math.min(2, P.r - 2)) && P.ko.every(k => Array.isArray(k) && k.every(p => Array.isArray(p) && p.length === 2 && p.every(i8))))) o.ps = null;
  else if (P) { P.st = P.st.map(v => clamp(+v || 0, -3, 3)); P.win = i8(P.win) ? P.win : -1; P.med = int(P.med, 0, 3); P.on = P.on ? 1 : 0; P.paid = P.paid ? 1 : 0; } else o.ps = null;
}
