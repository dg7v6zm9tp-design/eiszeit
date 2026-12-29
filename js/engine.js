// Spielsimulation in kleinen Schritten. Läuft mit und ohne Darstellung gleich.
// Koordinaten: Eisfläche 60 x 28, Mitte = 0/0. Team 0 greift nach rechts an.
"use strict";
const PERIOD = 1200, OT = 300, PEN_WHY = ["Haken", "Beinstellen", "Hoher Stock", "Behinderung", "Stockschlag", "Halten"];
const FORM_ATT = [
  [[-13, -9], [-17, 1], [-13, 9], [-25, -5], [-24, 6]],
  [[7, -10], [3, 1], [7, 10], [-7, -6], [-8, 6]],
  [[23, -6], [19, 1], [23, 7], [10, -8], [10, 8]]];
const FORM_DEF = [
  [[-10, -7], [-19, 1], [-9, 7], [3, -6], [3, 6]],
  [[1, -7], [-3, 0], [1, 7], [13, -5], [13, 5]],
  [[13, -6], [18, 0], [13, 6], [24.500, -3.500], [24.500, 3.500]]];

class Match {
  constructor(A, B, seed, rule) {
    this.rule = rule || {}; this.co = [A.co || {}, B.co || {}];
    this.t = [A, B]; this.r = RNG(seed || (Math.random() * 1e9)); this.period = 1; this.clock = 0; this.over = false; this.ot = false; this.so = false;
    this.score = (this.rule.lead || [0, 0]).slice(); this.shots = [0, 0]; this.goals = []; this.mom = clamp((this.co[0].mom || 0) - (this.co[1].mom || 0) + (this.rule.mom || 0), -100, 100); this.saves = [0, 0]; this.hits = [0, 0]; this.pim = [0, 0]; this.perScore = [this.score.slice()];
    this.s = [0, 1].map(() => ({ blk: 0, en: [100, 100, 100], eff: {}, box: [], pull: false, used: {}, tacN: 0, onIce: 0, xg: 0 }));
    this.auto = [true, true]; this.stat = {}; this.ice = 0; this.shov = [0, 0]; // Schnee auf dem Eis, 0 bis 100
    this.poss = 0; this.zone = 1; this.setup = 0; this.car = 1; this.rush = 0; this.puck = [0, 0]; this.phase = "face"; this.last = [];
    this.faceAt = [0, 0]; this.ev = null; this.tape = null; // tape: die letzten Spielzüge für die Highlights
  }
  dir(t) { return t === 0 ? 1 : -1; }
  block(t) { return this.t[t].blocks[this.s[t].blk]; }
  // Aufs Eis: ohne Spieler auf der Strafbank
  skaters(t) { const box = this.s[t].box.map(b => b.id); return this.block(t).p.map((p, i) => ({ p, i })).filter(x => !box.includes(x.p.id)); }
  count(t) { return 5 - Math.min(2, this.s[t].box.length) + (this.s[t].pull ? 1 : 0); }
  has(t, k) { return (this.s[t].eff[k] || 0) > 0; }
  power(t) { const e = this.s[t].en[this.s[t].blk]; return .8 + .2 * Math.pow(clamp(e, 0, 100) / 100, .7); }
  val(t, p, i) { return p.a[i] * this.power(t) + (t === 0 ? 1 : -1) * this.mom * .022; }
  avg(t, w) { let s = 0, n = 0; for (const { p, i } of this.skaters(t)) for (const [f, d, a] of w) { const k = i < 3 ? f : d; s += this.val(t, p, a) * k; n += k; } return n ? s / n : 40; }
  tech(t) { return this.avg(t, [[.9, .4, 3], [.7, .8, 2], [.4, .1, 0]]); }
  grit(t) { return this.avg(t, [[1, .8, 4], [.3, .2, 1]]); }
  // Im Schnee zählt Kraft mehr als Technik
  off(t) { return (this.ice ? lerp(this.tech(t), this.grit(t), this.ice * .007) : this.tech(t)) + (this.co[t].off || 0) + (this.count(t) - this.count(1 - t)) * 7; }
  def(t) { return this.avg(t, [[.5, 1.300, 5], [.25, .7, 4], [.15, .3, 0]]) + (this.co[t].def || 0) + (this.count(t) - this.count(1 - t)) * 6; }
  fac(t) { const c = this.skaters(t).find(x => x.i === 1) || this.skaters(t)[0]; return c ? this.val(t, c.p, 4) + this.val(t, c.p, 2) : 80; }

