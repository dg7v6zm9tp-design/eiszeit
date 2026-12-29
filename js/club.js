// Regeln: Rivalen und Derbys, Erfolge, Rekorde, Trophäen, Trikots, Sponsoren
"use strict";

/* ---------- Rivalen: Klubs merken sich, wie die letzten Spiele ausgingen ---------- */
const DERBY = ["Küstenderby", "Stollenderby", "Fjordderby", "Nebelderby", "Gipfelderby", "Glutderby", "Hammerderby", "", "Turmderby", "Laubderby", "Sumpfderby", "Pelzderby", "Schienenderby", "Muschelderby", "Glockenderby", "Sternenderby", "Zottelderby", "Dammderby", "Klopfderby", "Pilzderby", "Schaufelderby", "Balzderby", "Eichelderby", "Nussderby", "Sägederby", "Möwenderby", "Lampenderby", "Algenderby", "Korkenderby", "Klippenderby", "Wetterderby", "Sandbankderby", "Leuchtderby", "Weiherderby", "Schilfderby", "Mühlenderby", "Molkereiderby", "Ackerderby", "Heckenderby", "Teestubenderby"];
const RIV_FLOOR = 45, RIV_ARCH = 60, DERBY_PAY = 150;
const newRival = () => ({ h: 0, w: 0, l: 0, gf: 0, ga: 0, st: 0, r: [] }); // h Hitze, st Serie aus deiner Sicht, r letzte Spiele
const neighbour = () => S.season && S.season.nb != null ? S.season.nb : S.riv.nb;
// Höchstens ein Erzrivale neben dem Nachbarn
function archRival() { let b = -1, h = RIV_ARCH - 1; S.riv.c.forEach((c, i) => { if (c.h > h) { h = c.h; b = i; } }); return b; }
const isDerby = i => isPro(i) && (i === neighbour() || i === archRival());
const rivWord = i => i === archRival() ? "Erzrivale" : i === S.riv.nb ? "Nachbar" : i === neighbour() ? "Derbygegner" : S.riv.c[i].h >= 30 ? "Rivale" : "Konkurrent";
// Stimmung vor dem nächsten Treffen
function rivMood(i) {
  const c = S.riv.c[i], x = c.r[0]; if (!x) return "neu"; const d = x[0] - x[1];
  if (d >= 3) return "wut"; if (d <= -3) return "stolz"; if (c.st >= 3) return "angst"; if (c.st <= -3) return "spott"; return d > 0 ? "sieg" : "pleite";
}
const MOOD = {
  neu:   { t: "Ihr kennt euch noch nicht", q: ["Neuer Klub? Schön. Drei Punkte mehr, die wir sicher einplanen.", "Wir haben von euch gehört. Leider nichts Beeindruckendes.", "Willkommen in der Liga. Die Schonzeit ist hiermit vorbei."] },
  wut:   { t: "Brennt auf Revanche, tritt stärker auf", q: ["Das letzte Spiel vergessen wir nicht. Heute zahlen wir es zurück.", "Unsere Kabine hat seitdem kein Wort gelacht. Das ändert sich heute.", "So etwas passiert uns genau einmal."] },
  stolz: { t: "Fühlt sich sicher, ihr startet mit Wut im Bauch", q: ["Beim letzten Mal hätten wir auch mit dem Hausmeister im Tor gewonnen.", "Bringt diesmal wenigstens einen Block mit, der mithalten kann.", "Wir haben das Video vom letzten Spiel als Komödie abgelegt."] },
  angst: { t: "Hat Respekt vor eurer Serie", q: ["Ja, sie haben uns ein paarmal geschlagen. Jede Serie endet.", "Wir haben Kerzen aufgestellt. Sicher ist sicher.", "Irgendwann müssen die doch einen schlechten Tag haben."] },
  spott: { t: "Tanzt euch auf der Nase herum", q: ["Gegen euch spielen wir am liebsten.", "Wir haben schon mal ein Siegerfoto vorbereitet.", "Drei Punkte sind drei Punkte, auch wenn sie leicht verdient sind."] },
  sieg:  { t: "Hat das letzte Spiel verloren", q: ["Das war knapp. Heute kippt es auf unsere Seite.", "Ein Pfostentreffer weniger und wir reden heute anders.", "Wir haben daraus gelernt. Ihr auch?"] },
  pleite: { t: "Hat das letzte Spiel gewonnen", q: ["Warum sollten wir etwas ändern? Es hat doch funktioniert.", "Einmal schlagen reicht uns nicht.", "Wir freuen uns immer, euch zu sehen."] },
};
const rivQuote = i => { const q = MOOD[rivMood(i)].q; return q[hash(S.seed + S.season.n * 40 + S.season.day, i) % q.length]; };
// Wer spricht für den Gegner? Sein stärkster Spieler.
const rivVoice = t => t.blocks.flatMap(b => b.p).sort((a, b) => b.ovr - a.ovr)[0];
// Gegner in der Liga, mit Aufschlag, wenn er auf Revanche brennt
function foeTeam(i = nextGame().opp) { return aiTeam(i, rivMood(i) === "wut" ? 1.2 : 0); }
// Zusätzliches Momentum zum Start: Revanche und Heimvorteil im Derby
function derbyMood(me, opp, { foe: i, home, derby }, kind) {
  if (kind === "event" || !isPro(i)) return; const x = rivMood(i) === "stolz" ? 20 : 0, d = derby ? 10 : 0;
  me.co = { ...me.co, mom: (me.co && me.co.mom || 0) + x + (home ? d : 0) }; opp.co = { ...opp.co, mom: (opp.co && opp.co.mom || 0) + (home ? 0 : d) };
}
function rivUpdate(i, res, kind, stage) {
  if (!isPro(i)) return; const c = S.riv.c[i], d = res.me - res.op, w = d > 0, k = Math.abs(d);
  w ? c.w++ : c.l++; c.gf += res.me; c.ga += res.op; c.st = w ? Math.max(1, c.st + 1) : Math.min(-1, c.st - 1);
  c.r.unshift([res.me, res.op, S.season.n, kind === "cup" ? 2 : stage ? 1 : 0]); c.r.length = Math.min(c.r.length, 5);
  c.h = Math.min(100, c.h + 5 + (k === 1 ? 4 : 0) + (res.ot ? 4 : 0) + (k >= 4 ? 5 : 0) + (kind === "cup" ? 8 : 0) + (stage || 0) * 9);
}
function rivSeason() { S.riv.c.forEach((c, i) => { c.h = Math.max(i === S.riv.nb ? RIV_FLOOR : 0, Math.round(c.h * .75)); }); S.riv.d = [0, 0, 0, 0]; }

