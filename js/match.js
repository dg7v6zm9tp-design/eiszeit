// Live-Spiel: Darstellung der Simulation, Bedienung, Penaltyschießen, Ergebnis
"use strict";
let M = null;
const LINES = {
  face: ["{a} gewinnt das Bully.", "Bully geht an {a}."],
  pass: ["{a} findet den freien Mann.", "Schöner Pass, {a} hat die Scheibe.", "{a} übernimmt.", "Quer gelegt auf {a}."],
  carry: ["{a} zieht mit Tempo durch.", "{a} hält die Scheibe eng am Schläger.", "{a} sucht die Lücke."],
  steal: ["{a} fängt den Pass ab!", "{a} klaut {b} die Scheibe.", "Ballverlust, {a} hat sie."],
  hit: ["Rums! {a} räumt {b} ab.", "Harter Check von {a} gegen {b}.", "{a} setzt den Körper ein, {b} liegt."],
  wide: ["{a} schießt knapp vorbei.", "{a} jagt die Scheibe an die Bande."],
  block: ["Der Schuss von {a} wird geblockt.", "{a} zieht ab, da ist ein Schoner im Weg."],
  save: ["{g} hält gegen {a}.", "{a} zieht ab, {g} ist da.", "{g} begräbt den Schuss von {a}."],
  big: ["Was für eine Parade von {g} gegen {a}!", "{a} allein vor dem Tor, aber {g} macht zu!"],
  reb: ["{g} lässt abprallen, die Scheibe ist noch heiß!", "{a} scheitert, Nachschuss möglich!"],
};
LINES.steal[2] = "Scheibenverlust, {a} hat sie.";
const say = (k, a, b, g) => { const l = LINES[k]; return l[Math.floor(Math.random() * l.length)].replace("{a}", a).replace("{b}", b || "").replace("{g}", g || ""); };

// Eigenes Team und Sonderregeln je nach Wettbewerb
const teamFor = (kind, opp) => kind === "event" ? eventTeam() : kind === "nat" ? natUser() : kind === "path" ? pathUser(opp.idx - PTH) : userTeam();
const ruleFor = (kind, x) => kind === "event" ? evDef().rule : kind === "tut" ? TUT_RULE : kind === "path" ? pathRule(x.path) : x.out ? SNOW_RULE : null;
// Trikots der Gegner: im Länderspiel tragen alle ihr Nationaltrikot
const foeKit = X => X.inf && X.inf.nat != null ? { nat: X.opp.idx - NAT } : X.opp.idx >= PTH ? { foe: 1, club: X.opp.club } : { off: 1 };
// Aushilfen der Gegner zeigen die Stärke, mit der sie wirklich spielen
const foeCard = (id, opp) => { const p = worldPlayer(id); if (id > 40999 && id < 50000 && opp && opp.idx >= AM) { p.ovr = p.eff = clamp(Math.round(p.ovr + (opp.adj || 0)), 45, 98); p.pot = Math.max(p.ovr, p.pot); } return p; };
const banner = x => x.path != null ? [STN[x.path].city, isBoss(x.path) ? `Spiel um den Splitter, ${REG[x.reg].n}` : `Nordpfad, ${REG[x.reg].n}`] : x.foe >= PST ? [NAT_ROUNDS[S.ps.r], STAR] : x.out ? [LAKE, "Freiluftspiel unter offenem Himmel"] : x.nat != null ? [NAT_ROUNDS[S.nat.r], NAT_NAME] : x.derby ? [x.name, x.home ? "Eure Halle bebt" : "Feindliches Eis"] : null;
// N: Live-Duell mit eigener Mannschaft, eigenem Spielobjekt und Verbindung
function playMatch(opp, kind = "liga", N = null) {
  const duel = kind === "duel", me = N ? N.me : teamFor(kind, opp), x = N ? N.x : matchInfo(kind, opp), K = kitClub(x.slot), bn = banner(x); derbyMood(me, opp, x, kind); const m = N ? N.m : new Match(me, opp, undefined, ruleFor(kind, x)); m.auto = [S.set.auto && kind !== "tut", N ? N.auto : true]; m.tacAI = [false, !N]; m.tape = [];
  const B = opp.club, [c1, c2] = matchCols(K, B);
  M = { m, opp, me, duel, kind, net: N && N.net, col: [c1, c2], inf: x, K, spd: N ? 1 : S.set.spd || 1, paused: false, left: .4, dur: .4, ev: null, clk: 0, t: 0, pk: { x: 0, y: 0, fx: 0, fy: 0, tx: 0, ty: 0, t: 1, d: 1 }, tr: [], fx: [], shake: 0, crowd: .1, chem: chemistryBest() };
  document.body.style.overflow = "hidden"; const c = me.club;
  $("#ov").innerHTML = `<div class="mt ${x.derby ? "dby" : ""} ${x.open ? "lake" : ""} ${x.path != null ? "npm r" + x.reg : ""} ${kind === "nat" || kind === "star" ? "lnd" : ""}" role="dialog" aria-modal="true" aria-label="Live-Spiel"><div class="sb"><div class="tm"><img src="${crestURL(c)}" alt=""><span>${esc(c.nick)}</span></div><div class="sc"><span id="s0">0</span><div class="ck"><span id="ck">20:00</span><small id="pr">1. Drittel</small><span id="ppx"></span></div><span id="s1">0</span></div><div class="tm"><img src="${crestURL(B)}" alt=""><span>${esc(B.nick)}</span></div></div>
    <div class="ar" id="ar"><canvas id="cv"></canvas>${bn ? `<div class="dbt"><b>${bn[0]}</b><span>${bn[1]}</span></div>` : ""}${m.rule.snow ? `<div class="snw"><button class="btn" id="shov" data-act="mshov">Schnee räumen</button><span class="snb" title="So viel Schnee liegt auf dem Eis"><i id="snb"></i></span></div>` : ""}<button class="btn red pullb" id="pull" data-act="mpull" hidden>Torhüter raus</button></div>
    <div><div class="mom" style="--ma:${lum(c1[0]) < .1 ? c1[1] : c1[0]};--mb:${lum(c2[0]) < .1 ? c2[1] : c2[0]}" title="Momentum"><i id="mom" style="width:50%"></i></div><div class="tick"><p id="tick" aria-live="off">Gleich fällt die Scheibe. Wechsle deine Blöcke, bevor ihre Kraft nachlässt.</p><div class="ctl"><button class="icb t ${S.set.auto ? "on" : ""}" id="mauto" data-act="mauto" aria-pressed="${S.set.auto}" title="Der Trainer wechselt die Blöcke für dich">Autowechsel</button><button class="icb t" id="mspd" data-act="mspd" aria-label="Geschwindigkeit" ${N ? "hidden" : ""}>${M.spd}×</button><button class="icb" id="mpause" data-act="mpause" aria-label="Pause">${I.pause}</button><button class="icb" data-act="mquit" aria-label="Spiel verlassen">${I.x}</button></div></div></div>
    <div class="dock"><div class="bl">${me.blocks.map((b, i) => `<button data-act="mblk" data-i="${i}" id="b${i}"><span class="h">Block ${i + 1}<small id="e${i}">100</small></span><span class="f">${b.p.map(p => `<img src="${portraitURL(base(p.id), jersey(p, CLUBS[p.club], { kit: x.slot }))}" alt="">`).join("")}</span><span class="en"><i id="n${i}"></i></span></button>`).join("")}</div>
    <div class="tk">${S.tac.map(k => `<button data-act="mtac" data-k="${k}" id="t_${k}" title="${esc(TACTICS[k].d)}">${tacIcon(k)}${TACTICS[k].n}</button>`).join("")}</div></div></div>`;
  $("#ck").textContent = clockTxt(0); setupRink(); hud(); Snd.play("whistle");
  if (kind === "tut") { S.seen.match = 1; tutMatch(); }
  if (N) { /* im Live-Duell hält kein Hinweis das Spiel an */ } else if (x.out && !S.seen.lake) {
    S.seen.lake = 1; save(); M.hold = 1; M.paused = true;
    mov(`<h2>Freiluftspiel am ${LAKE}</h2><ul class="how"><li>${I.snow}<span><b>Es schneit.</b> Mit jeder Minute liegt mehr Schnee. Dann zählen Kraft und Schuss mehr als Technik und Pass, und es gibt mehr Abpraller.</span></li><li>${I.shov}<span><b>Schnee räumen.</b> Einmal pro Drittel darfst du die Fläche freischieben lassen. Mit technisch starken Blöcken früh, mit Kraftpaketen lieber gar nicht.</span></li><li>${I.coin}<span><b>${nf(OUT_PAY[1])} Taler extra</b> gibt es für den Sieg, dazu eine Schneekugel für die Vitrine.</span></li></ul><button class="btn red big" style="width:100%" data-act="mstay">Mützen auf und los</button>`, "s");
  } else if (x.path != null) { M.hold = 1; M.paused = true; pathIntro(x); }
  else if (!S.seen.match) {
    S.seen.match = 1; save(); M.hold = 1; M.paused = true;
    mov(`<h2>Dein erstes Spiel</h2><ul class="how"><li>${I.team}<span><b>Wechsle deine Blöcke.</b> Wer auf dem Eis ist, verliert Kraft und wird schwächer. Auf der Bank erholen sich alle.</span></li><li>${tacIcon("press")}<span><b>Spiele Taktiken aus.</b> Jede wirkt einmal pro Spiel, also warte auf den richtigen Moment.</span></li><li>${I.fast}<span><b>Bestimme das Tempo.</b> Pausiere oder beschleunige jederzeit. Mit „Autowechsel“ übernimmt dein Trainer.</span></li></ul><button class="btn red big" style="width:100%" data-act="mstay">Los geht's</button>`, "s");
  }
  Hall.start({ home: x.home, derby: x.derby, big: x.stage > 1 || kind === "cup" || x.out || kind === "nat" || kind === "star" || x.final }); M.last = performance.now(); M.raf = requestAnimationFrame(loop); if (!M.hold) $("#b0").focus({ preventScroll: true });
}
const chemistryBest = () => Math.max(...S.line.b.map(l => chemistry(l.map(id => player(id))).total));

