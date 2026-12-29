// Live-Duell, Spielablauf: Der Gastgeber rechnet, der Gast sieht dasselbe Spiel von seiner Seite aus.
// Alles, was vom anderen Gerät kommt, wird geprüft und begrenzt, bevor es ins Spiel darf.
"use strict";
const DK = ["face", "pass", "carry", "steal", "hit", "wide", "block", "save", "goal", "pen", "period", "final", "shootout", "end"];
const nF = (v, a, b) => clamp(Number.isFinite(+v) ? +v : 0, a, b), nI = (v, a, b) => Math.round(nF(v, a, b)), two = (a, f) => [f(a && a[1]), f(a && a[0])], xyF = a => [nF(a && -a[0], -30, 30), nF(a && -a[1], -15, 15)];

/* ---------- Gastgeber: ein Spielzug mit dem Stand danach ---------- */
function duelPack(m, e, ack) {
  const pid = p => p && p.id, hit = e.k === "steal" || e.k === "hit", g = e.g;
  return {
    k: "z", a: ack, e: { k: DK.indexOf(e.k), t: e.team, b: pid(e.by), f: hit ? pid(e.from) : e.from, at: e.at, d: e.dur, n: e.n, q: [e.reb, e.hold, e.big, e.final].map(x => x ? 1 : 0), w: PEN_WHY.indexOf(e.why), c: e.changed, pk: e.puck, po: e.poss, z: e.zone, g: g && { as: g.as, m: g.min, pp: g.pp ? 1 : 0, en: g.en ? 1 : 0, bl: g.blk } },
    s: { sc: m.score, sh: m.shots, sv: m.saves, ht: m.hits, pm: m.pim, ps: m.perScore, mo: +m.mom.toFixed(2), pe: m.period, ck: +m.clock.toFixed(2), fl: [m.over, m.ot, m.so].map(x => x ? 1 : 0), po: m.poss, zn: m.zone, su: m.setup, ca: m.car, ru: m.rush, pk: m.puck, ph: m.phase === "play" ? 1 : 0, ic: +m.ice.toFixed(1), hv: m.shov, fa: m.faceAt, ls: m.last,
      t: m.s.map(q => ({ b: q.blk, e: q.en.map(v => +v.toFixed(1)), f: Object.keys(q.eff).filter(k => q.eff[k] > 0).map(k => [k, +q.eff[k].toFixed(1)]), x: q.box.map(b => [b.id, +b.t.toFixed(1)]), p: q.pull ? 1 : 0, u: Object.keys(q.used), n: q.tacN, o: +q.onIce.toFixed(1), g: +q.xg.toFixed(3) })) },
  };
}