  change(t, b) {
    const s = this.s[t]; if (b === s.blk) return false;
    s.blk = b; s.onIce = 0; this.changed = this.changed || []; this.changed.push(t); return true;
  }
  tactic(t, k) {
    const s = this.s[t], T = TACTICS[k]; if (s.used[k] || this.rule.nt) return false;
    if (k === "power" && this.count(t) <= this.count(1 - t)) return false;
    s.used[k] = 1; s.tacN++;
    if (k === "timeout") { s.en = s.en.map(e => Math.min(100, e + 35)); this.mom = 0; }
    else if (k === "speech") this.mom = (t === 0 ? 1 : -1) * 75;
    else s.eff[k] = T.dur * (this.co[t].tac || 1);
    return true;
  }
  pull(t, on) { this.s[t].pull = on; }
  // Schnee räumen: einmal pro Drittel für jedes Team
  shovel(t) { if (!this.rule.snow || this.ice < 12 || this.shov[t] === this.period) return false; this.shov[t] = this.period; this.ice *= .06; this.swept = t; return true; }

  // Zeit vergeht: Kraft, Strafen, Taktiken
  pass(dt) {
    dt = Math.min(dt, this.limit() - this.clock); this.clock += dt; if (this.rule.snow) this.ice = Math.min(100, this.ice + dt * .078);
    for (const t of [0, 1]) {
      const s = this.s[t]; s.onIce += dt;
      for (let b = 0; b < 3; b++) {
        if (b === s.blk) { const wk = this.t[t].blocks[b].p.filter(p => p.role === "worker").length; s.en[b] -= dt * .27 * (this.has(t, "press") ? 1.500 : 1) * (1 - wk * .1) * (this.co[t].drain || 1) * (this.rule.drain || 1); }
        else s.en[b] += dt * .118 * (this.has(t, "fresh") ? 2 : 1);
        s.en[b] = clamp(s.en[b], 0, 100);
      }
      for (const k in s.eff) if (s.eff[k] > 0) s.eff[k] -= dt;
      if (s.box.length) { s.box.forEach(b => b.t -= dt); s.box = s.box.filter(b => b.t > 0); }
    }
    this.mom *= Math.pow(.9985, dt);
  }
  limit() { return this.period > 3 ? OT : this.rule.len || PERIOD; }

  ai(t) {
    const s = this.s[t], r = this.r, o = 1 - t, left = this.limit() - this.clock, diff = this.score[t] - this.score[o];
    const e = s.en[s.blk];
    if (e < 52 + (s.blk === 0 ? -6 : 4) && s.onIce > 90) {
      let best = -1, bv = -1; for (let b = 0; b < 3; b++) { if (b === s.blk) continue; const v = s.en[b] + (b === 0 ? 14 : b === 1 ? 7 : 0) + r() * 8; if (v > bv) { bv = v; best = b; } }
      if (s.en[best] > e + 8) this.change(t, best);
    }
    if (!this.tacAI || !this.tacAI[t]) return;
    if (this.rule.snow && this.ice > 56 && this.grit(t) - this.tech(t) < this.grit(o) - this.tech(o)) this.shovel(t);
    if (r() < .018 && s.tacN < 3) {
      const c = [];
      if (diff < 0) c.push("press", "storm"); if (diff > 0 && this.period >= 2) c.push("trap", "wall"); if (Math.min(...s.en) < 45) c.push("timeout"); if (diff === 0) c.push("counter", "body");
      if (this.count(t) > this.count(o)) c.push("power");
      const k = c.length && r.pick(c); if (k && this.tactic(t, k)) this.tacCall = { t, k };
    }
    if (this.period === 3 && diff < 0 && diff >= -2 && left < 110 && !s.pull) { this.pull(t, true); this.pullCall = t; }
    if (s.pull && diff >= 0) this.pull(t, false);
  }

  spot(t, i, zone, att) { const f = (att ? FORM_ATT : FORM_DEF)[zone][i], d = this.dir(att ? t : 1 - t); return [f[0] * d, f[1] * d]; }
  put(t, i, z) { const s = this.spot(t, i, z, true), r = this.r; this.puck = [clamp(s[0] + r() * 4 - 2, -28, 28), clamp(s[1] + r() * 4 - 2, -12.500, 12.500)]; }
  pickCar(w) { const l = this.skaters(this.poss); return this.r.weighted(l, x => Math.max(1, w(x))); }
  touch(id) { this.last = [id, ...this.last.filter(x => x !== id)].slice(0, 3); }