/* ---------- Eisfläche ---------- */
function setupRink() {
  const cv = $("#cv"); M.cv = cv; M.x = cv.getContext("2d"); M.ro = new ResizeObserver(sizeRink); M.ro.observe($("#ar")); sizeRink();
  M.ag = [0, 1].map(t => [0, 1, 2, 3, 4, 5].map(i => { const s = i === 5 ? [t ? 27.500 : -27.500, 0] : M.m.spot(t, i, 1, t === 0); return { x: s[0], y: s[1], vx: 0, vy: 0, a: t ? Math.PI : 0, tx: s[0], ty: s[1], w: Math.random() * 6, p: null, on: 1 }; })); M.gh = [];
  bindAgents();
}
function sizeRink() {
  if (!M || !(M.box || $("#ar"))) return; M.cam && (M.cam.off = 1); const r = (M.box || $("#ar")).getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); M.W = r.width; M.H = r.height; M.cv.width = r.width * d; M.cv.height = r.height * d; M.dpr = d;
  M.rot = r.height > r.width * .95; M.LW = M.rot ? r.height : r.width; M.LH = M.rot ? r.width : r.height; M.k = Math.min(M.LW / 64, M.LH / 32.500); M.ox = M.LW / 2; M.oy = M.LH / 2; M.bg = M.inf && M.inf.open ? [paintLake(0), paintLake(1)] : [paintRink(0), paintRink(1)]; if (M.m.rule.snow) snowSize();
  M.tc = document.createElement("canvas"); M.tc.width = M.cv.width; M.tc.height = M.cv.height; M.tx = M.tc.getContext("2d"); tf(M.tx, 1); if (M.cam) M.cam.off = 0;
}
// Im Hochformat wird die Eisfläche um 90 Grad gedreht, das Team greift dann nach oben an
function tf(c, turn, sx = 0, sy = 0) { const d = M.dpr; c.setTransform(d, 0, 0, d, sx * d, sy * d); if (M.cam && !M.cam.off && c === M.x) { const [x, y, z] = camAt(); c.translate(M.W / 2, M.H / 2); c.scale(z, z); c.translate(-x, -y); } if (turn && M.rot) { c.translate(0, M.H); c.rotate(-Math.PI / 2); } }
const scr = (x, y) => M.rot ? [PY(y), M.H - PX(x)] : [PX(x), PY(y)];
const PX = x => M.ox + x * M.k, PY = y => M.oy + y * M.k;
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function paintRink(up) {
  const b = document.createElement("canvas"), k = M.k; b.width = M.cv.width; b.height = M.cv.height; const c = b.getContext("2d"); tf(c);
  c.fillStyle = "#0d1f27"; c.fillRect(0, 0, M.W, M.H);
  // Zuschauer in den Farben beider Klubs
  const r = RNG(9), z = Math.max(5, k * 1.250), cs = [M.col[0][0], M.col[0][1], "#28454f", "#3a5a66", "#1b343d", M.col[0][0]], ds = [M.col[1][0], M.col[1][1], "#28454f", "#3a5a66", "#1b343d"];
  for (let y = -z; y < M.H + z; y += z * .92) for (let x = -z; x < M.W + z; x += z) {
    const lx = M.rot ? M.H - y : x, ly = M.rot ? x : y, dx = Math.abs((lx - M.ox) / k), dy = Math.abs((ly - M.oy) / k), q = r(), f = r(); if (dx < 31.200 && dy < 15.200) continue;
    if (f < .1) continue; const j = up && q < .6 ? -z * .28 : 0; const far = lx > M.LW * .72; c.fillStyle = (far ? ds : cs)[Math.floor(q * (far ? 5 : 6))]; c.globalAlpha = clamp(.95 - Math.max(dx - 31, dy - 15) * .03, .35, .95);
    c.beginPath(); c.arc(x + f * 3, y + j + z * .5, z * .5, Math.PI, 0); c.fill(); c.fillStyle = ["#e2b494", "#c98a5e", "#f0cdb2", "#8a5a38"][Math.floor(f * 40) % 4]; c.beginPath(); c.arc(x + f * 3, y + j, z * .27, 0, 7); c.fill();
  }
  c.globalAlpha = 1; tf(c, 1); const R = 8.200 * k;
  c.save(); c.shadowColor = "#000a"; c.shadowBlur = 24; rr(c, PX(-31.200), PY(-15.200), 62.400 * k, 30.400 * k, R + k); c.fillStyle = "#fff"; c.fill(); c.restore();
  rr(c, PX(-30.700), PY(-14.700), 61.400 * k, 29.400 * k, R + k * .5); c.fillStyle = "#f2c14b"; c.fill();
  rr(c, PX(-30.300), PY(-14.300), 60.600 * k, 28.600 * k, R); const g = c.createLinearGradient(0, PY(-14), 0, PY(14)); g.addColorStop(0, "#f8fcfd"); g.addColorStop(1, "#dbe9ee"); c.fillStyle = g; c.fill(); c.save(); c.clip();
  for (const x of [-18, 0, 18]) { const l = c.createRadialGradient(PX(x), PY(-3), 0, PX(x), PY(-3), 12 * k); l.addColorStop(0, "#ffffffd0"); l.addColorStop(1, "#ffffff00"); c.fillStyle = l; c.fillRect(PX(-30), PY(-14), 60 * k, 28 * k); }
  const line = (x, w, f, a = .8) => { c.globalAlpha = a; c.fillStyle = f; c.fillRect(PX(x) - w * k / 2, PY(-14.300), w * k, 28.600 * k); c.globalAlpha = 1; };
  line(0, .55, "#cf2438"); line(-8, .55, "#1f5fa8"); line(8, .55, "#1f5fa8"); line(-26, .2, "#cf2438"); line(26, .2, "#cf2438");
  c.lineWidth = Math.max(1.200, .16 * k); const circ = (x, y, rad, f) => { c.strokeStyle = f; c.globalAlpha = .7; c.beginPath(); c.arc(PX(x), PY(y), rad * k, 0, 7); c.stroke(); c.globalAlpha = 1; };
  circ(0, 0, 4.500, "#1f5fa8"); for (const x of [-20, 20]) for (const y of [-7, 7]) { circ(x, y, 4.300, "#cf2438"); c.fillStyle = "#cf2438"; c.beginPath(); c.arc(PX(x), PY(y), .32 * k, 0, 7); c.fill(); }
  for (const x of [-6, 6]) for (const y of [-7, 7]) { c.fillStyle = "#cf2438"; c.beginPath(); c.arc(PX(x), PY(y), .32 * k, 0, 7); c.fill(); }
  for (const d of [-1, 1]) { c.fillStyle = "#8fc6ea"; c.globalAlpha = .75; c.beginPath(); c.arc(PX(26 * d), PY(0), 2.700 * k, d > 0 ? Math.PI / 2 : -Math.PI / 2, d > 0 ? Math.PI * 1.500 : Math.PI / 2); c.fill(); c.globalAlpha = 1; c.strokeStyle = "#cf2438"; c.stroke(); }
  c.restore();
  const im = new Image(), { dpr, W, H: h } = M; im.onload = () => { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = .28; c.drawImage(im, W / 2 - 3.700 * k, h / 2 - 3.700 * k, 7.400 * k, 7.400 * k); c.globalAlpha = 1; }; im.src = crestURL(M.inf && !M.inf.home && M.kind !== "event" ? M.opp.club : M.me.club);
  return b;
}
function bindAgents(ch) {
  for (const t of [0, 1]) { const s = M.m.s[t], box = s.box.map(b => b.id), B = M.m.block(t).p;
    for (let i = 0; i < 5; i++) { const a = M.ag[t][i], p = B[i];
      if (a.p !== p) { if (a.p && ch) { M.gh.push({ ...a, t, tx: t ? 5 : -5, ty: -16, life: 1.300 }); a.x = (t ? 4 : -4) + i * .7 * (t ? 1 : -1); a.y = -13.500; a.vx = 0; a.vy = 4; } a.p = p; }
      const off = box.includes(p.id); if (off && a.on) { a.on = 0; M.gh.push({ ...a, t, tx: t ? 9 : -9, ty: 16, life: 1.400 }); } else if (!off && !a.on) { a.on = 1; a.x = t ? 9 : -9; a.y = 13.500; } }
    const g = M.ag[t][5]; g.p = M.m.t[t].goalie; g.pull = s.pull; }
}
function aim(e) {
  const P = e.poss, z = e.zone, m = M.m;
  for (const t of [0, 1]) for (let i = 0; i < 5; i++) { const a = M.ag[t][i], s = m.spot(t, i, t === P ? z : z, t === P); a.tx = s[0] + (Math.random() * 3 - 1.500); a.ty = s[1] + (Math.random() * 3 - 1.500); }
  if (m.phase === "play") { const c = M.ag[P][m.car]; c.tx = e.puck[0] - m.dir(P) * .9; c.ty = e.puck[1]; let bd = 99, b = null; for (let i = 0; i < 5; i++) { const o = M.ag[1 - P][i], d = Math.hypot(o.x - c.tx, o.y - c.ty); if (o.on && d < bd) { bd = d; b = o; } } if (b) { b.tx = c.tx + m.dir(P) * 2.200; b.ty = c.ty * .86; } }
}
function fly(x, y, d) { const p = M.pk; p.fx = p.x; p.fy = p.y; p.tx = x; p.ty = y; p.t = 0; p.d = d; p.stick = null; }
const burst = (x, y, n, col, v = 7) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.300, s = v * (.3 + Math.random()); M.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: .5 + Math.random() * .5, c: col, r: .1 + Math.random() * .22 }); } };