/* ---------- Trikots ---------- */
const KCOL = [["Klubfarbe 1", ""], ["Klubfarbe 2", ""], ["Schnee", "#f7fafb"], ["Creme", "#f8ecd2"], ["Silber", "#b4c2c9"], ["Schwarzeis", "#1b2126"], ["Nachtblau", "#1c2a5c"], ["Tiefsee", "#123f6b"], ["Himmel", "#8fcfe6"], ["Gletscher", "#1a8fa6"],
  ["Tannengrün", "#1f6b4a"], ["Limette", "#b5dc48"], ["Sonnengold", "#f7c948"], ["Bernstein", "#c97a12"], ["Rost", "#8b3a1c"], ["Koralle", "#ef6f5e"], ["Bullyrot", "#d02a3c"], ["Pflaume", "#6a1f46"], ["Flieder", "#8a68b8"], ["Rosa", "#f3a6c0"]];
const KITS = { h: "Heim", a: "Auswärts", x: "Derby" };
// u: Erfolg, der das Muster freischaltet
const PATTERNS = {
  uni: { n: "Schlicht" }, band: { n: "Brustring" }, quer: { n: "Querstreifen" }, nadel: { n: "Nadelstreifen" }, sash: { n: "Schärpe" }, halb: { n: "Halb und halb" }, eis: { n: "Eiszapfen" }, berg: { n: "Bergkette" }, karo: { n: "Rauten" },
  licht: { n: "Nordlicht", u: "meister", t: "Gewinne eine Meisterschaft" }, flocke: { n: "Schneefall", u: "pokal", t: "Gewinne den Pokal" }, blitz: { n: "Gewitter", u: "derby", z: 5, t: "Gewinne 5 Derbys" }, split: { n: "Eisbruch", u: "sponsor", z: 3, t: "Erfülle 3 Sponsorenziele" },
};
const newKits = () => ({ m: 1, u: 0, h: { p: "uni", c: [0, 1, 2], y: 1 }, a: { p: "band", c: [2, 0, 1], y: 0 }, x: { p: "eis", c: [5, 1, 0], y: 0 } });
const kitOpen = p => !PATTERNS[p].u || ACH[PATTERNS[p].u].v() >= (PATTERNS[p].z || 1);
const kitHex = i => i === 0 ? S.club.a : i === 1 ? S.club.b : KCOL[i][1];
const kitSig = k => k.p + k.c.join("-") + k.y;
// Klub im Trikot: a Grundfarbe, b Muster, c dritte Farbe; das Wappen behält seine Farben
function kitClub(slot = "h", over) {
  if (slot === "n") return natClub(S.nat && S.nat.me >= 0 ? S.nat.me : 0); // Nationaltrikot
  const K = over || S.kit[slot] || S.kit.h, u = userClub(), [a, b, c] = K.c.map(kitHex);
  return { ...u, a, b, c, ca: u.a, cb: u.b, kit: { p: K.p, y: K.y, s: S.spn ? S.spn.k : null }, sig: kitSig(K) + (S.spn ? S.spn.k : "") + u.a + u.b };
}
const kitFor = (kind, home, derby, final) => kind === "nat" ? "n" : derby || final ? "x" : kind === "liga" ? home ? "h" : "a" : "h";
// Trägt diese Karte dein Trikot?
const wears = id => !!S && S.kit && S.own[id] && (S.kit.m === 2 || S.kit.m === 1 && lined().has(id));
function jersey(p, c, o = {}) { return o.nat != null ? natClub(o.nat) : o.kit ? kitClub(o.kit) : !o.off && !o.foe && wears(p.id) ? kitClub("h") : c; }
// Farben beider Teams auf dem Eis, immer gut zu unterscheiden
function matchCols(A, B) {
  const c1 = [A.a, A.b], far = c => colDist(c1[0], c[0]) >= 105; return [c1, [[B.a, B.b], [B.b, B.a], ["#ffffff", B.a], ["#24343c", B.b]].find(far) || ["#ffffff", B.a]];
}