  // Ein Schritt. Gibt ein Ereignis zurück, das die Darstellung abspielt.
  step() {
    if (this.over) return { k: "end" };
    const r = this.r; this.changed = null; this.tacCall = null; this.pullCall = null; this.swept = null;
    for (const t of [0, 1]) if (this.auto[t]) this.ai(t);
    const e = this.act(); e.poss = this.poss; e.zone = this.zone; e.puck = this.puck.slice(); e.clock = this.clock; e.period = this.period;
    if (this.changed) e.changed = this.changed; if (this.tacCall) e.tac = this.tacCall; if (this.pullCall != null) e.pull = this.pullCall; if (this.swept != null) e.sweep = this.swept;
    this.ev = e; if (e.k === "goal" && (this.period > 3 || this.rule.first && Math.max(...this.score) >= this.rule.first)) { this.finish(this.period > 3); e.final = true; }
    if (this.tape) { this.tape.push(this.snap(e)); if (this.tape.length > 7) this.tape.shift(); if (e.k === "goal") e.g.clip = this.tape.slice(); }
    return e;
  }
  snap(e) { return { e, phase: this.phase, car: this.car, poss: this.poss, s: this.s.map(q => ({ blk: q.blk, en: q.en.slice(), box: q.box.map(b => ({ id: b.id })), pull: q.pull })) }; }
  act() {
    const r = this.r, P = this.poss, O = 1 - P;
    if (this.rule.so && !this.so) { this.so = true; this.ot = true; return { k: "shootout", dur: 1 }; }
    if (this.clock >= this.limit() - .01) return this.endPeriod();
    if (this.phase === "face") {
      this.pass(5); this.phase = "play"; const d = this.fac(0) - this.fac(1), w = r() < .5 + d * .006 ? 0 : 1; this.poss = w;
      const x = this.faceAt[0] * this.dir(w); this.zone = x < -8 ? 0 : x > 8 ? 2 : 1; this.setup = 0; this.rush = 0; this.last = [];
      const c = this.pickCar(x => this.zone === 2 ? (x.i > 2 ? 3 : 1) : x.i > 2 ? 2 : 1); this.car = c.i; this.touch(c.p.id); const at = this.faceAt.slice(); this.put(w, c.i, this.zone);
      return { k: "face", at, team: w, by: c.p, dur: .9 };
    }
    // Strafe?
    const body = (this.has(O, "body") ? 2.300 : 1) * (this.rule.pen || 1);
    if (r() < .0095 * body && this.s[O].box.length < 2) {
      const c = r.weighted(this.skaters(O), x => x.p.role === "power" || x.p.role === "crush" ? 2.200 : 1); this.s[O].box.push({ id: c.p.id, p: c.p, t: 120 }); this.pim[O] += 2; this.pass(3);
      this.phase = "face"; this.faceAt = [20 * this.dir(P), r.pick([-7, 7])]; this.zone = 2;
      return { k: "pen", team: O, by: c.p, why: r.pick(PEN_WHY), dur: 1.300 };
    }
    const sn = this.ice / 100 + (this.rule.fog ? .7 : 0) + (this.rule.slick ? .5 : 0), off = this.off(P), def = this.def(O), carP = this.block(P).p[this.car], up = this.count(P) > this.count(O);
    const lose = (hit, z) => {
      const d = r.weighted(this.skaters(O), x => this.val(O, x.p, 5) * (x.i > 2 ? 1.300 : 1)); if (hit) { this.hits[O]++; this.mom += (O === 0 ? 1 : -1) * 3; }
      this.poss = O; this.zone = 2 - z; this.setup = 0; this.rush = this.has(O, "counter") ? 2 : r() < (this.rule.slick ? .6 : .3) ? 1 : 0; this.car = d.i; this.last = [d.p.id];
      const x = this.puck[0], y = this.puck[1]; this.puck = [clamp(x + r() * 3 - 1.500, -28, 28), clamp(y + r() * 3 - 1.500, -12.500, 12.500)];
      return { k: hit ? "hit" : "steal", team: O, by: d.p, from: carP, dur: hit ? .7 : .6 };
    };
    const move = (z, set) => { const c = this.pickCar(x => (x.i === this.car ? .6 : 1) * (z === 2 ? [2.200, 2, 2.200, 1.200, 1.200][x.i] : z === 1 ? [2, 2, 2, .7, .7][x.i] : [.8, 1.200, .8, 2, 2][x.i])); const same = c.i === this.car; this.car = c.i; this.zone = z; this.setup = set; this.touch(c.p.id); this.put(P, c.i, z); return { k: same ? "carry" : "pass", team: P, by: c.p, dur: same ? .7 : .58 }; };
    const chk = this.has(O, "body") ? .07 : 0;
    if (this.zone === 0) {
      this.pass(8 + r() * 5);
      const p = .87 + (off - def) * .003 - (this.has(O, "press") ? .2 : 0) - chk * .6 + (up ? .04 : 0) - sn * .04;
      if (r() < p) return move(1, 0); return lose(r() < .5 || chk > 0, 0);
    }
    if (this.zone === 1) {
      this.pass(6 + r() * 5);
      const p = .68 + (off - def) * .0052 - (this.has(O, "trap") ? .2 : 0) - (this.has(P, "trap") ? .1 : 0) - chk + this.rush * .08 + (up ? .12 : 0) - sn * .07;
      if (r() < p) return move(2, this.rush); return lose(r() < .38 || chk > 0, 1);
    }
    // Angriffszone
    this.pass(5 + r() * 6);
    const storm = this.has(P, "storm") || !!this.rule.storm, pp = up && this.has(P, "power");
    const sh = carP.a[1], will = (storm ? .58 : .2) + this.setup * .17 + (sh - 65) * .004 + (carP.role === "sniper" ? .08 : 0) - (this.car > 2 ? .06 : 0) - (up ? .08 : 0);
    if (r() < clamp(will, .1, .9)) return this.shoot(carP, off, def, up, storm, pp);
    const keep = .8 + (off - def) * .0045 + (up ? .1 : 0) - chk - (this.setup > 2 ? .08 : 0) - sn * .05;
    if (r() < keep) { const mk = this.val(P, carP, 2); return move(2, Math.min(3, this.setup + (r() < .55 + (mk - 65) * .008 ? 1 : .5))); }
    return lose(r() < .5 || chk > 0, 2);
  }
  shoot(p, off, def, up, storm, pp) {
    const r = this.r, P = this.poss, O = 1 - P, d = this.dir(P), G = this.t[O].goalie, from = this.puck.slice();
    if (this.s[O].pull) {
      const hit = r() < .72; this.shots[P] += hit ? 1 : 0; this.puck = [29 * d, 0];
      if (hit) return this.goal(p, P, { en: true, up: false, from });
      this.phase = "face"; this.faceAt = [20 * d, r.pick([-7, 7])]; return { k: "wide", team: P, by: p, from, dur: .7 };
    }
    // Torhüter: die sechs Werte zählen unterschiedlich
    const g = (G.a[0] * .3 + G.a[1] * .14 + G.a[2] * .12 + G.a[3] * .22 + G.a[4] * .12 + G.a[5] * .1) + (this.has(O, "wall") ? 14 : 0) + (O === 0 ? 1 : -1) * this.mom * .02;
    const sch = this.val(P, p, 1) * .7 + this.val(P, p, 3) * .3, on = .68 + (sch - 65) * .003 - (storm ? .06 : 0) - this.ice * .0004 - (this.rule.fog ? .05 : 0);
    if (r() > on) {
      const blk = r() < .5; this.puck = blk ? [22 * d, from[1] * .6] : [28 * d, r.pick([-11, 11])];
      if (r() < .42) { const c = this.pickCar(x => x.i < 3 ? 2 : 1); this.car = c.i; this.touch(c.p.id); this.setup = Math.max(0, this.setup - 1); }
      else { const c = r.weighted(this.skaters(O), x => x.i > 2 ? 3 : 1); this.poss = O; this.zone = 0; this.car = c.i; this.last = [c.p.id]; this.setup = 0; this.rush = 0; }
      return { k: blk ? "block" : "wide", team: P, by: p, from, dur: .7 };
    }
    this.shots[P]++;
    let q = .07 + (sch - g) * .003 + this.setup * .024 + this.rush * .02 + (up ? .03 + (this.co[P].pp || 0) : 0) + (pp ? .11 : 0) - (storm ? .02 : 0) - (this.car > 2 ? .025 : 0) + (off - def) * .0008 + (this.rule.fog ? .02 : 0);
    q = clamp(q, .015, .42); this.s[P].xg += q; this.puck = [28.600 * d, clamp(from[1] * .1, -1, 1)];
    if (r() < q) return this.goal(p, P, { up, from, pp });
    this.saves[O]++; if (q > .15) this.mom += (O === 0 ? 1 : -1) * 6;
    const x = r(), reb = (storm ? .36 : .2) + this.ice * .0018;
    if (x < reb) { const c = this.pickCar(x => x.i < 3 ? 3 : .5); this.car = c.i; this.touch(c.p.id); this.setup = Math.min(3, this.setup + 1); this.puck = [25 * d, r() * 8 - 4]; return { k: "save", reb: 1, big: q > .15, team: P, by: p, gk: G, from, dur: .75 }; }
    if (x < reb + .34) { this.phase = "face"; this.faceAt = [20 * d, r.pick([-7, 7])]; return { k: "save", hold: 1, big: q > .15, team: P, by: p, gk: G, from, dur: .9 }; }
    const c = r.weighted(this.skaters(O), x => x.i > 2 ? 3 : 1); this.poss = O; this.zone = 0; this.car = c.i; this.last = [c.p.id]; this.setup = 0; this.rush = this.has(O, "counter") ? 2 : 0; this.puck = [26 * d, r.pick([-7, 7])];
    return { k: "save", big: q > .15, team: P, by: p, gk: G, from, dur: .75 };
  }
  goal(p, P, o) {
    this.score[P]++; this.perScore[this.period - 1][P]++; const as = this.last.filter(x => x !== p.id).slice(0, 2).filter((x, i) => this.r() < (i ? .7 : .9));
    const m = Math.floor((this.period - 1) * (this.rule.len || PERIOD) / 60 + this.clock / 60) + 1, g = { team: P, by: p.id, name: p.name, as, asn: as.map(id => this.block(P).p.find(x => x.id === id)).filter(Boolean).map(x => x.name), min: m, per: this.period, pp: o.up, en: !!o.en, blk: this.s[P].blk, role: p.role, pos: p.pos, asr: as.map(id => (this.block(P).p.find(x => x.id === id) || {}).role), sc: this.score.slice() };
    this.goals.push(g); this.mom = clamp(this.mom + (P === 0 ? 1 : -1) * 38, -100, 100);
    if (o.up && this.s[1 - P].box.length) this.s[1 - P].box.shift();
    this.phase = "face"; this.faceAt = [0, 0]; this.last = [];
    return { k: "goal", team: P, by: p, g, from: o.from, dur: 2.600 };
  }
  endPeriod() {
    let n = this.period; if (this.rule.one) { this.finish(false); return { k: "final", dur: 1 }; }
    if (n >= (this.rule.per || 3) && this.score[0] !== this.score[1]) { this.finish(n > 3); return { k: "final", dur: 1 }; }
    if (this.rule.per && n === this.rule.per) { n = 3; while (this.perScore.length < 3) this.perScore.push([0, 0]); this.period = 3; } // Gleichstand: direkt in die Verlängerung
    if (n === 4) { this.so = true; this.ot = true; return { k: "shootout", dur: 1 }; }
    this.period++; this.clock = 0; this.ice = 0; this.perScore.push([0, 0]); this.phase = "face"; this.faceAt = [0, 0]; this.mom *= .5;
    for (const s of this.s) { s.en = s.en.map(e => Math.min(100, e + (n === 3 ? 25 : 38))); s.pull = false; }
    return { k: "period", n, dur: 1 };
  }
  finish(ot) { this.over = true; this.ot = !!ot; }
  // Penaltyschießen ohne Darstellung
  autoShootout() {
    const r = this.r, sc = t => this.t[t].blocks.flatMap(b => b.p.slice(0, 3)).sort((a, b) => b.a[1] + b.a[3] - a.a[1] - a.a[3]); const L = [sc(0), sc(1)], w = [0, 0];
    for (let i = 0; i < 40; i++) { for (const t of [0, 1]) { const p = L[t][i % 9], g = this.t[1 - t].goalie; if (r() < clamp(.32 + ((p.a[1] + p.a[3]) / 2 - g.a[0]) * .006, .1, .6)) w[t]++; } if (i >= 2 && w[0] !== w[1]) break; }
    this.winSO(w[0] >= w[1] ? 0 : 1, w);
  }
  winSO(t, w) { this.score[t]++; this.soScore = w; this.finish(true); this.so = true; }
}
// Komplettes Spiel ohne Bild
function simulate(A, B, seed, tac = true, rule, tape) {
  const m = new Match(A, B, seed, rule); if (tape) m.tape = []; m.tacAI = [tac, tac]; let n = 0;
  while (!m.over && n++ < 5000) { const e = m.step(); if (e.k === "shootout") m.autoShootout(); }
  return m;
}
