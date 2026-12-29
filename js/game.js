// Spielstand und Regeln: Welt, Karten, Chemie, Wirtschaft, Saison
"use strict";
let S = null;
const SAVE_KEY = "eiszeit.save.v1", USER = 7;

/* ---------- Spieler: Herkunft und Aussehen folgen fest aus der Nummer ---------- */
const _base = new Map();
const POS_BY_SLOT = ["C", "C", "C", "C", "LF", "LF", "LF", "LF", "RF", "RF", "RF", "RF", "V", "V", "V", "V", "V", "V", "V", "T", "T", "T"];
// Stärkeverteilung je Klub, wird auf die Positionen gemischt
const OVR_SLOTS = [90, 85, 83, 81, 78, 76, 75, 74, 72, 71, 70, 68, 67, 66, 65, 64, 63, 62, 61, 60, 58, 56];
const OVR_SLOTS2 = [84, 80, 78, 76, 74, 73, 72, 71, 70, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56];
// Klubs der drei unteren Ligen: Wälder, Küste, Dörfer
const OVR_LOW = [[80, 77, 75, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 55, 53], [75, 73, 71, 70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 51], [71, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52, 52, 51, 50]];
const lowOf = club => club < 17 ? -1 : club < 25 ? 0 : club < 33 ? 1 : 2; // Herkunft eines Klubs: 0 Wälder, 1 Küste, 2 Dörfer
const clubSlots = [];
function slotsOf(club) {
  if (!clubSlots[club]) {
    const r = RNG(hash(club, 900)), L = OVR_LOW[lowOf(club)]; let o;
    if (L) { do { o = r.shuffle(L); } while (Math.max(o[19], o[20], o[21]) < L[8] || Math.max(...o.slice(0, 4)) < L[8] || Math.max(...o.slice(4, 8)) < L[9] || Math.max(...o.slice(8, 12)) < L[9] || o.slice(12, 19).filter(x => x >= L[13]).length < 4); return clubSlots[club] = o; }
    // Jeder Klub bekommt je Position mindestens eine brauchbare Karte
    do { o = r.shuffle(club > 7 ? OVR_SLOTS2 : OVR_SLOTS); } while (Math.max(o[19], o[20], o[21]) < 72 || Math.max(...o.slice(0, 4)) < 72 || Math.max(...o.slice(4, 8)) < 70 || Math.max(...o.slice(8, 12)) < 70 || o.slice(12, 19).filter(x => x >= 66).length < 4);
    clubSlots[club] = o;
  }
  return clubSlots[club];
}
const _names = new Set();
function makeName(r, N = NAMEPARTS) {
  const g = r.pick(N); return [r.pick(g.f), r.pick(g.a) + r.pick(g.z), N.indexOf(g)];
}
/* Kartennummern: 0-153 Klubs 0-6, 154-160 Legenden, 200-375 Klubs 8-15, 376-383 deren Legenden, 400-927 Klubs 16-39, 930-953 deren Legenden,
   1000-24999 Nachwuchs der Klubs 0-6, 25000-40999 der Klubs 16-39, 50000-65479 der Klubs 8-15, 41000-49999 Aushilfen ohne Karte */
const isCore = id => id < 161 || id >= 200 && id < 384 || id >= 400 && id < 928 || id >= 930 && id < 954;
const knownId = id => Number.isInteger(id) && id >= 0 && id < 65536 && (isCore(id) || id >= 1000);
const legendId = c => c < 7 ? 154 + c : c < 16 ? 368 + c : 914 + c;
const CORE = Array.from({ length: 954 }, (_, i) => i).filter(isCore);
function base(id) {
  let b = _base.get(id); if (b) return b;
  const r = RNG(hash(id, 11));
  let club, pos, legend = false, ovr, age;
  if (id < 154) { club = Math.floor(id / 22); const s = id % 22; pos = POS_BY_SLOT[s]; ovr = clamp(slotsOf(club)[s] + r.int(-1, 1), 55, 91); age = ovr >= 80 ? r.int(22, 32) : r.int(19, 34); }
  else if (id < 161) { club = id - 154; legend = true; pos = ["V", "C", "RF", "LF", "V", "C", "T"][club]; ovr = [93, 95, 94, 93, 94, 95, 94][club]; age = 0; }
  else if (id >= 200 && id < 376) { const q = id - 200, s = q % 22; club = 8 + Math.floor(q / 22); pos = POS_BY_SLOT[s]; ovr = clamp(slotsOf(club)[s] + r.int(-1, 1), 55, 86); age = ovr >= 76 ? r.int(22, 32) : r.int(19, 34); }
  else if (id >= 376 && id < 384) { club = id - 368; legend = true; pos = ["LF", "V", "T", "RF", "V", "C", "C", "LF"][club - 8]; ovr = [94, 93, 95, 94, 94, 93, 95, 94][club - 8]; age = 0; }
  else if (id >= 400 && id < 928) { const q = id - 400, s = q % 22; club = 16 + Math.floor(q / 22); const L = OVR_LOW[lowOf(club)] || OVR_SLOTS2; pos = POS_BY_SLOT[s]; ovr = clamp(slotsOf(club)[s] + r.int(-1, 1), 50, 86); age = ovr >= L[3] ? r.int(22, 32) : r.int(19, 34); }
  else if (id >= 930 && id < 954) { club = id - 914; legend = true; pos = ["V", "C", "LF", "T", "V", "RF", "C", "V", "LF", "RF", "T", "C", "LF", "RF", "C", "V", "T", "RF", "V", "C", "LF", "V", "RF", "T"][club - 16]; ovr = [94, 93, 95, 93, 94, 94, 93, 95, 94, 93, 94, 94, 93, 94, 95, 93, 94, 93, 94, 94, 93, 95, 94, 93][club - 16]; age = 0; }
  else if (id >= 25000 && id < 41000) { const q = id - 25000; pos = POSI[q % 5]; club = 16 + Math.floor(q / 5) % 24; ovr = r.weighted([50, 54, 58, 62, 66], x => ({ 50: 24, 54: 30, 58: 26, 62: 14, 66: 6 }[x])) + [6, 4, 2, 0][lowOf(club) + 1] + r.int(-1, 2); age = r.int(18, 20); }
  else if (id >= 50000) { const q = id - 50000; pos = POSI[q % 5]; club = 8 + Math.floor(q / 5) % 8; ovr = r.weighted([58, 62, 66, 70, 74], x => ({ 58: 28, 62: 31, 66: 24, 70: 12, 74: 5 }[x])) + r.int(-2, 2); age = r.int(18, 20); }
  else { const q = id - 1000; pos = POSI[q % 5]; club = Math.floor(q / 5) % 7; ovr = r.weighted([58, 62, 66, 70, 74], x => ({ 58: 26, 62: 30, 66: 24, 70: 14, 74: 6 }[x])) + r.int(-2, 2); age = r.int(18, 20); }
  const role = r.pick(pos === "T" ? GK_ROLES : pos === "V" ? DF_ROLES : FW_ROLES);
  let nm, guard = 0;
  const N = id >= 400 && id < 1000 || id >= 25000 && id < 41000 ? NAMEPLUS : NAMEPARTS;
  do { nm = makeName(r, N); } while (isCore(id) && _names.has(nm[1]) && guard++ < 60);
  if (isCore(id)) _names.add(nm[1]);
  const xn = id >= 43000 && id < 43800 ? Math.floor((id - 43000) / 100) : -1; if (xn >= 0) { const g = xn > 5 ? NAMEX[xn - 6] : NAMEPARTS[xn]; nm = [r.pick(g.f), r.pick(g.a) + r.pick(g.z), xn]; } // Aushilfen der Länder
  const noise = Array.from({ length: 6 }, () => r.int(-3, 3));
  b = { id, club, pos, role, legend, ovr, age, fn: nm[0], ln: nm[1], nat: nm[2], nr: pos === "T" ? r.pick([1, 29, 30, 31, 33, 35, 40]) : r.int(2, 98), noise,
    grow: legend ? ovr : clamp(N === NAMEPLUS && id >= 1000 ? ovr + r.int(4, 16) : id >= 1000 ? ovr + r.int(6, 24) : age < 25 ? ovr + r.int(1, 12) : ovr + r.int(0, 3), ovr, 93), peak: r.int(26, 29) };
  // Potenzial: junge Spieler haben viel Luft nach oben, auch Routiniers können noch etwas lernen
  const q = RNG(hash(id, 23)), room = legend ? q.int(2, 4) : id >= 1000 ? q.int(10, 26) : age < 22 ? q.int(9, 20) : age < 26 ? q.int(6, 14) : age < 30 ? q.int(4, 9) : q.int(2, 5);
  b.pot = legend ? Math.min(99, ovr + room) : clamp(ovr + room, b.grow, 96);
  _base.set(id, b); return b;
}
CORE.forEach(base);

