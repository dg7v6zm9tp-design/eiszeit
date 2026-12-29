// Bereich Verein: Rivalen, Erfolge, Trophäenraum, Trikots, Sponsor, Fankurve
"use strict";
Object.assign(I, {
  club: ic('<path d="M12 2 20 5v7q0 6-8 10-8-4-8-10V5ZM12 7v10M8 9.500l8 5M16 9.500l-8 5"/>'), paper: ic('<path d="M4 4h13v16H6q-2 0-2-2ZM17 8h3v10q0 2-2 2M7 8h7M7 12h7M7 16h4"/>'), note: ic('<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="17.500" cy="16" r="2.500" fill="currentColor"/>'),
  lock: ic('<path d="M5 11h14v10H5ZM8 11V7a4 4 0 0 1 8 0v4"/>'), flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1q7 6 6 13a6 6 0 0 1-12 1q-1-4 3-7 0 4 2 4 2-5 1-11Z" fill="currentColor"/></svg>',
});
TABS.push(["club", "Verein", I.club]);
Object.assign(V, { cl: "pass", ks: "h", kb: 0 });
SCREEN.club = () => {
  const T = [["pass", "Eispass", passOpen() || ""], ["shop", "Kartenwerkstatt"], ["riv", "Rivalen"], ["ach", "Erfolge", achOpen() || ""], ["tro", "Trophäen"], ["kit", "Trikots"], ["spo", "Sponsor", spCan() ? "!" : ""], ["fan", "Fankurve"]];
  return area("club", "Verein", segHTML("club", V.cl, T), { pass: passScreen, shop: decoScreen, riv: rivScreen, ach: achScreen, tro: troScreen, kit: kitScreen, spo: spoScreen, fan: fanScreen }[V.cl]());
};
const clubBadge = () => achOpen() + passOpen() + (spCan() ? 1 : 0);