/* ---------- Ereignisse abspielen ---------- */
function next() {
  const m = M.m, c0 = m.clock, e = m.step(); if (M.net) duelPost(e); M.ev = e; M.c0 = e.k === "period" ? 0 : c0; M.dur = M.left = e.dur || .6; let txt = animate(e); if (txt === false) return;
  const one = M.inf && M.inf.nat != null;
  if (e.tac && e.tac.t === 1) txt = `${M.opp.club.nick} ${one ? "setzt" : "setzen"} auf „${TACTICS[e.tac.k].n}“.`;
  if (e.pull === 1) txt = `${M.opp.club.nick} ${one ? "nimmt" : "nehmen"} den Torhüter vom Eis!`;
  if (e.sweep != null) { sweepSnow(); txt = e.sweep ? `${M.opp.club.nick} ${one ? "lässt" : "lassen"} den Schnee räumen.` : "Dein Trainer lässt den Schnee räumen."; }
  if (!$("#tick")) return; if (txt) $("#tick").textContent = txt; hud();
}
function animate(e) {
  const m = M.m, nm = p => p && p.name, D = m.dir(e.team || 0);
  if (e.k === "end") { Snd.play("horn"); endMatch(); return false; } // nach dem goldenen Tor
  if (e.changed) { bindAgents(true); Snd.play("skate"); } else bindAgents();
  if (e.k !== "goal" && e.k !== "period" && e.k !== "final" && e.k !== "shootout") aim(e);
  let txt = null;
  if (e.k === "face") { for (const t of [0, 1]) for (let i = 0; i < 5; i++) { const a = M.ag[t][i], s = FORM_ATT[1][i], d = m.dir(t); a.tx = clamp(e.at[0] - d * [2, 1.300, 2, 7, 7][i], -28, 28); a.ty = clamp(e.at[1] + (i === 1 ? 0 : s[1] * .75), -13, 13); } fly(e.at[0], e.at[1], .15); M.face = { by: e.team, x: e.puck[0], y: e.puck[1] }; if (!M.rep) Hall.say("face"); txt = say("face", nm(e.by)); }
  else if (e.k === "pass") { fly(e.puck[0], e.puck[1], .5); Snd.play("pass"); if (Math.random() < .4) txt = say("pass", nm(e.by)); }
  else if (e.k === "carry") { const c = M.ag[e.poss][m.car]; M.pk.stick = c; if (Math.random() < .3) txt = say("carry", nm(e.by)); }
  else if (e.k === "steal" || e.k === "hit") { fly(e.puck[0], e.puck[1], .4); if (e.k === "hit") { Snd.play("hit"); burst(M.pk.x, M.pk.y, 10, "#fff"); M.shake = .25; M.crowd = Math.max(M.crowd, .14); } else Snd.play("pass"); txt = say(e.k, nm(e.by), nm(e.from)); }
  else if (e.k === "wide" || e.k === "block") { fly(e.k === "block" ? e.puck[0] : 29 * D, e.k === "block" ? e.puck[1] : (Math.random() < .5 ? -1 : 1) * (3 + Math.random() * 4), .3); Snd.play("shot"); if (e.k === "wide" && Math.random() < .14) { Snd.play("post"); txt = `Pfosten! ${nm(e.by)} hat Pech.`; M.crowd = .3; } else txt = say(e.k, nm(e.by)); }
  else if (e.k === "save") { fly(26.600 * D, Math.random() * 2 - 1, .26); Snd.play("shot"); { const q = M; setTimeout(() => { if (M === q) { Snd.play("save"); burst(26.500 * D, 0, 7, "#cfe8f0", 5); } }, 240 / M.spd); if (!M.rep) Hall.say(e.big ? "big" : "save", e.team); } M.crowd = Math.max(M.crowd, e.big ? .28 : .16); txt = say(e.big ? "big" : e.reb ? "reb" : "save", nm(e.by), "", nm(e.gk)); }
  else if (e.k === "goal") { fly(27.600 * D, Math.random() * 1.600 - .8, .24); Snd.play("shot"); for (let i = 0; i < 5; i++) { const a = M.ag[e.team][i]; a.tx = 20 * D + Math.cos(i * 1.250) * 1.900; a.ty = 5 + Math.sin(i * 1.250) * 1.900; } M.crowd = .5; if (!M.rep) { if (S.set.rep && M.spd < 4 && !M.net) M.rq = e.g; setTimeout(() => M && !M.rep && showGoal(e), 260 / M.spd); } txt = `Tor für ${e.team ? M.opp.club.nick : M.me.club.nick}! ${nm(e.by)} trifft${e.g.pp ? " in Überzahl" : ""}.`; }
  else if (e.k === "pen") { Snd.play("whistle"); if (!M.rep) Hall.say("pen", e.team); fly(M.pk.x, M.pk.y, .1); bindAgents(); txt = `Zwei Minuten für ${nm(e.by)}: ${e.why}. ${e.team ? "Überzahl für euch!" : "Ihr seid in Unterzahl."}`; }
  else if (e.k === "period") { Snd.play("horn"); Hall.say("pause"); pauseBreak(e.n); return false; }
  else if (e.k === "final") { Snd.play("horn"); endMatch(); return false; }
  else if (e.k === "shootout") { Snd.play("horn"); shootout(); return false; }
  return txt;
}
function showGoal(e) {
  const t = e.team, [a, b] = M.col[t], g = e.g; M.shake = .6; M.cheer = 2.600; burst(27 * M.m.dir(t), 0, 60, a, 16); burst(27 * M.m.dir(t), 0, 30, b, 12); Hall.goal(t); 
  const d = document.createElement("div"); d.className = "goalb"; d.style.cssText = `--ga:${a};--gt:${inkOn(a)};animation-duration:${2.500 / M.spd}s`; const p = t ? foeCard(g.by, M.opp) : player(g.by);
  d.innerHTML = `${M.duel && t ? "" : cardHTML(p, { sm: 1, ...(t ? foeKit(M) : { kit: M.inf.slot }) })}<div><h2>Tor!</h2><p>${esc(g.name)}, ${g.min}. Minute${g.asn.length ? `<br>Vorlage: ${g.asn.map(esc).join(", ")}` : ""}</p></div>`; $("#ar").append(d); fitNames(d); setTimeout(() => d.remove(), 2500 / M.spd);
}
const clockTxt = c => { const l = Math.max(0, M.m.limit() - c); return `${String(Math.floor(l / 60)).padStart(2, "0")}:${String(Math.floor(l % 60)).padStart(2, "0")}`; };
function hud() {
  const m = M.m, s = m.s[0]; $("#s0").textContent = m.score[0]; $("#s1").textContent = m.score[1]; $("#pr").textContent = m.period > 3 ? "Verlängerung" : m.period + ". Drittel";
  const c = [m.count(0), m.count(1)]; $("#ppx").innerHTML = c[0] === c[1] ? "" : `<span class="pp">${c[0]} gegen ${c[1]}</span>`; $("#mom").style.width = clamp(50 + m.mom / 2, 4, 96) + "%";
  for (let i = 0; i < 3; i++) { const e = Math.round(s.en[i]), b = $("#b" + i); b.classList.toggle("on", i === s.blk); b.setAttribute("aria-pressed", i === s.blk); $("#e" + i).textContent = e + " %"; const n = $("#n" + i); n.style.width = e + "%"; n.style.background = e > 60 ? "#2f9e72" : e > 35 ? "#e0a21f" : "#dd3449"; }
  for (const k of S.tac) { const b = $("#t_" + k), act = (s.eff[k] || 0) > 0; b.classList.toggle("act", act); b.classList.toggle("used", !!s.used[k] && !act); b.disabled = !!s.used[k] || !!m.rule.nt; if (act) b.style.setProperty("--w", s.eff[k] / TACTICS[k].dur / (m.co[0].tac || 1) * 100 + "%"); }
  if (m.rule.snow) { $("#snb").style.width = m.ice + "%"; $("#shov").disabled = m.shov[0] === m.period || m.ice < 12; }
  const pl = $("#pull"), can = m.period === 3 && m.score[0] < m.score[1] && m.limit() - m.clock < 240; pl.hidden = !(can || s.pull); pl.textContent = s.pull ? "Torhüter zurück" : "Torhüter raus";
}
function loop(now) {
  if (!M) return; if (!$("#ck")) { M.ro && M.ro.disconnect(); Hall.stop(); M = null; return; } const dt = Math.min(.05, (now - M.last) / 1000); M.last = now;
  if (!M.paused && !duelHeld()) { const q = dt * M.spd; M.t += q; M.left -= q; advance(q); if (M.left <= 0 && !M.hold && (!M.net || duelNext())) { if (M.rq) { const g = M.rq; M.rq = null; if (liveReplay(g)) return; } next(); } if (!M || M.rep) return;
    const f = 1 - clamp(M.left / M.dur, 0, 1); if (!M.hold) $("#ck").textContent = clockTxt(lerp(M.c0 || 0, M.m.clock, f)); M.crowd += (.06 - M.crowd) * dt * .7; if ((M.ct = (M.ct || 0) + dt) > .3) { M.ct = 0; Hall.tick(M); } }
  draw(dt); M.raf = requestAnimationFrame(loop);
}
function steer(a, dt, max) { const dx = a.tx + Math.sin(M.t * 1.700 + a.w) * .8 - a.x, dy = a.ty + Math.cos(M.t * 1.300 + a.w * 2) * .8 - a.y; a.vx += (dx * 9 - a.vx * 4.600) * dt; a.vy += (dy * 9 - a.vy * 4.600) * dt; const v = Math.hypot(a.vx, a.vy); if (v > max) { a.vx *= max / v; a.vy *= max / v; } a.x += a.vx * dt; a.y += a.vy * dt; }
function advance(dt) {
  const p = M.pk, m = M.m;
  for (const t of [0, 1]) M.ag[t].forEach((a, i) => {
    const px = a.x, py = a.y;
    if (i === 5) { const d = m.dir(t); if (a.pull) { a.tx = -5; a.ty = -17; steer(a, dt, 16); return; } a.tx = -d * 26.200 + d * .9; a.ty = clamp(p.y * .24, -1.500, 1.500); a.x += (a.tx - a.x) * dt * 6; a.y += (a.ty - a.y) * dt * 7; a.a = Math.atan2(p.y - a.y, p.x - a.x); return; }
    steer(a, dt, 19 * (.72 + .28 * m.s[t].en[m.s[t].blk] / 100)); a.x = clamp(a.x, -29.300, 29.300); a.y = clamp(a.y, -13.600, 13.600);
    const want = Math.hypot(a.vx, a.vy) > 3 ? Math.atan2(a.vy, a.vx) : Math.atan2(p.y - a.y, p.x - a.x); let da = want - a.a; while (da > Math.PI) da -= 6.283; while (da < -Math.PI) da += 6.283; a.a += da * Math.min(1, dt * 9);
    if (a.on && Math.random() < .5) M.tr.push([px, py, a.x, a.y]);
  });
  M.gh = M.gh.filter(g => { steer(g, dt, 18); g.a = Math.atan2(g.vy, g.vx); return (g.life -= dt) > 0; });
  if (p.t < 1) { p.t = Math.min(1, p.t + dt / p.d); const e = 1 - Math.pow(1 - p.t, 1.600); p.x = lerp(p.fx, p.tx, e); p.y = lerp(p.fy, p.ty, e); if (p.t >= 1) { if (M.face) { const f = M.face; M.face = null; fly(f.x, f.y, .45); } else if (m.phase === "play") p.stick = M.ag[m.poss][m.car]; } }
  else if (p.stick) { const a = p.stick, gx = a.x + Math.cos(a.a) * 1.500 + Math.cos(a.a + 1.570) * .7, gy = a.y + Math.sin(a.a) * 1.500 + Math.sin(a.a + 1.570) * .7; p.x += (gx - p.x) * Math.min(1, dt * 13); p.y += (gy - p.y) * Math.min(1, dt * 13); }
  M.fx = M.fx.filter(f => { f.x += f.vx * dt; f.y += f.vy * dt; f.vx *= .96; f.vy *= .96; return (f.l -= dt) > 0; }); M.shake = Math.max(0, M.shake - dt); M.cheer = Math.max(0, (M.cheer || 0) - dt);
}
function draw(dt) {
  if (!(M.W >= 1 && M.H >= 1)) return;
  const c = M.x, k = M.k; let sx = 0, sy = 0; const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (M.shake > 0 && !still) { sx = (Math.random() - .5) * M.shake * 18; sy = (Math.random() - .5) * M.shake * 18; } tf(c, 0, sx, sy);
  c.drawImage(M.bg[M.cheer > 0 && Math.floor(M.cheer * 7) % 2 ? 1 : 0], 0, 0, M.W, M.H);
  // Kufenspuren bleiben eine Weile im Eis
  const T = M.tx; T.globalCompositeOperation = "destination-out"; if ((M.fade = (M.fade || 0) + dt) > .5) { M.fade = 0; T.fillStyle = "rgba(0,0,0,.06)"; T.fillRect(0, 0, M.LW, M.LH); } T.globalCompositeOperation = "source-over"; T.strokeStyle = "rgba(150,185,198,.36)"; T.lineWidth = Math.max(.6, k * .07); T.beginPath(); for (const q of M.tr) { T.moveTo(PX(q[0]), PY(q[1])); T.lineTo(PX(q[2]), PY(q[3])); } T.stroke(); if (M.sn) snowLay(c, dt); M.tr.length = 0; c.drawImage(M.tc, 0, 0, M.W, M.H); tf(c, 1, sx, sy);
  net(c, -1); net(c, 1); const car = M.pk.stick;
  if (car && car.on) { c.strokeStyle = "#cf2438"; c.lineWidth = Math.max(1.500, k * .16); c.globalAlpha = .8; c.beginPath(); c.arc(PX(car.x), PY(car.y), Math.max(9, k * 1.650), 0, 7); c.stroke(); c.globalAlpha = 1; }
  const L = []; for (const t of [0, 1]) M.ag[t].forEach((a, i) => { if (a.p && a.on) L.push([a, t, i]); }); M.gh.forEach(g => L.push([g, g.t, 0])); L.sort((a, b) => a[0].y - b[0].y); for (const [a, t, i] of L) skater(c, a, t, i === 5);
  c.fillStyle = "#0b161b"; c.beginPath(); c.ellipse(PX(M.pk.x), PY(M.pk.y), Math.max(2.600, k * .34), Math.max(2.100, k * .27), 0, 0, 7); c.fill();
  if (car && car.p && car.on) { tf(c, 0, sx, sy); const [nx, ny] = scr(car.x, car.y); c.font = `700 ${clamp(k * 1.050, 13, 17)}px Familjen,sans-serif`; c.textAlign = "center"; c.lineWidth = 4; c.strokeStyle = "#ffffffe6"; c.fillStyle = "#12262e"; const y = ny + Math.max(9, k * 1.650) + clamp(k, 13, 16), hw = c.measureText(car.p.name).width / 2 + 4, x = clamp(nx, hw, M.W - hw); c.strokeText(car.p.name, x, y); c.fillText(car.p.name, x, y); tf(c, 1, sx, sy); }
  for (const f of M.fx) { c.globalAlpha = clamp(f.l * 2, 0, 1); c.fillStyle = f.c; c.fillRect(PX(f.x), PY(f.y), f.r * k * 1.600, f.r * k * 1.100); } c.globalAlpha = 1;
  if (M.m.rule.fog) fogDrift(c, dt, still);
  if (M.sn) snowFall(c, dt, still);
}
function net(c, d) { const k = M.k, x = PX(26 * d), w = 1.900 * k * d; c.save(); c.fillStyle = "#ffffffb0"; c.strokeStyle = "#9fb4bd"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, PY(-1.700)); c.quadraticCurveTo(x + w * 1.200, PY(-1.700), x + w, PY(0)); c.quadraticCurveTo(x + w * 1.200, PY(1.700), x, PY(1.700)); c.closePath(); c.fill(); c.stroke(); c.clip(); c.globalAlpha = .7; c.beginPath(); for (let i = 1; i < 6; i++) { c.moveTo(x + w * i / 5, PY(-2)); c.lineTo(x + w * i / 5, PY(2)); c.moveTo(x, PY(-1.700 + i * .57)); c.lineTo(x + w * 1.200, PY(-1.700 + i * .57)); } c.stroke(); c.restore(); c.strokeStyle = "#cf2438"; c.lineWidth = Math.max(2, k * .26); c.lineCap = "round"; c.beginPath(); c.moveTo(x, PY(-1.700)); c.lineTo(x, PY(1.700)); c.stroke(); }
function skater(c, a, t, goalie) {
  const s = Math.max(6.600, M.k * 1.040), [A, B] = M.col[t]; c.save(); c.translate(PX(a.x), PY(a.y)); c.fillStyle = "#12262e33"; c.beginPath(); c.ellipse(s * .3, s * .55, s * 1.150, s * .8, 0, 0, 7); c.fill(); c.rotate(a.a);
  if (a.life) c.globalAlpha = clamp(a.life, 0, 1);
  // Schläger, Beine, Schultern, Helm von oben
  c.strokeStyle = "#5b3b20"; c.lineWidth = s * .2; c.lineCap = "round"; c.beginPath(); c.moveTo(s * .2, s * .7); c.lineTo(s * 1.500, s * .85); c.stroke(); c.strokeStyle = "#12262e"; c.lineWidth = s * .28; c.beginPath(); c.moveTo(s * 1.450, s * .88); c.lineTo(s * 1.850, s * .55); c.stroke();
  if (goalie) { c.fillStyle = "#f7fafb"; c.strokeStyle = B; c.lineWidth = s * .12; for (const q of [-1, 1]) { c.beginPath(); c.rect(s * .3, q > 0 ? s * .1 : -s * .9, s * .5, s * .8); c.fill(); c.stroke(); } }
  else { const st = Math.sin(M.t * 9 + a.w) * s * .35; c.fillStyle = "#12262e"; for (const q of [-1, 1]) { c.beginPath(); c.ellipse(st * q - s * .1, q * s * .42, s * .5, s * .2, 0, 0, 7); c.fill(); } }
  c.fillStyle = A; c.strokeStyle = B; c.lineWidth = s * .2; c.beginPath(); c.ellipse(0, 0, s * .66, s * (goalie ? 1.200 : 1.080), 0, 0, 7); c.fill(); c.stroke();
  c.fillStyle = "#12262e"; for (const q of [-1, 1]) { c.beginPath(); c.arc(s * .62, q * s * .72, s * .24, 0, 7); c.fill(); }
  c.fillStyle = shade(A, lum(A) > .5 ? -.25 : .22); c.strokeStyle = "#12262e88"; c.lineWidth = s * .08; c.beginPath(); c.ellipse(s * .08, 0, s * .52, s * .44, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = "#ffffff8c"; c.beginPath(); c.ellipse(s * .4, 0, s * .12, s * .28, 0, 0, 7); c.fill(); if (M.inf && M.inf.open) bobble(c, s, A, B, a.w || 0); c.restore();
  if (M.k > 9 && !goalie && a.p && !(M.inf && M.inf.open)) { c.fillStyle = inkOn(A); c.font = `italic 900 ${s * .95}px Sofia,sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.save(); c.translate(PX(a.x), PY(a.y)); if (M.rot) c.rotate(Math.PI / 2); c.fillText(a.p.nr, 0, 0); c.restore(); c.textBaseline = "alphabetic"; }
}

/* ---------- Bedienung im Spiel ---------- */
const MACT = {
  mblk: d => { if (!M || M.hold) return; if (M.m.change(0, +d.i)) { duelAct("b", +d.i); M.m.changed = null; bindAgents(true); Snd.play("skate"); $("#tick").textContent = `Wechsel! Block ${+d.i + 1} kommt aufs Eis.`; aim({ poss: M.m.poss, zone: M.m.zone, puck: M.m.puck }); if (M.pk.stick) M.pk.stick = M.ag[M.m.poss][M.m.car]; hud(); } },
  mtac: d => { if (!M || M.hold) return; if (M.m.tactic(0, d.k)) { duelAct("t", d.k); M.tacN = (M.tacN || 0) + 1; Snd.play("whistle"); $("#tick").textContent = `${TACTICS[d.k].n}: ${TACTICS[d.k].d}`; hud(); } else $("#tick").textContent = "Der Überzahltrick geht nur, wenn ihr einen Mann mehr auf dem Eis habt."; },
  mpause: () => { if (!M || M.hold) return; if (M.net) return duelPause(M.paused ? 0 : 1, 1); M.paused = !M.paused; $("#mpause").innerHTML = M.paused ? I.play : I.pause; $("#mpause").setAttribute("aria-label", M.paused ? "Weiter" : "Pause"); },
  mspd: () => { if (M.net) return; if (M.rep) M.spd = S.set.spd || 1; M.spd = M.spd === 1 ? 2 : M.spd === 2 ? 4 : 1; S.set.spd = M.spd; $("#mspd").textContent = M.spd + "×"; save(); },
  mauto: () => { S.set.auto = !S.set.auto; M.m.auto[0] = S.set.auto; duelAct("u", S.set.auto ? 1 : 0); $("#mauto").classList.toggle("on", S.set.auto); $("#mauto").setAttribute("aria-pressed", S.set.auto); $("#tick").textContent = S.set.auto ? "Dein Trainer wechselt jetzt selbst." : "Du wechselst die Blöcke wieder selbst."; save(); },
  mshov: () => { if (!M || M.hold || M.rep) return; if (M.m.shovel(0)) { duelAct("s", 1); M.m.swept = null; sweepSnow(); $("#tick").textContent = "Freie Bahn! Die Scheibe läuft wieder."; hud(); } },
  mpull: () => { if (!M || M.rep) return; M.m.pull(0, !M.m.s[0].pull); duelAct("p", M.m.s[0].pull ? 1 : 0); bindAgents(); $("#tick").textContent = M.m.s[0].pull ? "Volles Risiko! Ein sechster Feldspieler kommt." : "Der Torhüter ist zurück."; hud(); },
  mquit: () => { if (M.rep) return endLive(); if (M.hold) return; if (M.net) { duelPause(2, 1); M.hold = 1; return mov(`<h2>Duell verlassen?</h2><p style="margin:10px 0 20px">${esc(M.opp.club.nick)} warten so lange. Gehst du, zählt dieses Duell nicht.</p><div class="row wrap"><button class="btn red" data-act="mstay">Weiterspielen</button><button class="btn gh" data-act="mleave">Verlassen</button></div>`); } M.paused = true; M.hold = 1; mov(`<h2>Spiel verlassen?</h2><p style="margin:10px 0 20px">Dieses Spiel zählt dann nicht. Du kannst es später von vorn beginnen.</p><div class="row wrap"><button class="btn red" data-act="mstay">Weiterspielen</button><button class="btn gh" data-act="mleave">Verlassen</button></div>`); },
  mstay: () => { $(".mov").remove(); M.hold = 0; if (M.net) return duelPause(0, 1); M.paused = false; $("#mpause").innerHTML = I.pause; }, mleave: () => { const k = M && M.kind; netClose(); duelSleep(); stopMatch(); closeOv(); render(1); if (k === "tut") tutLeft(); else if (k === "duel" && S.tut) tutResume(); },
  mgo: () => M.net ? duelReady() : mgoNow(),
  dcpu: () => duelAlone(), psz: d => psShot(+d.i), rskip: () => endLive(), hl: d => showHighlights(+d.i || 0), hlx: () => { stopHL(); const b = $('.mov [data-act="hl"]'); if (b) b.focus({ preventScroll: true }); }, paper: () => { if (H && H.news) paperOver(H.news); },
  mdone: () => { if (lastKind === "tut") return tutDone(); if (Net) netClose(); if (lastKind === "duel" && S.tut) setTimeout(() => !TUT.on && !M && tutResume(), 60); const pd = lastKind === "path" && H ? H.pathOut : null; stopHL(); H = null; Snd.song(null); closeOv(); tab = lastKind === "liga" ? "home" : lastKind === "path" ? "path" : "liga"; V.liga = { cup: "cup", event: "ev", duel: "fr", nat: "nat", star: "star" }[lastKind] || V.liga; if (lastKind === "path") { V.pt = "map"; if (pathAfter(pd)) return; } if (spQueue.length) showSpecial(); else render(); },
};
function mgoNow() { $(".mov").remove(); M.hold = 0; M.paused = false; M.left = .5; M.dur = .5; Snd.play("whistle"); hud(); $("#b" + M.m.s[0].blk).focus({ preventScroll: true }); }
function matchKey(ev) { if (["1", "2", "3"].includes(ev.key)) MACT.mblk({ i: ev.key - 1 }); else if (ev.key.toLowerCase() === "p") MACT.mpause(); else if ("qwer".includes(ev.key.toLowerCase()) && ev.key.length === 1) { const k = S.tac["qwer".indexOf(ev.key.toLowerCase())]; if (k) MACT.mtac({ k }); } }
function mov(h, cls = "") { const d = document.createElement("div"); d.className = "mov"; d.innerHTML = `<div class="dlg ${cls}">${h}</div>`; $(".mt").append(d); fitNames(d); const b = $(".btn", d); if (b) b.focus({ preventScroll: true }); }
function stopMatch() { if (!M) return; cancelAnimationFrame(M.raf); if (_live) { const L = _live; _live = null; M = L; } M.ro && M.ro.disconnect(); Hall.stop(); M = null; }
function stats(m) { const [a, b] = [0, 1].map(t => lum(M.col[t][0]) > .8 ? M.col[t][1] : M.col[t][0]), R = [["Schüsse", ...m.shots], ["Paraden", ...m.saves], ["Checks", ...m.hits], ["Strafminuten", ...m.pim]]; return `<ul class="sta">${R.map(([n, x, y]) => `<li><b>${x}</b><div>${n}<div><i style="flex:${x + .5};background:${a}"></i><i style="flex:${y + .5};background:${b}"></i></div></div><b>${y}</b></li>`).join("")}</ul>`; }
const finRow = m => `<div class="fin"><img src="${crestURL(M.me.club)}" alt="${esc(M.me.club.nick)}"><span>${m.score[0]}:${m.score[1]}</span><img src="${crestURL(M.opp.club)}" alt="${esc(M.opp.club.nick)}"></div>`;
function pauseBreak(n) {
  const m = M.m; M.hold = 1; if (M.sn) snowClear(); hud(); $("#ck").textContent = "Pause"; const d = m.score[0] - m.score[1], tired = m.s[0].en.indexOf(Math.min(...m.s[0].en));
  mov(`<h2 style="text-align:center;margin-bottom:14px">${n === 3 ? "Unentschieden, es gibt Verlängerung" : n === 1 ? "Erste Pause" : "Zweite Pause"}</h2>${finRow(m)}${stats(m)}<p style="margin-bottom:18px">${n === 3 ? "Fünf Minuten, das nächste Tor entscheidet." : d > 0 ? "Ihr führt. Achte auf frische Beine, dann bringt ihr das nach Hause." : d < 0 ? "Noch ist genug Zeit. Hoch pressen oder Dauerfeuer kann das Spiel drehen." : "Alles offen. Wer jetzt klüger wechselt, gewinnt."}${m.rule.snow && n < 3 ? " Der Schnee ist geräumt." : ""} Block ${tired + 1} ist am müdesten.</p><button class="btn red big" style="width:100%" data-act="mgo">${n === 3 ? "In die Verlängerung" : `${n + 1}. Drittel starten`}</button>`);
  if (M.net) duelBreak();
}

/* ---------- Penaltyschießen: Ecke wählen, Torhüter lesen ---------- */
const ZN = [[9, 13, 25.900, 33, "Links oben"], [65.200, 13, 25.900, 33, "Rechts oben"], [9, 52, 25.900, 33, "Links unten"], [65.200, 52, 25.900, 33, "Rechts unten"], [37.100, 66, 25.900, 24, "Durch die Schoner"]];
function goalieSVG(a, b) { return `<ellipse cx="0" cy="122" rx="86" ry="10" fill="#12262e33"/><path d="M-46-46Q0-70 46-46L56 40H-56Z" fill="${a}"/><path d="M0-58Q24-58 46-46L56 40H0Z" fill="${shade(a, -.25)}"/><path d="M-50-4H50L52 12H-52Z" fill="${b}"/><path d="M-54 34H-6L-14 122H-66Z" fill="#f7fafb" stroke="${shade(a, -.3)}" stroke-width="4"/><path d="M54 34H6L14 122H66Z" fill="#dfe9ed" stroke="${shade(a, -.3)}" stroke-width="4"/><path d="M-58 62H-10M-61 90H-12M58 62H10M61 90H12" stroke="${a}" stroke-width="7"/><path d="M-46-40-84-4-70 18-42-8Z" fill="${a}"/><path d="M46-40 84-4 70 18 42-8Z" fill="${shade(a, -.25)}"/><path d="M-104-22q8-24 32-14l14 24q-4 26-26 24-26-4-20-34Z" fill="#f7fafb" stroke="${INK}" stroke-width="4"/><path d="M66-18h30v46H66Z" fill="#dfe9ed" stroke="${INK}" stroke-width="4"/><path d="M78 26 40 118H-8" stroke="#c79a5b" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="M-26-84Q-28-122 0-122T26-84L16-58Q0-48-16-58Z" fill="${b}" stroke="${INK}" stroke-width="4"/><path d="M-16-92Q0-102 16-92L13-70Q0-62-13-70Z" fill="${INK}"/><path d="M-14-86H14M-13-78H13M-5-96V-66M5-96V-66" stroke="#fff" stroke-width="2.500"/>`; }
function shootout() {
  const m = M.m, top = t => m.t[t].blocks.flatMap(b => b.p.slice(0, 3)).sort((x, y) => y.a[1] + y.a[3] - x.a[1] - x.a[3]); M.hold = 1; hud(); $("#ck").textContent = "Ende";
  const sd = M.net && M.net.role ? 1 : 0; M.ps = { r: 0, i: 0, side: sd, first: sd, L: [top(0), top(1)], res: [[], []], busy: 0 };
  mov(`<h2>Penaltyschießen</h2><p style="margin:10px 0 20px">${M.net ? "Drei Schützen je Team. Bei jedem Schuss wählt ihr beide gleichzeitig: Einer sucht sich die Ecke aus, der andere macht eine zu. Ihr habt jeweils zwölf Sekunden." : "Drei Schützen je Team. Schießt ihr, wähle die Ecke und achte darauf, wohin der Torhüter sich neigt. Schießt der Gegner, bestimmst du, welche Ecke dein Torhüter zumacht."}</p><button class="btn red big" data-act="psgo">Los</button>`, "s");
  if (M.net) { if (M.net.gone) return duelCut(M.net, M.net.gone); const q = M; setTimeout(() => { if (M === q && $(".mov [data-act=psgo]")) MACT.psgo(); }, 15000); }
}
MACT.psgo = () => { $(".mov").remove(); psDraw(); };
// Fankurve, Bande und Eis hinter dem Tor
function psScene() {
  const r = RNG(5), [a, b] = M.col[0], [x, y] = M.col[1], F = ["#e2b494", "#c98a5e", "#f0cdb2", "#8a5a38"]; let f = "";
  for (let q = 0; q < 9; q++) for (let i = -1; i < 31; i++) {
    if (r() < .08) continue;
    const X = i * 40 + (q % 2) * 20 + r() * 8, Y = 34 + q * 38, c = r.pick(i < 17 ? [a, b, "#28454f", "#3a5a66", a] : [x, y, "#28454f", "#3a5a66", x]);
    f += `<path d="M${X.toFixed(0)} ${Y + 34}q0-24 17-24t17 24Z" fill="${c}"/><circle cx="${(X + 17).toFixed(0)}" cy="${Y + 3}" r="9" fill="${r.pick(F)}"/>`;
  }
  return `<svg class="bk" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="pi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0e7"/><stop offset="1" stop-color="#f7fbfc"/></linearGradient><linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1f27"/><stop offset="1" stop-color="#0d1f27" stop-opacity=".45"/></linearGradient></defs>
    <path d="M0 0H1200V800H0Z" fill="#0d1f27"/>${f}<path d="M0 0H1200V380H0Z" fill="url(#pd)"/><path d="M0 372H1200V452H0Z" fill="#fbfdfd"/><path d="M0 372H1200v9H0Z" fill="${a}"/><path d="M0 440H1200v13H0Z" fill="#f2c14b"/>
    <path d="M0 453H1200V800H0Z" fill="url(#pi)"/><path d="M270 572a330 104 0 0 0 660 0Z" fill="#8fc6ea" opacity=".7"/><path d="M270 572a330 104 0 0 0 660 0" fill="none" stroke="#cf2438" stroke-width="7"/><path d="M0 566H1200v10H0Z" fill="#cf2438" opacity=".85"/><g stroke="#fff" stroke-width="3" fill="none"><path d="M80 640q180 40 330 6M760 700q190-50 380 10M200 740q240-30 420 20"/></g></svg>`;
}
// Dasselbe am See: Abendhimmel, Berge, Tannen, Mützen hinter der Holzbande und Schnee auf dem Eis
function psLake() {
  const r = RNG(9), Q = lakeOf(), [a, b] = M.col[0], [x, y] = M.col[1], F = ["#e2b494", "#c98a5e", "#f0cdb2", "#8a5a38"], f1 = v => v.toFixed(0); let st = "", tr = "", cr = "", li = "", sn = "";
  for (let i = 0; i < 60; i++) st += `<circle cx="${f1(r() * 1200)}" cy="${f1(r() * 190)}" r="${(.8 + r() * 1.4).toFixed(1)}"/>`;
  for (let i = 0; i < 34; i++) { const X = i * 37 + r() * 20 - 20, h = 70 + r() * 80, Y = 292; tr += `<path d="M${f1(X)} ${Y - h}l${f1(h * .24)} ${f1(h * .4)}h-7l${f1(h * .2)} ${f1(h * .6)}H${f1(X - h * .44)}l${f1(h * .2)} ${f1(-h * .6)}h-7Z"/><path d="M${f1(X)} ${Y - h}l${f1(h * .1)} ${f1(h * .17)}-${f1(h * .1)}-4-${f1(h * .1)} 4Z" fill="#e8f4f8"/>`; }
  for (let q = 0; q < 3; q++) for (let i = -1; i < 27; i++) { if (r() < .06) continue; const X = i * 46 + (q % 2) * 23 + r() * 8, Y = 292 + q * 30, c = r.pick(i < 13 ? [a, b, "#2c4a56", "#8a5230", a] : [x, y, "#2c4a56", "#8a5230", x]), h = r.pick(i < 13 ? [a, b, "#f2c14b", "#fff"] : [x, y, "#f2c14b", "#fff"]); cr += `<path d="M${f1(X)} ${Y + 44}q0-28 20-28t20 28Z" fill="${c}"/><circle cx="${f1(X + 20)}" cy="${Y + 6}" r="11" fill="${r.pick(F)}"/><path d="M${f1(X + 8)} ${Y + 4}q0-15 12-15t12 15Z" fill="${h}"/><circle cx="${f1(X + 20)}" cy="${Y - 12}" r="4.500" fill="#fff"/>`; }
  for (let i = 0; i <= 30; i++) { const X = i * 40, Y = 232 + Math.pow(((i % 10) - 5) / 5, 2) * -26 + 26; li += `<circle cx="${X}" cy="${f1(Y + 7)}" r="12" fill="#ffd36a" opacity=".22"/><circle cx="${X}" cy="${f1(Y + 7)}" r="5" fill="${["#ffd36a", "#ff8a5c", "#fff1c4"][i % 3]}"/>`; }
  for (let i = 0; i < 26; i++) sn += `<ellipse cx="${f1(r() * 1200)}" cy="${f1(480 + r() * 300)}" rx="${f1(40 + r() * 110)}" ry="${f1(5 + r() * 12)}"/>`;
  return `<svg class="bk" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ps1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Q.y[0]}"/><stop offset=".6" stop-color="${Q.y[1]}"/><stop offset="1" stop-color="${Q.y[2]}"/></linearGradient><linearGradient id="ps2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Q.i[1]}"/><stop offset="1" stop-color="${Q.i[2]}"/></linearGradient><linearGradient id="ps3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#35d6a4" stop-opacity="0"/><stop offset=".4" stop-color="#35d6a4" stop-opacity=".5"/><stop offset=".8" stop-color="#a06cf0" stop-opacity=".45"/><stop offset="1" stop-color="#a06cf0" stop-opacity="0"/></linearGradient></defs>
    <path d="M0 0H1200V400H0Z" fill="url(#ps1)"/><path d="M-20 130q260-120 560-30t680-50v90q-330 110-660 30t-580 60Z" fill="url(#ps3)"/><g fill="#fff" opacity=".8">${st}</g>
    <path d="M0 300V210l150-90 120 80 140-110 170 120 130-70 160 90 150-110 180 100v80Z" fill="${Q.m}"/><g fill="#e8f0fa" opacity=".85"><path d="m150 120-40 24 22 2 14-8 18 12 24-2ZM410 90l-44 34 24-2 18-10 22 14 28-2ZM1020 120l-40 30 22 0 16-10 22 12 26-2Z"/></g>
    <g fill="${Q.w}">${tr}</g><path d="M0 286H1200V400H0Z" fill="#dcecf3"/>${cr}<path d="M0 232q200 52 400 0t400 0 400 0" fill="none" stroke="#12262e" stroke-width="2.500"/>${li}
    <path d="M0 376H1200V452H0Z" fill="#8a5a34"/><path d="M0 398H1200M0 424H1200" stroke="#6b4425" stroke-width="3"/><g stroke="#5c3a20" stroke-width="3">${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 100} 376V452"/>`).join("")}</g><path d="M0 364${Array.from({ length: 20 }, (_, i) => `Q${i * 60 + 30} ${368 + ((i * 7) % 5) * 7} ${i * 60 + 60} ${376 + ((i * 3) % 4) * 3}`).join("")}V364Z" fill="#fff"/>
    <path d="M0 452H1200V800H0Z" fill="url(#ps2)"/><g fill="#fff" opacity=".62">${sn}</g><path d="M270 572a330 104 0 0 0 660 0Z" fill="#6fb2d6" opacity=".55"/><path d="M270 572a330 104 0 0 0 660 0" fill="none" stroke="#cf2438" stroke-width="7" opacity=".9"/><path d="M0 566H1200v10H0Z" fill="#cf2438" opacity=".8"/><path d="M60 640l120 34 60-20M860 720l110-40 90 30M300 760l90-22" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></svg><i class="snf"></i>`;
}
function psDraw() {
  const P = M.ps, m = M.m, me = P.side === 0, p = P.L[P.side][P.r % 9], gt = 1 - P.side, g = m.t[gt].goalie, [a, b] = M.col[gt]; P.lean = Math.random() < .75 ? (Math.random() < .5 ? -1 : 1) : 0; P.fav = P.lean === 0 ? 4 : Math.random() < .5 ? 0 : 2; P.p = p; P.g = g;
  // Der Gegner verrät mit der Schlägerhaltung seine Lieblingsseite
  P.tend = Math.random() < .5 ? -1 : 1; if (M.net) { P.lean = P.tend = 0; P.my = null; } const dots = t => Array.from({ length: Math.max(3, P.r + 1) }, (_, i) => `<i class="${P.res[t][i] == null ? "" : P.res[t][i] ? "y" : "n"}"></i>`).join("");
  let e = $(".pso"); if (!e) { e = document.createElement("div"); e.className = "pso"; $("#ar").parentNode.append(e); e.style.inset = "0"; }
  e.innerHTML = `${P.bk || (P.bk = M.inf && M.inf.open ? psLake() : psScene())}<div><div class="rounds"><span>${esc(M.me.club.nick)} ${dots(0)}</span><span>${dots(1)} ${esc(M.opp.club.nick)}</span></div><h2 style="margin-top:12px;font-size:36px">${me ? esc(p.name) + " läuft an" : esc(p.name) + " schießt, " + esc(g.name) + " hält"}</h2></div>
  <div class="net"><svg viewBox="50 0 580 400" aria-hidden="true"><path d="M74 356V34Q74 22 86 22H594Q606 22 606 34V356" fill="#ffffff1f" stroke="#cf2438" stroke-width="16"/><g stroke="#fff" stroke-opacity=".5" stroke-width="2">${Array.from({ length: 17 }, (_, i) => `<path d="M${98 + i * 30} 30V350"/>`).join("")}${Array.from({ length: 11 }, (_, i) => `<path d="M82 ${50 + i * 29}H598"/>`).join("")}</g><g id="gk" style="transform:translate(${340 + (me ? P.lean * 34 : 0)}px,${226}px) rotate(${me ? P.lean * 5 : 0}deg)"><g transform="scale(1.080)">${goalieSVG(a, b)}</g></g><g id="pk" style="transform:translate(${me ? 340 : 340 - P.tend * 70}px,392px)"><ellipse rx="24" ry="11" fill="#0b161b" stroke="#fff" stroke-width="2"/><ellipse cy="-5" rx="24" ry="11" fill="#2a3b43"/></g></svg>${ZN.map((z, i) => `<button class="z" data-act="psz" data-i="${i}" style="left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%" aria-label="${z[4]}"></button>`).join("")}</div>
  <p class="ft" id="pft">${M.net ? me ? "Wohin soll der Schuss? Der andere sucht sich gerade eine Ecke zum Zumachen aus." : "Welche Ecke macht dein Torhüter zu?" : me ? "Wohin soll der Schuss?" : `Die Scheibe liegt ${P.tend > 0 ? "links" : "rechts"}, das deutet auf einen Schuss nach ${P.tend > 0 ? "rechts" : "links"} hin. Welche Ecke machst du zu?`}${M.net ? '<i class="ndtm"></i>' : ""}</p>`;
  if (M.net) { duelClock(); duelShot(); }
}
// Trifft der Schuss? Es zählen die Ecke, das Können und ein bisschen Glück
function psRoll(aim, cov, p, g) {
  const R = Math.random, sk = ((p.a[1] + p.a[3]) / 2 - (g.a[0] + g.a[3]) / 2) * .006, side = x => x === 4 ? 0 : x % 2 ? 1 : -1, miss = R() < (aim < 2 ? .13 : .04), q = aim === cov ? .1 : side(aim) === side(cov) ? .46 + sk : .84 + sk;
  return { aim, cov, miss, goal: !miss && R() < clamp(q, .06, .93) };
}
function psShot(z) {
  const P = M.ps; if (P.busy) return; if (M.net) return duelPick(z); P.busy = 1; const me = P.side === 0, R = Math.random; let aimZ, cov;
  if (me) { aimZ = z; cov = P.lean === 0 ? (R() < .55 ? 4 : Math.floor(R() * 4)) : R() < .68 ? (P.lean < 0 ? [0, 2] : [1, 3])[Math.floor(R() * 2)] : Math.floor(R() * 5); }
  else { cov = z; const s = P.tend > 0 ? [1, 3] : [0, 2], o = P.tend > 0 ? [0, 2] : [1, 3]; aimZ = R() < .62 ? s[Math.floor(R() * 2)] : R() < .7 ? o[Math.floor(R() * 2)] : 4; }
  psPlay(psRoll(aimZ, cov, P.p, P.g));
}
function psPlay({ aim: aimZ, cov, goal, miss }) {
  $$(".pso .z").forEach(b => b.remove()); const P = M.ps, me = P.side === 0, p = P.p, g = P.g, R = Math.random, side = x => x === 4 ? 0 : x % 2 ? 1 : -1, T = [[180, 100], [500, 100], [180, 290], [500, 290], [340, 318]], t = T[aimZ], c = T[cov];
  Snd.play("shot"); const gk = $("#gk"), pk = $("#pk"); gk.style.transform = `translate(${lerp(340, c[0], .72)}px,${cov === 4 ? 246 : cov < 2 ? 200 : 246}px) rotate(${side(cov) * (cov < 2 ? 14 : 26)}deg)`; pk.style.transform = miss ? `translate(${t[0] + side(aimZ) * 130}px,${t[1] - 60}px) scale(.55)` : `translate(${t[0]}px,${t[1]}px) scale(.6)`;
  setTimeout(() => { if (!M || !M.ps) return; P.res[P.side].push(goal ? 1 : 0); if (goal) Hall.goal(me ? 0 : 1, 1); else { Snd.play(miss ? "post" : "save"); Hall.say("big", me ? 0 : 1); } if (!goal && !miss) pk.style.transform = `translate(${t[0] + (R() * 160 - 80)}px,410px) scale(.8)`; $("#pft").textContent = goal ? (me ? `Drin! ${p.name} verlädt den Torhüter.` : `${p.name} trifft.`) : miss ? `${p.name} verzieht!` : me ? `Gehalten von ${g.name}.` : `${g.name} hält!`;
    setTimeout(() => { if (!M || !M.ps) return; const s = P.res.map(r => r.reduce((x, y) => x + y, 0)), n = P.res.map(r => r.length), rest = n.map(x => Math.max(0, 3 - x)); let w = -1; if (n[0] <= 3 && n[1] <= 3) { if (s[0] > s[1] + rest[1]) w = 0; else if (s[1] > s[0] + rest[0]) w = 1; } else if (n[0] === n[1] && s[0] !== s[1]) w = s[0] > s[1] ? 0 : 1;
      if (w >= 0) { M.m.winSO(w, s); M.ps = null; $(".pso").remove(); hud(); return endMatch(); } if (P.side !== P.first) P.r++; P.i++; P.side = 1 - P.side; P.busy = 0; psDraw(); }, 1500); }, 430);
}

/* ---------- Schluss ---------- */
let lastKind = "liga";
function resultOf(m) { return { me: m.score[0], op: m.score[1], ot: m.ot, so: m.so, goals: m.goals, saves: m.saves[0], gk: m.t[0].goalie.id, tac: m.s[0].tacN, sc: m.soScore }; }
// Drei beste Spieler des Abends
function threeStars(m) {
  return starList(m).slice(0, 3);
}
function settle(m, kind = "liga") {
  const res = resultOf(m), win = res.me > res.op, liga = kind === "liga", line = kind === "event" ? S.ev.line : kind === "nat" ? natLine(S.nat.me, 1) : kind === "path" ? pathLine(M.inf.path) : S.line, g0 = liga ? nextGame() : null, foe = liga ? g0.opp : kind === "cup" ? cupFoe() : kind === "nat" ? NAT + natFoe() : kind === "path" || kind === "star" ? M.inf.foe : evTeamIdx(S.ev.i), info = M.inf, rw = liga ? matchReward(res, g0.h === USER, info.derby) : null;
  if (win) { bump("win"); if (!res.op) bump("shutout"); if ((M && M.chem || chemistryBest()) >= 80) bump("chem80"); } if (res.op <= 2) bump("ga2"); bump("save", res.saves); if (res.tac) bump("tactic", res.tac);
  for (const g of res.goals) if (g.team === 0) { bump("goal"); if (g.role === "sniper") bump("g_sniper"); if (g.role === "power") bump("g_power"); if (g.pos === "V") bump("g_def"); if (g.blk === 2) bump("g_b3"); if (g.pp) bump("g_pp"); g.asr.forEach(r => r === "maker" && bump("a_maker")); }
  if (rw) { S.coins += rw.sum = rw.home + rw.base + rw.goals + rw.so + rw.po + rw.der + rw.sp + rw.fr; S.chips += rw.chips; }
  const loot = matchLoot(res, { k: kind === "event" ? .5 : kind === "path" ? .6 : 1, noChest: !liga, line }); addStats(res, line); const sp = matchSpecials(res, foe), out = { res, rw, win, loot, kind }, mvp = () => starList(m).find(x => x.t === 0).id;
  const club = clubSettle(m, res, kind, foe, info), news = makeNews(m, res, kind, info, { r: kind === "nat" ? S.nat.r : kind === "star" ? S.ps.r : kind === "path" ? info.reg : kind === "cup" ? Math.min(3, S.cup.r) : 0 }), day = S.season.day; out.club = club;
  if (liga) { const fin = S.season.phase === "po" && S.season.po.round === 1; finishGame(res); if (fin && S.season.po.champ === USER) { news.t = 1; sp.push(giveSpecial(mvp(), "final", res, foe)); }
    if (g0.kind === "reg") { news.z = (S.season.res[day] || []).slice(1, 4).map(x => x.slice(0, 5)); if (S.season.phase === "reg") news.w = nextGame().opp; else if (clubRegEnd()) club.sp = 1; } }
  else if (kind === "cup") { out.cup = finishCup(res); if (out.cup.title) news.t = 2; if (out.cup.title) sp.push(giveSpecial(mvp(), "pokal", res, foe)); }
  else if (kind === "nat") { out.nat = finishNat(res); if (out.nat.title) news.t = 3; }
  else if (kind === "star") { out.star = finishStar(res); if (out.star.title) { news.t = 5; sp.push(giveSpecial(mvp(), "stern", res, foe)); } }
  else if (kind === "path") { out.path = finishPath(info.path, m); if (M) M.pathOut = out.path; if (out.path.boss) { news.t = 4; const h = starList(m).find(x => x.t === 0 && S.own[x.id]); if (h) sp.push(giveSpecial(h.id, "nord", res, foe)); } }
  else { out.ev = finishEvent(res, m); if (out.ev.sp) sp.push(out.ev.sp); }
  S.news.unshift(news); S.news.length = Math.min(S.news.length, NEWS_MAX); out.news = news; out.pass = matchPass(kind, res, info, out); out.market = marketTick(); spQueue = sp.filter(x => x && x.isNew); out.again = sp.filter(x => x && !x.isNew); out.fresh = achFresh(); out.deko = decoFresh(); out.kb = kbCheck(); save(); return out;
}
function endMatch(quick) {
  if (M.kind === "tut") return tutEnd();
  const m = M.m, win = m.score[0] > m.score[1], O = M.opp; M.hold = 1; const st = threeStars(m), duel = M.duel, reg = M.kind === "liga" && S.season.phase === "reg", X = M.inf, pack = duel ? null : settle(m, M.kind), head = win ? pack && pack.path ? pack.path.boss ? "Der Splitter gehört euch!" : pack.path.first ? "Station geschafft!" : "Sieg!" : pack && pack.star ? pack.star.title ? "Polarstern-Sieger!" : pack.star.r > 2 ? "Ab ins Finale!" : "Sieg unter Sternen!" : pack && pack.nat ? pack.nat.title ? "Weltfrost-Sieger!" : pack.nat.r > 2 ? "Ab ins Finale!" : "Sieg für die Fahne!" : pack && pack.cup ? pack.cup.title ? "Pokalsieger!" : "Eine Runde weiter!" : X.out ? "Sieg am See!" : X.derby ? "Derbysieg!" : reg && !m.ot ? "Drei Punkte!" : "Sieg!" : m.ot ? "Knapp verloren" : "Verloren"; if (win) Snd.play("rare");
  const card = s => { const q = s.t && duel ? { ...base(s.id), sharp: 0, eff: 0 } : s.t ? foeCard(s.id, O) : player(s.id), u = m.t[s.t], f = [...u.blocks.flatMap(b => b.p), u.goalie].find(x => x.id === s.id); if (s.t && duel) { q.ovr = q.eff = f.ovr; } return `<div>${cardHTML(q, s.t ? { sm: 1, foe: 1, ...(X.nat != null || O.idx >= PTH ? foeKit(M) : {}) } : { sm: 1, kit: X.slot })}<p>${s.sv != null ? s.sv + " Paraden" : [s.g && s.g + (s.g > 1 ? " Tore" : " Tor"), s.a && s.a + (s.a > 1 ? " Vorlagen" : " Vorlage")].filter(Boolean).join(", ")}</p></div>`; };
  lastKind = M.kind; const bk = M.net ? duelBook(m, O.club) : null; if (bk) { clearTimeout(M.net.bt); $$(".mov").forEach(e => e.remove()); duelSleep(); }
  mov(`<h2 style="text-align:center;font-size:52px;margin-bottom:12px">${head}</h2>${finRow(m)}<p class="mut" style="text-align:center;margin-top:6px">${m.so ? "nach Penaltyschießen" : m.ot ? "nach Verlängerung" : m.perScore.map(x => x.join(":")).join(", ")}</p>
  ${pack && pack.path ? pathGoals(pack.path) : ""}<h3 style="margin-top:20px;text-align:center">Die drei Besten</h3><div class="stars">${st.map(card).join("")}</div>
  <div class="aft">${m.goals.some(g => clipOf(g).length > 1) ? `<button class="hlb" data-act="hl" data-i="0"><span>${I.play}</span><b>Highlights</b><small>${m.goals.length === 1 ? "1 Tor" : m.goals.length + " Tore"} als Wiederholung</small></button>` : ""}${pack ? paperClip(pack.news) : ""}</div>
  ${m.goals.length ? `<details><summary style="cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center">Alle Tore und Werte</summary><ul class="gl">${m.goals.map(g => `<li><span class="num">${g.min}.</span><img src="${crestURL(g.team ? M.opp.club : M.me.club)}" alt=""><span>${esc(g.name)}${g.asn.length ? ` <span class="mut">(${g.asn.map(esc).join(", ")})</span>` : ""}${g.pp ? ", Überzahl" : ""}</span><b>${g.sc.join(":")}</b></li>`).join("")}</ul>${stats(m)}</details>` : ""}
  ${pack ? `${extraHTML(pack)}${pack.rw ? `<div class="row wrap" style="background:var(--ice);border-radius:12px;padding:14px 16px;margin:10px 0 18px;font-weight:600"><span class="row" style="gap:6px"><span style="width:22px">${I.coin}</span>${nf(pack.rw.sum)} Taler</span><span class="row" style="gap:6px"><span style="width:22px">${I.chip}</span>${pack.rw.chips} ${pack.rw.chips === 1 ? "Span" : "Späne"}</span><span class="mut" style="font-weight:400">${pack.rw.base} fürs Ergebnis, ${pack.rw.goals} für Tore${pack.rw.so ? `, ${pack.rw.so} fürs Zu-null` : ""}${pack.rw.po ? `, ${pack.rw.po} Playoff-Bonus` : ""}${pack.rw.home ? `, ${pack.rw.home} Zuschauer` : ""}${pack.rw.fr ? `, ${pack.rw.fr} Freiluftspiel` : ""}${pack.rw.der ? `, ${pack.rw.der} Derbysieg` : ""}${pack.rw.sp ? `, ${pack.rw.sp} Sponsor` : ""}</span></div>` : ""}${pack.pass ? passBar(pack.pass) : ""}${lootHTML(pack.loot, pack.market)}` : bk ? duelEnd(bk) : `<p class="mut" style="margin:10px 0 18px;text-align:center">Duelle sind Ehrensache und zählen nicht für die Liga.</p>`}${bk ? "" : `<button class="btn red big" style="width:100%" data-act="mdone">Weiter</button>`}`);
  const keep = M; cancelAnimationFrame(M.raf); M.ro && M.ro.disconnect(); Hall.stop(); H = keep; H.news = pack && pack.news; M = null;
}
// Truhenfund, Glut und Aufstiege nach einem Ligaspiel
// Pokal, Wochenevent und wiederholte Sonderleistungen
function extraHTML(k) {
  const c = k.cup, e = k.ev, N = k.nat, L = [];
  if (c) L.push(`<b>${c.title ? "Der Pokal gehört euch!" : c.win ? `${CUP_ROUNDS[c.r]} gewonnen!` : `Aus im ${CUP_ROUNDS[c.r]}.`}</b> ${nf(c.coins)} Taler Prämie.${c.title ? " Dazu eine Gletschertruhe und ein Trainer." : ""}`);
  if (e) L.push(`<b>${e.win ? `Sieg ${e.wins} von 5 im Wochenevent.` : e.out ? "Zwei Niederlagen, dieser Versuch ist vorbei." : "Die erste Niederlage. Noch eine ist zu viel."}</b>${e.r ? ` Belohnung: ${rewardText(e.r)}.` : ""}`);
  if (N) L.push(`<b>${N.title ? "Gold! Die Weltfrost-Krone gehört euch." : N.med ? N.med === 2 ? "Silber für eure Auswahl!" : "Bronze für eure Auswahl!" : N.over ? "Für euch ist das Turnier vorbei." : N.r > 1 ? "Ihr steht im Halbfinale!" : N.win ? "Wichtiger Sieg in der Gruppe." : "Noch ist alles möglich."}</b> ${nf(N.coins)} Taler Prämie.${N.p ? ` Dazu ein ${PACKS[N.p].n}.` : ""}`);
  if (k.path) L.push(...pathLines(k.path)); if (k.star) L.push(...starLines(k.star));
  if (k.kind === "liga" && M.inf.out) L.push(k.win ? "<b>Eine Schneekugel für die Vitrine!</b> Der See gehört euch." : "<b>Trotzdem ein Erlebnis.</b> Nächstes Jahr schneit es wieder.");
  if (k.deko && k.deko.length) L.push(`<b>Neu in der Werkstatt:</b> ${k.deko.map(decoName).join(", ")}.`);
  const u = k.club; if (u.derby && k.win) L.push(`<b>Das Derby gehört euch!</b> ${k.kind === "liga" ? `${DERBY_PAY} Taler Derbyprämie.` : ""}`); if (u.cb) L.push("<b>Aufholjagd!</b> Nach zwei Dritteln lagt ihr noch hinten.");
  if (u.sp && S.spn) L.push(`<b>Sponsorenziel erreicht!</b> ${SPONS[S.spn.k].n} zahlt ${nf(S.spn.b)} Taler.`);
  if (u.rec.length) L.push(`<b>Vereinsrekord:</b> ${u.rec.map(r => REC[r].n).join(", ")}.`);
  if (k.kb && k.kb.length) L.push(`<b>Im Karrierebuch abgehakt:</b> ${k.kb.map(g => `<span>${kgText(g)}</span>`).join(", ")}.`);
  k.again.forEach(x => L.push(`${esc(base(x.id).ln)} wiederholt „${SPECIAL[x.v].n}“, dafür gibt es 6 Späne.`));
  const fr = k.fresh.length ? `<div class="frs">${k.fresh.slice(0, 4).map(f => `<div>${badgeSVG(f.k, ACH[f.k].s.length === 1 ? 3 : f.t)}<span><small>Erfolg erreicht</small><b>${ACH[f.k].n}</b></span></div>`).join("")}</div>` : "";
  return fr + (L.length ? `<div class="xtr">${k.path ? `<span class="xs"><img src="${crestURL(pathClub(k.path.i))}" alt=""></span>` : k.star ? `<span class="xs">${trophySVG("stern", k.star.med !== 1)}</span>` : N ? `<span class="xs">${N.med ? trophySVG("land", N.med !== 1) : `<img src="${crestURL(natClub(S.nat.me))}" alt="">`}</span>` : M.inf.out ? `<span class="xs">${trophySVG("see", !k.win)}</span>` : u.derby && !c ? `<span class="xs">${trophySVG("schild")}</span>` : u.sp && S.spn && !c && !e ? sponsorSVG(S.spn.k) : c ? cupSVG() : e ? `<span class="xb">${I.bolt}</span>` : `<span class="xb">${I.star}</span>`}<div>${L.map(t => `<p>${t}</p>`).join("")}</div></div>` : "");
}
function lootHTML(l, mk = []) {
  const n = l.ups.map(u => { const p = player(u.id), r = rarity(p); return `${esc(p.ln)} ${p.ovr}${r !== u.from ? ` (jetzt ${RAR[r].n})` : ""}`; });
  return `<div class="fnd">${l.chest ? `<div>${chestSVG(l.chest, l.full ? 0 : 1)}</div>` : `<div class="fl2">${flameSVG}</div>`}<div>${l.chest ? `<b>${CHESTS[l.chest].a} gefunden!</b><br>${l.full ? `Am Ofen ist kein Platz, dafür gibt es ${l.comp} Taler. ` : ""}` : ""}+${l.heat} Glut für den Ofen${l.thawed ? `, <b>${l.thawed > 1 ? l.thawed + " Truhen sind" : "eine Truhe ist"} aufgetaut</b>` : ""}.${n.length ? `<br><b>Level-Aufstieg:</b> ${n.slice(0, 5).join(", ")}${n.length > 5 ? ` und ${n.length - 5} weitere` : ""}` : ""}${mk.length ? `<br><b>Transfermarkt:</b> ${mk.map(x => `<span>${mlogText(x)}</span>`).join(", ")}` : ""}</div></div>`;
}
function quickMatch(kind = "liga", opp = foeTeam()) {
  const me = teamFor(kind, opp), x = matchInfo(kind, opp), K = kitClub(x.slot); derbyMood(me, opp, x, kind); const m = simulate(me, opp, undefined, true, ruleFor(kind, x), 1); $("#ov").innerHTML = '<div class="mt" style="background:#0b1a21e6"></div>'; document.body.style.overflow = "hidden";
  M = { m, me, opp, kind, inf: x, K, col: matchCols(K, opp.club), chem: chemistryBest(), raf: 0 }; endMatch(true);
}

/* ---------- Freiluftspiel: See, Schnee, Mützen ---------- */
// Von oben gesehen: verschneites Ufer, Tannen, Menschen in Decken, Holzbande
function paintLake(up) {
  const b = document.createElement("canvas"), k = M.k; b.width = M.cv.width; b.height = M.cv.height; const c = b.getContext("2d"), r = RNG(23), [A, B] = M.col[0], [C, D] = M.col[1], Q = lakeOf(); tf(c, 1);
  const g0 = c.createLinearGradient(0, 0, M.LW, M.LH); g0.addColorStop(0, Q.g[0]); g0.addColorStop(1, Q.g[1]); c.fillStyle = g0; c.fillRect(0, 0, M.LW, M.LH);
  for (let i = 0; i < 60; i++) { c.fillStyle = Q.p[r() < .5 ? 0 : 1]; c.beginPath(); c.ellipse(r() * M.LW, r() * M.LH, (2 + r() * 6) * k, (1 + r() * 2.500) * k, r() * 3, 0, 7); c.fill(); }
  const inR = (x, y, m) => Math.abs(x) < 31.500 + m && Math.abs(y) < 15.500 + m, spots = [];
  // Zuschauer in drei lockeren Reihen am Rand
  for (let q = 0; q < 3; q++) { const m = 1.100 + q * 1.700, W = 31.500 + m, H = 15.500 + m, per = 4 * (W + H), n = Math.floor(per / 1.900); for (let i = 0; i < n; i++) { if (r() < .2) continue; let d = i / n * per + r(), x, y; if (d < 2 * W) { x = -W + d; y = -H; } else if ((d -= 2 * W) < 2 * H) { x = W; y = -H + d; } else if ((d -= 2 * H) < 2 * W) { x = W - d; y = H; } else { x = -W; y = H - (d - 2 * W); } if (Math.abs(x) > 26 && Math.abs(y) > 12 && r() < .6) continue; spots.push([x + r() * .6, y + r() * .6]); } }
  const px = v => PX(v), py = v => PY(v), dot = (x, y, q, f) => { c.fillStyle = f; c.beginPath(); c.arc(px(x), py(y), q * k, 0, 7); c.fill(); };
  for (const [x, y] of spots) { const f = x > 6 && r() < .6 ? r.pick([C, D, "#4a5f6b"]) : r.pick([A, B, "#7a4b26", "#35505c", A]), j = up && r() < .6 ? .28 : 0; c.fillStyle = "#6f93a455"; c.beginPath(); c.ellipse(px(x + .25), py(y + .35), .8 * k, .62 * k, 0, 0, 7); c.fill(); dot(x, y - j, .72, f); dot(x, y - j, .44, r.pick([A, B, C, "#cf2438", "#fff3dc", "#1f5f70"])); dot(x, y - j, .17, "#ffffff"); }
  // Tannen
  const tree = (x, y, q) => { c.fillStyle = "#5d809055"; c.beginPath(); c.ellipse(px(x + q * .35), py(y + q * .45), q * k, q * .9 * k, 0, 0, 7); c.fill(); for (const [f, z, a] of [[Q.t[0], 1, 0], [Q.t[1], .74, .35], [Q.t[2], .46, .1]]) { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 18; i++) { const v = i / 18 * 6.283 + a, w = (i % 2 ? .7 : 1) * q * z * k; c[i ? "lineTo" : "moveTo"](px(x) + Math.cos(v) * w, py(y) + Math.sin(v) * w); } c.closePath(); c.fill(); } c.fillStyle = "#ffffffd9"; for (let i = 0; i < 5; i++) { const v = i * 1.300 + x; c.beginPath(); c.ellipse(px(x) + Math.cos(v) * q * .5 * k, py(y) + Math.sin(v) * q * .5 * k, q * .26 * k, q * .14 * k, v, 0, 7); c.fill(); } dot(x, y, q * .16, "#fff"); };
  const poly = (L, f) => { c.fillStyle = f; c.beginPath(); L.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"](px(x), py(y))); c.closePath(); c.fill(); };
  // Was sonst noch am Ufer steht: Birken, Felsen, Eiszacken, Laternen, Runensteine, Spalten, Gischt
  const thing = (t, x, y, q) => {
    if (t === "fir") return tree(x, y, q);
    if (t === "fir2") { const o = Q.t; Q.t = LAKE0.t; tree(x, y, q * .8); Q.t = o; return; }
    if (t === "birch") { c.fillStyle = "#5d809044"; c.beginPath(); c.ellipse(px(x + q * .35), py(y + q * .45), q * k, q * .8 * k, 0, 0, 7); c.fill(); for (const [i, z] of [[0, .62], [1, .48], [2, .3]]) for (let j = 0; j < 7 - i * 2; j++) { const v = j * 6.283 / (7 - i * 2) + x + i, w = q * (.52 - i * .2); dot(x + Math.cos(v) * w, y + Math.sin(v) * w, q * z * .7, Q.t[i]); } dot(x, y, q * .14, "#fff8ec"); return; }
    if (t === "lamp") { dot(x, y, 2.4, "#ffcf5a22"); dot(x, y, 1.5, "#ffcf5a44"); dot(x, y, .7, "#3b2a22"); dot(x, y, .46, "#ffd774"); dot(x, y, .2, "#fff6d0"); return; }
    if (t === "crack") return poly([[x - q * 1.5, y], [x - q * .5, y - q * .35], [x + q * .3, y - q * .1], [x + q * 1.6, y - q * .3], [x + q * .5, y + q * .3], [x - q * .3, y + q * .15]], "#2f86ad");
    if (t === "wave") { c.strokeStyle = "#e8f6fa"; c.globalAlpha = .7; c.lineWidth = k * .16; for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(px(x), py(y + i * .8), q * .7 * k, 3.5, 5.9); c.stroke(); } c.globalAlpha = 1; return; }
    c.fillStyle = "#3a567044"; c.beginPath(); c.ellipse(px(x + q * .3), py(y + q * .35), q * .95 * k, q * .7 * k, 0, 0, 7); c.fill();
    if (t === "rune") { dot(x, y, q * 1.3, "#4dffc322"); poly([[x - q * .5, y + q * .5], [x - q * .4, y - q * .5], [x, y - q * .75], [x + q * .45, y - q * .45], [x + q * .5, y + q * .5]], "#33507a"); poly([[x, y - q * .75], [x + q * .45, y - q * .45], [x + q * .5, y + q * .5], [x, y + q * .5]], "#22385c"); poly([[x, y - q * .4], [x + q * .18, y - q * .1], [x, y + q * .2], [x - q * .18, y - q * .1]], "#7dffdc"); return; }
    if (t === "spire") { for (const [a, z] of [[.3, .8], [2.3, .7], [4.3, .9]]) { const X = x + Math.cos(a) * q * .4, Y = y + Math.sin(a) * q * .4; poly([[X - q * .3 * z, Y], [X - q * .1 * z, Y - q * .8 * z], [X + q * .3 * z, Y], [X, Y + q * .35 * z]], "#a9e0f2"); poly([[X - q * .1 * z, Y - q * .8 * z], [X + q * .3 * z, Y], [X, Y + q * .35 * z]], "#6bb4d2"); } return; }
    const n = 7, P = Array.from({ length: n }, (_, i) => { const v = i / n * 6.283 + x, w = q * (.62 + .3 * Math.abs(Math.sin(i * 2.3 + y))); return [x + Math.cos(v) * w, y + Math.sin(v) * w * .85]; }), f = Q.r || "#7f95a3"; poly(P, shade(f, -.2)); poly(P.map(([a, b]) => [x + (a - x) * .74 - q * .1, y + (b - y) * .74 - q * .12]), f); poly(P.map(([a, b]) => [x + (a - x) * .42 - q * .16, y + (b - y) * .42 - q * .2]), "#fff");
  };
  const X = M.LW / k / 2, Y = M.LH / k / 2; for (let i = 0; i < 90; i++) { const x = (r() * 2 - 1) * (X + 1), y = (r() * 2 - 1) * (Y + 1), q = 1.200 + r() * 1.500; if (!inR(x, y, 5.600 + q)) thing(Q.k[Math.floor(r() * Q.k.length)], x, y, q); }
  // Zwei Feuerstellen
  for (const [x, y] of [[-24, -19.500], [23, 19.500], [-34.500, 9]]) { dot(x, y, 1.500, "#ffb45a44"); dot(x, y, 1, "#ffb45a66"); dot(x, y, .62, "#ff8a3c"); dot(x, y, .32, "#ffe08a"); }
  const R = 8.200 * k; c.save(); c.shadowColor = "#3b5f7088"; c.shadowBlur = 16; rr(c, PX(-31.100), PY(-15.100), 62.200 * k, 30.200 * k, R + k * .8); c.fillStyle = "#5d3c22"; c.fill(); c.restore();
  rr(c, PX(-30.900), PY(-14.900), 61.800 * k, 29.800 * k, R + k * .6); c.fillStyle = "#96673c"; c.fill();
  c.strokeStyle = "#5d3c22"; c.lineWidth = Math.max(1, k * .1); for (let x = -29; x < 30; x += 2.900) for (const y of [-14.900, 14.300]) { c.beginPath(); c.moveTo(PX(x), PY(y)); c.lineTo(PX(x), PY(y + .6)); c.stroke(); }
  c.fillStyle = "#fff"; for (let x = -23; x < 23; x += 1.100) { c.beginPath(); c.ellipse(PX(x), PY(-14.900 + r() * .16), k * (.6 + r() * .4), k * .24, 0, 0, 7); c.fill(); }
  rr(c, PX(-30.300), PY(-14.300), 60.600 * k, 28.600 * k, R); const g = c.createLinearGradient(PX(-30), PY(-14), PX(30), PY(14)); g.addColorStop(0, Q.i[0]); g.addColorStop(.5, Q.i[1]); g.addColorStop(1, Q.i[2]); c.fillStyle = g; c.fill(); c.save(); c.clip();
  // Klares Eis: helle Adern, Blasen, ein paar Fische
  for (let i = 0; i < 16; i++) { let x = r() * 60 - 30, y = r() * 28 - 14, v = r() * 6.300; c.strokeStyle = "#ffffff"; c.globalAlpha = .28 + r() * .3; c.lineWidth = k * (.05 + r() * .1); c.beginPath(); c.moveTo(PX(x), PY(y)); for (let q = 0; q < 7; q++) { v += r() - .5; x += Math.cos(v) * 2.400; y += Math.sin(v) * 2.400; c.lineTo(PX(x), PY(y)); } c.stroke(); }
  c.globalAlpha = .4; for (let i = 0; i < 80; i++) { c.fillStyle = "#fff"; c.beginPath(); c.arc(PX(r() * 60 - 30), PY(r() * 28 - 14), k * (.05 + r() * .16), 0, 7); c.fill(); }
  c.globalAlpha = .17; for (const [x, y, v] of [[-14, 9, .4], [13, -9.500, 2.600], [3, 8.500, -.3], [-22, -4, 1.200]]) { c.save(); c.translate(PX(x), PY(y)); c.rotate(v); c.fillStyle = "#123b52"; c.beginPath(); c.ellipse(0, 0, 1.100 * k, .42 * k, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-.9 * k, 0); c.lineTo(-1.700 * k, -.5 * k); c.lineTo(-1.700 * k, .5 * k); c.fill(); c.restore(); } c.globalAlpha = 1;
  // Von Hand gemalte Linien
  const wob = (x, w, f) => { c.strokeStyle = f; c.globalAlpha = .72; c.lineWidth = w * k; c.beginPath(); for (let y = -14.300; y <= 14.400; y += 1.400) c[y < -14 ? "moveTo" : "lineTo"](PX(x + (r() - .5) * .16), PY(y)); c.stroke(); c.globalAlpha = 1; };
  wob(0, .5, "#cf2438"); wob(-8, .45, "#1f5fa8"); wob(8, .45, "#1f5fa8"); wob(-26, .2, "#cf2438"); wob(26, .2, "#cf2438"); c.globalAlpha = .6; c.lineWidth = .16 * k; const ring = (x, y, q, f) => { c.strokeStyle = f; c.beginPath(); c.arc(PX(x), PY(y), q * k, 0, 7); c.stroke(); }; ring(0, 0, 4.500, "#1f5fa8"); for (const x of [-20, 20]) for (const y of [-7, 7]) { ring(x, y, 4.300, "#cf2438"); c.fillStyle = "#cf2438"; c.beginPath(); c.arc(PX(x), PY(y), .32 * k, 0, 7); c.fill(); }
  for (const d of [-1, 1]) { c.fillStyle = "#6fb6d8"; c.beginPath(); c.arc(PX(26 * d), PY(0), 2.700 * k, d > 0 ? Math.PI / 2 : -Math.PI / 2, d > 0 ? Math.PI * 1.500 : Math.PI / 2); c.fill(); } c.globalAlpha = 1; c.restore();
  // Lampions über der Bande
  for (const y of [-15.700, 15.700]) { c.strokeStyle = "#3a2413"; c.lineWidth = Math.max(1, k * .08); c.beginPath(); for (let x = -24; x <= 24; x += 1) c[x === -24 ? "moveTo" : "lineTo"](PX(x), PY(y + Math.abs(Math.sin(x * .39)) * .55)); c.stroke(); for (let i = 0, x = -24; x <= 24; x += 4, i++) { const yy = y + Math.abs(Math.sin(x * .39)) * .55 + .3; dot(x, yy, .95, "#ffd98a3d"); dot(x, yy, .4, ["#ffb14a", "#ff6a4a", "#ffe08a"][i % 3]); } }
  const im = new Image(), { dpr, W, H: h } = M; im.onload = () => { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = .3; c.drawImage(im, W / 2 - 3.700 * k, h / 2 - 3.700 * k, 7.400 * k, 7.400 * k); c.globalAlpha = 1; }; im.src = crestURL(M.me.club); return b;
}
// Nebelschwaden ziehen über das Eis, dünn genug, um alles zu sehen
function fogDrift(c, dt, still) {
  let f = M.fg; if (!f) { const e = document.createElement("canvas"); e.width = 256; e.height = 128; const x = e.getContext("2d"), g = x.createRadialGradient(128, 64, 6, 128, 64, 64); g.addColorStop(0, "rgba(236,245,242,.85)"); g.addColorStop(.55, "rgba(236,245,242,.4)"); g.addColorStop(1, "rgba(236,245,242,0)"); x.setTransform(2, 0, 0, 1, -128, 0); x.fillStyle = g; x.fillRect(0, 0, 256, 128); f = M.fg = { e, L: Array.from({ length: 11 }, (_, i) => ({ x: i / 11 * 1.4 - .2, y: (i * .37) % 1, w: .5 + (i * .29) % .5, v: .012 + (i % 4) * .006 })) }; }
  tf(c, 0); for (const q of f.L) { if (!still && !M.paused) { q.x += q.v * dt; if (q.x > 1.35) q.x = -.4; } const w = q.w * Math.max(M.W, M.H) * .8, h = w * .42; c.globalAlpha = .5; c.drawImage(f.e, q.x * M.W - w / 2, q.y * M.H - h / 2, w, h); } c.globalAlpha = 1;
}
// Eine eigene Ebene für liegenden Schnee, in die die Kufen Spuren ziehen
function snowSize() { const o = M.sn && M.sn.cv, n = document.createElement("canvas"); n.width = M.cv.width; n.height = M.cv.height; const x = n.getContext("2d"); if (o) x.drawImage(o, 0, 0, n.width, n.height); M.sn = { cv: n, x, fl: M.sn && M.sn.fl || Array.from({ length: 130 }, () => ({ x: Math.random(), y: Math.random(), z: .35 + Math.random() * .65, w: Math.random() * 6 })), sw: 0 }; tf(x, 1); }
function snowClear() { const s = M.sn; if (!s) return; s.x.save(); s.x.setTransform(1, 0, 0, 1, 0, 0); s.x.clearRect(0, 0, s.cv.width, s.cv.height); s.x.restore(); }
function sweepSnow() { if (M.sn) M.sn.sw = .001; Snd.play("sweep"); }
function snowLay(c, dt) {
  const s = M.sn, x = s.x, k = M.k; if (!M.paused && !M.rep) {
    // Neue Flocken bleiben liegen
    const n = Math.min(26, dt * M.spd * 330); x.fillStyle = "#ffffff"; for (let i = 0; i < n; i++) { x.globalAlpha = .1 + Math.random() * .2; x.beginPath(); x.ellipse(PX(Math.random() * 60 - 30), PY(Math.random() * 28 - 14), k * (.3 + Math.random() * 1.100), k * (.2 + Math.random() * .6), Math.random() * 3, 0, 7); x.fill(); } x.globalAlpha = 1;
    if (M.tr.length) { x.globalCompositeOperation = "destination-out"; x.lineCap = "round"; x.lineWidth = k * .75; x.globalAlpha = .5; x.beginPath(); for (const q of M.tr) { x.moveTo(PX(q[0]), PY(q[1])); x.lineTo(PX(q[2]), PY(q[3])); } x.stroke(); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; }
  }
  if (s.sw > 0) { const a = s.sw; s.sw += dt / 1.300; const b = Math.min(1, s.sw); x.clearRect(PX(-31 + a * 62) - 2, PY(-15), (b - a) * 62 * k + 4, 30 * k); if (s.sw >= 1) s.sw = 0; }
  tf(c, 0); c.save(); c.globalAlpha = .84; const t = M.tx; tf(c, 1); rr(c, PX(-30.300), PY(-14.300), 60.600 * k, 28.600 * k, 8.200 * k); c.clip(); tf(c, 0); c.drawImage(s.cv, 0, 0, M.W, M.H); c.restore();
  if (s.sw > 0) { tf(c, 1); const X = -31 + s.sw * 62; for (let i = -4; i <= 4; i++) { const y = i * 3.200; c.fillStyle = "#12262e33"; c.beginPath(); c.ellipse(PX(X - .9), PY(y + .3), k * 1.100, k * .8, 0, 0, 7); c.fill(); c.fillStyle = "#cf2438"; c.beginPath(); c.ellipse(PX(X - 1.100), PY(y), k * .62, k * .85, 0, 0, 7); c.fill(); c.fillStyle = "#ffe9c9"; c.beginPath(); c.arc(PX(X - 1), PY(y), k * .42, 0, 7); c.fill(); c.fillStyle = "#6b4529"; c.fillRect(PX(X), PY(y - 1.450), k * .4, 2.900 * k); c.fillStyle = "#ffffff"; for (let q = 0; q < 5; q++) { c.beginPath(); c.arc(PX(X + .8 + Math.random() * .9), PY(y - 1.300 + q * .65), k * (.3 + Math.random() * .4), 0, 7); c.fill(); } } }
  tf(c, 0);
}
function snowFall(c, dt, still) {
  tf(c, 0); const w = Math.sin(M.t * .35) * .5 + .6, f = M.paused ? .35 : 1; c.fillStyle = "#fff"; for (const q of M.sn.fl) { if (!still) { q.y += dt * (.1 + q.z * .2) * f; q.x += dt * (w * .07 * q.z + Math.sin(M.t * 1.400 + q.w) * .012) * f; } if (q.y > 1.030) { q.y = -.030; q.x = Math.random(); } if (q.x > 1.030) q.x = -.030; c.globalAlpha = .4 + q.z * .55; c.beginPath(); c.arc(q.x * M.W, q.y * M.H, q.z * 3.300, 0, 7); c.fill(); } c.globalAlpha = 1; tf(c, 1);
}
// Pudelmütze in Teamfarben, von oben
function bobble(c, s, A, B, w) { const h = inkOn(A) === "#ffffff" ? A : B; c.fillStyle = B; c.strokeStyle = "#12262e66"; c.lineWidth = s * .07; c.beginPath(); c.arc(s * .04, 0, s * .6, 0, 7); c.fill(); c.stroke(); c.fillStyle = h; c.beginPath(); c.arc(s * .02, 0, s * .46, 0, 7); c.fill(); c.strokeStyle = B; c.lineWidth = s * .08; for (let i = 0; i < 4; i++) { const a = i * .785 + w; c.beginPath(); c.moveTo(Math.cos(a) * s * .44, Math.sin(a) * s * .44); c.lineTo(-Math.cos(a) * s * .44, -Math.sin(a) * s * .44); c.stroke(); } c.fillStyle = "#fff"; c.beginPath(); c.arc(-s * .04, 0, s * .22, 0, 7); c.fill(); }