// Aktueller Stand eines Spielers in der Welt
// world: [Alter, Stärke, Abschiedssaison, Abbau durch Alter]; own: s Schliff, l Level, x Erfahrung
function player(id) {
  const p = worldPlayer(id), o = S && S.own[id]; if (!o) return p;
  p.start = p.ovr; p.ovr = Math.min(p.pot, p.ovr + (o.l || 0)); p.lv = 1 + p.ovr - p.start; p.maxLv = 1 + p.pot - p.start; p.xp = o.x || 0;
  p.sharp = o.s; p.vb = vBonus(o); p.v = o.v; p.d = o.d; p.eff = p.ovr + o.s + p.vb; return p;
}
// Derselbe Spieler ohne dein Training, so wie er bei seinem Klub spielt
function worldPlayer(id) {
  const b = base(id), w = S && S.world[id], ovr = w ? w[1] : b.ovr;
  return { ...b, ovr, age: w ? w[0] : b.age, sharp: 0, last: !!(w && w[2]), eff: ovr, pot: Math.max(ovr, b.pot - (w && w[3] || 0)) };
}

/* ---------- Level: Erfahrung aus Spielen und Trainingspunkte ---------- */
const xpNeed = ovr => Math.round(70 * Math.pow(1.07, ovr - 50));
// Gibt die Zahl der Aufstiege zurück. Ausgereifte Spieler geben die Hälfte als Trainingspunkte weiter.
function gainXP(id, n) {
  const o = S.own[id]; if (!o) return 0; let p = player(id), up = 0;
  if (p.ovr >= p.pot) { S.tp += Math.round(n / 2); return 0; }
  o.x = (o.x || 0) + Math.round(n);
  while (p.ovr < p.pot && o.x >= xpNeed(p.ovr)) { o.x -= xpNeed(p.ovr); o.l = (p.ovr - p.start) + 1; up++; p = player(id); }
  if (p.ovr >= p.pot) { S.tp += Math.round(o.x / 2); o.x = 0; }
  if (up) bump("level", up); return up;
}
const trainCost = id => { const p = player(id); return p.ovr >= p.pot ? null : xpNeed(p.ovr) - p.xp; };
function train(id) { const c = trainCost(id); if (c == null || S.tp < c) return false; S.tp -= c; gainXP(id, c); return true; }
const potWord = p => p.legend ? "Legende" : p.pot >= 94 && p.pot - p.ovr >= 4 ? "Jahrhunderttalent" : p.pot - p.ovr >= 12 ? "Riesentalent" : p.pot - p.ovr >= 6 ? "Hat noch viel vor sich" : p.pot > p.ovr ? "Fast ausgereift" : "Ausgereift";
const attrs = (p, plus = (p.sharp || 0) + (p.vb || 0)) => ROLES[p.role].v.map((v, i) => clamp(Math.round(p.ovr + plus + v + p.noise[i]), 30, 99));
const rarity = p => p.legend ? "ewig" : p.ovr >= 88 ? "aurora" : p.ovr >= 80 ? "polar" : p.ovr >= 70 ? "frost" : "stahl";

/* ---------- Fundgrenze: Die stärksten Spieler wechseln nur zu Klubs, die weit oben spielen ---------- */
const findCap = () => FIND[S.tl];
const canFind = id => { const p = worldPlayer(id), F = FIND[S.tl]; return p.legend ? S.tl === 0 : p.ovr <= F.o && p.pot <= F.p; };
const canRar = (r, l = S.tl) => r === "ewig" ? l === 0 : RAR[r].min <= FIND[l].o;
// Was es in deiner Liga noch nicht gibt, zählt zur nächstniedrigeren Stufe
function oddsNow(O, l = S.tl) {
  let up = 0; const o = []; for (let q = RARK.length - 1; q >= 0; q--) { const r = RARK[q], v = (O[r] || 0) + up; up = 0; if (v) canRar(r, l) ? o.unshift([r, Math.round(v * 100) / 100]) : up = v; }
  // Die höchste Stufe deiner Liga bleibt etwas Besonderes, der Rest zählt eine Stufe tiefer
  const t = o[o.length - 1]; if (t && TOPW[l] < 1 && t[0] !== "stahl") { const v = Math.round(t[1] * TOPW[l] * 100) / 100, d = Math.round((t[1] - v) * 100) / 100, k = RARK[RARK.indexOf(t[0]) - 1], x = o.find(q => q[0] === k); t[1] = v; x ? x[1] = Math.round((x[1] + d) * 100) / 100 : o.splice(-1, 0, [k, d]); }
  return Object.fromEntries(o);
}
const floorNow = (f, l = S.tl) => { let q = RARK.indexOf(f), t = q; while (q > 0 && !canRar(RARK[q], l)) q--; return RARK[q === t && l === LGN - 1 ? Math.max(0, q - 1) : q]; };
const packOpen = k => PACKS[k].lg == null || S.tl <= PACKS[k].lg;

const isF = pos => pos === "C" || pos === "LF" || pos === "RF";
const SLOTS = ["LF", "C", "RF", "V", "V"];
const fits = (pos, slot) => pos === slot || (isF(pos) && isF(slot));
const posPenalty = (pos, slot) => pos === slot ? 0 : pos === "C" || slot === "C" ? 5 : 3;

