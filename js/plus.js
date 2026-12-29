// Regeln: Sonderkarten, Trainer, Stadion, Transfermarkt, Tausch, Pokal, Wochenevent, private Liga
"use strict";
const r5 = v => Math.max(5, Math.round(v / 5) * 5);
const rnd = Math.random;
const pickOf = a => a[Math.floor(rnd() * a.length)];

/* ---------- Sonderkarten: nur durch Leistung, nie zu kaufen ---------- */
const SPECIAL = {
  hat:   { n: "Hattrick",      b: 2, d: "Drei Tore in einem Spiel" },
  pass:  { n: "Taktgeber",     b: 2, d: "Vier Vorlagen in einem Spiel" },
  wand:  { n: "Eiswand",       b: 2, d: "Zu null mit mindestens 20 Paraden" },
  event: { n: "Wochenheld",    b: 2, d: "Bester Spieler bei fünf Siegen im Wochenevent" },
  pokal: { n: "Pokalheld",     b: 3, d: "Bester Spieler im gewonnenen Pokalfinale" },
  final: { n: "Meisterheld",   b: 3, d: "Bester Spieler im Spiel, das den Titel bringt" },
  nord:  { n: "Nordheld",      b: 3, d: "Bester Spieler beim Gewinn eines Splitters am Nordpfad" },
  stern: { n: "Polarstern",    b: 4, d: "Bester Spieler im gewonnenen Finale des Polarstern-Cups" },
};
const vBonus = o => o && o.vs && o.vs.length ? Math.max(...o.vs.map(v => SPECIAL[v] ? SPECIAL[v].b : 0)) : 0;
// foe: Nummer des Gegners, damit das Album die Geschichte erzählen kann
function giveSpecial(id, v, res, foe) {
  const o = S.own[id]; if (!o) return null;
  o.vs = o.vs || []; const isNew = !o.vs.includes(v);
  S.sp.unshift({ id, v, n: S.season.n, a: res.me, b: res.op, o: foe }); S.sp.length = Math.min(S.sp.length, 80);
  if (isNew) { o.vs.push(v); o.v = v; } else S.chips += 6;
  return { id, v, isNew };
}
function matchSpecials(res, foe) {
  const g = {}, a = {}, out = [];
  for (const x of res.goals) if (x.team === 0) { g[x.by] = (g[x.by] || 0) + 1; x.as.forEach(i => a[i] = (a[i] || 0) + 1); }
  for (const id in g) if (g[id] >= 3) out.push(giveSpecial(+id, "hat", res, foe));
  for (const id in a) if (a[id] >= 4) out.push(giveSpecial(+id, "pass", res, foe));
  if (res.op === 0 && res.saves >= 20 && res.gk != null) out.push(giveSpecial(res.gk, "wand", res, foe));
  return out.filter(Boolean);
}
// Punkte aller Spieler eines Abends, der Beste zuerst
function starList(m) {
  const P = {}, add = (t, id, v, l) => { const k = t + "_" + id, e = P[k] || (P[k] = { t, id, v: 0, g: 0, a: 0 }); e.v += v; if (l) e[l]++; };
  m.goals.forEach(g => { add(g.team, g.by, 3, "g"); g.as.forEach(x => add(g.team, x, 2, "a")); });
  [0, 1].forEach(t => { const sv = m.saves[t], pc = sv / Math.max(1, sv + m.score[1 - t]), id = m.t[t].goalie.id; add(t, id, sv * .12 + (pc - .88) * 30); P[t + "_" + id].sv = sv; });
  const w = m.score[0] > m.score[1] ? 0 : 1; Object.values(P).forEach(e => { if (e.t === w) e.v += 1.2; });
  return Object.values(P).sort((a, b) => b.v - a.v);
}