/* ---------- Gast: spielt ab, was der Gastgeber schickt ---------- */
class FarMatch extends Match {
  constructor(A, B, rule) { super(A, B, 1, rule); this.q = []; this.pend = []; this.no = 0; }
  who(t, id) { const T = this.t[t]; return T.goalie.id === id ? T.goalie : T.blocks.flatMap(b => b.p).find(p => p.id === id) || this.block(t).p[0]; }
  step() {
    const x = this.q.shift(), e0 = x.e || {}, k = DK[nI(e0.k, 0, DK.length - 1)]; this.take(x.s || {});
    // Eigene Eingaben, die der Gastgeber noch nicht kannte, gelten hier schon
    this.pend = this.pend.filter(p => p.n > nI(x.a, 0, 1e9)); this.pend.forEach(p => duelDo(this, 0, p.t, p.v)); this.changed = null; this.swept = null;
    const T = e0.t == null ? undefined : 1 - nI(e0.t, 0, 1), Q = Array.isArray(e0.q) ? e0.q : [], hit = k === "steal" || k === "hit", e = { k, team: T, dur: nF(e0.d, .3, 3), n: nI(e0.n, 1, 4), puck: xyF(e0.pk), poss: 1 - nI(e0.po, 0, 1), zone: nI(e0.z, 0, 2), clock: this.clock, period: this.period };
    if (T != null) { e.by = this.who(T, e0.b); if (hit) e.from = this.who(1 - T, e0.f); else if (e0.f) e.from = xyF(e0.f); if (k === "save") e.gk = this.t[1 - T].goalie; }
    if (k === "face") e.at = xyF(e0.at); if (Q[0]) e.reb = 1; if (Q[1]) e.hold = 1; e.big = !!Q[2]; if (Q[3]) e.final = true; if (k === "pen") e.why = PEN_WHY[nI(e0.w, 0, PEN_WHY.length - 1)]; if (Array.isArray(e0.c)) e.changed = e0.c.slice(0, 2).map(t => 1 - nI(t, 0, 1));
    if (k === "goal") {
      const G = e0.g || {}, p = e.by, bl = this.t[T].blocks[nI(G.bl, 0, 2)].p, as = (Array.isArray(G.as) ? G.as : []).slice(0, 2).map(id => bl.find(q => q.id === id)).filter(q => q && q !== p);
      e.g = { team: T, by: p.id, name: p.name, as: as.map(q => q.id), asn: as.map(q => q.name), asr: as.map(q => q.role), min: nI(G.m, 1, 99), per: this.period, pp: !!G.pp, en: !!G.en, blk: nI(G.bl, 0, 2), role: p.role, pos: p.pos, sc: this.score.slice() }; this.goals.push(e.g);
    }
    this.ev = e; if (this.tape) { this.tape.push(this.snap(e)); if (this.tape.length > 7) this.tape.shift(); if (k === "goal") e.g.clip = this.tape.slice(); }
    return e;
  }
  take(s) {
    const c = v => nI(v, 0, 99); this.score = two(s.sc, c); this.shots = two(s.sh, c); this.saves = two(s.sv, c); this.hits = two(s.ht, v => nI(v, 0, 999)); this.pim = two(s.pm, v => nI(v, 0, 999)); this.perScore = (Array.isArray(s.ps) ? s.ps : []).slice(0, 4).map(x => two(x, c)); if (!this.perScore.length) this.perScore = [[0, 0]];
    this.mom = -nF(s.mo, -100, 100); this.period = nI(s.pe, 1, 4); this.clock = nF(s.ck, 0, PERIOD); const f = s.fl || []; this.over = !!f[0]; this.ot = !!f[1]; this.so = !!f[2];
    this.poss = 1 - nI(s.po, 0, 1); this.zone = nI(s.zn, 0, 2); this.setup = nF(s.su, 0, 3); this.car = nI(s.ca, 0, 4); this.rush = nI(s.ru, 0, 2); this.puck = xyF(s.pk); this.phase = s.ph ? "play" : "face"; this.ice = nF(s.ic, 0, 100); this.shov = two(s.hv, v => nI(v, 0, 9)); this.faceAt = xyF(s.fa); this.last = (Array.isArray(s.ls) ? s.ls : []).slice(0, 3).map(v => nI(v, 0, 1e6));
    const tk = k => Object.prototype.hasOwnProperty.call(TACTICS, k), L = x => Array.isArray(x) ? x : [];
    this.s = [1, 0].map((h, t) => { const q = L(s.t)[h] || {}; return { blk: nI(q.b, 0, 2), en: [0, 1, 2].map(i => nF(L(q.e)[i], 0, 100)), eff: Object.fromEntries(L(q.f).filter(x => x && tk(x[0])).map(x => [x[0], nF(x[1], 0, 2000)])), box: L(q.x).slice(0, 5).map(x => { const p = this.who(t, x && x[0]); return { id: p.id, p, t: nF(x && x[1], 0, 300) }; }), pull: !!q.p, used: Object.fromEntries(L(q.u).filter(tk).map(k => [k, 1])), tacN: nI(q.n, 0, 9), onIce: nF(q.o, 0, 9999), xg: nF(q.g, 0, 99) }; });
  }
  // Fällt die Verbindung aus, rechnet dieses Gerät ab hier selbst weiter
  alone() { delete this.q; delete this.pend; delete this.no; this.r = RNG((Math.random() * 1e9) >>> 0); return Object.setPrototypeOf(this, Match.prototype); }
}

