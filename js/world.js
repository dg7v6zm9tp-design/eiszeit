// Regeln: Ligen, Weltfrostspiele, Freiluftspiel, Eispass, Kartenwerkstatt
"use strict";

/* ---------- Fünf Ligen mit je acht Klubs ---------- */
const NAT = 200;
// Gültige Gegnernummern: Klubs, dein Klub, Amateure, Länder
const foeOK = i => Number.isInteger(i) && (i >= 0 && i < CLUBS.length || i >= AM && i < AM + 8 || i >= NAT && i < NAT + 8 || i >= PTH && i < PTH + STN.length || i >= PST && i < PST + STARS.length);
// Derbygegner der Saison: der Nachbar, solange er in derselben Liga spielt, sonst der heißeste Rivale
function pickNeighbour() {
  const L = S.season.lg[S.season.my].filter(isPro); if (L.includes(S.riv.nb)) return S.riv.nb;
  return L.sort((a, b) => S.riv.c[b].h - S.riv.c[a].h || hash(S.seed, a) - hash(S.seed, b))[0];
}

/* ---------- Freiluftspiel: ein Heimspiel im Jahr auf dem zugefrorenen See ---------- */
const LAKE = "Spiegelsee", SNOW_RULE = { snow: 1 }, OUT_PAY = [200, 400];
function pickOutdoor(from = 4) {
  const s = S.season, c = []; s.sched.forEach((d, i) => { if (i >= from && i < 13 && d.some(g => g[0] === USER)) c.push(i); });
  return c.length ? RNG(hash(S.seed, s.n * 503)).pick(c) : -1;
}
const isOutdoor = () => S.season.phase === "reg" && S.season.day === S.season.out;