/* ---------- Sponsoren: einer pro Saison, mit Ziel und eigenem Vorteil ---------- */
const SPONS = {
  kufe:   { n: "Kufenklang",  w: "Schleiferei",    a: "#123f6b", b: "#9fd9e8", m: "Schärfer wird es nicht.",         p: "Deine Blöcke ermüden 4 % langsamer", fx: { drain: .96 } },
  moos:   { n: "Moosbart",    w: "Teehaus",        a: "#3f6b2a", b: "#f0e6b8", m: "Abwarten, dann gewinnen.",        p: "8 % mehr Erfahrung aus Spielen", fx: { xp: 1.08 } },
  ofen:   { n: "Ofenhold",    w: "Kachelöfen",     a: "#a2381a", b: "#ffd98a", m: "Wir halten zu dir. Und warm.",    p: "12 % mehr Glut nach jedem Spiel", fx: { heat: 1.12 } },
  bock:   { n: "Strickbock",  w: "Wollwaren",      a: "#6d4a9c", b: "#f3e9ff", m: "Masche für Masche zum Titel.",    p: "120 Taler mehr für jeden Derbysieg", fx: { der: 120 } },
  kessel: { n: "Kesselgunde", w: "Suppenküche",    a: "#c06a10", b: "#fff3dc", m: "Löffeln statt jammern.",          p: "50 Taler mehr je Heimspiel", fx: { home: 50 } },
  funkel: { n: "Firnfunkel",  w: "Limonade",       a: "#12788c", b: "#ffffff", m: "Prickelt bis zur Schlusssirene.", p: "8 Taler mehr für jedes Tor", fx: { goal: 8 } },
  zapf:   { n: "Zapfenzier",  w: "Eiscreme",       a: "#b83a68", b: "#ffe3ee", m: "Kalt erwischt.",                  p: "1 Eisspan mehr je Sieg", fx: { chip: 1 } },
  rumpel: { n: "Rumpelbahn",  w: "Schlittenlinie", a: "#1b2126", b: "#f7c948", m: "Kommt an. Meistens.",             p: "80 Taler mehr für jeden Auswärtssieg", fx: { away: 80 } },
};
const SP_TYPE = [{ n: "Sicher", d: "Viel festes Geld, leichtes Ziel", f: 55, b: 400, s: 200 }, { n: "Ausgewogen", d: "Von allem etwas", f: 38, b: 950, s: 100 }, { n: "Mutig", d: "Hohe Prämie, schweres Ziel", f: 18, b: 1900, s: 0 }];
const pl1 = (n, one, many) => n === 1 ? one : n + " " + many;
const SP_GOAL = {
  win:   { z: [6, 8, 10],   t: z => `Gewinne ${z} Ligaspiele` },
  goal:  { z: [44, 54, 64], t: z => `Erziele ${z} Tore in der Liga` },
  rank:  { z: [5, 3, 1],    t: z => z === 1 ? "Gewinne die Hauptrunde" : `Beende die Hauptrunde mindestens auf Platz ${z}` },
  so:    { z: [1, 2, 3],    t: z => z === 1 ? "Gewinne ein Ligaspiel ohne Gegentor" : `Gewinne ${z} Ligaspiele ohne Gegentor` },
  home:  { z: [3, 5, 6],    t: z => `Gewinne ${z} Heimspiele` },
  pp:    { z: [5, 9, 13],   t: z => `Triff ${z}-mal in Überzahl` },
  jung:  { z: [8, 14, 22],  t: z => `Lass Spieler bis 23 Jahre ${z} Tore schießen` },
  cup:   { z: [1, 2, 3],    t: z => z === 1 ? "Gewinne ein Pokalspiel" : `Gewinne ${z} Pokalspiele` },
  derby: { z: [1, 2, 2],    t: z => z === 1 ? "Gewinne ein Derby" : `Gewinne ${z} Derbys` },
};
const spGoal = s => SP_GOAL[s.g].t(s.z);
const spCan = () => !S.spn && S.season.phase === "reg" && S.season.day < 12;
// Drei Angebote je Saison. Wer erst später unterschreibt, bekommt ein kleineres Ziel und weniger Prämie.
function spOffers() {
  if (!spCan()) return []; const r = RNG(hash(S.seed, S.season.n * 131 + 7)), keys = r.shuffle(Object.keys(SPONS)), left = 14 - S.season.day, q = left / 14, last = S.spl.last;
  if (last && S.spl[last] > 0) { keys.splice(keys.indexOf(last), 1); keys.unshift(last); }
  const goals = r.shuffle(["win", "goal", "rank", "so", "home", "pp", "jung", "cup", "derby"]);
  return [0, 1, 2].map(t => {
    const T = SP_TYPE[t], k = keys[t], g = left < 14 && (goals[t] === "cup" || goals[t] === "derby") ? ["win", "goal", "home"][t] : goals[t], z = g === "rank" ? SP_GOAL[g].z[t] : Math.max(1, Math.round(SP_GOAL[g].z[t] * q)), tr = 1 + .1 * Math.min(3, S.spl[k] || 0);
    return { k, t, g, z, c: 0, n: S.season.n, f: r5(T.f * tr), b: r5(T.b * tr * (.35 + .65 * q)), s: r5(T.s * tr) - (T.s ? 0 : 5), l: S.spl[k] || 0, ok: 0 };
  });
}
function spSign(i) { const o = spOffers()[i]; if (!o) return null; S.spn = o; S.coins += o.s; return o; }
const spFx = () => S.spn ? SPONS[S.spn.k].fx : {};
// Ziel weiterzählen. Gibt true zurück, wenn es gerade erreicht wurde.
function spCount(g, n = 1) {
  const s = S.spn; if (!s || s.ok || s.g !== g || n <= 0) return false;
  if (g === "rank") { s.c = n; if (n > s.z) return false; } else { s.c = Math.min(s.z, s.c + n); if (s.c < s.z) return false; }
  s.ok = 1; S.coins += s.b; S.ct.sp++; return true;
}
function spPay(res, home, derby) {
  const s = S.spn, win = res.me > res.op; if (!s) return 0; const f = spFx();
  if (f.chip && win) S.chips += f.chip; return s.f + (home ? f.home || 0 : 0) + (f.goal || 0) * res.me + (win && !home ? f.away || 0 : 0) + (win && derby ? f.der || 0 : 0);
}