/* ---------- Rivalen ---------- */
const formHTML = r => r.length ? `<span class="frm">${r.map(x => `<i class="${x[0] > x[1] ? "w" : "l"}" title="Saison ${x[2]}">${x[0]}:${x[1]}</i>`).join("")}</span>` : `<span class="mut">Noch kein Spiel</span>`;
const heatHTML = h => `<span class="flms" role="img" aria-label="Rivalität ${h} von 100">${[0, 1, 2, 3, 4].map(i => `<i class="${h > i * 20 + 8 ? "y" : ""}">${I.flame}</i>`).join("")}</span>`;
function nextMeet(i) { const s = S.season; if (s.phase !== "reg") return null; for (let d = s.day; d < 14; d++) { const m = s.sched[d].find(x => x.includes(USER) && x.includes(i)); if (m) return { d: d + 1, home: m[0] === USER }; } return null; }
function rivScreen() {
  const nb = neighbour(), F = CLUBS[nb], [w, l, gf, ga] = S.riv.d, me = userClub(), nx = nextMeet(nb), L = S.riv.c.map((c, i) => ({ c, i })).filter(x => isPro(x.i) && (S.season.lg[S.season.my].includes(x.i) || x.c.w + x.c.l)).sort((a, b) => b.c.h - a.c.h || (b.c.w + b.c.l) - (a.c.w + a.c.l)), g = nextGame();
  return `<section class="rvh" style="--a:${me.a};--b:${F.a};--ia:${inkOn(me.a)};--ib:${inkOn(F.a)}"><div class="r1"><img src="${crestURL(me)}" alt="${esc(me.nick)}"></div><div class="rm"><p>${nb === S.riv.nb ? "Dein Nachbarschaftsduell" : "Dein Derby in dieser Saison"}</p><h2>${derbyName(nb)}</h2><div class="dv"><b>${w}</b><span>${w + l ? `${gf}:${ga} Tore` : "Siege in dieser Saison"}</span><b>${l}</b></div><p>${nx ? `Nächstes Treffen am ${nx.d}. Spieltag, ${nx.home ? "zu Hause" : "auswärts"}` : "Für diese Hauptrunde ist das Duell entschieden"}</p></div><div class="r1"><img src="${crestURL(F)}" alt="${F.nick}"></div></section>
  <section class="pan dsh">${trophySVG("schild", !S.tro.some(t => t.k === "schild"))}<div><h3>Das Derbyschild</h3><p>Wer in der Hauptrunde den direkten Vergleich mit dem Nachbarn gewinnt, bekommt am Saisonende das Schild und 300 Taler. Jeder Derbysieg bringt ${DERBY_PAY} Taler extra, die Halle ist voller und lauter, und ihr tragt eure Derbytrikots.</p></div></section>
  <h2 style="margin:28px 0 4px">Alle Gegner</h2><p class="mut" style="margin-bottom:14px;max-width:66ch">Jedes Spiel heizt die Rivalität an, besonders enge Spiele, Playoffs und Pokal. Ab drei Flammen wird der heißeste Gegner zum Erzrivalen, dann ist jedes Treffen ein Derby.</p>
  <div class="rvs">${L.map(({ c, i }) => { const K = CLUBS[i], word = rivWord(i), hot = isDerby(i), m = rivMood(i); return `<article class="pan rv ${hot ? "hot" : ""}"><img src="${crestURL(K)}" alt=""><div><div class="row wrap"><h3>${esc(cname(K))}</h3><span class="rt2 ${hot ? "y" : ""}">${word}</span></div>${heatHTML(c.h)}<p class="rs">${c.w + c.l ? `<b>${pl1(c.w, "1 Sieg", "Siege")}, ${pl1(c.l, "1 Niederlage", "Niederlagen")}</b> <span class="mut">${c.gf}:${c.ga} Tore</span>` : ""}</p>${formHTML(c.r)}<p class="mut">${S.season.lg[S.season.my].includes(i) ? `${MOOD[m].t}.` : `Spielt gerade in der ${LEAGUES[S.season.my ? 0 : 1]}.`}${g && g.opp === i && S.season.phase !== "end" ? " <b>Nächster Gegner</b>" : ""}</p></div></article>`; }).join("")}</div>`;
}
// Stimme des Gegners auf der Zentrale
function rivalSays(o, i) { const p = rivVoice(o), b = base(p.id); return `<div class="quo ${isDerby(i) ? "hot" : ""}"><img src="${portraitURL(b, CLUBS[i])}" alt=""><p><span>„${rivQuote(i)}“</span><small>${esc(b.fn)} ${esc(b.ln)}, <span>${CLUBS[i].nick}</span></small></p></div>`; }