/* ---------- Trainerkarten: einer steht an der Bande, Doppelte bringen Sterne ---------- */
const COACHES = {
  sturm: { fn: "Wilma", ln: "Sturmfeder", st: "Angriffswelle", v: [3, 4.5, 6], d: s => `Angriff +${nf1(s)}, Abwehr -1`, fx: s => ({ off: s, def: -1 }) },
  wall:  { fn: "Ottokar", ln: "Eisenriegel", st: "Betonabwehr", v: [3, 4.5, 6], d: s => `Abwehr +${nf1(s)}, Angriff -1`, fx: s => ({ def: s, off: -1 }) },
  lunge: { fn: "Jasper", ln: "Langatem", st: "Lange Lunge", v: [12, 18, 24], d: s => `Blöcke ermüden ${s} % langsamer`, fx: s => ({ drain: 1 - s / 100 }) },
  kitt:  { fn: "Rosalind", ln: "Kittwerk", st: "Teamgeist", v: [10, 15, 20], d: s => `+${s} Chemie in jedem Block`, fx: s => ({ chem: s }) },
  fang:  { fn: "Gustav", ln: "Fangnetz", st: "Torwartschule", v: [3, 5, 7], d: s => `Alle Werte deines Torhüters +${s}`, fx: s => ({ gk: s }) },
  glut:  { fn: "Berta", ln: "Schmiedeglut", st: "Talentschmiede", v: [20, 35, 50], d: s => `${s} % mehr Erfahrung aus Spielen`, fx: s => ({ xp: 1 + s / 100 }) },
  kopf:  { fn: "Tilo", ln: "Tüftelberg", st: "Taktiktüftler", v: [30, 45, 60], d: s => `Taktiken wirken ${s} % länger`, fx: s => ({ tac: 1 + s / 100 }) },
  zahl:  { fn: "Signe", ln: "Zahlenspiel", st: "Überzahlplan", v: [4, 6, 8], d: s => `In Überzahl sitzt jeder Schuss ${s} % öfter`, fx: s => ({ pp: s / 100 }) },
  funke: { fn: "Fritjof", ln: "Zündholz", st: "Einheizer", v: [20, 30, 40], d: s => `Momentum zum Start und ${s / 2} % mehr Glut`, fx: s => ({ mom: s, heat: 1 + s / 200 }) },
  taler: { fn: "Adelheid", ln: "Talerfein", st: "Kassenwartin", v: [15, 25, 35], d: s => `${s} % mehr Taler nach Spielen`, fx: s => ({ coins: 1 + s / 100 }) },
};
const COACH_COST = 1200;
const nf1 = v => v.toLocaleString(LANG === "en" ? "en-GB" : "de-DE");
// Vorteile von Trainer und Sponsor zusammen
const coachFx = () => { const k = S.co && S.co.on, c = COACHES[k], f = c ? c.fx(c.v[S.co.own[k] - 1]) : {}, s = spFx(); for (const q of ["drain", "xp", "heat"]) if (s[q]) f[q] = (f[q] || 1) * s[q]; return f; };
const coachText = (k, s) => COACHES[k].d(COACHES[k].v[s - 1]);
// Neuer Trainer oder ein Stern mehr. Volle Trainer werden ausgezahlt.
function addCoach(k = pickOf(Object.keys(COACHES))) {
  const n = S.co.own[k] || 0, o = { k, from: n };
  if (n >= 3) { S.coins += o.back = 600; } else S.co.own[k] = n + 1;
  if (!S.co.on) S.co.on = k; o.s = S.co.own[k]; return o;
}
function hireCoach() { if (S.co.free > 0) S.co.free--; else if (S.coins >= COACH_COST) S.coins -= COACH_COST; else return null; return addCoach(); }

/* ---------- Stadion: fünf Gebäude mit je fünf Stufen ---------- */
const YOUTH = [null, [1, 78], [1, 84], [2, 84], [2, 88], [3, 90]];
// Auch die Akademie findet nur, was zu deiner Liga passt
const youthPot = (p = YOUTH[S.ar.j][1]) => Math.min(p, findCap().p - 2);
const BUILD = {
  t: { n: "Tribüne", d: "Mehr Zuschauer lassen bei Heimspielen die Kasse klingeln.", f: l => `+${l * 60} Taler je Heimspiel` },
  o: { n: "Ofenhaus", d: "Ein größerer Ofen taut deine Truhen schneller auf.", f: l => `+${l * 15} % Glut` },
  h: { n: "Trainingshalle", d: "Bessere Übungen, schnellere Fortschritte.", f: l => `+${l * 10} % Erfahrung` },
  j: { n: "Jugendakademie", d: "Zu jeder neuen Saison rückt Nachwuchs in deinen Kader.", f: l => { const [n, p] = YOUTH[l]; return `${n} ${n > 1 ? "Talente" : "Talent"} mit Potenzial ab ${youthPot(p)}`; } },
  s: { n: "Scoutbüro", d: "Mehr Angebote auf dem Transfermarkt, und Wunschspieler tauchen eher auf.", f: l => `${l} ${l > 1 ? "Angebote" : "Angebot"} mehr` },
};
const BUILD_COST = [500,1500,3200,6500,11000];
const buildCost = k => S.ar[k] >= 5 ? null : BUILD_COST[S.ar[k]];
function build(k) { const c = buildCost(k); if (c == null || S.coins < c) return false; S.coins -= c; S.ar[k]++; if (k === "s") fillMarket(); return true; }
const arenaName = () => S.club.ar || "Heimeis";

/* ---------- Doppelte Karten ---------- */
const spare = id => S.own[id] ? S.own[id].n - 1 : 0;
const lined = () => new Set([...S.line.b.flat(), S.line.g, ...(S.ev && S.ev.line ? [...S.ev.line.b.flat(), S.ev.line.g] : [])]);
const dupes = () => Object.keys(S.own).map(Number).filter(id => spare(id) > 0);
const grindValue = ids => ids.reduce((a, id) => a + spare(id) * RAR[rarity(worldPlayer(id))].chips, 0);
function grind(id) { const k = spare(id); if (k < 1) return 0; const c = grindValue([id]); S.own[id].n = 1; S.chips += c; return c; }
function addCard(id) { const o = S.own[id]; if (o) { o.n++; return false; } S.own[id] = newCard(); return true; }

