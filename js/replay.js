// Highlights: Tore werden aus den aufgezeichneten Spielzügen noch einmal gespielt
"use strict";
let H = null; // das letzte Spiel, solange der Ergebnisdialog offen ist
// Nur der Angriff, der zum Tor führte
function clipOf(g, n = 7) { const c = (g.clip || []).slice(-n); let i = c.length - 2; while (i >= 0 && !["period", "pen", "goal", "shootout"].includes(c[i].e.k)) i--; return c.slice(i + 1); }
function ghost(src, snap) { const m = Object.create(Match.prototype); m.t = src.m.t; m.co = src.m.co; m.auto = src.m.auto; m.rule = src.m.rule; m.ice = src.m.ice; return setSnap(m, snap); }
function setSnap(m, s) { m.s = s.s; m.phase = s.phase; m.car = s.car; m.poss = s.poss; m.zone = s.e.zone; m.puck = s.e.puck; return m; }
// Wiederholung vorbereiten: ein eigenes M, das dieselben Zeichenfunktionen nutzt
function makeReplay(src, g, o = {}) {
  const clip = clipOf(g, o.n), R = { rep: 1, hold: 1, m: ghost(src, clip[0]), me: src.me, opp: src.opp, duel: src.duel, kind: src.kind, col: src.col, inf: src.inf, spd: 1, v: o.v || 1, paused: false, t: Math.random() * 9, left: .45, dur: .45, pk: { x: 0, y: 0, fx: 0, fy: 0, tx: 0, ty: 0, t: 1, d: 1 }, tr: [], fx: [], gh: [], shake: 0, crowd: .06, clip, i: 0, g, done: o.done, cam: { z: 1, x: 0, y: 0 } };
  return R;
}
function startReplay(R) {
  M = R; const f = R.clip[0], e = f.e; M.ag = [0, 1].map(t => [0, 1, 2, 3, 4, 5].map(i => ({ x: 0, y: 0, vx: 0, vy: 0, a: t ? Math.PI : 0, tx: 0, ty: 0, w: Math.random() * 6, p: null, on: 1 })));
  bindAgents(); M.gh.length = 0; if (e.k === "face") animate(e); else aim(e);
  for (const t of [0, 1]) M.ag[t].forEach((a, i) => { if (i === 5) { a.x = M.m.dir(t) * -26; a.y = 0; } else { a.x = a.tx; a.y = a.ty; } a.on = a.on && 1; });
  const p = M.pk; if (e.k !== "face") { p.x = p.tx = e.puck[0]; p.y = p.ty = e.puck[1]; p.t = 1; p.stick = M.m.phase === "play" ? M.ag[M.m.poss][M.m.car] : null; }
  M.last = performance.now(); M.raf = requestAnimationFrame(rloop);
}
function rnext() {
  const R = M; R.i++; if (R.i >= R.clip.length) { const f = R.done; R.done = null; return f && f(); }
  const s = R.clip[R.i], e = s.e; setSnap(R.m, s); if (e.k === "goal") { R.slow = 1; R.left = R.dur = .68; } else R.left = R.dur = (e.dur || .6); animate(e);
}
function rloop(now) {
  if (!M || !M.rep) return; const R = M, dt = Math.min(.05, (now - R.last) / 1000); R.last = now; const q = dt * (R.slow ? .32 : R.v);
  R.t += q; R.left -= q; advance(q);
  if (R.slow && !R.hit && R.pk.t >= 1) { R.hit = 1; const d = R.m.dir(R.g.team); burst(27 * d, 0, 50, R.col[R.g.team][0], 22); burst(27 * d, 0, 26, "#ffffff", 16); R.shake = .3; Snd.play("save"); }
  if (R.left <= 0) { rnext(); if (M !== R) return; }
  // Kamera fährt zum Tor
  const c = R.cam, d = R.m.dir(R.g.team), near = R.i >= R.clip.length - 2, z = R.slow ? 2.05 : near ? 1.45 : 1.12, still = matchMedia("(prefers-reduced-motion:reduce)").matches, k = still ? 1 : 1 - Math.exp(-dt * (R.slow ? 3.4 : 2)); c.z += (z - c.z) * k; c.x += ((R.slow ? 22 * d : lerp(R.pk.x, 20 * d, near ? .5 : .15)) - c.x) * k; c.y += ((R.slow ? 0 : R.pk.y * .5) - c.y) * k;
  draw(dt); R.raf = requestAnimationFrame(rloop);
}
const camAt = () => { const c = M.cam, [x, y] = scr(c.x, c.y), w = M.W / 2 / c.z, h = M.H / 2 / c.z; return [clamp(x, w, M.W - w), clamp(y, h, M.H - h), c.z]; };
const goalTime = g => g.per > 3 ? "Verlängerung" : g.min + ". Minute";
function repBar(g, src) {
  const t = g.team, p = t ? (src.duel ? base(g.by) : worldPlayer(g.by)) : player(g.by), c = t ? src.opp.club : src.me.club;
  return `<div class="rn" style="--ga:${src.col[t][0]};--gt:${inkOn(src.col[t][0])}"><img class="rp" src="${portraitURL(p, jersey(p, CLUBS[p.club], t ? foeKit(src) : { kit: src.inf && src.inf.slot }))}" alt=""><div><h3>${esc(g.name)}</h3><p>${goalTime(g)}, ${g.sc.join(":")}${g.pp ? ", Überzahl" : ""}</p>${g.asn.length ? `<p>Vorlage: ${g.asn.map(esc).join(", ")}</p>` : ""}</div><img class="rc" src="${crestURL(c)}" alt=""></div>`;
}