/* ---------- Erfolge ---------- */
function achScreen() {
  const all = Object.values(ACH).reduce((a, x) => a + x.s.length, 0), got = Object.keys(ACH).reduce((a, k) => a + achTier(k), 0), open = achOpen();
  const item = k => { const A = ACH[k], t = achTier(k), c = S.ach[k] || 0, n = A.s.length, can = t > c, goal = A.s[Math.min(t, n - 1)], v = A.v(), done = t >= n; return `<article class="pan ac ${can ? "can" : ""} ${t ? "" : "z"}">${badgeSVG(k, t ? n === 1 ? 3 : t : 0)}<div><h3>${A.n}</h3><p>${A.t(can ? A.s[c] : goal)}</p>${can ? `<button class="btn red" data-act="achc" data-k="${k}">${rewardText(achReward(k, c))} abholen</button>` : done ? `<p class="fu"><b>${n === 1 ? "Geschafft" : "Alle Stufen geschafft"}</b> <span class="mut num">${nf(v)}</span></p>` : `<div class="row"><div class="bar"><i style="width:${Math.min(100, v / goal * 100)}%"></i></div><span class="num mut">${nf(v)}/${nf(goal)}</span></div><p class="mut">${n === 1 ? "" : `${TIER[t]}: `}${rewardText(achReward(k, t))}</p>`}</div></article>`; };
  return `<div class="row wrap achh"><h2 style="font-size:44px">Erfolge</h2><p class="mut num">${got} von ${all} Stufen</p><div class="bar"><i style="width:${got / all * 100}%"></i></div>${open > 1 ? `<button class="btn red sp" data-act="achall">Alle ${open} abholen</button>` : ""}</div>
  ${Object.entries(ACH_G).map(([g, n]) => `<h2 style="margin:26px 0 12px">${n}</h2><div class="acs">${Object.keys(ACH).filter(k => ACH[k].g === g).map(item).join("")}</div>`).join("")}`;
}
function achPop(L) {
  let e = $("#achb"); if (!e) return; const show = L.slice(0, innerWidth < 1061 ? 1 : 3), more = L.length - show.length; e.innerHTML = show.map(f => `<button data-act="club" data-k="ach">${badgeSVG(f.k, ACH[f.k].s.length === 1 ? 3 : f.t)}<span><small>${more ? `Erfolg erreicht, ${more} weitere` : "Erfolg erreicht"}</small><b>${ACH[f.k].n}${ACH[f.k].s.length === 1 ? "" : `<em>${TIER[f.t - 1]}</em>`}</b></span></button>`).join(""); e.classList.add("on"); Snd.play("badge"); clearTimeout(achPop.t); achPop.t = setTimeout(() => { e.classList.remove("on"); setTimeout(() => { if (!e.classList.contains("on")) e.innerHTML = ""; }, 400); }, 4200);
}

/* ---------- Trophäenraum ---------- */
function recLine(k) {
  const x = S.rec[k]; if (!x) return `<li class="no"><span><small>${REC[k].n}</small><b>Noch offen</b></span></li>`;
  const f = x.o != null ? foeClub(x.o) : null, who = x.id != null ? base(x.id) : null, val = { hi: () => `${x.a}:${x.b}`, gl: () => pl1(x.v, "1 Tor", "Tore"), pg: () => pl1(x.v, "1 Tor", "Tore"), sv: () => pl1(x.v, "1 Parade", "Paraden"), ws: () => pl1(x.v, "1 Sieg", "Siege"), pt: () => `${x.v} Punkte`, ft: () => `${x.v}. Minute`, sa: () => `${nf(x.v)} Taler` }[k]();
  return `<li>${who ? `<img class="f" src="${portraitURL(who, jersey(who, CLUBS[who.club]))}" alt="">` : f ? `<img src="${crestURL(f)}" alt="">` : `<img src="${crestURL(userClub())}" alt="">`}<span><small>${REC[k].n}</small><b>${val}</b><em>${who ? `<span translate="no">${esc(who.ln)}</span>, ` : ""}${f && k !== "ws" ? `<span>gegen ${esc(f.nick)}</span>, ` : ""}<span>Saison ${x.n}</span></em></span></li>`;
}
function troScreen() {
  queueMicrotask(() => { const e = $(".trr"); if (e && e.scrollWidth > e.clientWidth) e.scrollLeft = (e.scrollWidth - e.clientWidth) / 2; });
  const cnt = {}; S.tro.forEach(t => cnt[t.k] = (cnt[t.k] || 0) + 1); const L = S.tro.slice().reverse();
  return `<section class="trr">${troRoom(cnt, S.tro.filter(t => t.k === "titel").map(t => t.n), kitClub("h"))}</section>
  <div class="grid" style="margin-top:18px"><section class="pan c6 k"><h2>Vereinsrekorde</h2><ul class="rcs">${Object.keys(REC).map(recLine).join("")}</ul></section>
  <section class="pan c6 k"><h2>Pokale zum Anfassen</h2><ul class="trl">${Object.entries(TROPHY).map(([k, t]) => `<li class="${cnt[k] ? "" : "no"}">${trophySVG(k, !cnt[k])}<span><b>${t.n}</b><small>${t.t}</small></span><i>${cnt[k] || 0}</i></li>`).join("")}</ul></section>
  ${L.length ? `<section class="pan c12"><h2>Chronik</h2><ul class="chr">${L.slice(0, 12).map(x => `<li>${trophySVG(x.k)}<span>${x.n ? `<small>Saison ${x.n}</small>` : ""}<b>${TROPHY[x.k].n}</b></span></li>`).join("")}</ul></section>` : ""}
  <section class="pan c12 k"><div class="row wrap"><h2>Aus dem Zeitungsarchiv</h2><span class="mut sp">Deine letzten ${NEWS_MAX} Spiele</span></div>${S.news.length ? `<div class="nar">${S.news.map((x, i) => paperClip(x, `data-act="news" data-i="${i}"`)).join("")}</div>` : `<p style="margin-top:8px">Nach deinem nächsten Spiel erscheint hier die erste Ausgabe von „${PAPER}“.</p>`}</section></div>`;
}