/* ---------- Transfermarkt ---------- */
// Marktwert steigt steil mit der Stärke, dazu zählen Potenzial und Alter
function cardValue(p) {
  let v = 40 * Math.pow(1.155, p.ovr - 60) * (1 + clamp(p.pot - p.ovr, 0, 22) * .018);
  if (p.legend) v *= 1.5; if (p.age >= 33) v *= .7; if (p.last) v *= .5; return Math.max(20, r5(v * (1 + (p.sharp || 0) * .05 + (p.vb || 0) * .08)));
}
const MARKET_ODDS = { stahl: 26, frost: 50, polar: 20, aurora: 4 }, SELL_SLOTS = 4;
const marketSize = () => 6 + S.ar.s;
function fillMarket() {
  const M = S.mk, on = new Set(M.l.map(x => x.id)), all = Object.keys(S.world).map(Number).filter(id => !base(id).legend && canFind(id)), odds = oddsNow(MARKET_ODDS), top = Math.min(findCap().o, 91);
  while (M.l.length < marketSize()) {
    let id = null;
    if (M.w != null && S.world[M.w] && canFind(M.w) && !S.own[M.w] && !on.has(M.w) && rnd() < .3 + S.ar.s * .08) id = M.w;
    else {
      let x = rnd() * 100, rar = "stahl"; for (const k in odds) { x -= odds[k]; if (x <= 0) { rar = k; break; } }
      const c = all.filter(i => !on.has(i) && rarity(worldPlayer(i)) === rar), n = c.filter(i => !S.own[i]);
      id = pickOf(n.length && rnd() < .8 ? n : c.length ? c : all.filter(i => !on.has(i)));
    }
    const wp = worldPlayer(id), v = r5(cardValue(wp) * Math.max(1, Math.pow(1.07, wp.ovr - 68), Math.pow(1.13, wp.ovr - top + 8))) // nah an der Fundgrenze wird es teuer; on.add(id);
    M.l.push({ id, v, m: r5(v * (.8 + rnd() * .4)), b: r5(v * (.5 + rnd() * .12)), t: pickOf(PROS), l: 1 + Math.floor(rnd() * 3), k: r5(v * 1.35) });
  }
}
const nextBid = x => r5(x.b * 1.08 + 5);
const mlog = (k, id, p) => { S.mk.log.unshift({ k, id, p }); S.mk.log.length = Math.min(S.mk.log.length, 14); S.mk.n++; };
function placeBid(i, amt) { const x = S.mk.l[i]; if (!x || x.t === USER || amt < nextBid(x) || S.coins < amt) return false; if (amt >= x.k) return buyNow(i); S.coins -= amt; x.b = amt; x.t = USER; return true; }
function buyNow(i) { const x = S.mk.l[i]; if (!x) return false; const c = x.k - (x.t === USER ? x.b : 0); if (S.coins < c) return false; S.coins -= c; S.mk.l.splice(i, 1); addCard(x.id); if (S.mk.w === x.id) S.mk.w = null; bump("market"); return x.id; }
// Verkaufen: zuerst geht immer eine doppelte Karte weg
const canSell = id => !!S.own[id] && (spare(id) > 0 || !lined().has(id) && !base(id).legend);
const sellCard = id => spare(id) > 0 ? worldPlayer(id) : player(id);
function takeCard(id) { const o = S.own[id]; if (o.n > 1) { o.n--; return 0; } delete S.own[id]; return o; }
function sellNow(id) { if (!canSell(id)) return 0; const c = r5(cardValue(sellCard(id)) * .5); takeCard(id); S.coins += c; recPut("sa", c, { id }); bump("market"); return c; }
function listCard(id, f) { if (!canSell(id) || S.mk.s.length >= SELL_SLOTS) return false; const v = cardValue(sellCard(id)); S.mk.s.push({ id, v, p: r5(v * f), l: 3, c: takeCard(id) }); return true; }
function giveBack(x) { if (S.own[x.id]) S.own[x.id].n++; else S.own[x.id] = x.c || newCard(); }
function unlist(i) { const x = S.mk.s.splice(i, 1)[0]; if (x) giveBack(x); }
const sellChance = f => clamp(1.55 - f, .05, .95);
// Nach jedem Spiel läuft der Markt weiter
function marketTick() {
  const M = S.mk, ev = [], say = (k, id, p) => { mlog(k, id, p); ev.push({ k, id, p }); };
  M.l = M.l.filter(x => {
    if (x.t === USER) {
      if (x.b < x.m && (x.l <= 1 || rnd() < .6)) { S.coins += x.b; x.b = Math.min(x.m, r5(x.b * 1.1)); x.t = pickOf(PROS); x.l = Math.max(1, x.l - 1); say("out", x.id, x.b); return true; }
    } else if (x.b < x.m) x.b = Math.min(x.m, r5(x.b * (1 + rnd() * .12)));
    if (--x.l > 0) return true;
    if (x.t === USER) { addCard(x.id); if (M.w === x.id) M.w = null; bump("market"); say("won", x.id, x.b); }
    return false;
  });
  M.s = M.s.filter(x => {
    if (rnd() < sellChance(x.p / x.v)) { S.coins += x.p; recPut("sa", x.p, { id: x.id }); bump("market"); say("sold", x.id, x.p); return false; }
    if (--x.l > 0) return true; giveBack(x); say("back", x.id, x.p); return false;
  });
  fillMarket(); return ev;
}
// Vor dem Saisonwechsel wird alles abgewickelt
function marketClose() { const M = S.mk; M.l.forEach(x => { if (x.t === USER) S.coins += x.b; }); M.l = []; M.s.forEach(giveBack); M.s = []; }