/* ---------- Eingaben beider Seiten ---------- */
// b Block, t Taktik, p Torhüter raus, s Schnee räumen, u Autowechsel
function duelDo(m, t, k, v) {
  if (k === "b") return m.change(t, nI(v, 0, 2)); if (k === "t") return Object.prototype.hasOwnProperty.call(TACTICS, v) && m.tactic(t, v);
  if (k === "p") { m.pull(t, !!v); return true; } if (k === "s") return m.shovel(t); if (k === "u") { m.auto[t] = !!v; return true; } return false;
}
function duelAct(t, v) { const N = M && M.net; if (!N) return; if (N.role) { const n = ++M.m.no; M.m.pend.push({ n, t, v }); netSay({ k: "a", n, t, v }); } else netSay({ k: "a", t, v }); }
// Der andere hat etwas getan: sofort zeigen, nicht erst mit dem nächsten Spielzug
function duelFoe(o) {
  const m = M.m, c = M.opp.club.nick; if (o.t === "u" && M.net.peer) M.net.peer.au = o.v ? 1 : 0; if (!M.net.role) M.net.ack = nI(o.n, 0, 1e9); if (!duelDo(m, 1, o.t, o.v) || !$("#tick")) return; m.changed = null; m.swept = null; let t = "";
  if (o.t === "b") { bindAgents(true); Snd.play("skate"); if (M.pk.stick) M.pk.stick = M.ag[m.poss][m.car]; }
  else if (o.t === "t") { Snd.play("whistle"); t = `${c} setzen auf „${TACTICS[o.v].n}“.`; }
  else if (o.t === "p") { bindAgents(); t = o.v ? `${c} nehmen den Torhüter vom Eis!` : `${c} holen den Torhüter zurück.`; }
  else if (o.t === "s") { sweepSnow(); t = `${c} lassen den Schnee räumen.`; }
  if (t) $("#tick").textContent = t; hud();
}
// Darf der nächste Spielzug kommen? Beim Gast nur, wenn schon einer da ist
function duelNext() {
  const N = M.net, m = M.m; if (N.role) { const q = m.q; while (q.length && q[0].k === "a") duelFoe(q.shift()); M.spd = q.length > 3 ? 2 : q.length > 1 ? 1.3 : 1; if (q.length) return true; }
  if (N.gone) { if (!m.over) { duelCut(N, N.gone); return false; } if (N.role) m.alone(); return true; } return !N.role;
}
const duelPost = e => { if (!M.net.role) netSay(duelPack(M.m, e, M.net.ack || 0)); };

/* ---------- Pausen, Abwesenheit, Ende ---------- */
function duelPause(on, mine) {
  if (!M || !M.net) return; const N = M.net; if (mine && !on && N.lock) { netSay({ k: "p", on: 0 }); $("#tick").textContent = `${M.opp.club.nick} sind noch nicht so weit.`; return; } if (mine) netSay({ k: "p", on }); if (M.hold && !mine) return; M.paused = !!on; const b = $("#mpause"); if (!b) return; b.innerHTML = on ? I.play : I.pause; b.setAttribute("aria-label", on ? "Weiter" : "Pause"); $("#tick").textContent = on ? mine ? "Pause. Ihr könnt beide weiterspielen lassen." : `${M.opp.club.nick} machen kurz Pause.` : "Weiter geht's!";
}
function duelNote() {
  if (!M || !M.net) return; const N = M.net, t = N.away ? `${M.opp.club.nick} sind kurz weg. Gleich geht es weiter.` : N.slow ? "Die Verbindung stockt …" : ""; let e = $("#dnote"); if (!t) { if (e) e.remove(); return; }
  if (!e) { e = document.createElement("p"); e.id = "dnote"; e.setAttribute("role", "status"); $("#ar").append(e); } e.textContent = t;
}
const duelHeld = () => !!(M.net && (M.net.away || M.net.slow));
function duelSlow(s) { if (Net) Net.slow = s; duelNote(); }
document.addEventListener("visibilitychange", () => { if (Net && Net.st === "da") { netSay({ k: "w", on: document.hidden ? 1 : 0 }); if (!document.hidden) { Net.seen = performance.now(); duelWake(); } } });
let _wake = null;
async function duelWake() { try { if (navigator.wakeLock && !_wake) { _wake = await navigator.wakeLock.request("screen"); _wake.addEventListener("release", () => { _wake = null; }); } } catch (e) { /* Bildschirm darf ausgehen */ } }
function duelSleep() { if (_wake) _wake.release().catch(() => {}); }
// Drittelpause: weiter geht es, wenn beide bereit sind, spätestens nach einer halben Minute
function duelBreak() {
  const p = M.m.period, q = M; if (q.net.gone) return duelCut(q.net, q.net.gone); q.net.mine = 0; clearTimeout(q.net.bt); q.net.bt = setTimeout(() => { if (M === q && q.net && !q.net.mine && q.hold && $(".mov [data-act=mgo]")) duelReady(); }, 30000); if (q.net.foeR >= p) duelSaid();
}
const duelSaid = () => { const d = $(".mov .dlg"); if (d && !$(".drd", d)) { const e = document.createElement("p"); e.className = "drd"; e.textContent = `${M.opp.club.nick} sind bereit.`; d.append(e); } };
function duelReady() { const N = M.net, p = M.m.period; if (!N.mine) { N.mine = p; netSay({ k: "r", p }); const b = $(".mov [data-act=mgo]"); if (b) { b.disabled = true; b.textContent = `Warte auf ${M.opp.club.nick} …`; } } duelGo(); }
function duelGo() { const N = M && M.net; if (!N || !N.mine || !(N.foeR >= N.mine) || !$(".mov")) return; clearTimeout(N.bt); N.mine = 0; mgoNow(); }