/* ---------- Trikot-Editor ---------- */
const KPART = ["Grundfarbe", "Muster", "Akzent"], KSTYLE = ["Schlicht", "Schultern", "Streifen", "Beides"], KWEAR = ["Niemand", "Aufstellung", "Alle eigenen"];
function kitScreen() {
  const k = S.kit[V.ks], K = kitClub(V.ks), star = best(S.line.b.flat()), t = p => ({ ...k, p }), near = colDist(kitHex(k.c[0]), kitHex(k.c[1])) < 60 && k.p !== "uni";
  return `<div class="ked"><section class="kpv"><div class="kj">${jerseySVG(K)}<span>Vorn</span></div><div class="kj">${jerseySVG(K, { back: 1, nr: star.nr, name: star.ln })}<span>Hinten</span></div><div class="kc">${cardHTML(star, { kit: V.ks, sm: 1 })}</div></section>
  <section class="pan kop"><div class="seg b3">${Object.entries(KITS).map(([s, n]) => `<button data-act="kslot" data-k="${s}" class="${V.ks === s ? "on" : ""}" aria-pressed="${V.ks === s}">${n}<small>${{ h: "Liga und Pokal", a: "In fremden Hallen", x: "Derbys und Finale" }[s]}</small></button>`).join("")}</div>
    <div><h3>Muster</h3><div class="kpt">${Object.entries(PATTERNS).map(([p, x]) => { const ok = kitOpen(p); return `<button data-act="kpat" data-k="${p}" class="${k.p === p ? "on" : ""}" aria-pressed="${k.p === p}" ${ok ? "" : `disabled title="${x.t}"`}>${jerseySVG(kitClub(V.ks, t(p)), { flat: 1 })}<span>${x.n}</span>${ok ? "" : `<i>${I.lock}</i>`}</button>`; }).join("")}</div>${Object.keys(PATTERNS).some(p => !kitOpen(p)) ? `<p class="mut klk">${Object.keys(PATTERNS).filter(p => !kitOpen(p)).map(p => `<span><b>${PATTERNS[p].n}:</b> ${PATTERNS[p].t}.</span>`).join(" ")}</p>` : ""}</div>
    <div><div class="kpa">${KPART.map((n, i) => `<button data-act="kpart" data-i="${i}" class="${V.kb === i ? "on" : ""}" aria-pressed="${V.kb === i}"><i style="background:${kitHex(k.c[i])}"></i>${n}</button>`).join("")}</div><div class="kco">${KCOL.map(([n], i) => `<button data-act="kcol" data-i="${i}" style="background:${kitHex(i)}" class="${k.c[V.kb] === i ? "on" : ""}" aria-label="${n}" title="${n}" aria-pressed="${k.c[V.kb] === i}"></button>`).join("")}</div>${near ? `<p class="kw">Grundfarbe und Muster sind kaum zu unterscheiden.</p>` : ""}</div>
    <div class="ksw"><div><h3>Schnitt</h3><div class="row wrap">${KSTYLE.map((n, i) => `<button class="chip ${k.y === i ? "on" : ""}" data-act="ksty" data-i="${i}" aria-pressed="${k.y === i}">${n}</button>`).join("")}</div></div>
    <div><h3>Wer trägt es auf der Karte?</h3><div class="row wrap">${[1, 2, 0].map(i => `<button class="chip ${S.kit.m === i ? "on" : ""}" data-act="kwear" data-i="${i}" aria-pressed="${S.kit.m === i}">${KWEAR[i]}</button>`).join("")}</div></div></div>
    <div class="row wrap"><button class="btn" data-act="krnd">Überrasch mich</button><button class="btn gh" data-act="kres">Zurücksetzen</button></div></section></div>`;
}
function kitEdit(f) {
  const old = kitSig(S.kit[V.ks]); f(S.kit[V.ks]); S.kit.u = 1; const sg = kitSig(S.kit[V.ks]); if (sg !== old) for (const k of [..._img.keys()]) if (k[0] === "p" && k.includes(old)) _img.delete(k); // alte Porträts nicht aufheben
  save(); Snd.play("needle"); render(1);
}