/* ---------- Tauschaufgaben ---------- */
const TRADES = {
  frost:  { n: "Frisch gefroren", need: 5, t: "5 Stahl-Karten", g: "Eine Frost-Karte", f: p => rarity(p) === "stahl", r: { rar: "frost" } },
  polar:  { n: "Ab nach Norden", need: 8, t: "8 Frost-Karten", g: "Eine Polar-Karte", f: p => rarity(p) === "frost", lg: 2, r: { rar: "polar" } },
  aurora: { n: "Lichterjagd", need: 6, t: "6 Polar-Karten", g: "Eine Aurora-Karte", f: p => rarity(p) === "polar", lg: 0, r: { rar: "aurora" } },
  klub:   { n: "Klubtreue", need: 4, t: "4 Karten eines Klubs, mindestens Frost", g: "Ein Klub-Pack", f: p => rarity(p) !== "stahl", same: 1, r: { p: "klub" } },
  jung:   { n: "Stabwechsel", need: 3, t: "3 Spieler ab 31 Jahren, mindestens Frost", g: "Eines der besten Talente bis 22, die du finden kannst", f: p => p.age >= 31 && rarity(p) !== "stahl", r: { young: 1 } },
  liga:   { n: "Quer durch die Liga", need: 7, t: "Je eine Karte aus 7 verschiedenen Klubs", g: "Eine Eisentruhe", f: () => true, each: 1, lim: 1, r: { p: "eisen" } },
  ewig:   { n: "Ewiges Eis", need: 4, t: "4 Aurora-Karten", g: "Eine Legende", f: p => rarity(p) === "aurora", lim: 1, lg: 0, r: { legend: 1 } },
};
const tradeOpen = k => TRADES[k].lg == null || S.tl <= TRADES[k].lg;
const tradeLeft = k => tradeOpen(k) && !(TRADES[k].lim && S.tr.n === S.season.n && S.tr.c[k]);
// Kandidaten: Doppelte zuerst, dann die schwächsten Karten außerhalb der Aufstellung
function tradeCards(k) {
  const T = TRADES[k], L = lined(), out = [];
  for (const key in S.own) {
    const id = +key, w = worldPlayer(id); if (w.legend) continue;
    if (T.f(w)) for (let i = 0; i < spare(id); i++) out.push({ id, dup: 1, v: cardValue(w) });
    const p = player(id); if (!L.has(id) && T.f(p)) out.push({ id, dup: 0, v: cardValue(p) });
  }
  return out.sort((a, b) => b.dup - a.dup || a.v - b.v);
}
function tradeOK(k, L) {
  const T = TRADES[k], C = L.map(x => base(x.id).club); if (L.length !== T.need) return false;
  if (T.same && new Set(C).size > 1) return false; return !(T.each && new Set(C).size !== 7);
}
function tradeFill(k) {
  const T = TRADES[k], L = tradeCards(k); if (!T.same && !T.each) return L.slice(0, T.need);
  const by = {}; L.forEach(x => (by[base(x.id).club] = by[base(x.id).club] || []).push(x));
  if (T.each) return Object.values(by).map(x => x[0]).sort((a, b) => b.dup - a.dup || a.v - b.v).slice(0, T.need);
  const G = Object.values(by).filter(x => x.length >= T.need).map(x => x.slice(0, T.need)); const cost = g => g.reduce((a, x) => a + (x.dup ? 0 : x.v), 0);
  return G.sort((a, b) => cost(a) - cost(b))[0] || (Object.values(by).sort((a, b) => b.length - a.length)[0] || []).slice(0, T.need);
}
function doTrade(k, L) {
  if (!tradeLeft(k) || !tradeOK(k, L)) return null; const T = TRADES[k], cand = tradeCards(k), key = x => x.id + "_" + x.dup, cnt = {};
  cand.forEach(x => cnt[key(x)] = (cnt[key(x)] || 0) + 1); for (const x of L) if (--cnt[key(x)] < 0 || cnt[key(x)] == null) return null;
  // Doppelte zuerst abgeben, damit trainierte Karten nie versehentlich verschwinden
  L.slice().sort((a, b) => b.dup - a.dup).forEach(x => { const o = S.own[x.id]; if (x.dup) o.n--; else if (o.n > 1) o.n--; else delete S.own[x.id]; });
  if (S.tr.n !== S.season.n) S.tr = { n: S.season.n, c: {} }; S.tr.c[k] = (S.tr.c[k] || 0) + 1; bump("trade");
  if (T.r.p) { S.inv.push(T.r.p); return { inv: T.r.p }; }
  const W = Object.keys(S.world).map(Number).filter(canFind), pref = c => { const n = c.filter(i => !S.own[i]); return pickOf(n.length && rnd() < .7 ? n : c); };
  let id; if (T.r.legend) { const c = W.filter(i => base(i).legend), n = c.filter(i => !S.own[i]); id = pickOf(n.length ? n : c); }
  else if (T.r.young) { const c = W.filter(i => { const p = worldPlayer(i); return p.age && p.age <= 22; }).sort((a, b) => worldPlayer(b).pot - worldPlayer(a).pot).slice(0, 16); id = pref(c.length ? c : W.filter(i => !base(i).legend)); }
  else { let c = W.filter(i => rarity(worldPlayer(i)) === T.r.rar); if (!c.length) c = W.filter(i => !base(i).legend).sort((a, b) => worldPlayer(b).ovr - worldPlayer(a).ovr).slice(0, 12); id = pref(c); }
  return { cards: [{ id, rar: rarity(worldPlayer(id)), isNew: addCard(id) }] };
}