/* ---------- Chemie eines Fünferblocks ---------- */
function chemistry(ps, plus = 0) {
  const f = ps.slice(0, 3).filter(Boolean), d = ps.slice(3, 5).filter(Boolean), all = ps.filter(Boolean);
  const has = (l, r) => l.some(p => p.role === r), L = [];
  const add = (n, v) => v && L.push({ n, v });
  if (has(f, "maker") && has(f, "sniper")) add("Zuspiel und Abschluss", 20);
  if (has(f, "power") && has(f, "whirl")) add("Platz und Tempo", 16);
  if (has(f, "worker")) add("Dauerläufer hilft aus", 8);
  if (f.length === 3 && new Set(f.map(p => p.role)).size === 3) add("Drei verschiedene Stürmer", 10);
  if (has(d, "crush") && has(d, "opener")) add("Abwehrpaar ergänzt sich", 20);
  else if (has(d, "allr")) add("Allrounder in der Abwehr", 10);
  let links = 0; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (all[i].club === all[j].club) links++;
  add(links === 1 ? "1 Klubverbindung" : links + " Klubverbindungen", Math.min(links * 7, 42));
  if (all.some(p => p.legend)) add("Legende im Block", 8);
  add("Trainer: Teamgeist", plus);
  let off = 0; ps.forEach((p, i) => { if (p && p.pos !== SLOTS[i]) off++; });
  add(off === 1 ? "Falsche Position" : off + " falsche Positionen", -12 * off);
  if (all.length < 5) add("Block unvollständig", -30);
  const total = clamp(12 + L.reduce((a, x) => a + x.v, 0), 0, 100);
  return { total, list: L, bonus: Math.round(total / 100 * 7) - 1 };
}

/* ---------- Mannschaft für die Spielsimulation ---------- */
function unit(p, slot, bonus, adj = 0) {
  const a = attrs(p), pen = slot === "T" ? 0 : posPenalty(p.pos, slot), k = bonus - pen + adj;
  return { id: p.id, name: p.ln, nr: p.nr, pos: slot, role: p.role, club: p.club, ovr: p.eff, a: a.map(v => v + k) };
}
function teamFrom(ids, meta, adj = 0, look) {
  const get = look || (id => player(id)), co = meta.co || {};
  const blocks = ids.b.map(b => { const ps = b.map(get), ch = chemistry(ps, co.chem); return { chem: ch.total, p: ps.map((p, i) => unit(p, SLOTS[i], ch.bonus, adj)) }; });
  const g = get(ids.g);
  const t = { ...meta, adj, blocks, goalie: unit(g, "T", 1 + (co.gk || 0), adj) };
  // Auf dem Eis trägt niemand dieselbe Nummer wie ein Mitspieler
  const seen = new Set([t.goalie.nr]); blocks.forEach(b => b.p.forEach(u => { while (seen.has(u.nr)) u.nr = u.nr % 98 + 1; seen.add(u.nr); }));
  t.rating = Math.round(ratingOf(ids, get, co.chem) + adj);
  return t;
}
function ratingOf(ids, get = id => player(id), plus = 0) {
  let sum = 0, w = 0;
  ids.b.forEach((b, i) => { const ps = b.map(id => id == null ? null : get(id)), c = chemistry(ps, plus).bonus, k = [1.25, 1, .75][i];
    ps.forEach((p, j) => { sum += k * (p ? p.eff + c * .6 - posPenalty(p.pos, SLOTS[j]) : 40); w += k; }); });
  const g = ids.g == null ? null : get(ids.g); sum += 3 * (g ? g.eff : 40); w += 3;
  return sum / w;
}
// Beste Aufstellung aus einem Kader, mit Blick auf Chemie
function autoLine(ids, seed = 1) {
  const P = ids.map(id => player(id)).sort((a, b) => b.eff - a.eff), used = new Set();
  const take = f => { const p = P.find(p => !used.has(p.id) && f(p)); if (p) used.add(p.id); return p ? p.id : null; };
  const g = take(p => p.pos === "T");
  const b = [0, 1, 2].map(() => [null, null, null, null, null]);
  SLOTS.forEach((s, i) => { for (let k = 0; k < 3; k++) { if (s === "V") continue; b[k][i] = take(p => p.pos === s); } });
  for (let k = 0; k < 3; k++) for (const i of [3, 4]) b[k][i] = take(p => p.pos === "V");
  for (let k = 0; k < 3; k++) for (const i of [0, 1, 2]) if (b[k][i] == null) b[k][i] = take(p => isF(p.pos));
  const line = { b, g };
  // Tauschen, solange die Teamstärke steigt
  const r = RNG(seed), get = id => player(id), bench = () => P.filter(p => !used.has(p.id));
  let best = ratingOf(line, get);
  for (let n = 0; n < 900; n++) {
    const i = r.int(0, 4), k = r.int(0, 2);
    if (r.chance(.7)) {
      const m = r.int(0, 2), j = i > 2 ? r.int(3, 4) : r.chance(.75) ? i : r.int(0, 2);
      const x = b[k][i], y = b[m][j]; if (x == null || y == null) continue;
      b[k][i] = y; b[m][j] = x; const v = ratingOf(line, get);
      if (v > best) best = v; else { b[k][i] = x; b[m][j] = y; }
    } else {
      const c = bench().filter(p => p.pos === SLOTS[i]).slice(0, 4); if (!c.length) continue;
      const x = b[k][i], p = r.pick(c); b[k][i] = p.id; const v = ratingOf(line, get);
      if (v > best) { best = v; used.add(p.id); used.delete(x); } else b[k][i] = x;
    }
  }
  return line;
}