/* ---------- Sponsor ---------- */
const loyal = n => `<span class="tre" role="img" aria-label="Treue ${n} von 3">${[1, 2, 3].map(i => `<i class="${i <= n ? "y" : ""}">${I.star}</i>`).join("")}</span>`;
function spoScreen() {
  const s = S.spn, P = s && SPONS[s.k]; let h;
  if (s) h = `<section class="spc" style="--a:${P.a};--b:${P.b};--i:${inkOn(P.a)}"><div class="sl">${sponsorSVG(s.k)}</div><div><p>${P.w}, dein Partner in Saison ${s.n}</p><h2>${P.n}</h2><p class="sm">„${P.m}“</p><div class="sg"><div class="row"><b>${spGoal(s)}</b><span class="sp num">${s.ok ? "Geschafft" : s.g === "rank" ? "Nach der Hauptrunde" : `${s.c}/${s.z}`}</span></div><div class="bar"><i style="width:${s.ok ? 100 : s.g === "rank" ? 0 : s.c / s.z * 100}%"></i></div></div></div>
    <dl><dt>${s.ok ? "Prämie, schon ausgezahlt" : "Prämie fürs Ziel"}</dt><dd>${inl(I.coin, nf(s.b))}</dd><dt>Festgeld je Ligaspiel</dt><dd>${inl(I.coin, nf(s.f))}</dd><dt>Vorteil</dt><dd>${P.p}</dd></dl></section>`;
  else if (spCan()) h = `<div class="row wrap" style="margin-bottom:14px"><h2 style="font-size:44px">Drei Angebote</h2><p class="mut sp">Du wählst einen Partner für die ganze Saison. Sein Logo kommt auf eure Trikots.</p></div>
    <div class="sps">${spOffers().map((o, i) => { const Q = SPONS[o.k], T = SP_TYPE[i]; return `<article class="so" style="--a:${Q.a};--b:${Q.b};--i:${inkOn(Q.a)}"><div class="st">${sponsorSVG(o.k)}<div><h3>${Q.n}</h3><p>${Q.w}</p></div></div><div class="sb2"><p class="ty"><b>${T.n}</b> <span class="mut">${T.d}</span></p><p class="zi">${spGoal(o)}</p><dl><dt>Prämie fürs Ziel</dt><dd>${inl(I.coin, nf(o.b))}</dd><dt>Je Ligaspiel</dt><dd>${inl(I.coin, nf(o.f))}</dd>${o.s ? `<dt>Handgeld sofort</dt><dd>${inl(I.coin, nf(o.s))}</dd>` : ""}<dt>Vorteil</dt><dd>${Q.p}</dd></dl>${o.l ? `<p class="mut">Ihr kennt euch: ${o.l * 10} % mehr Geld.</p>` : ""}<button class="btn red" data-act="spsign" data-i="${i}">Unterschreiben</button></div></article>`; }).join("")}</div>`;
  else h = `<section class="pan"><h2>Kein Sponsor in dieser Saison</h2><p style="margin-top:8px">Kurz vor Schluss unterschreibt niemand mehr. Zur neuen Saison liegen wieder drei Angebote auf dem Tisch.</p></section>`;
  return `${h}<h2 style="margin:28px 0 4px">Partner in der Region</h2><p class="mut" style="margin-bottom:14px">Erfüllst du ein Ziel, wächst die Treue. Jeder Stern bringt beim nächsten Vertrag 10 % mehr Geld.</p><div class="spa">${Object.entries(SPONS).map(([k, x]) => `<div class="pan">${sponsorSVG(k)}<div><h3>${x.n}</h3><p class="mut">${x.w}</p>${loyal(S.spl[k] || 0)}</div></div>`).join("")}</div>`;
}