/* ---------- Gastmannschaften: Amateure im Pokal, Leihspieler, Gegner im Wochenevent ---------- */
const AMATEURS = [
  { city: "Dorfteich", nick: "Eulen", a: "#5d4a8c", b: "#f4e3a1", crest: "eule" }, { city: "Finsterforst", nick: "Tannen", a: "#2e5d3a", b: "#e8d9a8", crest: "tanne" },
  { city: "Hafenkirch", nick: "Anker", a: "#22456b", b: "#f2ede0", crest: "anker" }, { city: "Donnerheim", nick: "Blitze", a: "#3a3f4a", b: "#ffd23f", crest: "blitz" },
  { city: "Almrausch", nick: "Gipfel", a: "#a33e63", b: "#f8e6ea", crest: "gipfel" }, { city: "Reineckshof", nick: "Rotpelze", a: "#c0541e", b: "#fbeedd", crest: "fuchs" },
  { city: "Nachtwinkel", nick: "Käuze", a: "#4b3a2e", b: "#cfe0a0", crest: "eule" }, { city: "Kaltenkai", nick: "Kutter", a: "#0f6d74", b: "#ffe2c2", crest: "anker" },
].map((c, i) => ({ ...c, k: "am" + i, ab: c.city.slice(0, 3).toUpperCase(), arena: c.city }));
const AM = 100;
const poolId = (o, n, pos) => 41000 + o * 100 + n * 5 + POSI.indexOf(pos); // 41000 - 1000 ist durch 5 teilbar, daher passt die Position
const poolLine = o => ({ b: [0, 1, 2].map(k => SLOTS.map((s, i) => poolId(o, k * 2 + (i === 4 ? 1 : 0), s))), g: poolId(o, 0, "T") });
// Mannschaft auf eine gewünschte Stärke bringen
function tunedTeam(line, meta, target, get = worldPlayer) { return teamFrom(line, meta, target - ratingOf(line, get), get); }
const leagueLevel = () => S.season.lg[S.season.my].filter(isPro).reduce((a, i) => a + aiTeam(i).rating, 0) / 7;
const foeClub = i => i === USER ? userClub() : i >= PST ? STARS[i - PST] : i >= PTH ? pathClub(i - PTH) : i >= NAT ? natClub(i - NAT) : i >= AM ? AMATEURS[i - AM] : CLUBS[i];

/* ---------- Pokal: 16 Teams, vier Runden, verteilt über die Saison ---------- */
const CUP = "Nordlicht-Pokal", CUP_ROUNDS = ["Achtelfinale", "Viertelfinale", "Halbfinale", "Finale"], CUP_DAYS = [2, 5, 8, 11], CUP_PRIZE = [250, 500, 900, 2000];
function newCup() {
  // Acht Klubs deiner Liga, dazu Gäste aus den Nachbarligen und Amateure
  const r = RNG(hash(S.seed, S.season.n * 71)), k = S.season.my, pro = r.shuffle(S.season.lg[k]), from = (l, n) => S.season.lg[l] ? r.shuffle(S.season.lg[l]).slice(0, n) : [];
  const low = from(k - 1, 2).concat(from(k + 1, k ? 2 : 4)), am = r.shuffle(low.concat(r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 8 - low.length).map(i => AM + i)));
  S.cup = { n: S.season.n, r: 0, br: [pro.map((p, i) => [p, am[i]])], on: 1, win: null };
}
function cupTeam(i) {
  // Im Pokal legen die Klubs noch eine Schippe drauf, je weiter, desto mehr
  if (i === USER) return userTeam(); if (i < AM) { const t = aiTeam(i); return tunedTeam(_aiLine[i].line, { idx: i, club: t.club, ab: t.ab, name: t.name }, t.rating + .5 + S.cup.r * .5); }
  const c = AMATEURS[i - AM], q = RNG(hash(S.seed + S.season.n, i));
  return tunedTeam(poolLine(i - AM), { idx: i, club: c, ab: c.ab, name: c.nick }, leagueLevel() - q.int(6, 13));
}
const cupOpen = () => S.cup.on && S.cup.win == null && (S.season.phase !== "reg" || S.season.day >= CUP_DAYS[S.cup.r]);
const cupPair = () => S.cup.br[S.cup.r].find(p => p[0] === USER || p[1] === USER);
const cupFoe = () => { const p = cupPair(); return p[0] === USER ? p[1] : p[0]; };
function cupRound() {
  const C = S.cup, R = C.br[C.r];
  R.forEach((p, i) => { if (p.length > 2) return; const m = simulate(cupTeam(p[0]), cupTeam(p[1]), hash(S.seed + C.n * 313, C.r * 10 + i)); p.push(m.score[0], m.score[1], m.ot ? 1 : 0); });
  const W = R.map(p => p[2] > p[3] ? p[0] : p[1]); if (C.r === 3) { C.win = W[0]; return; }
  C.r++; C.br.push(Array.from({ length: W.length / 2 }, (_, i) => [W[i * 2], W[i * 2 + 1]]));
}
function finishCup(res) {
  const C = S.cup, p = cupPair(), win = res.me > res.op, r = C.r, foe = cupFoe(); p[0] === USER ? p.push(res.me, res.op, res.ot ? 1 : 0) : p.push(res.op, res.me, res.ot ? 1 : 0);
  const out = { r, win, foe, coins: win ? CUP_PRIZE[r] : Math.round(CUP_PRIZE[r] / 4) }; S.coins += out.coins; cupRound();
  if (!win) { C.on = 0; while (C.win == null) cupRound(); }
  if (win) { bump("cup"); S.kb.cup = Math.max(S.kb.cup, r + 1); } if (win && r === 3) { S.st.cups = (S.st.cups || 0) + 1; S.inv.push("gletscher"); trophy("pokal"); out.title = 1; out.coach = addCoach(); }
  return out;
}