/* ---------- Neuer Spielstand ---------- */
const newCard = () => ({ s: 0, l: 0, x: 0, gp: 0, g: 0, a: 0, n: 1 });
// Ältere Spielstände um Level und Truhen ergänzen, mit einem kleinen Startgeschenk
function upgradeSave(o) {
  if (!o) return o;
  if (!Array.isArray(o.box)) { o.box = [{ k: "eisen", h: CHESTS.eisen.heat, on: 0 }, { k: "holz", h: 0, on: 1 }]; o.tp = 250; }
  const has = (t, k) => Object.prototype.hasOwnProperty.call(t, k), int = (v, hi) => clamp(Math.round(+v || 0), 0, hi);
  o.box = o.box.filter(b => b && has(CHESTS, b.k)).slice(0, OVEN).map(b => ({ k: b.k, h: int(b.h, CHESTS[b.k].heat), on: b.on ? 1 : 0 })); o.tp = int(o.tp, 1e7);
  o.inv = (o.inv || []).filter(k => has(PACKS, k) || has(CHESTS, k));
  if (!Number.isInteger(o.season.n) || o.season.n < 1) o.season.n = Math.max(1, int(o.seasons, 999));
  o.hist = Array.isArray(o.hist) ? o.hist.filter(h => h && typeof h === "object" && Number.isInteger(h.n) && Number.isInteger(h.rank)).slice(0, 20) : [];
  const keep = S;
  o.du = duelBookClean(o.du); try { plusState(o); S = o; try { plusReady(); } catch (e) { o.ev = o.cup = o.nat = o.pass = o.ps = null; o.mk.l = []; plusReady(); } } finally { S = keep; }
  return o;
}
function newGame(club) {
  const seed = (Math.random() * 4294967296) >>> 0;
  S = { v: 1, seed, club, coins: 600, chips: 5, tp: 60, box: [{ k: "holz", h: 55, on: 1 }], world: {}, own: {}, line: { b: [0, 1, 2].map(() => Array(5).fill(null)), g: null },
    tac: ["press", "trap", "timeout", "storm"], tacOwn: Object.keys(TACTICS).filter(k => TACTICS[k].start), season: null, seasons: 0,
    tasks: [], album: {}, hall: [], hist: [], set: { snd: true, auto: false, spd: 1 }, inv: ["kabine"], seq: 0, st: { gp: 0, w: 0, gf: 0, ga: 0, packs: 0, titles: 0 }, seen: { v3: 1, v4: 1, v5: 1, v6: 1, v7: 1 },
    lg: [[0, 1, 2, 3, 4, 5, 6, 8], [9, 10, 11, 12, 13, 14, 15, 16], [17, 18, 19, 20, 21, 22, 23, 24], [25, 26, 27, 28, 29, 30, 31, 32], [USER, 33, 34, 35, 36, 37, 38, 39]], tl: LGN - 1, lo: null, co: { own: {}, on: null, free: 1 }, ar: { t: 0, o: 0, h: 0, j: 0, s: 0 }, mk: { l: [], s: [], log: [], n: 0, w: null }, sp: [], tr: { n: 0, c: {} }, pl: [], ev: null, cup: null };
  CORE.forEach(i => { const b = base(i); S.world[i] = [b.age, b.ovr, 0]; });
  S.tasks = [0, 1, 2].map(() => newTask());
  // Startkader: 16 spielbare Karten, dazu ein kleiner Star
  const r = RNG(hash(seed, 3)), got = new Set();
  const pick = (pos, lo, hi) => { const c = Object.keys(S.world).map(Number).filter(i => canFind(i) && !got.has(i) && base(i).pos === pos && base(i).ovr >= lo && base(i).ovr <= hi); const id = r.pick(c); got.add(id); return id; };
  const star = r.pick(["C", "LF", "RF"]);
  const ids = [pick(star, 70, 71)];
  for (const pos of ["C", "LF", "RF"]) for (let k = pos === star ? 1 : 0; k < 3; k++) ids.push(pick(pos, 53, 63));
  for (let k = 0; k < 6; k++) ids.push(pick("V", 53, 63));
  ids.push(pick("T", 58, 66));
  ids.forEach(id => S.own[id] = newCard());
  S.line = autoLine(ids);
  clubState(S); startSeason(); plusReady();
  return ids;
}
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); return true; } catch (e) { return false; } }
function validSave(o) { return o && o.v === 1 && o.club && o.world && o.own && o.line && o.season; }
function loadSave() {
  let t = null;
  try { t = localStorage.getItem(SAVE_KEY); const o = JSON.parse(t); if (validSave(o)) return upgradeSave(o); } catch (e) { /* unlesbar */ }
  if (t && t.length > 99) try { localStorage.setItem(SAVE_KEY + ".alt", t); } catch (e) { /* kein Speicher */ } // unlesbaren Stand nie einfach überschreiben
  return null;
}

/* ---------- Liga ---------- */
const userClub = () => ({ k: "user", city: S.club.city, nick: S.club.nick, ab: S.club.ab, a: S.club.a, b: S.club.b, crest: S.club.crest, arena: S.club.ar || "Heimeis", user: true });
const clubAt = i => i === USER ? userClub() : CLUBS[i];
const cname = c => (c.city + " " + c.nick).trim();
// So stark treten die Klubs einer Liga im Schnitt an. Dazwischen liegen Welten, jede Liga ist ein neuer Anfang.
const LV = [88, 84, 78, 71.5, 64.5], LV_GAP = 3.8, LV_DAY = [.2, .22, .28, .36, .46], LV_TOP = .6;
const lgOf = i => S.season.lg.findIndex(l => l.includes(i));
// Ganz oben legt die Konkurrenz mit jeder Saison zu, die du dort spielst
const topYears = () => Math.min(4, S.hist.filter(h => !h.l).length);
// Karrieren aus der Zeit mit zwei Ligen: Die Gegner holen über ein paar Saisons auf
const easeIn = () => S.lo ? S.lo.v * Math.pow(.62, S.seasons - S.lo.n) : 0;
let _lv = null;
function clubLv(i) {
  const s = S.season, key = S.seed + "_" + S.seasons;
  if (!_lv || _lv.key !== key || _lv.v[i] == null) {
    _lv = { key, v: {} };
    // Jeder Klub hat einen festen Ruf, dazu kommt die Form der Saison
    const form = x => hash(x, 77) % 1000 * .55 + hash(S.seed + x * 37, S.seasons) % 1000 * .45;
    s.lg.forEach((ids, l) => { const L = ids.filter(isPro).sort((a, b) => form(b) - form(a)), m = Math.max(56, LV[l] + easeIn() + (l ? 0 : topYears() * LV_TOP)); L.forEach((c, k) => _lv.v[c] = m + LV_GAP * (1 - 2 * k / (L.length - 1))); });
  }
  return _lv.v[i] + (s.phase === "reg" ? s.day : 14) * LV_DAY[lgOf(i)]; // im Lauf der Saison kommen alle in Form
}
const _aiLine = {};
function aiTeam(i, plus = 0) {
  const key = S.seed + "_" + S.seasons;
  if (!_aiLine[i] || _aiLine[i].key !== key) {
    const own = S.own; S.own = {}; // Schliff des Spielers zählt nicht für Gegner
    const ids = Object.keys(S.world).map(Number).filter(id => base(id).club === i && !base(id).legend);
    _aiLine[i] = { key, line: autoLine(ids, i + 5) }; S.own = own;
  }
  const c = CLUBS[i], get = worldPlayer;
  return teamFrom(_aiLine[i].line, { idx: i, club: c, ab: c.ab, name: c.nick }, clubLv(i) - (_aiLine[i].r = _aiLine[i].r || ratingOf(_aiLine[i].line, get)) + plus, get);
}
const userTeam = () => { const c = userClub(); return teamFrom(S.line, { idx: USER, club: c, ab: c.ab, name: c.nick, user: true, co: coachFx() }); };
const eventTeam = () => { const c = userClub(); return teamFrom(S.ev.line, { idx: USER, club: c, ab: c.ab, name: c.nick, user: true, co: coachFx() }); };
const teamAt = i => i === USER ? userTeam() : aiTeam(i);
const lineOK = () => S.line.g != null && S.line.b.every(b => b.every(x => x != null));