/* ---------- Fankurve: Tormusik, Gesänge, Lautstärke ---------- */
function fanSVG() {
  const r = RNG(17), A = S.club.a, B = S.club.b, F = ["#e2b494", "#c98a5e", "#f0cdb2", "#8a5a38", "#74482c"], c = crestURL(userClub()); let s = "";
  for (let q = 0; q < 5; q++) { let g = ""; for (let i = -1; i < 27; i++) { const x = i * 46 + (q % 2) * 23 + r() * 9, y = 96 + q * 46, f = r.pick(F), col = r.pick([A, A, B, "#28454f", shade(A, -.25)]), up = r() < .4; g += `${up ? `<path d="M${(x + 2).toFixed(0)} ${y + 30}l-7-34M${(x + 34).toFixed(0)} ${y + 30}l7-34" stroke="${f}" stroke-width="8" stroke-linecap="round"/>${r() < .55 ? `<path d="M${(x - 9).toFixed(0)} ${y - 12}q27 12 54 0v12q-27 12-54 0Z" fill="${A}"/><path d="M${(x + 4).toFixed(0)} ${y - 8}v14M${(x + 18).toFixed(0)} ${y - 5}v14M${(x + 32).toFixed(0)} ${y - 8}v14" stroke="${B}" stroke-width="6"/>` : ""}` : ""}<path d="M${(x - 4).toFixed(0)} ${y + 60}q0-38 22-38t22 38Z" fill="${col}"/><circle cx="${(x + 18).toFixed(0)}" cy="${y + 12}" r="12" fill="${f}"/><path d="M${(x + 5).toFixed(0)} ${y + 9}a13 13 0 0 1 26 0Z" fill="${r.pick([A, B, "#12262e", A])}"/>${r() < .5 ? `<ellipse cx="${(x + 18).toFixed(0)}" cy="${y + 18}" rx="3.500" ry="3" fill="#4a1d1c"/>` : ""}`; } s += `<g class="fr" style="--d:${q * .11}s">${g}</g>`; }
  const flag = (x, h, d) => `<g class="fg" style="--d:${d}s;transform-origin:${x}px 300px"><path d="M${x} 300V${h}" stroke="#5f3d24" stroke-width="7"/><path d="M${x} ${h}q46-18 92 0t92 0v104q-46 18-92 0t-92 0Z" fill="${A}"/><path d="M${x} ${h + 36}q46-18 92 0t92 0v30q-46 18-92 0t-92 0Z" fill="${B}"/><image href="${c}" x="${x + 58}" y="${h + 14}" width="74" height="74"/></g>`;
  return `<svg viewBox="0 0 1200 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0H1200V330H0Z" fill="#0f2530"/><path d="M140 0 330 330H-60ZM600 0l210 330H390ZM1060 0l200 330H860Z" fill="#fff" opacity=".07"/>${flag(560, 26, 0)}${flag(930, 14, .5)}${s}<path d="M0 306H1200V330H0Z" fill="#fbfdfd"/><path d="M0 306H1200v6H0Z" fill="${A}"/>
    ${[380, 760].map(x => `<g><path d="M${x} 232h84v66h-84Z" fill="${B}"/><path d="M${x} 232h84v66h-84Z" fill="none" stroke="${A}" stroke-width="8"/><path d="m${x} 240 21 50 21-50 21 50 21-50" fill="none" stroke="${A}" stroke-width="5"/><ellipse cx="${x + 42}" cy="232" rx="42" ry="13" fill="#f4ead4" stroke="${A}" stroke-width="6"/></g>`).join("")}</svg>`;
}
const VOLS = [["fx", "Effekte", "Schüsse, Pfiffe, Karten"], ["hall", "Halle", "Fans, Trommeln, Tormusik"], ["mus", "Musik", "Ruhige Klänge zwischen den Spielen"]];
const mixHTML = () => `<div class="mix">${VOLS.map(([k, n, d]) => `<label><span><b>${n}</b><small>${d}</small></span><input type="range" min="0" max="100" step="5" value="${S.set[k]}" data-vol="${k}" aria-label="Lautstärke ${n}" ${S.set.snd ? "" : "disabled"}><output class="num">${S.set[k]}</output></label>`).join("")}</div>`;
const togHTML = (act, on, n) => `<div class="row"><b>${n}</b><button class="chip sp ${on ? "on" : ""}" data-act="${act}" aria-pressed="${!!on}" style="box-shadow:inset 0 0 0 2px var(--ink)">${on ? "An" : "Aus"}</button></div>`;
function fanScreen() {
  return `<section class="fkv" id="fkv">${fanSVG()}<div><p>Fankurve</p><h2>${esc(S.club.nick)}, ${esc(S.club.nick)}!</h2></div></section>
  <div class="grid" style="margin-top:18px"><section class="pan c7 k"><h2>Deine Tormusik</h2><p class="mut" style="margin:6px 0 12px">Sie läuft bei jedem Heimtor. Alle Melodien sind eigens für dieses Spiel komponiert.</p><ul class="sgs">${Object.entries(SONGS).map(([k, s]) => `<li class="${S.set.song === k ? "on" : ""}"><button class="icb" data-act="songplay" data-k="${k}" aria-label="${s.n} anhören">${I.play}</button><span><b>${s.n}</b><small>${s.d}</small></span>${S.set.song === k ? `<em>Läuft bei Toren</em>` : `<button class="btn gh" data-act="songset" data-k="${k}">Wählen</button>`}</li>`).join("")}</ul></section>
  <div class="c5 k side"><section class="pan"><h2>Fangesänge</h2><p class="mut" style="margin:6px 0 12px">Die Kurve ruft euren Klubnamen, trommelt und klatscht. Im Derby legt sie noch eine Schippe drauf.</p><div class="row wrap" style="gap:8px">${[["name", "Klubname rufen"], ["wave", "Schunkeln"], ["drums", "Trommeln"], ["claps", "Klatschen"], ["organ", "Hallenorgel"]].map(([k, n]) => `<button class="chip" style="background:var(--ice)" data-act="chant" data-k="${k}">${I.note}${n}</button>`).join("")}</div></section>
  <section class="pan"><h2 style="margin-bottom:12px">Mischpult</h2>${mixHTML()}<div style="display:grid;gap:10px;margin-top:14px">${togHTML("snd", S.set.snd, "Ton")}${togHTML("reps", S.set.rep, "Wiederholung nach Toren")}</div></section></div></div>`;
}
function fanJump(d) { const e = $("#fkv"); if (!e || !d) return; e.classList.add("go"); clearTimeout(fanJump.t); fanJump.t = setTimeout(() => e.classList.remove("go"), d * 1000); }