/* ---------- Erfolge: drei Stufen je Abzeichen ---------- */
const ACH_G = { spiel: "Auf dem Eis", titel: "Titel und Derbys", karte: "Sammlung", klub: "Verein" };
const TIER = ["Bronze", "Silber", "Gold"];
const ACH_R = { spiel: [{ c: 120 }, { c: 400 }, { p: "gletscher" }], titel: [{ c: 150 }, { p: "eisen" }, { p: "polarlicht" }], karte: [{ s: 5 }, { s: 15 }, { p: "flut" }], klub: [{ t: 60 }, { t: 200 }, { p: "nacht" }] };
const ownIds = () => Object.keys(S.own).map(Number);
const ACH = {
  sieg:    { g: "spiel", n: "Siegertyp",      s: [10, 50, 150],    t: n => `Gewinne ${n} Spiele`, v: () => S.st.w },
  tor:     { g: "spiel", n: "Torfabrik",      s: [50, 300, 1000],  t: n => `Erziele ${n} Tore`, v: () => S.st.gf },
  zu:      { g: "spiel", n: "Dicht gemacht",  s: [2, 12, 35],      t: n => `Gewinne ${n}-mal ohne Gegentor`, v: () => S.ct.so },
  dreh:    { g: "spiel", n: "Nie aufgeben",   s: [1, 6, 18],       t: n => n === 1 ? "Gewinne ein Spiel trotz Rückstand nach zwei Dritteln" : `Gewinne ${n} Spiele trotz Rückstand nach zwei Dritteln`, v: () => S.ct.cb },
  hat:     { g: "spiel", n: "Dreierpack",     s: [1, 10, 35],      t: n => n === 1 ? "Ein Hattrick deiner Spieler" : `${n} Hattricks deiner Spieler`, v: () => S.ct.hat },
  pen:     { g: "spiel", n: "Nervenstark",    s: [1, 5, 15],       t: n => n === 1 ? "Gewinne ein Penaltyschießen" : `Gewinne ${n} Penaltyschießen`, v: () => S.ct.ps },
  hold:    { g: "spiel", n: "Bollwerk",       s: [250, 1500, 5000], t: n => `Halte ${n} Schüsse`, v: () => S.ct.sv },
  ueber:   { g: "spiel", n: "Ein Mann mehr",  s: [10, 60, 200],    t: n => `Triff ${n}-mal in Überzahl`, v: () => S.ct.pp },
  serie:   { g: "spiel", n: "Lauf",           s: [4, 7, 11],       t: n => `Gewinne ${n} Spiele in Folge`, v: () => S.ct.wsb },
  meister: { g: "titel", n: "Meisterschaft",  s: [1, 3, 8],        t: n => n === 1 ? "Gewinne eine Meisterschaft" : `Gewinne ${n} Meisterschaften`, v: () => S.st.titles },
  pokal:   { g: "titel", n: "Pokalnacht",     s: [1, 3, 8],        t: n => n === 1 ? "Gewinne den Pokal" : `Gewinne den Pokal ${n}-mal`, v: () => S.st.cups || 0 },
  event:   { g: "titel", n: "Wochenkönig",    s: [1, 4, 12],       t: n => n === 1 ? "Schaffe fünf Siege in einem Wochenevent" : `Schaffe fünf Siege in ${n} Wochenevents`, v: () => S.ct.ev },
  derby:   { g: "titel", n: "Derbysieger",    s: [2, 10, 35],      t: n => `Gewinne ${n} Derbys`, v: () => S.ct.db },
  schild:  { g: "titel", n: "Unser Revier",   s: [1, 3, 8],        t: n => n === 1 ? "Hol das Derbyschild" : `Hol das Derbyschild ${n}-mal`, v: () => S.ct.sh },
  saison:  { g: "titel", n: "Dauerbrenner",   s: [1, 5, 15],       t: n => n === 1 ? "Spiele eine Saison zu Ende" : `Spiele ${n} Saisons zu Ende`, v: () => S.seasons - 1 },
  karten:  { g: "karte", n: "Sammelfieber",   s: [40, 90, 145],    t: n => `Besitze ${n} verschiedene Karten`, v: () => ownIds().length },
  licht:   { g: "karte", n: "Nordlichter",    s: [1, 6, 16],       t: n => n === 1 ? "Besitze eine Aurora-Karte" : `Besitze ${n} Aurora-Karten`, v: () => ownIds().filter(i => rarity(player(i)) === "aurora").length },
  ewig:    { g: "karte", n: "Ahnengalerie",   s: [1, 3, 7],        t: n => n === 1 ? "Besitze eine Legende" : `Besitze ${n} Legenden`, v: () => ownIds().filter(i => base(i).legend).length },
  sonder:  { g: "karte", n: "Große Abende",   s: [2, 12, 30],      t: n => `Verdiene ${n} Sonderkarten`, v: () => ownIds().reduce((a, i) => a + (S.own[i].vs ? S.own[i].vs.length : 0), 0) + S.hall.filter(h => h.v).length },
  truhe:   { g: "karte", n: "Schatzmeister",  s: [10, 60, 200],    t: n => `Öffne ${n} Truhen`, v: () => S.st.chests || 0 },
  pack:    { g: "karte", n: "Eisbrecher",     s: [10, 60, 200],    t: n => `Öffne ${n} Packs`, v: () => S.st.packs },
  tausch:  { g: "karte", n: "Tauschbörse",    s: [3, 15, 50],      t: n => `Erfülle ${n} Tauschaufgaben`, v: () => S.ct.tr },
  handel:  { g: "karte", n: "Kaufmannsblut",  s: [5, 40, 150],     t: n => `Mach ${n} Geschäfte auf dem Transfermarkt`, v: () => S.ct.mk },
  level:   { g: "klub",  n: "Fleißarbeit",    s: [30, 200, 700],   t: n => `Steigere deine Spieler um ${n} Level`, v: () => S.ct.lv },
  reif:    { g: "klub",  n: "Alles gegeben",  s: [1, 6, 16],       t: n => n === 1 ? "Bring einen Spieler auf volles Potenzial" : `Bring ${n} Spieler auf volles Potenzial`, v: () => ownIds().filter(i => S.own[i].l > 0 && player(i).ovr >= player(i).pot).length },
  schliff: { g: "klub",  n: "Glanzstücke",    s: [1, 5, 14],       t: n => n === 1 ? "Schleife eine Karte auf 5" : `Schleife ${n} Karten auf 5`, v: () => ownIds().filter(i => S.own[i].s >= 5).length },
  trainer: { g: "klub",  n: "Volle Bank",     s: [3, 6, 10],       t: n => `Verpflichte ${n} Trainer`, v: () => Object.keys(S.co.own).length },
  bau:     { g: "klub",  n: "Großbaustelle",  s: [5, 15, 25],      t: n => `Erreiche zusammen ${n} Stadionstufen`, v: () => Object.values(S.ar).reduce((a, b) => a + b, 0) },
  sponsor: { g: "klub",  n: "Werbegesicht",   s: [1, 5, 15],       t: n => n === 1 ? "Erfülle ein Sponsorenziel" : `Erfülle ${n} Sponsorenziele`, v: () => S.ct.sp },
  auf:     { g: "titel", n: "Fahrstuhl nach oben", s: [1, 2, 4],   t: n => n === 1 ? "Steige in eine höhere Liga auf" : `Steige ${n}-mal auf`, v: () => S.ct.up },
  land:    { g: "titel", n: "Fahnenträger",   s: [1, 3, 6],        t: n => n === 1 ? "Gewinne eine Medaille bei den Weltfrostspielen" : `Gewinne ${n} Medaillen bei den Weltfrostspielen`, v: () => S.ct.na },
  frei:    { g: "spiel", n: "Kältefest",      s: [1, 3, 8],        t: n => n === 1 ? "Gewinne ein Freiluftspiel" : `Gewinne ${n} Freiluftspiele`, v: () => S.ct.fr },
  pass:    { g: "klub",  n: "Dauergast",      s: [30, 100, 250],   t: n => `Hol ${n} Belohnungen aus dem Eispass`, v: () => S.ct.pa },
  deko:    { g: "karte", n: "Kartenkünstler", s: [1, 8, 20],       t: n => n === 1 ? "Verziere eine Karte" : `Verziere ${n} Karten`, v: () => ownIds().filter(i => S.own[i].d).length },
  mode:    { g: "klub",  n: "Eigene Naht",    s: [1],              t: () => "Entwirf ein eigenes Trikot", v: () => S.kit.u ? 1 : 0 },
};
const achTier = k => { const v = ACH[k].v(); return ACH[k].s.filter(x => v >= x).length; };
const achOpen = () => Object.keys(ACH).reduce((a, k) => a + Math.max(0, achTier(k) - (S.ach[k] || 0)), 0);
const achReward = (k, i) => ACH[k].s.length === 1 ? { t: 120 } : ACH_R[ACH[k].g][i];
function achClaim(k) { const c = S.ach[k] || 0; if (achTier(k) <= c) return null; S.ach[k] = c + 1; const r = achReward(k, c); reward(r); return r; }
// Was ist seit dem letzten Aufruf neu erreicht worden?
function achFresh() { const L = []; for (const k in ACH) { const t = achTier(k); if (t > (S.acn[k] || 0)) { L.push({ k, t }); S.acn[k] = t; } } return L; }