/* ---------- Weltfrostspiele: acht Länder, zwei Gruppen, Halbfinale und Finale ---------- */
const NAT_NAME = "Weltfrostspiele", NAT_CITY = "Polarstadt", NAT_DAYS = [1, 4, 7, 10, 13], NAT_ROUNDS = ["Gruppenspiel 1", "Gruppenspiel 2", "Gruppenspiel 3", "Halbfinale", "Finale"], NAT_PRIZE = [200, 200, 250, 600, 1500];
const NATIONS = [
  { n: "Skarland",  ab: "SKA", a: "#1c3f78", b: "#f4f8fb", c: "#e9573a", p: "berg",  y: 0, t: "Wo der Fjord zufriert, beginnt der Bolzplatz." },
  { n: "Routavia",  ab: "ROU", a: "#f1f6f8", b: "#2b7fc0", c: "#12365c", p: "band",  y: 2, t: "Erst die Sauna, dann die Scheibe." },
  { n: "Mirkovia",  ab: "MIR", a: "#6b2460", b: "#f6c945", c: "#fdf3da", p: "karo",  y: 1, t: "Technik ist hier Schulfach." },
  { n: "Firnland",  ab: "FIR", a: "#23704a", b: "#f7fbf4", c: "#d9433c", p: "sash",  y: 0, t: "Dünne Luft, dicke Handschuhe." },
  { n: "Thornmoor", ab: "THO", a: "#1f2b2c", b: "#a9c84a", c: "#f2efe0", p: "quer",  y: 1, t: "Nebel ist auch nur Wetter." },
  { n: "Neigeval",  ab: "NEI", a: "#5aa9d6", b: "#fff6d8", c: "#c23b6b", p: "licht", y: 0, t: "Eleganz auf zwei Kufen." },
  { n: "Ozolia",    ab: "OZO", a: "#b5651d", b: "#fbe7bd", c: "#3c2410", p: "nadel", y: 3, t: "Kleines Land, lange Winter." },
  { n: "Yukishima", ab: "YUK", a: "#0f7a72", b: "#ffd7e2", c: "#ffffff", p: "flocke", y: 0, t: "Geduld ist der schnellste Weg zum Tor." },
];
const natClub = i => { const x = NATIONS[i]; return { k: "na" + i, city: "", nick: x.n, ab: x.ab, a: x.a, b: x.b, c: x.c, ca: x.a, cb: x.b, crest: "land" + i, arena: NAT_CITY, nat: i, kit: { p: x.p, y: x.y, s: null }, sig: "na" + i }; };
const natDue = () => S.natl ? S.season.n - S.natl >= 3 : S.season.n >= 2; // das erste in Saison 2, danach alle drei Jahre
function newNations(now) {
  if (!now && !natDue()) { if (S.nat && S.nat.n !== S.season.n) S.nat = null; return; }
  const r = RNG(hash(S.seed, S.season.n * 907)), t = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]);
  S.nat = { n: S.season.n, me: -1, g: [t.slice(0, 4), t.slice(4)], st: [0, 1, 2, 3, 4, 5, 6, 7].map(() => Math.round((r() * 5 - 2.5) * 10) / 10), r: 0, gm: [], ko: [], on: 1, win: -1, med: 0 }; S.natl = S.season.n;
}
// Kader: alle eigenen Karten aus dem Land, dazu Berufene aus der Liga auf Augenhöhe
function natLine(i, mine) {
  const cap = Math.round(ratingOf(S.line)) - 1, ids = Object.keys(S.world).map(Number).filter(id => base(id).nat === i && (mine ? S.own[id] || !base(id).legend && worldPlayer(id).ovr <= cap : !base(id).legend));
  for (const pos of POSI) for (let k = 0; k < (pos === "V" ? 6 : pos === "T" ? 1 : 3); k++) ids.push(poolId(20 + i, k, pos));
  return autoLine(ids, i + 9);
}
const natMine = i => Object.keys(S.own).map(Number).filter(id => base(id).nat === i);
const natMeta = (i, user) => { const c = natClub(i); return { idx: user ? USER : NAT + i, club: c, ab: c.ab, name: c.nick, ...(user ? { user: true, co: coachFx() } : {}) }; };
// Für Länder ohne Ligaspieler spielt eine eingeschworene Auswahl knapp unter deinem Niveau
function natUser(i = S.nat.me) { const L = natLine(i, 1), t = ratingOf(S.line) - 3; return i > 5 && ratingOf(L) < t ? tunedTeam(L, natMeta(i, 1), t, player) : teamFrom(L, natMeta(i, 1)); }
// Die anderen richten sich vor allem nach deiner Auswahl, ein wenig nach deinem Klub
function natFoeTeam(i) { const me = S.nat.me < 0 ? ratingOf(S.line) : natUser().rating; return tunedTeam(natLine(i), natMeta(i), me * .8 + ratingOf(S.line) * .2 - 3.8 + S.nat.st[i] + S.nat.r * .6); }
const natTeam = i => i === S.nat.me ? natUser() : natFoeTeam(i);
const natPairs = (r = S.nat.r) => r < 3 ? S.nat.g.flatMap(g => [[[0, 1], [2, 3]], [[2, 0], [1, 3]], [[0, 3], [1, 2]]][r].map(([a, b]) => [g[a], g[b]])) : S.nat.ko[r - 3] || [];
const natLive = () => !!S.nat && S.nat.n === S.season.n;
const natOpen = () => natLive() && S.nat.on && S.nat.win < 0 && (S.season.phase !== "reg" || S.season.day >= NAT_DAYS[S.nat.r]);
const natPair = () => natPairs().find(p => p.includes(S.nat.me)), natFoe = () => { const p = natPair(); return p[0] === S.nat.me ? p[1] : p[0]; };
function natTable(g) {
  const T = Object.fromEntries(S.nat.g[g].map(i => [i, { i, ...newRow() }]));
  S.nat.gm.slice(0, 3).flat().forEach(([a, b, x, y, ot]) => { const A = T[a], B = T[b]; if (!A || !B) return; const w = x > y ? A : B, l = w === A ? B : A; A.gp++; B.gp++; A.gf += x; A.ga += y; B.gf += y; B.ga += x; if (ot) { w.ow++; w.p += 2; l.ol++; l.p++; } else { w.w++; w.p += 3; l.l++; } });
  return Object.values(T).sort((a, b) => b.p - a.p || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.i - b.i);
}
function natRound(res) {
  const N = S.nat, day = natPairs().map(([a, b], i) => {
    if (res && (a === N.me || b === N.me)) return a === N.me ? [a, b, res.me, res.op, res.ot ? 1 : 0] : [a, b, res.op, res.me, res.ot ? 1 : 0];
    const m = simulate(natFoeTeam(a), natFoeTeam(b), hash(S.seed + N.n * 419, N.r * 10 + i)); return [a, b, m.score[0], m.score[1], m.ot ? 1 : 0];
  });
  N.gm.push(day); N.r++; const W = day.map(g => g[2] > g[3] ? g[0] : g[1]);
  if (N.r === 3) { const [A, B] = [natTable(0), natTable(1)]; N.ko = [[[A[0].i, B[1].i], [B[0].i, A[1].i]]]; if (N.me < 0 || !N.ko[0].flat().includes(N.me)) N.on = 0; }
  else if (N.r === 4) { N.ko.push([W]); if (!W.includes(N.me)) { if (N.on && N.me >= 0) N.med = 3; N.on = 0; } }
  else if (N.r === 5) { N.win = W[0]; if (N.on && N.me >= 0) N.med = N.win === N.me ? 1 : 2; N.on = 0; }
}
function finishNat(res) {
  const N = S.nat, r = N.r, win = res.me > res.op, foe = natFoe(), k = N.me > 5 ? 1.5 : 1, out = { r, win, foe, coins: Math.round((win ? NAT_PRIZE[r] : NAT_PRIZE[r] / 4) * k / 5) * 5 };
  S.coins += out.coins; natRound(res); while (N.win < 0 && !N.on) natRound();
  if (N.med && !N.paid) { N.paid = 1; out.med = N.med; S.ct.na++; out.p = ["nacht", "flut", "kabine"][N.med - 1]; S.inv.push(out.p); if (N.med === 1) { trophy("land", { o: NAT + N.me }); out.title = 1; } }
  out.over = !N.on; return out;
}