/* ---------- Penaltyschießen: beide wählen gleichzeitig eine Ecke ---------- */
function duelPick(z) {
  const P = M.ps, N = M.net; if (P.my != null) return; P.my = z; clearTimeout(P.to); $$(".pso .z").forEach((b, i) => { b.disabled = true; if (i === z) b.classList.add("on"); }); $("#pft").textContent = `Gewählt. Warte auf ${M.opp.club.nick} …`; if (N.role) netSay({ k: "c", i: P.i, z }); duelShot();
}
function duelShot() {
  const N = M && M.net, P = M && M.ps; if (!N || !P || P.busy || P.my == null) return;
  if (N.role) { const x = N.res && N.res[P.i]; if (x) { P.busy = 1; psPlay(x); } return; }
  const z = N.cho && N.cho[P.i]; if (z == null) return; P.busy = 1; const aim = P.side === 0 ? P.my : z, cov = P.side === 0 ? z : P.my, r = psRoll(aim, cov, P.p, P.g); netSay({ k: "x", i: P.i, a: r.aim, c: r.cov, g: r.goal ? 1 : 0, m: r.miss ? 1 : 0 }); psPlay(r);
}
const duelClock = () => { const q = M, P = M.ps, i = P.i; clearTimeout(P.to); P.to = setTimeout(() => { if (M === q && M.net && M.ps === P && P.i === i && P.my == null) psShot(Math.floor(Math.random() * 5)); }, 12000); };

/* ---------- Nachrichten ---------- */
function netMsg(o) {
  const N = Net, live = M && M.net === N, k = o.k;
  if (k === "tschüss" || k === "alt") return netLost(N, k); if (k === "hallo") return duelHello(N, o); if (!N.peer) return;
  if (k === "w") { N.away = !!o.on; return duelNote(); } if (k === "b") { N.foeB = !!o.on; return duelLobbyTick(); }
  if (k === "o" && N.role) { N.opt = optOf(o.o); return duelLobbyTick(); } if (k === "go" && N.role) { N.opt = optOf(o.o); return duelCount(); }
  if (!live) { if ((k === "z" || k === "a") && N.role && N.cnt) (N.early = N.early || []).push(o); return; }
  if (k === "z" && N.role) { if (M.m.q.length < 400) M.m.q.push(o); } else if (k === "a") { if (N.role) { if (M.m.q.length < 400) M.m.q.push(o); } else duelFoe(o); }
  else if (k === "p") { N.lock = o.on === 2; duelPause(o.on ? 1 : 0); } else if (k === "r") { N.foeR = nI(o.p, 1, 4); if ($(".mov [data-act=mgo]")) { duelSaid(); duelGo(); } }
  else if (k === "c" && !N.role) { (N.cho = N.cho || {})[nI(o.i, 0, 99)] = nI(o.z, 0, 4); duelShot(); } else if (k === "x" && N.role) { (N.res = N.res || {})[nI(o.i, 0, 99)] = { aim: nI(o.a, 0, 4), cov: nI(o.c, 0, 4), goal: !!o.g, miss: !!o.m }; duelShot(); }
}