function schedule(r, ids) {
  // Kreisverfahren, 8 Teams, Hin- und Rückrunde
  const t = r.shuffle(ids), days = [];
  for (let d = 0; d < 7; d++) { const g = []; for (let i = 0; i < 4; i++) { const a = t[i], b = t[7 - i]; g.push((d + i) % 2 ? [a, b] : [b, a]); } days.push(g); t.splice(1, 0, t.pop()); }
  // Der erste Gegner soll machbar sein
  if (!ids.includes(USER)) return days.concat(days.map(d => d.map(([a, b]) => [b, a])));
  const mine = d => d.find(g => g.includes(USER)).find(x => x !== USER), weak = ids.filter(isPro).sort((a, b) => clubLv(a) - clubLv(b)).slice(0, 2), soft = days.findIndex(d => weak.includes(mine(d))); if (S.seasons <= 1 && soft > 0) [days[0], days[soft]] = [days[soft], days[0]];
  return days.concat(days.map(d => d.map(([a, b]) => [b, a])));
}
const newRow = () => ({ gp: 0, w: 0, ow: 0, ol: 0, l: 0, gf: 0, ga: 0, p: 0 });
function startSeason() {
  S.seasons++;
  const my = S.lg.findIndex(l => l.includes(USER)); S.tl = Math.min(S.tl, my);
  S.season = { n: S.seasons, day: 0, my, lg: S.lg.map(l => l.slice()), sched: null, res: [], x: null, tab: Array.from(CLUBS, newRow), sc: {}, po: null, phase: "reg" };
  S.season.sched = schedule(RNG(hash(S.seed, S.seasons)), S.lg[my]); S.season.x = S.lg.map((_, k) => k === my ? null : otherLeague(k));
  S.season.nb = pickNeighbour(); S.season.out = pickOutdoor(); S.pass = null; newCup(); newNations(); newStar();
  // Abschiedssaison ankündigen
  const r = RNG(hash(S.seed, S.seasons * 31));
  for (const id in S.world) { const w = S.world[id]; if (w[0] && !w[2] && w[0] >= 35 && r.chance(w[0] >= 38 ? 1 : .3 + (w[0] - 35) * .2)) w[2] = 1; }
}
function applyResult(h, a, res) {
  const T = S.season.tab, H = T[h], A = T[a];
  H.gp++; A.gp++; H.gf += res.gh; H.ga += res.ga; A.gf += res.ga; A.ga += res.gh;
  const w = res.gh > res.ga ? H : A, l = w === H ? A : H;
  if (res.ot) { w.ow++; w.p += 2; l.ol++; l.p++; } else { w.w++; w.p += 3; l.l++; }
}
// Tabelle einer Liga, ohne Angabe die eigene
const ranking = (k = S.season.my) => S.season.lg[k].map(i => ({ i, ...S.season.tab[i] })).sort((a, b) => b.p - a.p || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf || a.i - b.i);
function addScorers(res) { for (const g of res.goals) { const add = (id, k) => { const e = S.season.sc[id] || (S.season.sc[id] = [0, 0, g.t]); e[k]++; }; if (g.by != null) { add(g.by, 0); (g.as || []).forEach(x => add(x, 1)); } } }

// Nächste Partie des Spielers
function nextGame() {
  const s = S.season;
  if (s.phase === "reg") { const g = s.sched[s.day].find(g => g.includes(USER)); return { h: g[0], a: g[1], opp: g[0] === USER ? g[1] : g[0], label: `Spieltag ${s.day + 1} von 14`, kind: "reg" }; }
  if (s.phase === "po") {
    const ser = s.po.series.find(x => !x.done && (x.a === USER || x.b === USER)); if (!ser) return null;
    const n = ser.wa + ser.wb, home = n % 2 ? ser.b : ser.a;
    return { h: home, a: home === ser.a ? ser.b : ser.a, opp: ser.a === USER ? ser.b : ser.a, label: `${s.po.round === 0 ? "Halbfinale" : "Finale"}, Spiel ${n + 1}`, kind: "po", ser };
  }
  return null;
}
function simPair(h, a, seed) { return simulate(teamAt(h), teamAt(a), seed); }

// Eigene Statistik, zählt in Liga, Pokal und Wochenevent
function addStats(res, line) {
  S.st.gp++; S.st.gf += res.me; S.st.ga += res.op; if (res.me > res.op) S.st.w++;
  for (const x of res.goals) if (x.team === 0) { if (S.own[x.by]) S.own[x.by].g++; x.as.forEach(i => S.own[i] && S.own[i].a++); }
  [...line.b.flat(), line.g].forEach(id => S.own[id] && S.own[id].gp++);
}
// Ergebnis des Spielers eintragen und den Rest des Spieltags simulieren
function finishGame(res) {
  const s = S.season, g = nextGame();
  const R = { gh: g.h === USER ? res.me : res.op, ga: g.h === USER ? res.op : res.me, ot: res.ot, so: res.so, goals: res.goals.map(x => ({ ...x, t: x.team === 0 ? USER : g.opp })) };
  addScorers(R);
  if (g.kind === "reg") {
    applyResult(g.h, g.a, R);
    const day = [[g.h, g.a, R.gh, R.ga, R.ot ? 1 : 0]];
    s.sched[s.day].forEach(([h, a], i) => { if (h === USER || a === USER) return; const q = simPair(h, a, hash(S.seed + s.n * 100 + s.day, i)); const o = { gh: q.score[0], ga: q.score[1], ot: q.ot, goals: q.goals.map(x => ({ ...x, t: x.team === 0 ? h : a })) }; applyResult(h, a, o); addScorers(o); day.push([h, a, o.gh, o.ga, o.ot ? 1 : 0]); });
    s.res[s.day] = day; otherDay(s.day); s.day++;
    if (s.day >= 14) startPlayoffs();
  } else {
    winSeries(g.ser, res.me > res.op ? USER : g.opp);
    playOthers(false);
  }
}
/* Die vier Ligen, in denen du nicht spielst: s Spielplan, r Ergebnisse, po Playoffs.
   Ihre Spiele werden aus der Stärke gewürfelt, die volle Simulation wäre für 16 Partien am Abend zu langsam. */