/* ---------- Eispass: 30 Stufen je Saison, nur durch Spielen ---------- */
const PASS_N = 30, PASS_PT = 12, PASS_MORE = 45;
const PASS_THEME = [
  { n: "Nordlicht",       a: "#0d3a45", b: "#35d6a4", c: "#b98cf5" }, { n: "Hafenwinter", a: "#16365c", b: "#7cc7ea", c: "#ffc56b" }, { n: "Glutnacht", a: "#4a1710", b: "#ff8a4a", c: "#ffd98a" },
  { n: "Wacholder",       a: "#16402f", b: "#a6d95c", c: "#f4e6b0" }, { n: "Kirschfrost", a: "#54173a", b: "#ff9ec0", c: "#ffe3ee" }, { n: "Mitternachtsblau", a: "#1b1f4e", b: "#8ea6ff", c: "#ffe08a" },
];
const PASS_R = [{ c: 150 }, { s: 5 }, { p: "holz" }, { t: 60 }, 0, { c: 200 }, { p: "kabine" }, { s: 8 }, { t: 80 }, 0, { p: "eisen" }, { c: 300 }, { s: 12 }, { t: 120 }, 0, { p: "kabine" }, { c: 350 }, { s: 15 }, { p: "holz" }, 0, { t: 180 }, { c: 450 }, { p: "kabine" }, { s: 20 }, 0, { p: "eisen" }, { c: 500 }, { t: 250 }, { p: "flut" }, { p: "gletscher" }];
const passTheme = (n = S.season.n) => PASS_THEME[(n - 1) % PASS_THEME.length];
function newPass() {
  const r = RNG(hash(S.seed, S.season.n * 677)), P = r.shuffle(DECO_ALL.filter(k => decoDef(k).w === "pass" && !decoHas(k))), L = [];
  // Möglichst gemischt: Rahmen, Folien und Tinten im Wechsel
  for (const t of r.shuffle(["f", "h", "i"]).concat(["f", "h"])) { const i = P.findIndex(k => k[0] === t); if (i >= 0) L.push(P.splice(i, 1)[0]); }
  while (L.length < 5) L.push(P.shift() || ""); S.pass = { n: S.season.n, x: 0, c: [], r: L };
}
const passLvl = (x = S.pass.x) => Math.min(PASS_N, Math.floor(x / PASS_PT));
const passReward = i => PASS_R[i] || (k => k ? { o: k } : { s: 40 })(S.pass.r[(i + 1) / 5 - 1]);
const passOpen = () => passLvl() - S.pass.c.length;
function passAdd(n) {
  const P = S.pass, x0 = P.x; P.x += n; const o = { add: n, x0, x: P.x, from: passLvl(x0), to: passLvl() };
  // Nach Stufe 30 gibt es weiter Eisspäne
  const m = x => Math.max(0, Math.floor((x - PASS_N * PASS_PT) / PASS_MORE)), e = m(P.x) - m(x0); if (e > 0) S.chips += o.more = e * 10; return o;
}
function passClaim(i) { if (i >= passLvl() || S.pass.c.includes(i)) return null; S.pass.c.push(i); S.ct.pa++; const r = passReward(i); reward(r); return r; }
function passAll() { const L = []; for (let i = 0; i < passLvl(); i++) { const r = passClaim(i); if (r) L.push(r); } return L; }
// Punkte nach einem Spiel
function matchPass(kind, res, info, out) {
  const win = res.me > res.op, L = [], add = (n, t) => n && L.push([n, t]);
  if (kind === "event") { if (out.ev && out.ev.best) add(10, "Neuer Bestwert im Wochenevent"); }
  else if (kind === "path") { add(4, "Gespielt"); if (win) add(4, "Sieg"); add(Math.min(3, res.me), "Tore"); add(bitN(out.path.add) * 3, "Neue Sterne"); }
  else { add(8, "Gespielt"); if (win) add(6, "Sieg"); add(Math.min(5, res.me), "Tore"); if (win && info.derby) add(4, "Derbysieg"); if (info.stage) add(3, "Playoffs"); if (info.out) add(6, "Freiluftspiel"); if (kind !== "liga" && win) add(3, "Turniersieg"); }
  const n = L.reduce((a, x) => a + x[0], 0); return n ? { ...passAdd(n), list: L } : null;
}