/* ---------- Mannschaften und Anpfiff ---------- */
const optOf = o => ({ l: o && o.l ? 1 : 0, s: o && o.s ? 1 : 0, f: o && o.f ? 1 : 0 });
const coOf = c => { const k = c && c[0], C = typeof k === "string" && Object.prototype.hasOwnProperty.call(COACHES, k) ? COACHES[k] : null; return C ? C.fx(C.v[nI(c[1], 1, 3) - 1]) : {}; };
const netMe = () => ({ c: teamCode(), co: S.co && S.co.on ? [S.co.on, S.co.own[S.co.on]] : null, au: S.set.auto ? 1 : 0 });
// Bei gleicher Stärke spielt das schwächere Team so gut wie das stärkere
function duelTeams(N, fair) {
  const h = netMe(), P = N.peer, mk = (adj, x) => readTeamCode(x.c, adj, coOf(x.co)), a = mk(0, h), b = mk(0, P), top = Math.max(a.rating, b.rating), d = t => fair ? top - t.rating : 0, c = userClub();
  return { me: teamFrom(S.line, { idx: USER, club: c, ab: c.ab, name: c.nick, user: true, co: coOf(h.co) }, d(a)), foe: mk(d(b), P), ra: a.rating, rb: b.rating, top };
}
function duelStart() {
  const N = Net; if (!N || !N.peer) return; const o = N.opt, T = duelTeams(N, o.f), rule = { ...(o.s ? SNOW_RULE : {}), ...(o.l ? { len: 600 } : {}) }, x = { foe: -1, home: N.role === 0, stage: 0, derby: false, final: false, out: o.s, open: o.s, nat: null, name: "", slot: "h", c: 240 };
  const m = N.role ? new FarMatch(T.me, T.foe, rule) : new Match(T.me, T.foe, undefined, rule); if (N.role && N.early) m.q.push(...N.early); Object.assign(N, { early: null, cnt: 0, foeB: false, meB: false, foeR: 0, mine: 0, ack: 0, cho: null, res: null });
  $("#ov").innerHTML = ""; playMatch(T.foe, "duel", { me: T.me, m, x, net: N, auto: !!N.peer.au }); duelNote(); duelWake();
}
// Verbindung weg, während gespielt wird: Der Computer kann übernehmen
function duelCut(N, why) {
  M.hold = 1; M.paused = true; $$(".mov").forEach(e => e.remove()); const e = $("#dnote"); if (e) e.remove();
  mov(`<h2>${why === "tschüss" ? "Dein Gegner ist gegangen" : "Die Verbindung ist weg"}</h2><p style="margin:10px 0 20px">${why === "tschüss" ? `${esc(M.opp.club.nick)} haben das Duell verlassen.` : "Vielleicht ist ein Gerät eingeschlafen oder hat das WLAN gewechselt."} Du kannst zu Ende spielen, dann übernimmt der Computer die andere Bank. Für eure Bilanz zählt das nicht.</p><div class="row wrap"><button class="btn red" data-act="dcpu">Gegen den Computer weiter</button><button class="btn gh" data-act="mleave">Beenden</button></div>`, "s");
}
function duelAlone() {
  const N = M.net, m = M.m; clearTimeout(N.bt); M.net = null; if (N.role) m.alone(); m.auto = [S.set.auto, true]; m.tacAI = [false, true]; M.paused = false; $("#mpause").innerHTML = I.pause; $("#mspd").hidden = false;
  if (M.ps) { $(".mov").remove(); clearTimeout(M.ps.to); if (M.ps.busy) return; M.ps.my = null; return psDraw(); } if (m.clock === 0 && m.period > 1 && m.phase === "face") return mgoNow(); $(".mov").remove(); M.hold = 0; M.left = .5; M.dur = .5; hud();
}

/* ---------- Bilanz gegen Freunde ---------- */
const duText = s => String(s == null ? "" : s).replace(/[<>&"'`]/g, "").slice(0, 40).trim();
function duelBookClean(L) {
  return (Array.isArray(L) ? L : []).filter(x => x && typeof x === "object" && duText(x.n)).slice(0, 24).map(x => ({ n: duText(x.n), k: [nI(x.k && x.k[0], 0, CREST_CHOICES.length - 1), nI(x.k && x.k[1], 0, COLOR_CHOICES.length - 1)], w: nI(x.w, 0, 9999), l: nI(x.l, 0, 9999), t: [nI(x.t && x.t[0], 0, 99), nI(x.t && x.t[1], 0, 99)] }));
}
function duelBook(m, club) {
  const n = duText(cname(club)), L = S.du = duelBookClean(S.du); let e = L.find(x => x.n === n); if (e) L.splice(L.indexOf(e), 1); else e = { n, k: club.ix || [0, 0], w: 0, l: 0, t: [0, 0] };
  e.k = club.ix || e.k; e[m.score[0] > m.score[1] ? "w" : "l"]++; e.t = m.score.slice(); L.unshift(e); L.length = Math.min(L.length, 24); save(); return e;
}