/* ---------- Wochenevent: jede Woche andere Regeln ---------- */
const EVENTS = [
  { k: "jung",  n: "Jugend forsch",      t: "Nur Spieler unter 23 Jahren.", f: p => p.age > 0 && p.age < 23 },
  { k: "luft",  n: "Dünne Luft",         t: "Alle Blöcke ermüden fast doppelt so schnell.", rule: { drain: 1.8 } },
  { k: "rost",  n: "Eiserne Reserve",    t: "Nur Stahl- und Frost-Karten.", f: p => p.ovr < 80 && !p.legend },
  { k: "feuer", n: "Offener Schlagabtausch", t: "Beide Teams schießen aus allen Lagen.", rule: { storm: 1 } },
  { k: "alt",   n: "Alte Hasen",         t: "Nur Spieler ab 29 Jahren.", f: p => p.age >= 29 },
  { k: "straf", n: "Volle Strafbank",    t: "Dreimal so viele Strafzeiten wie sonst.", rule: { pen: 3 } },
  { k: "zwei",  n: "Die zweite Garde",   t: "Niemand aus deiner Stammaufstellung.", f: (p, own) => !own || !S.line.b.flat().includes(p.id) && S.line.g !== p.id },
  { k: "kurz",  n: "Blitzturnier",       t: "Jedes Drittel dauert nur zehn Minuten.", rule: { len: 600 } },
];
const weekNo = () => Math.floor((Date.now() / 864e5 + 3) / 7), daysLeft = () => 7 - Math.floor(Date.now() / 864e5 + 3) % 7;
const EV_STEPS = { 1: { c: 200 }, 3: { p: "eisen" }, 5: { p: "gletscher" } }, EV_LEVEL = [-7, -4, -1.5, .5, 2.5];
const evDef = () => EVENTS[S.ev.w % EVENTS.length];
const evFits = id => { const d = evDef(); return !d.f || d.f(player(id), 1); };
const isLoan = id => id >= 49000 && id < 49100;
const evAuto = () => loanLine(evFits);
// Neue Woche oder verkaufte Karten: Aufstellung prüfen und bei Bedarf neu bauen
function evCheck() {
  const w = weekNo();
  if (!S.ev || S.ev.w !== w) { S.ev = { w, i: 0, x: 0, best: 0, sc: {}, line: null, r0: 0 }; }
  const L = S.ev.line, ids = L && L.b && [...L.b.flat(), L.g];
  if (!ids || ids.length !== 16 || !ids.every(id => id != null && (isLoan(id) || S.own[id] && evFits(id)))) { S.ev.line = evAuto(); }
  if (!S.ev.r0) S.ev.r0 = Math.round(ratingOf(S.ev.line) * 10) / 10;
  return S.ev;
}
function evTeam(i) {
  const E = S.ev, d = evDef(), r = RNG(hash(E.w, i + 3)), k = evTeamIdx(i), c = CLUBS[k];
  const W = Object.keys(S.world).map(Number).filter(id => !base(id).legend && (!d.f || d.f(worldPlayer(id)))), used = new Set();
  const take = (pos, n) => { const l = W.filter(id => base(id).pos === pos && !used.has(id)), id = l.length ? r.pick(l) : poolId(81 + i, n, pos); used.add(id); return id; };
  const line = { b: [0, 1, 2].map(k => SLOTS.map((s, j) => take(s, k * 2 + (j === 4 ? 1 : 0)))), g: take("T", 0) };
  return tunedTeam(line, { idx: k, club: c, ab: c.ab, name: c.nick }, E.r0 + EV_LEVEL[i]);
}
const evOver = () => S.ev.i >= 5 || S.ev.x >= 2;
function evRestart() { Object.assign(S.ev, { i: 0, x: 0, sc: {} }); }
function finishEvent(res, m) {
  const E = S.ev, win = res.me > res.op, foe = evTeamIdx(E.i), out = { win, foe };
  for (const s of starList(m)) if (s.t === 0 && !isLoan(s.id)) E.sc[s.id] = (E.sc[s.id] || 0) + Math.round(s.v);
  if (!win) { E.x++; out.out = E.x >= 2; return out; }
  E.i++; bump("event"); out.wins = E.i; S.kb.ev = Math.max(S.kb.ev, E.i);
  if (E.i > E.best) { E.best = E.i; out.best = 1; const r = EV_STEPS[E.i]; if (r) { reward(r); out.r = r; } if (E.i === 5) { S.ct.ev++; trophy("event"); const top = Object.entries(E.sc).filter(([id]) => S.own[id]).sort((a, b) => b[1] - a[1])[0]; if (top) out.sp = giveSpecial(+top[0], "event", res, foe); } }
  return out;
}
const evTeamIdx = i => RNG(hash(S.ev.w, 1)).shuffle(PROS)[i];