/* ---------- Kartenwerkstatt: Rahmen, Folien und Unterschriften ---------- */
const DECO_T = { f: "Rahmen", h: "Folie", i: "Tinte" }, SIGN_GP = 5, DECO_FREE = 40;
// w: free von Anfang an, pass aus dem Eispass oder für c Späne, sonst durch u
const DECO = {
  f: {
    frost:   { n: "Frostrand",     w: "free" },
    tau:     { n: "Tauwerk",       w: "pass", c: 90 }, holz: { n: "Schnitzwerk", w: "pass", c: 90 }, blume: { n: "Eisblumen", w: "pass", c: 110 }, lichter: { n: "Lichterkette", w: "pass", c: 120 }, naht: { n: "Strickmuster", w: "pass", c: 90 }, glut: { n: "Glutrand", w: "pass", c: 110 }, kufe: { n: "Kufenstahl", w: "pass", c: 100 },
    zapfen:  { n: "Eiszapfen",     t: "Gewinne ein Freiluftspiel", u: () => S.ct.fr > 0 },
    band:    { n: "Länderband",    t: "Gewinne eine Medaille bei den Weltfrostspielen", u: () => S.ct.na > 0 },
    kranz:   { n: "Meisterkranz",  t: "Gewinne eine Meisterschaft", u: () => S.st.titles > 0 },
    pfeil:   { n: "Gipfelsturm",   t: "Steige auf oder gewinne eine Hauptrunde", u: () => S.ct.up > 0 || S.tro.some(x => x.k === "haupt") },
    steuer:  { n: "Steuerrad",     t: "Besiege Kapitänin Ragna in der Birkenbucht", u: () => pathWon(7) },
    kupfer:  { n: "Kupferader",    t: "Besiege Kapitänin Griet im Kupfertal", u: () => pathWon(23) },
    welle:   { n: "Brandung",      t: "Besiege Kapitänin Malin an der Donnerküste", u: () => pathWon(39) },
  },
  h: {
    raute:   { n: "Rauten",        w: "free" },
    regen:   { n: "Regenbogen",    w: "pass", c: 100 }, stern: { n: "Sternenstaub", w: "pass", c: 90 }, welle: { n: "Wellenspiel", w: "pass", c: 80 }, kristall: { n: "Kristall", w: "pass", c: 110 }, licht: { n: "Polarlicht", w: "pass", c: 120 }, magma: { n: "Glutfluss", w: "pass", c: 100 }, prisma: { n: "Prisma", w: "pass", c: 110 },
    flocke:  { n: "Schneegestöber", t: "Spiele ein Freiluftspiel", u: () => S.ct.fp > 0 },
    pokal:   { n: "Pokalnacht",    t: "Gewinne den Nordlicht-Pokal", u: () => (S.st.cups || 0) > 0 },
    nebel:   { n: "Nebelschwaden", t: "Besiege Kapitän Ansgar im Nebelwald", u: () => pathWon(15) },
    spalt:   { n: "Gletscherspalt", t: "Besiege Kapitän Loris am Gletscherpass", u: () => pathWon(31) },
    krone:   { n: "Nordkrone",     t: "Besiege Kapitän Isbrand im Lichterfeld", u: () => pathWon(47) },
  },
  i: {
    blau:    { n: "Tintenblau",    w: "free", v: "#1f4fbf" }, schwarz: { n: "Tusche", w: "free", v: "#10181c" },
    rot:     { n: "Bullyrot",      w: "pass", c: 60, v: "#d02a3c" }, gold: { n: "Gold", w: "pass", c: 80, v: "#e8b530" }, silber: { n: "Silber", w: "pass", c: 70, v: "#eef4f6" }, tanne: { n: "Tannengrün", w: "pass", c: 60, v: "#157a4c" }, licht: { n: "Nordlicht", w: "pass", c: 100, v: "licht" },
  },
};
const DECO_ALL = Object.keys(DECO).flatMap(t => Object.keys(DECO[t]).map(k => t + k));
const decoOK = k => typeof k === "string" && DECO_ALL.includes(k), decoDef = k => DECO[k[0]][k.slice(1)];
const decoHas = k => { const d = decoDef(k); return d.w === "free" || !!S.deco.o[k] || !!(d.u && d.u()); };
const decoName = k => `${DECO_T[k[0]]} „${decoDef(k).n}“`;
function decoGive(k) { if (decoHas(k)) { S.chips += DECO_FREE; return false; } S.deco.o[k] = 1; return true; }
function decoBuy(k) { const d = decoDef(k); if (!d.c || decoHas(k) || S.chips < d.c) return false; S.chips -= d.c; S.deco.o[k] = 1; return true; }
// Seit dem letzten Aufruf freigeschaltet
function decoFresh() { const L = DECO_ALL.filter(k => !S.deco.k[k] && decoHas(k)); L.forEach(k => S.deco.k[k] = 1); return L.filter(k => decoDef(k).w !== "free"); }
const canSign = id => !!S.own[id] && S.own[id].gp >= SIGN_GP;
function decoSet(id, t, k) {
  const o = S.own[id]; if (!o || !DECO[t]) return false; const d = o.d || {}; if (!k) delete d[t]; else { if (!decoOK(t + k) || !decoHas(t + k) || t === "i" && !canSign(id)) return false; d[t] = k; }
  if (Object.keys(d).length) o.d = d; else delete o.d; return true;
}
const cleanDeco = d => { const o = {}; if (d && typeof d === "object") for (const t in DECO) if (decoOK(t + d[t])) o[t] = d[t]; return Object.keys(o).length ? o : null; };