const otherLeague = k => ({ s: schedule(RNG(hash(S.seed, S.season.n * 7 + 3 + k * 1009)), S.season.lg[k]), r: [], po: null });
function quickGame(h, a, seed) {
  const r = RNG(seed), d = clubLv(h) - clubLv(a), goals = d => { const L = Math.exp(-3.55 * Math.exp(d * (d > 0 ? .048 : .078))); let k = 0, p = r(); while (p > L && k < 14) { p *= r(); k++; } return k; };
  let x = goals(d), y = goals(-d), ot = 0; if (x === y) { ot = 1; r() < clamp(.5 + d * .03, .1, .9) ? x++ : y++; } return [x, y, ot];
}
function otherDay(d) {
  const s = S.season; s.x.forEach((X, k) => { if (X && !X.r[d]) X.r[d] = X.s[d].map(([h, a], i) => { const [gh, ga, ot] = quickGame(h, a, hash(S.seed + s.n * 170 + d, i + 40 + k * 10)); applyResult(h, a, { gh, ga, ot }); return [h, a, gh, ga, ot]; }); });
}
const best2 = (h, a, k) => { let x = 0, y = 0, n = 0; while (x < 2 && y < 2) { const q = quickGame(n % 2 ? a : h, n % 2 ? h : a, hash(S.seed + S.season.n * 613 + k, n++)), w = (q[0] > q[1]) === !(n % 2 === 0); w ? x++ : y++; } return { a: h, b: a, wa: x, wb: y, done: 1 }; };
function otherPlayoffs() {
  S.season.x.forEach((X, k) => {
    if (!X || X.po) return; const r = ranking(k), semis = [best2(r[0].i, r[3].i, 1 + k * 5), best2(r[1].i, r[2].i, 2 + k * 5)], W = semis.map(x => x.wa === 2 ? x.a : x.b), rk = i => r.findIndex(x => x.i === i); W.sort((a, b) => rk(a) - rk(b));
    const f = best2(W[0], W[1], 3 + k * 5); X.po = { round: 1, semis, series: [f], champ: f.wa === 2 ? f.a : f.b, log: [] };
  });
}
const poOf = k => k === S.season.my ? S.season.po : S.season.x[k] && S.season.x[k].po, schedOf = k => k === S.season.my ? S.season.sched : S.season.x[k].s;
// Auf- und Abstieg: Beide Finalisten steigen auf, die letzten beiden der Tabelle steigen ab
const upPair = (k = S.season.my) => { const p = k > 0 && poOf(k); return p && p.round === 1 ? [p.series[0].a, p.series[0].b] : []; };
const downPair = (k = S.season.my) => k > LGN - 2 ? [] : ranking(k).map(x => x.i).filter(i => !(S.season.safe && i === USER)).slice(-2);
const isUp = () => upPair().includes(USER), isDown = () => S.season.phase !== "reg" && downPair().includes(USER);
function startPlayoffs() {
  const r = ranking(), s = S.season; s.phase = "po"; s.rank = r.findIndex(x => x.i === USER) + 1;
  s.po = { round: 0, series: [{ a: r[0].i, b: r[3].i, wa: 0, wb: 0 }, { a: r[1].i, b: r[2].i, wa: 0, wb: 0 }], log: [] };
  otherPlayoffs(); if (s.rank > 4) playOthers(true);
}
function winSeries(x, w) { w === x.a ? x.wa++ : x.wb++; if (x.wa === 2 || x.wb === 2) x.done = 1; }
// Fremde Serien laufen parallel; all = bis zum Ende durchspielen
function playOthers(all) {
  const s = S.season, po = s.po; let k = 0;
  const step = () => po.series.forEach((x, i) => { if (x.done || x.a === USER || x.b === USER) return; const home = (x.wa + x.wb) % 2 ? x.b : x.a, aw = home === x.a ? x.b : x.a; const q = simPair(home, aw, hash(S.seed + s.n * 991 + po.round * 77 + i, x.wa * 3 + x.wb + 5)); winSeries(x, q.score[0] > q.score[1] ? home : aw); });
  step();
  for (;;) {
    const mine = po.series.some(x => !x.done && (x.a === USER || x.b === USER));
    if (mine) return;
    while (po.series.some(x => !x.done) && k++ < 20) step();
    const W = po.series.map(x => x.wa === 2 ? x.a : x.b);
    if (po.round === 0) { po.semis = po.series; const rank = i => ranking().findIndex(x => x.i === i); W.sort((a, b) => rank(a) - rank(b)); po.round = 1; po.series = [{ a: W[0], b: W[1], wa: 0, wb: 0 }]; if (W.includes(USER)) return; }
    else { po.champ = W[0]; s.phase = "end"; return; }
  }
}
// Prämien je Liga: Platz 1 bis 8, dazu Extra für Sieger und Finalist
const PRIZE = [[1900, 1500, 1250, 1050, 800, 650, 520, 420], [1500, 1150, 950, 800, 600, 500, 400, 340], [1200, 920, 760, 640, 500, 420, 340, 280], [950, 740, 610, 520, 410, 340, 280, 240], [750, 600, 500, 430, 340, 290, 250, 220]];
const PRIZE_PO = [[2600, 1200], [1500, 900], [1100, 700], [850, 550], [650, 400]];
function seasonPrize() {
  const s = S.season, champ = s.po.champ === USER, inFinal = s.po.series[0].a === USER || s.po.series[0].b === USER;
  const coins = PRIZE[s.my][s.rank - 1] + (champ ? PRIZE_PO[s.my][0] : inFinal ? PRIZE_PO[s.my][1] : 0);
  if (s.my) return { coins, pack: inFinal ? "flut" : "kabine", champ: false, first: champ, inFinal, my: s.my };
  return { coins, pack: champ ? "nacht" : s.rank <= 4 ? "flut" : "kabine", champ, inFinal, my: 0 };
}
// Neue Nummer für ein Talent. Nach sehr vielen Saisons werden freie alte Nummern wieder vergeben.
function rookieId(club, pos) {
  const [at, per, cap, c0] = club > 15 ? [25000, 120, 133, 16] : club > 7 ? [50000, 40, 387, 8] : [1000, 35, 685, 0], n = S.seq++, gone = new Set(S.hall.map(h => h.id)); let id = 0;
  for (let k = 0; k < cap; k++) { id = at + ((n + k) % cap) * per + (club - c0) * 5 + POSI.indexOf(pos); if (!S.world[id] && !S.own[id] && !gone.has(id)) break; } return id;
}
// Saisonwechsel: Spieler altern, hören auf, Talente rücken nach
function endSeason() {
  const s = S.season, pr = seasonPrize(), r = RNG(hash(S.seed, s.n * 57)), rep = { up: [], down: [], ret: [], rook: [], youth: [], prize: pr, n: s.n, rank: s.rank, champ: s.po.champ };
  // mvs[k]: Wechsel zwischen Liga k und der darunter, [Aufsteiger, Absteiger]
  const mvs = LEAGUES.slice(1).map((_, k) => [upPair(k + 1), downPair(k)]), tl = S.tl; rep.mvs = mvs; rep.my = s.my; rep.mv = isUp() ? 1 : isDown() ? -1 : 0;
  S.lg = s.lg.map((l, k) => l.filter(i => !(mvs[k - 1] && mvs[k - 1][0].includes(i)) && !(mvs[k] && mvs[k][1].includes(i))).concat(mvs[k] ? mvs[k][0] : [], mvs[k - 1] ? mvs[k - 1][1] : []));
  marketClose(); S.coins += pr.coins; S.inv.push(pr.pack); if (pr.champ) S.st.titles++;
  S.hist.unshift({ n: s.n, rank: s.rank, champ: pr.champ, l: s.my, up: rep.mv, w: s.tab[USER].w + s.tab[USER].ow, p: s.tab[USER].p }); S.hist.length = Math.min(S.hist.length, 20);
  const lined = new Set([...S.line.b.flat(), S.line.g]);
  for (const key of Object.keys(S.world)) {
    const id = +key, w = S.world[id], b = base(id); if (b.legend) continue;
    if (w[2]) {
      delete S.world[id];
      if (S.own[id]) { const o = S.own[id]; S.hall.unshift({ id, ovr: player(id).ovr, s: o.s, vb: vBonus(o), v: o.v || 0, d: o.d || 0, gp: o.gp, g: o.g, a: o.a, n: s.n }); S.chips += 10 + grindValue([id]); delete S.own[id]; if (lined.has(id)) { if (S.line.g === id) S.line.g = null; S.line.b.forEach(l => l.forEach((x, i) => { if (x === id) l[i] = null; })); } rep.ret.push({ id, own: 1, ovr: w[1] }); }
      else rep.ret.push({ id, ovr: w[1] });
      const nid = rookieId(b.club, b.pos), n = base(nid); S.world[nid] = [n.age, n.ovr, 0]; rep.rook.push(nid); continue;
    }
    w[0]++;
    const old = w[1], played = S.own[id] && lined.has(id) ? 1 : 0;
    let d = 0;
    if (w[1] < b.grow && w[0] <= b.peak) d = Math.min(b.grow - w[1], r.int(1, 3) + (r.chance(.4) ? played : 0));
    else if (w[0] >= 32) d = -r.int(0, w[0] >= 35 ? 4 : 2);
    else d = r.weighted([-1, 0, 0, 1], () => 1);
    // Eigene Spieler lernen über Level dazu, Abbau im Alter senkt auch das Potenzial
    if (S.own[id] && d > 0) { const p = player(id), g = Math.min(d, p.pot - p.ovr); S.own[id].l = p.ovr - p.start + g; if (g) rep.up.push({ id, d: g }); continue; }
    w[1] = clamp(w[1] + d, 50, 93); if (w[1] < old) w[3] = (w[3] || 0) + old - w[1];
    if (S.own[id] && w[1] !== old) (w[1] > old ? rep.up : rep.down).push({ id, d: w[1] - old });
  }
  // Nachwuchs aus der eigenen Akademie
  if (S.ar.j) {
    const [n] = YOUTH[S.ar.j], min = youthPot(), max = findCap().p;
    for (let k = 0; k < n; k++) { const c = Array.from({ length: 35 }, (_, i) => 1000 + (S.seq % 685) * 35 + i).filter(i => !S.world[i] && !S.own[i]), ok = c.filter(i => base(i).pot >= min && base(i).pot <= max), id = r.pick(ok.length ? ok : c.sort((a, b) => Math.abs(base(a).pot - min) - Math.abs(base(b).pot - min)).slice(0, 3)), b = base(id); S.seq++; S.world[id] = [b.age, b.ovr, 0]; S.own[id] = newCard(); rep.youth.push(id); }
  }
  if (rep.mv > 0) S.ct.up++; if (pr.first) trophy(LG_CUP[s.my]); { const lv = passLvl(), L = passAll(); rep.pass = { lv, n: L.length }; }
  S.psq = starQual() ? 1 : 0; rep.ps = S.psq; clubSeason(rep); rep.up.sort((a, b) => b.d - a.d); rep.down.sort((a, b) => a.d - b.d);
  startSeason(); fillLine(); S.ev = null; plusReady(); if (S.tl < tl) rep.fund = [tl, S.tl]; S.report = rep; return rep;
}
// Leere Plätze mit passenden Karten auffüllen; reicht der Kader nicht, kommt ein Talent dazu
function fillLine() {
  const used = new Set([...S.line.b.flat(), S.line.g]), free = pos => Object.keys(S.own).map(Number).filter(i => !used.has(i) && base(i).pos === pos).sort((a, b) => player(b).eff - player(a).eff)[0];
  const give = pos => { const c = Object.keys(S.world).map(Number).filter(i => !S.own[i] && base(i).pos === pos && canFind(i)).sort((a, b) => S.world[a][1] - S.world[b][1]); const id = c[Math.floor(c.length * .3)]; S.own[id] = newCard(); return id; };
  const put = pos => { let id = free(pos); if (id == null) id = give(pos); used.add(id); return id; };
  if (S.line.g == null) S.line.g = put("T");
  S.line.b.forEach(l => l.forEach((x, i) => { if (x == null) l[i] = put(SLOTS[i]); }));
}