/* ---------- Rekorde und Trophäen ---------- */
const REC = {
  hi: { n: "Höchster Sieg" }, gl: { n: "Meiste Tore in einem Spiel" }, pg: { n: "Meiste Tore eines Spielers" }, sv: { n: "Meiste Paraden" }, ws: { n: "Längste Siegesserie" }, pt: { n: "Beste Hauptrunde" }, ft: { n: "Schnellstes Tor" }, sa: { n: "Teuerster Verkauf" },
};
// Merkt sich Bestwerte, gibt den Namen des Rekords zurück, wenn ein älterer gebrochen wurde
function recPut(k, v, o = {}, low) { const x = S.rec[k]; if (x && (low ? v >= x.v : v <= x.v)) return null; S.rec[k] = { v, n: S.season.n, ...o }; return x ? k : null; }
const LG_CUP = ["titel", "tundra", "taiga", "fjord", "teich"]; // Trophäe für den Sieger jeder Liga
const TROPHY = {
  titel:  { n: "Meisterschaft", t: "Die Krone der Polarkreis-Liga." }, pokal: { n: "Nordlicht-Pokal", t: "Vier Runden, kein Ausrutscher." }, haupt: { n: "Hauptrundensieg", t: "Nach 14 Spielen ganz oben." },
  schild: { n: "Derbyschild", t: "Für den direkten Vergleich mit dem Nachbarn." }, event: { n: "Wochenmedaille", t: "Fünf Siege unter fremden Regeln." },
  tundra: { n: "Tundra-Meister", t: "Die beste Mannschaft der zweiten Liga." }, taiga: { n: "Taiga-Meister", t: "Die beste Mannschaft der dritten Liga." }, fjord: { n: "Fjord-Meister", t: "Die beste Mannschaft der vierten Liga." }, teich: { n: "Teich-Meister", t: "Die beste Mannschaft der fünften Liga." }, land: { n: "Weltfrost-Krone", t: "Gold bei den Weltfrostspielen." }, see: { n: "Schneekugel", t: "Ein Sieg unter freiem Himmel." },
  stern: { n: "Polarstern", t: "Der Cup der besten Klubs aus acht Ländern." }, krone: { n: "Krone des Nordens", t: "Sechs Splitter, zehn Kapitel, eine lange Reise." },
};
function trophy(k, o = {}) { S.tro.push({ k, n: S.season.n, ...o }); if (S.tro.length > 120) S.tro.shift(); }