/* ---------- Private Liga: alle Ergebnisse stecken im Code, jeder sieht dieselben ---------- */
const PL_MAX = 6;
function plCode(l) {
  const nm = new TextEncoder().encode(l.n), o = [1, (l.s >>> 24) & 255, (l.s >>> 16) & 255, (l.s >>> 8) & 255, l.s & 255, l.c.length, nm.length, ...nm];
  let c = 9; for (const x of o) c = (c * 31 + x) & 255; o.push(c); return "EISL-" + toCode(o) + "." + l.c.map(x => x.replace(/^EIS-/i, "")).join(".");
}
function readPL(txt) {
  const s = String(txt).trim().replace(/\s+/g, ""); if (!/^EISL-/i.test(s)) return null;
  const [h, ...c] = s.slice(5).split("."), o = fromCode(h); if (!o || o.length < 9 || o[0] !== 1) return null;
  const chk = o.pop(); let q = 9; for (const x of o) q = (q * 31 + x) & 255; if (q !== chk || c.length !== o[5] || o.length !== 7 + o[6]) return null;
  return plMake(new TextDecoder().decode(new Uint8Array(o.slice(7))), c.map(x => "EIS-" + x), ((o[1] << 24) | (o[2] << 16) | (o[3] << 8) | o[4]) >>> 0);
}
// Prüft alle Codes; ohne Startwert wird neu ausgelost
function plMake(name, codes, seed) {
  const c = [...new Set(codes.map(x => x.trim()).filter(Boolean))]; if (c.length < 3 || c.length > 8 || !c.every(x => readTeamCode(x))) return null;
  return { n: String(name || "").trim().slice(0, 24) || "Private Liga", c, s: seed == null ? (rnd() * 4294967296) >>> 0 : seed, d: 0 };
}
const _pl = new Map();
function plData(l) {
  const key = l.s + l.c.join(); let D = _pl.get(key); if (D) return D;
  const T = l.c.map(readTeamCode), n = T.length, t = T.map((_, i) => i); if (n % 2) t.push(-1); const N = t.length, days = [];
  for (let d = 0; d < N - 1; d++) { const g = []; for (let i = 0; i < N / 2; i++) { const a = t[i], b = t[N - 1 - i]; if (a >= 0 && b >= 0) g.push((d + i) % 2 ? [a, b] : [b, a]); } days.push(g); t.splice(1, 0, t.pop()); }
  D = { T, days: days.concat(days.map(d => d.map(([a, b]) => [b, a]))), res: [] }; if (_pl.size > 8) _pl.clear(); _pl.set(key, D); return D;
}
function plPlay(l, d) {
  const D = plData(l); while (D.res.length < d) { const k = D.res.length; D.res.push(D.days[k].map(([a, b], i) => { const m = simulate(D.T[a], D.T[b], hash(l.s + k * 97, i)); return { a, b, x: m.score[0], y: m.score[1], ot: m.ot, g: m.goals.map(g => [g.team ? b : a, g.name]) }; })); }
  return D;
}
function plTable(l) {
  const D = plPlay(l, l.d), t = D.T.map((_, i) => ({ i, gp: 0, w: 0, ow: 0, ol: 0, l: 0, gf: 0, ga: 0, p: 0 })), sc = {};
  D.res.slice(0, l.d).flat().forEach(r => {
    const A = t[r.a], B = t[r.b], W = r.x > r.y ? A : B, L = W === A ? B : A; A.gp++; B.gp++; A.gf += r.x; A.ga += r.y; B.gf += r.y; B.ga += r.x;
    if (r.ot) { W.ow++; W.p += 2; L.ol++; L.p++; } else { W.w++; W.p += 3; L.l++; } r.g.forEach(([i, n]) => { const k = i + "|" + n; sc[k] = (sc[k] || 0) + 1; });
  });
  return { D, rows: t.sort((a, b) => b.p - a.p || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.i - b.i), top: Object.entries(sc).map(([k, n]) => { const j = k.indexOf("|"); return { i: +k.slice(0, j), name: k.slice(j + 1), n }; }).sort((a, b) => b.n - a.n).slice(0, 5) };
}