/* ---------- Spielstand: prüfen, ergänzen, alte Stände in die neue Welt holen ---------- */
function worldState(o) {
  const int = (v, lo, hi) => clamp(Math.round(+v || 0), lo, hi), arr = v => Array.isArray(v) ? v : [], obj = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
  const D = obj(o.deco), pick = x => Object.fromEntries(Object.keys(obj(x)).filter(k => decoOK(k) && x[k]).map(k => [k, 1])); o.deco = { o: pick(D.o), k: pick(D.k) };
  o.fs = o.fs && Array.isArray(o.fs.c) ? { c: o.fs.c.filter(k => typeof k === "string"), off: o.fs.off ? 1 : 0 } : null; o.tut = typeof o.tut === "string" ? o.tut : null; o.tutp = int(o.tutp, 0, 2); pathState(o);
  o.natl = int(o.natl, 0, 9999); const s = o.season; if (!s) return;
  // Wer spielt wo? Steht im Spielplan, also gibt es nie zwei Wahrheiten
  const mine = [...new Set(arr(arr(s.sched)[0]).flat())].filter(i => i === USER || isPro(i)); if (mine.length !== 8 || !mine.includes(USER)) throw Error("Spielplan");
  const okM = d => Array.isArray(d) && d.length === 4 && d.every(g => Array.isArray(g) && g.length === 2 && g.every(i => mine.includes(i))) && new Set(d.flat()).size === 8; if (s.sched.length !== 14 || !s.sched.every(okM) || !["reg", "po", "end"].includes(s.phase)) throw Error("Spielplan"); s.day = int(s.day, 0, s.phase === "reg" ? 13 : 14);
  // Stände aus der Zeit mit zwei Ligen kennen S.tl noch nicht. Ihre Liga bleibt, darunter kommen drei neue dazu.
  const was2 = !Number.isInteger(o.tl) && mine.every(i => i < 16), all = Array.from(CLUBS, (_, i) => i), rest = all.filter(i => !mine.includes(i)), okX = (d, L) => Array.isArray(d) && d.length === 4 && d.every(g => Array.isArray(g) && g.length === 2 && g.every(i => L.includes(i))) && new Set(d.flat()).size === 8;
  const cleanX = X => {
    if (!X || !Array.isArray(X.s) || X.s.length !== 14 || !Array.isArray(X.s[0])) return null; const L = [...new Set(X.s[0].flat())]; if (L.length !== 8 || !L.every(isPro) || !X.s.every(d => okX(d, L))) return null;
    const r = arr(X.r).slice(0, s.day).map(d => arr(d).filter(g => Array.isArray(g) && g.length === 5 && g.every(Number.isInteger) && L.includes(g[0]) && L.includes(g[1]))), P = X.po; if (r.length !== s.day || !r.every(d => d.length === 4)) return null;
    const po = P && Array.isArray(P.semis) && P.semis.length === 2 && Array.isArray(P.series) && P.series.length === 1 && [...P.semis, ...P.series].every(x => x && L.includes(x.a) && L.includes(x.b)) && L.includes(P.champ) ? { round: 1, semis: P.semis, series: P.series, champ: P.champ, log: [] } : null; return { s: X.s, r, po, L };
  };
  s.res = arr(s.res).slice(0, 14).map(d => arr(d).filter(g => Array.isArray(g) && g.length === 5 && g.every(Number.isInteger) && mine.includes(g[0]) && mine.includes(g[1])));
  s.my = int(s.my, 0, was2 ? 1 : LGN - 1); const X = LEAGUES.map((_, k) => k === s.my ? null : cleanX(was2 ? k < 2 ? { s: s.sch2, r: s.res2, po: s.po2 } : null : arr(s.x)[k])), low = rest.filter(i => i > 15);
  const used = X.flatMap(x => x ? x.L : []), whole = new Set([...mine, ...used]).size === mine.length + used.length && (was2 ? used.every(i => i < 16) : used.length === 32);
  if (whole && !was2) s.lg = LEAGUES.map((_, k) => X[k] ? X[k].L : mine);
  else if (was2) s.lg = LEAGUES.map((_, k) => k === s.my ? mine : k < 2 ? rest.filter(i => i < 16) : low.slice(k * 8 - 16, k * 8 - 8));
  else { const q = rest.slice(); s.lg = LEAGUES.map((_, k) => k === s.my ? mine : q.splice(0, 8)); }
  s.x = X.map(x => x && whole ? { s: x.s, r: x.r, po: x.po } : null); delete s.sch2; delete s.res2; delete s.po2; o.lg = s.lg.map(l => l.slice());
  s.tab = Array.from(CLUBS, (_, i) => { const t = obj(arr(s.tab)[i]), r = newRow(); for (const k in r) r[k] = int(t[k], 0, 9999); return r; }); s.lg.forEach((l, k) => { if (k !== s.my && !s.x[k]) l.forEach(i => s.tab[i] = newRow()); });
  if (was2 && s.my && (s.day > 0 || s.phase !== "reg")) s.safe = 1; // Wer mitten in der Saison umsteigt, kann in ihr nicht absteigen
  o.tl = was2 ? s.my && !(o.ct && o.ct.up) && !(o.st && o.st.titles) && !o.hist.some(h => !h.l) ? 1 : 0 : Math.min(s.my, int(o.tl == null ? s.my : o.tl, 0, LGN - 1));
  if (was2) delete o.lo; else o.lo = o.lo && typeof o.lo === "object" ? { n: int(o.lo.n, 0, 9999), v: clamp(+o.lo.v || 0, -30, 0) } : null;
  s.nb = mine.includes(s.nb) && s.nb !== USER ? s.nb : null; s.out = Number.isInteger(s.out) && s.out >= -1 && s.out < 14 ? s.out : null; s.safe = s.safe ? 1 : 0;
  const N = o.nat, i8 = v => Number.isInteger(v) && v >= 0 && v < 8, pair = p => Array.isArray(p) && p.length === 2 && p.every(i8);
  if (!N || N.n !== s.n || !(Array.isArray(N.g) && N.g.length === 2 && N.g.every(g => Array.isArray(g) && g.length === 4) && new Set(N.g.flat().filter(i8)).size === 8 && Array.isArray(N.st) && N.st.length === 8 && Array.isArray(N.gm) && N.gm.length === N.r && N.r <= 5 && N.gm.every(d => Array.isArray(d) && d.every(g => Array.isArray(g) && g.length === 5 && i8(g[0]) && i8(g[1]) && g.every(Number.isInteger))) && Array.isArray(N.ko) && N.ko.length === Math.max(0, Math.min(2, N.r - 2)) && N.ko.every(k => Array.isArray(k) && k.every(pair)))) { if (N) o.natl = 0; o.nat = null; }
  else { N.st = N.st.map(v => clamp(+v || 0, -3, 3)); N.me = i8(N.me) ? N.me : -1; N.win = i8(N.win) ? N.win : -1; N.med = int(N.med, 0, 3); N.on = N.on ? 1 : 0; N.paid = N.paid ? 1 : 0; }
  const Q = o.pass; if (!Q || Q.n !== s.n || !Array.isArray(Q.r) || Q.r.length !== 5) o.pass = null; else o.pass = { n: s.n, x: int(Q.x, 0, 99999), c: [...new Set(arr(Q.c).filter(i => Number.isInteger(i) && i >= 0 && i < PASS_N))], r: Q.r.map(k => decoOK(k) ? k : "") };
}
// Braucht den laufenden Spielstand S
function worldReady() {
  const s = S.season, first = S.lo === undefined, old = first && !S.pass;
  // Neue Klubs bringen ihre Spieler mit
  const cc = clubCounts(); for (const i of CORE) { const b = base(i); if (!S.world[i] && (b.legend || cc[b.club].all < 16)) S.world[i] = [b.age, b.ovr, 0]; }
  if (first) S.lo = { n: S.seasons, v: clamp(Math.round((ratingOf(S.line) + 1 - LV[s.my] - (s.my ? 0 : topYears() * LV_TOP)) * 10) / 10, -30, 0) };
  // Fehlende Ligen auslosen und die gespielten Tage nachholen
  if (s.x.some((X, k) => !X && k !== s.my)) { const n = s.day; s.x = s.x.map((X, k) => X || k === s.my ? X : otherLeague(k)); for (let d = 0; d < n; d++) otherDay(d); }
  if (s.phase !== "reg") otherPlayoffs();
  if (s.nb == null) s.nb = pickNeighbour(); if (s.out == null) s.out = pickOutdoor(Math.max(s.day + 1, 3));
  if (!S.pass) newPass(); if (old && !S.nat && s.phase === "reg" && s.day < 11) newNations(1); if (!Object.keys(S.deco.k).length) decoFresh();
}