/* ---------- Alles nach einem Spiel: Zähler, Rekorde, Rivalen, Sponsor ---------- */
function clubSettle(m, res, kind, foe, info) {
  const win = res.me > res.op, C = S.ct, mine = res.goals.filter(g => g.team === 0), by = {}, out = { rec: [], sp: 0, derby: info.derby, foe }, liga = kind === "liga", stage = info.stage || 0;
  mine.forEach(g => by[g.by] = (by[g.by] || 0) + 1);
  if (win) { C.ws++; C.wsb = Math.max(C.wsb, C.ws); if (!res.op) C.so++; if (res.so) C.ps++; const p = m.perScore, a = p[0][0] + (p[1] ? p[1][0] : 0), b = p[0][1] + (p[1] ? p[1][1] : 0); if (a < b) { C.cb++; out.cb = 1; } if (info.derby) C.db++; } else C.ws = 0;
  C.hat += Object.values(by).filter(n => n >= 3).length; C.sv += res.saves; const pp = mine.filter(g => g.pp).length; C.pp += pp;
  // Rekorde: Wochenevent und Nordpfad zählen mit ihren Sonderregeln nicht
  if (kind !== "event" && kind !== "path") {
    const add = x => x && out.rec.push(x), F = { o: foe, a: res.me, b: res.op }; if (win) add(recPut("hi", res.me - res.op, F)); if (res.me) add(recPut("gl", res.me, F)); if (res.saves) add(recPut("sv", res.saves, { ...F, id: res.gk })); if (win) add(recPut("ws", C.ws));
    const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0]; if (top) add(recPut("pg", top[1], { ...F, id: +top[0] })); if (mine[0] && mine[0].min) add(recPut("ft", mine[0].min, { ...F, id: mine[0].by }, 1));
    rivUpdate(foe, res, kind, stage);
  }
  if (liga && !stage && foe === neighbour()) { const d = S.riv.d; win ? d[0]++ : d[1]++; d[2] += res.me; d[3] += res.op; }
  if (info.out) { C.fp++; if (win) { C.fr++; trophy("see", { o: foe }); } }
  // Sponsor
  if (liga) {
    const hit = [win && spCount("win"), spCount("goal", res.me), win && !res.op && spCount("so"), win && info.home && spCount("home"), spCount("pp", pp), spCount("jung", mine.filter(g => S.own[g.by] && worldPlayer(g.by).age > 0 && worldPlayer(g.by).age <= 23).length)]; if (hit.some(Boolean)) out.sp = 1;
  }
  if (kind === "cup" && win && spCount("cup")) out.sp = 1; if (win && info.derby && spCount("derby")) out.sp = 1;
  return out;
}
// Aus settle heraus, wenn die Hauptrunde gerade zu Ende ging
function clubRegEnd() { const s = S.season, hit = spCount("rank", s.rank); if (s.rank === 1) trophy("haupt"); recPut("pt", s.tab[USER].p); return hit; }
// Vor dem Saisonwechsel: Derbyschild und Sponsor abrechnen
function clubSeason(rep) {
  const [w, l, gf, ga] = S.riv.d, s = S.spn; rep.schild = w + l > 0 && (w > l || w === l && gf > ga) ? 1 : 0; rep.nb = S.riv.nb;
  if (rep.schild) { S.ct.sh++; S.coins += 300; trophy("schild", { o: S.riv.nb }); }
  if (s) { rep.spn = { k: s.k, ok: s.ok }; S.spl[s.k] = s.ok ? Math.min(3, (S.spl[s.k] || 0) + 1) : 0; S.spl.last = s.k; S.spn = null; }
  if (rep.prize.champ) trophy("titel"); rivSeason();
}
// Zuschauerzahl für Anzeige und Zeitung
const crowdSize = (home, i, derby) => { const r = RNG(hash(S.seed + S.season.n * 20 + S.season.day, i + 3)), cap = home ? [480, 1900, 3600, 5800, 8200, 11500][S.ar.t] : (isPro(i) ? [5600, 3600, 2200, 1300, 700][lgOf(i)] : 420) * (1 + hash(i, 5) % 60 / 100); return Math.round(cap * Math.min(1, (derby ? .95 : .7) + r() * .25)); };