/* ---------- Packs, Schleifen, Aufgaben, Album ---------- */
function openPack(k, club) { const c = drawCards(PACKS[k], club); S.st.packs++; bump("pack"); return c; }
const COACH_DROP = { gletscher: .25, polarlicht: .6 };
function openChest(k) {
  const C = CHESTS[k], q = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1)), loot = { coins: Math.round(q(C.coins) / 5) * 5, tp: Math.round(q(C.tp) / 5) * 5, chips: q(C.chips) }, cards = drawCards(C);
  if (Math.random() < (COACH_DROP[k] || 0)) loot.coach = addCoach();
  S.coins += loot.coins; S.tp += loot.tp; S.chips += loot.chips; S.st.chests = (S.st.chests || 0) + 1; bump("chest"); return { cards, loot };
}
function drawCards(P, club) {
  const out = [], r = Math.random, taken = new Set();
  const all = Object.keys(S.world).map(Number).filter(id => club == null || base(id).club === club), can = all.filter(canFind), odds = oddsNow(P.odds), floor = P.floor && floorNow(P.floor);
  const pool = rar => can.filter(id => rarity(worldPlayer(id)) === rar && !taken.has(id));
  const rank = x => RARK.indexOf(x);
  for (let i = 0; i < P.size; i++) {
    let x = r() * Object.values(odds).reduce((a, b) => a + b, 0), rar = "stahl";
    for (const [q, v] of Object.entries(odds)) { x -= v; if (x <= 0) { rar = q; break; } }
    if (i === P.size - 1 && floor && !out.some(o => rank(o.rar) >= rank(floor)) && rank(rar) < rank(floor)) rar = floor;
    let c = pool(rar), q = rank(rar); while (!c.length && q > 0) c = pool(RARK[--q]); q = rank(rar); while (!c.length && q < 4) c = pool(RARK[++q]);
    if (!c.length) c = can.length ? can : Object.keys(S.world).map(Number).filter(canFind); // zu wenige passende Karten: lieber doppelt als über der Fundgrenze
    const id = c[Math.floor(r() * c.length)]; taken.add(id); const rr = rarity(worldPlayer(id));
    out.push({ id, rar: rr });
  }
  for (const o of out) { o.isNew = !S.own[o.id]; addCard(o.id); }
  return out.sort((a, b) => rank(a.rar) - rank(b.rar));
}
const SHARP_COST = [8,16,28,45,75];
function sharpen(id) { const o = S.own[id], c = SHARP_COST[o.s]; if (o.s >= 5 || S.chips < c) return false; S.chips -= c; o.s++; bump("sharpen"); return true; }
function newTask() { const act = S.tasks.map(t => t.id), c = TASKS.filter(t => !act.includes(t.id) && t.id !== S.lastTask); return { id: c[Math.floor(Math.random() * c.length)].id, c: 0 }; }
const taskDef = t => TASKS.find(x => x.id === t.id);
const BUMP = { market: "mk", trade: "tr", level: "lv" };
function bump(ev, n = 1) { if (BUMP[ev]) S.ct[BUMP[ev]] += n; for (const t of S.tasks) { const d = taskDef(t); if (d.ev === ev) t.c = Math.min(d.n, t.c + n); } }
function reward(r) { if (r.c) S.coins += r.c; if (r.s) S.chips += r.s; if (r.t) S.tp += r.t; if (r.p) S.inv.push(r.p); if (r.o) decoGive(r.o); if (r.legend != null) { const id = legendId(r.legend); if (S.own[id]) S.chips += 40; else S.own[id] = newCard(); } }
// Wie viele Karten welcher Klub hat, einmal für alle gezählt
function clubCounts() { const o = Array.from(CLUBS, () => ({ own: 0, all: 0, can: 0 })); for (const id in S.world) { const b = base(+id); if (b.legend) continue; o[b.club].all++; if (S.own[id]) o[b.club].own++; if (canFind(+id)) o[b.club].can++; } return o; }
const rewardText = r => r.o ? decoName(r.o) : r.c ? nf(r.c) + " Taler" : r.s ? r.s + " Eisspäne" : r.t ? r.t + " Trainingspunkte" : r.p ? (PACKS[r.p] || CHESTS[r.p]).n : "Legende";
function claimTask(i) { const t = S.tasks[i], d = taskDef(t); if (t.c < d.n) return null; reward(d.r); passAdd(8); S.lastTask = t.id; S.tasks[i] = newTask(); return d.r; }
const ALBUM_STEPS = [[6, { c: 300 }], [11, { p: "kabine" }], [16, { p: "flut" }], [22, { legend: 1 }]];
function clubCount(c) { let own = 0, all = 0; for (const id in S.world) { const b = base(+id); if (b.club !== c || b.legend) continue; all++; if (S.own[id]) own++; } return { own, all }; }
function albumClaim(c, i) { const st = S.album[c] || (S.album[c] = []); if (st.includes(i) || clubCount(c).own < ALBUM_STEPS[i][0] || i === 3 && !canRar("ewig")) return null; st.push(i); const r = i === 3 ? { legend: c } : ALBUM_STEPS[i][1]; reward(r); return r; }
/* ---------- Ofen: Truhen tauen durch Spiele auf ---------- */
const chestReady = b => b.h >= CHESTS[b.k].heat;
function ovenHeat(n) {
  while (n > 0) {
    let b = S.box.find(x => x.on && !chestReady(x)); if (!b) { b = S.box.find(x => !chestReady(x)); if (!b) return; S.box.forEach(x => x.on = 0); b.on = 1; }
    const d = Math.min(n, CHESTS[b.k].heat - b.h); b.h += d; n -= d; if (chestReady(b)) b.on = 0;
  }
  const nx = S.box.find(x => !chestReady(x)); if (nx && !S.box.some(x => x.on && !chestReady(x))) nx.on = 1;
}
function putOnOven(i) { const b = S.box[i]; if (!b || chestReady(b)) return; S.box.forEach(x => x.on = 0); b.on = 1; }
const thawCost = b => Math.ceil((CHESTS[b.k].heat - b.h) * 2.5 / 10) * 10;
function thawNow(i) { const b = S.box[i], c = b && thawCost(b); if (!b || chestReady(b) || S.coins < c) return false; S.coins -= c; b.h = CHESTS[b.k].heat; b.on = 0; ovenHeat(0); return true; }
function addChest(k) { if (S.box.length >= OVEN) return false; S.box.push({ k, h: 0, on: S.box.some(b => b.on && !chestReady(b)) ? 0 : 1 }); return true; }
// Glut, neue Truhe und Erfahrung nach einem Ligaspiel
function matchLoot(res, o = {}) {
  const co = coachFx(), k0 = o.k || 1, line = o.line || S.line, win = res.me > res.op, heat = Math.round((HEAT.play + res.me * HEAT.goal + (win ? HEAT.win : 0)) * k0 * (1 + S.ar.o * .15) * (co.heat || 1)), ups = [], out = { heat, ups };
  const before = S.box.filter(chestReady).length; ovenHeat(heat); out.thawed = S.box.filter(chestReady).length - before;
  if (!o.noChest && (win || Math.random() < .45)) { const w = CHEST_DROP[win ? "win" : "loss"], ks = Object.keys(w); let x = Math.random() * 100, k = ks[0]; for (const q of ks) { x -= w[q]; if (x <= 0) { k = q; break; } } out.chest = k; out.full = !addChest(k); if (out.full) S.coins += out.comp = Math.round(CHESTS[k].heat * .6 / 10) * 10; }
  const g = {}; for (const x of res.goals) if (x.team === 0) { g[x.by] = (g[x.by] || 0) + 9; x.as.forEach(i => g[i] = (g[i] || 0) + 6); }
  for (const id of [...line.b.flat(), line.g]) {
    if (!S.own[id]) continue; const p = player(id); let n = 11 + (win ? 5 : 0) + (g[id] || 0) + (id === line.g ? Math.round((res.saves || 0) * .35) + (res.op === 0 ? 15 : 0) : 0);
    if (p.age && p.age <= 22) n *= 1.35; n *= k0 * (1 + S.ar.h * .1) * (co.xp || 1); const up = gainXP(id, n); if (up) ups.push({ id, up, from: rarity(p) });
  }
  return out;
}
// Belohnung nach dem Spiel
function matchReward(res, home, derby) { const win = res.me > res.op, k = coachFx().coins || 1; return { home: home ? S.ar.t * 60 : 0, base: Math.round((win ? 320 : res.ot ? 190 : 130) * k), goals: Math.round(res.me * 15 * k), so: win && res.op === 0 ? 80 : 0, der: win && derby ? DERBY_PAY : 0, sp: spPay(res, home, derby), po: S.season.phase === "po" ? 120 : 0, fr: isOutdoor() ? OUT_PAY[win ? 1 : 0] : 0, chips: win ? 2 : 1 }; }