/* ---------- Spielstand: neue Felder anlegen und prüfen ---------- */
function plusState(o) {
  const has = (t, k) => Object.prototype.hasOwnProperty.call(t, k), int = (v, lo, hi) => clamp(Math.round(+v || 0), lo, hi), old = !o.mk;
  if (old) for (const id in o.own) o.own[id].n = 1; // früher gab es für Doppelte sofort Späne
  const co = o.co && o.co.own || {}; o.co = { own: Object.fromEntries(Object.keys(co).filter(k => has(COACHES, k)).map(k => [k, int(co[k], 1, 3)])), on: o.co && has(COACHES, String(o.co.on)) && has(co, o.co.on) ? o.co.on : null, free: o.co ? int(o.co.free, 0, 9) : 1 };
  const a = o.ar || {}; o.ar = {}; for (const k in BUILD) o.ar[k] = int(a[k], 0, 5);
  const known = knownId, M = o.mk || {};
  o.mk = { l: (Array.isArray(M.l) ? M.l : []).filter(x => x && known(x.id)).map(x => ({ id: x.id, v: int(x.v, 5, 1e6), m: int(x.m, 5, 1e6), b: int(x.b, 5, 1e6), t: x.t === USER || isPro(x.t) ? x.t : 0, l: int(x.l, 1, 9), k: int(x.k, 5, 2e6) })),
    s: (Array.isArray(M.s) ? M.s : []).filter(x => x && known(x.id)).slice(0, SELL_SLOTS).map(x => ({ id: x.id, v: int(x.v, 5, 1e6), p: int(x.p, 5, 2e6), l: int(x.l, 1, 9), c: x.c && typeof x.c === "object" ? cleanCard(x.c) : 0 })),
    log: (Array.isArray(M.log) ? M.log : []).filter(x => x && known(x.id) && ["won", "out", "sold", "back"].includes(x.k)).slice(0, 14).map(x => ({ k: x.k, id: x.id, p: int(x.p, 0, 2e6) })), n: int(M.n, 0, 99), w: known(M.w) ? M.w : null };
  o.sp = (Array.isArray(o.sp) ? o.sp : []).filter(x => x && known(x.id) && has(SPECIAL, x.v)).slice(0, 80).map(x => ({ id: x.id, v: x.v, n: int(x.n, 0, 999), a: int(x.a, 0, 99), b: int(x.b, 0, 99), o: foeOK(x.o) ? x.o : 0 }));
  o.tr = o.tr && o.tr.c ? { n: int(o.tr.n, 0, 999), c: o.tr.c } : { n: 0, c: {} };
  o.pl = (Array.isArray(o.pl) ? o.pl : []).filter(l => l && Array.isArray(l.c) && l.c.length >= 3 && l.c.length <= 8 && l.c.every(x => /^EIS-[\w-]{60,220}$/i.test(x))).slice(0, PL_MAX).map(l => ({ n: String(l.n).slice(0, 24), c: l.c, s: int(l.s, 0, 4294967295), d: int(l.d, 0, 14) }));
  const L = o.ev && o.ev.line; if (o.ev && (!Number.isInteger(o.ev.w) || !o.ev.sc || L && !(Array.isArray(L.b) && L.b.length === 3 && L.b.every(b => Array.isArray(b) && b.length === 5 && b.every(known)) && known(L.g)))) o.ev = null;
  if (o.ev) { o.ev.i = int(o.ev.i, 0, 5); o.ev.x = int(o.ev.x, 0, 2); o.ev.best = int(o.ev.best, 0, 5); }
  const C = o.cup; if (C && (C.n !== o.season.n || !Array.isArray(C.br) || !C.br.length || !C.br.flat().every(p => Array.isArray(p) && p.every(Number.isInteger) && p.slice(0, 2).every(t => foeOK(t) && t < NAT)))) o.cup = null;
  for (const id in o.own) o.own[id] = cleanCard(o.own[id]);
  o.hall = (Array.isArray(o.hall) ? o.hall : []).filter(h => h && known(h.id)); o.hall.forEach(h => h.d = cleanDeco(h.d) || 0);
  clubState(o); return old;
}
function cleanCard(c) {
  const int = (v, hi) => clamp(Math.round(+v || 0), 0, hi), o = { s: int(c.s, 5), l: int(c.l, 50), x: int(c.x, 1e5), gp: int(c.gp, 1e5), g: int(c.g, 1e5), a: int(c.a, 1e5), n: Math.max(1, int(c.n, 999)) };
  const vs = (Array.isArray(c.vs) ? c.vs : []).filter(v => Object.prototype.hasOwnProperty.call(SPECIAL, v)); if (vs.length) { o.vs = [...new Set(vs)]; o.v = vs.includes(c.v) ? c.v : vs[0]; }
  const d = cleanDeco(c.d); if (d) o.d = d;
  return o;
}
// Alles, was den laufenden Spielstand S braucht
function plusReady() { worldReady(); if (S.mk.w != null && !canFind(S.mk.w)) S.mk.w = null; if (!S.cup) newCup(); if (S.mk.l.length < marketSize()) fillMarket(); evCheck(); }