/* ---------- Spielstand ---------- */
function clubState(o) {
  const has = (t, k) => Object.prototype.hasOwnProperty.call(t, k), int = (v, lo, hi) => clamp(Math.round(+v || 0), lo, hi), arr = v => Array.isArray(v) ? v : [], obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const old = !o.riv, known = knownId;
  const R = obj(o.riv), home = !o.season && o.lg ? o.lg.find(l => l.includes(USER)).filter(isPro) : [0, 1, 2, 3, 4, 5, 6], nb = isPro(R.nb) ? R.nb : home[RNG(hash(o.seed, 19)).int(0, 6)];
  o.riv = { nb, d: [0, 1, 2, 3].map(i => int(arr(R.d)[i], 0, 99)), c: Array.from(CLUBS, (_, i) => { const c = obj(arr(R.c)[i]); return { h: int(c.h, i === nb ? RIV_FLOOR : 0, 100), w: int(c.w, 0, 9999), l: int(c.l, 0, 9999), gf: int(c.gf, 0, 99999), ga: int(c.ga, 0, 99999), st: int(c.st, -999, 999), r: arr(c.r).filter(x => Array.isArray(x) && x.length === 4).slice(0, 5).map(x => x.map(v => int(v, 0, 999))) }; }) };
  const K = obj(o.kit), N = newKits(); o.kit = { m: has(K, "m") ? int(K.m, 0, 2) : 1, u: K.u ? 1 : 0 };
  for (const s in KITS) { const k = obj(K[s]); o.kit[s] = { p: has(PATTERNS, String(k.p)) ? k.p : N[s].p, c: [0, 1, 2].map(i => Array.isArray(k.c) ? int(k.c[i], 0, KCOL.length - 1) : N[s].c[i]), y: int(k.y == null ? N[s].y : k.y, 0, 3) }; }
  const s = obj(o.spn); o.spn = has(SPONS, String(s.k)) && has(SP_GOAL, String(s.g)) ? { k: s.k, t: int(s.t, 0, 2), g: s.g, z: int(s.z, 1, 999), c: int(s.c, 0, 999), n: int(s.n, 0, 999), f: int(s.f, 0, 999), b: int(s.b, 0, 9999), s: int(s.s, 0, 999), l: int(s.l, 0, 3), ok: s.ok ? 1 : 0 } : null;
  const L = obj(o.spl); o.spl = {}; for (const k in SPONS) if (L[k]) o.spl[k] = int(L[k], 0, 3); if (has(SPONS, String(L.last))) o.spl.last = L.last;
  // Zähler: Was sich aus dem alten Stand ablesen lässt, wird rückwirkend angerechnet
  const C = obj(o.ct), sp = arr(o.sp), own = Object.values(o.own || {}), CT = { so: 0, cb: 0, ps: 0, hat: old ? sp.filter(x => x.v === "hat").length : 0, sv: 0, pp: 0, ws: 0, wsb: 0, ev: old ? sp.filter(x => x.v === "event").length : 0, db: 0, sh: 0, sp: 0, up: 0, na: 0, fr: 0, fp: 0, pa: 0, tr: 0, mk: 0, pw: 0, pc: 0, lv: old ? own.reduce((a, c) => a + (c.l || 0), 0) : 0 };
  o.ct = {}; for (const k in CT) o.ct[k] = int(has(C, k) ? C[k] : CT[k], 0, 1e7);
  const A = obj(o.ach), B = obj(o.acn); o.ach = {}; o.acn = {}; for (const k in ACH) { if (A[k]) o.ach[k] = int(A[k], 0, ACH[k].s.length); if (B[k]) o.acn[k] = int(B[k], 0, 3); }
  const Q = obj(o.rec); o.rec = {}; for (const k in REC) { const x = Q[k]; if (x && Number.isFinite(x.v)) { const y = o.rec[k] = { v: int(x.v, 0, 1e7), n: int(x.n, 0, 999) }; if (known(x.id)) y.id = x.id; if (x.o != null) { if (foeOK(x.o)) y.o = x.o; y.a = int(x.a, 0, 99); y.b = int(x.b, 0, 99); } } }
  if (old) {
    o.tro = []; arr(o.hist).forEach(x => { if (x.champ) o.tro.push({ k: "titel", n: int(x.n, 0, 999) }); if (x.rank === 1) o.tro.push({ k: "haupt", n: int(x.n, 0, 999) }); if (!o.rec.pt || x.p > o.rec.pt.v) o.rec.pt = { v: int(x.p, 0, 99), n: int(x.n, 0, 999) }; });
    const cups = sp.filter(x => x.v === "pokal"); for (let i = 0; i < Math.min(40, (o.st && o.st.cups) || 0); i++) o.tro.push({ k: "pokal", n: cups[i] ? cups[i].n : 0 }); sp.filter(x => x.v === "event").forEach(x => o.tro.push({ k: "event", n: x.n })); o.tro.sort((a, b) => a.n - b.n);
  }
  o.tro = arr(o.tro).filter(x => x && has(TROPHY, String(x.k))).slice(-120).map(x => { const y = { k: x.k, n: int(x.n, 0, 999) }; if (foeOK(x.o)) y.o = x.o; return y; });
  o.news = arr(o.news).filter(newsOK).slice(0, NEWS_MAX);
  const e = o.set = obj(o.set); e.fx = has(e, "fx") ? int(e.fx, 0, 100) : 80; e.hall = has(e, "hall") ? int(e.hall, 0, 100) : 70; e.mus = has(e, "mus") ? int(e.mus, 0, 100) : 35; e.rep = has(e, "rep") ? !!e.rep : true; e.song = has(SONGS, String(e.song)) ? e.song : "polka";
  worldState(o); return old;
}