/* ---------- Team-Code für Duelle ohne Server ---------- */
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function toCode(bytes) { let s = ""; for (let i = 0; i < bytes.length; i += 3) { const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0); s += B64[n >> 18] + B64[(n >> 12) & 63] + (i + 1 < bytes.length ? B64[(n >> 6) & 63] : "") + (i + 2 < bytes.length ? B64[n & 63] : ""); } return s; }
function fromCode(s) { const o = []; for (let i = 0; i < s.length; i += 4) { const c = [0, 1, 2, 3].map(k => i + k < s.length ? B64.indexOf(s[i + k]) : 0); if (c.some(x => x < 0)) return null; const n = (c[0] << 18) | (c[1] << 12) | (c[2] << 6) | c[3]; o.push(n >> 16); if (i + 2 < s.length) o.push((n >> 8) & 255); if (i + 3 < s.length) o.push(n & 255); } return o; }
function teamCode() {
  const nm = new TextEncoder().encode(S.club.city.slice(0, 18) + "|" + S.club.nick.slice(0, 18)), o = [1, CREST_CHOICES.findIndex(c => c[0] === S.club.crest), COLOR_CHOICES.findIndex(c => c[1] === S.club.a), nm.length, ...nm];
  for (const id of [...S.line.b.flat(), S.line.g]) { const p = player(id); o.push(id >> 8, id & 255, Math.min(99, p.ovr + (p.vb || 0)), p.sharp); }
  let c = 7; for (const x of o) c = (c * 31 + x) & 255; o.push(c); return "EIS-" + toCode(o);
}
function readTeamCode(txt, adj = 0, cx = null) {
  const s = txt.trim().replace(/\s+/g, "").replace(/^EIS-/i, ""), o = fromCode(s); if (!o || o.length < 60 || o[0] !== 1) return null;
  const chk = o.pop(); let c = 7; for (const x of o) c = (c * 31 + x) & 255; if (c !== chk) return null;
  const n = o[3], cr = CREST_CHOICES[o[1]], co = COLOR_CHOICES[o[2]]; if (!cr || !co || o.length !== 4 + n + 64) return null;
  const [city, nick] = new TextDecoder().decode(new Uint8Array(o.slice(4, 4 + n))).split("|"), ps = [];
  for (let i = 4 + n; i < o.length; i += 4) { const id = o[i] * 256 + o[i + 1]; if (!knownId(id)) return null; ps.push([id, clamp(o[i + 2], 50, 99), clamp(o[i + 3], 0, 5)]); }
  const M = new Map(ps.map(p => [p[0], p])); if (M.size !== 16) return null;
  const get = id => { const p = { ...base(id), ovr: M.get(id)[1], sharp: M.get(id)[2] }; p.eff = p.ovr + p.sharp; return p; };
  const ids = { b: [0, 1, 2].map(k => ps.slice(k * 5, k * 5 + 5).map(p => p[0])), g: ps[15][0] };
  if (get(ids.g).pos !== "T" || !ids.b.every(b => b.every((id, i) => fits(get(id).pos, SLOTS[i])))) return null;
  const club = { k: "guest", city: city || "Gast", nick: nick || "", ab: (city || "GAS").slice(0, 3).toUpperCase(), a: co[1], b: co[2], crest: cr[0], arena: "Teich", ix: [o[1], o[2]] };
  return teamFrom(ids, { idx: 99, club, ab: club.ab, name: club.nick, co: cx || undefined }, adj, get);
}