/* ---------- Im Spiel: kurze Wiederholung nach jedem Tor ---------- */
let _live = null;
function liveReplay(g) {
  const L = M; if (clipOf(g, 4).length < 2) return false; cancelAnimationFrame(L.raf); _live = L;
  const R = makeReplay(L, g, { n: 4, v: 1.15, done: endLive }); for (const k of ["cv", "x", "W", "H", "dpr", "rot", "LW", "LH", "k", "ox", "oy", "bg", "sn"]) R[k] = L[k]; R.tc = document.createElement("canvas"); R.tc.width = L.cv.width; R.tc.height = L.cv.height; R.tx = R.tc.getContext("2d");
  const d = document.createElement("div"); d.className = "rpl"; d.id = "rpl"; d.innerHTML = `<div class="rt"><b>Wiederholung</b></div><div class="rb">${repBar(g, L)}<button class="btn lt" data-act="rskip">Überspringen</button></div>`; $("#ar").append(d);
  M = R; tf(R.tx, 1); startReplay(R); return true;
}
function endLive() {
  const R = M, L = _live; if (!L) return; cancelAnimationFrame(R.raf); _live = null; const e = $("#rpl"); if (e) e.remove(); M = L; L.spd = S.set.spd || 1; if (R.W !== L.W || R.H !== L.H) sizeRink(); L.left = .25; L.dur = .25; L.last = performance.now(); L.raf = requestAnimationFrame(loop);
}

/* ---------- Nach dem Spiel: alle Tore hintereinander ---------- */
function showHighlights(i = 0) {
  const G = H.m.goals.filter(g => g.clip && clipOf(g).length > 1); if (!G.length) return; stopHL(1); let d = $("#hl");
  if (!d) { d = document.createElement("div"); d.id = "hl"; d.className = "rpl full"; d.innerHTML = `<div class="rt"><b>Highlights</b><button class="icb" data-act="hlx" aria-label="Schließen">${I.x}</button></div><div class="ra" id="hla"><canvas id="hlc"></canvas></div><div class="rb" id="hlb"></div>`; $(".mt").append(d); }
  const row = $("#hlb .rl"), had = !row || row.contains(document.activeElement);
  // Die Torleiste bleibt stehen, damit Tippen und Rollen beim Weiterschalten nicht abbrechen
  if (row) { $("#hlb .rn").outerHTML = repBar(G[i], H); [...row.children].forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-pressed", k === i); }); }
  else $("#hlb").innerHTML = `${repBar(G[i], H)}<div class="rl">${G.map((g, k) => `<button class="${k === i ? "on" : ""}" data-act="hl" data-i="${k}" aria-label="Tor ${k + 1}: ${esc(g.name)}, ${goalTime(g)}" aria-pressed="${k === i}"><img src="${crestURL(g.team ? H.opp.club : H.me.club)}" alt="">${g.sc.join(":")}</button>`).join("")}</div>`;
  const R = makeReplay(H, G[i], { done: () => { if (i + 1 < G.length) showHighlights(i + 1); else { $("#hla").classList.add("end"); cancelAnimationFrame(M.raf); M.ended = 1; } } });
  $("#hla").classList.remove("end"); M = R; R.box = $("#hla"); R.cv = $("#hlc"); R.x = R.cv.getContext("2d"); R.ro = new ResizeObserver(() => { if (M === R && (Math.abs(R.box.clientWidth - R.W) > 1 || Math.abs(R.box.clientHeight - R.H) > 1)) sizeRink(); }); sizeRink(); R.ro.observe(R.box); startReplay(R); const b = $("#hl .rl .on"), l = b.parentNode; l.scrollLeft += b.getBoundingClientRect().left - l.getBoundingClientRect().left - (l.clientWidth - b.offsetWidth) / 2; if (had) b.focus({ preventScroll: true });
}
function stopHL(keep) { if (M && M.rep) { cancelAnimationFrame(M.raf); if (M.ro) M.ro.disconnect(); M = null; } if (!keep && $("#hl")) $("#hl").remove(); }