/* ---------- Rahmen eines Spiels: Gegner, Heimrecht, Derby, Trikot ---------- */
function matchInfo(kind, opp) {
  if (kind === "path") { const i = opp.idx - PTH, r = regOf(i); return { foe: opp.idx, home: false, stage: 0, derby: false, final: isBoss(i), out: 0, open: 1, path: i, reg: r, nat: null, name: "", slot: isBoss(i) ? "x" : "a", c: 260 + r * 420 + i % 8 * 90 + (isBoss(i) ? 1400 + r * 900 : 0) + hash(S.seed, i) % 90 }; }
  if (kind === "star") return { foe: PST + starFoe(), home: S.ps.r % 2 === 0, stage: 0, derby: false, final: S.ps.r === 4, out: 0, open: 0, nat: null, name: "", slot: S.ps.r === 4 ? "x" : S.ps.r % 2 ? "a" : "h", c: 15000 + S.ps.r * 1700 + hash(S.seed, S.ps.r + 40) % 1200 };
  const g = kind === "liga" ? nextGame() : null, foe = g ? g.opp : kind === "nat" ? NAT + natFoe() : kind === "cup" ? cupFoe() : kind === "event" ? evTeamIdx(S.ev.i) : -1, home = g ? g.h === USER : true, stage = g && g.kind === "po" ? S.season.po.round + 1 : 0;
  const derby = kind !== "event" && isDerby(foe), final = stage === 2 || kind === "cup" && S.cup.r === 3 || kind === "nat" && S.nat.r === 4, out = kind === "liga" && isOutdoor() ? 1 : 0;
  return { foe, home, stage, derby, final, out, open: out, nat: kind === "nat" ? S.nat.me : null, name: out ? "Freiluftspiel" : derby ? derbyName(foe) : "", slot: kitFor(kind, home, derby, final || out), c: out ? 21000 + hash(S.seed, S.season.n) % 6000 : kind === "nat" ? 14000 + S.nat.r * 1500 + hash(S.seed, S.nat.r) % 1200 : crowdSize(home, foe, derby || final) };
}
const derbyName = i => i === neighbour() ? DERBY[i] : "Duell der Erzrivalen";