/* ---------- Zentrale: Sponsor auf einen Blick ---------- */
function sponHTML() {
  const s = S.spn; if (!s && !spCan()) return ""; const P = s && SPONS[s.k], a = s ? P.a : "#1b4a3a";
  return `<button class="cmp cs3" data-act="club" data-k="spo" style="--k1:${shade(a, -.3)};--k2:${a}"><span class="ca">${s ? sponsorSVG(s.k) : `<span class="xb">${I.paper}</span>`}</span><span><small>${s ? `Sponsor ${P.n}` : "Sponsorensuche"}</small><b>${s ? s.ok ? "Ziel erreicht!" : s.g === "rank" ? "Ziel läuft" : `${s.c} von ${s.z}` : "Drei Angebote"}</b><span>${s ? spGoal(s) : "Wähle einen Partner für diese Saison."}</span></span></button>`;
}

/* ---------- Bedienung ---------- */
Object.assign(PACT, {
  club: d => { V.cl = d.k; if (d.k === "kit") V.kb = 0; const e = $("#achb"); if (e) e.classList.remove("on"); if ($("#ov .dlg")) closeOv(); if (M || opening) return; go("club"); },
  achc: d => { const r = achClaim(d.k); if (!r) return; save(); Snd.play("coin"); toast(rewardText(r) + " erhalten"); render(1); },
  achall: () => { const n = achOpen(); for (const k in ACH) while (achClaim(k)); save(); Snd.play("rare"); toast(`${n} Belohnungen erhalten`); render(1); },
  news: d => { const x = S.news[+d.i]; if (x) paperDialog(x); }, npx: () => { const e = $("#npo"); if (e) e.remove(); const b = $('.mov [data-act="paper"]'); if (b) b.focus({ preventScroll: true }); },
  kslot: d => { V.ks = d.k; render(1); }, kpart: d => { V.kb = +d.i; render(1); }, kpat: d => { if (kitOpen(d.k)) kitEdit(k => k.p = d.k); }, kcol: d => kitEdit(k => k.c[V.kb] = +d.i), ksty: d => kitEdit(k => k.y = +d.i),
  kwear: d => { S.kit.m = +d.i; save(); Snd.play("tap"); render(1); },
  krnd: () => kitEdit(k => { const R = Math.random, P = Object.keys(PATTERNS).filter(kitOpen), pick = () => Math.floor(R() * KCOL.length); k.p = P[Math.floor(R() * P.length)]; let n = 0; do { k.c = [R() < .45 ? 0 : pick(), R() < .4 ? 1 : pick(), pick()]; } while (n++ < 60 && (colDist(kitHex(k.c[0]), kitHex(k.c[1])) < 130 || colDist(kitHex(k.c[1]), kitHex(k.c[2])) < 90 || colDist(kitHex(k.c[0]), kitHex(k.c[2])) < 70)); k.y = Math.floor(R() * 4); }),
  kres: () => kitEdit(k => { Object.assign(k, newKits()[V.ks]); }),
  spsign: d => { const o = spSign(+d.i); if (!o) return; save(); Snd.play("coin"); render(1); toast(`${SPONS[o.k].n} ist euer neuer Partner`); },
  songplay: d => fanJump(Snd.song(d.k)), songset: d => { S.set.song = d.k; save(); fanJump(Snd.song(d.k)); render(1); fanJump(5); }, chant: d => fanJump(Snd.fan(d.k, 1, tr(S.club.nick))),
  reps: () => { S.set.rep = !S.set.rep; save(); if ($("#ov .dlg")) settingsDialog(); else render(1); },
});
document.addEventListener("input", ev => { const k = ev.target.dataset && ev.target.dataset.vol; if (!k) return; S.set[k] = +ev.target.value; const o = ev.target.parentNode.querySelector("output"); if (o) o.textContent = ev.target.value; Snd.levels(); Snd.music(); });
document.addEventListener("change", ev => { const k = ev.target.dataset && ev.target.dataset.vol; if (!k) return; save(); if (k === "fx") Snd.play("save"); else if (k === "hall") Snd.fan("ooh", .8); });
document.addEventListener("click", () => Snd.music()); // Browser erlauben Musik erst nach dem ersten Tippen
