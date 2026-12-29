// Oberflächen: Reise mit Nordpfad und Karrierebuch, Polarstern-Cup, Spielzeituhr
"use strict";
Object.assign(I, {
  way: ic('<path d="M12 2v20M5 4h11l3 3-3 3H5ZM19 12H9l-3 3 3 3h10Z"/>'), book: ic('<path d="M12 6C9 3.600 5.500 3.500 2.500 4v14.500c3-.5 6.500-.4 9.500 2 3-2.400 6.500-2.500 9.500-2V4c-3-.5-6.500-.4-9.500 2ZM12 6v14.500"/>'),
  clock: ic('<circle cx="12" cy="12" r="9.500"/><path d="M12 6.500V12l4 2.500"/>'),
});
TABS.splice(TABS.findIndex(t => t[0] === "club"), 0, ["path", "Reise", I.way]);
Object.assign(V, { pt: "map", rg: -1, st: -1 });
const nst = (on, c = "") => `<svg class="nst ${on ? "y" : ""} ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.800 3 6.700 7.300.8-5.400 4.900 1.500 7.200L12 17.700l-6.400 3.700 1.500-7.200L1.700 9.300l7.300-.8Z"/></svg>`;
const nst3 = v => [1, 2, 4].map(b => nst(v & b)).join("");
const starTxt = n => n === 1 ? "1 Stern" : n + " Sterne";
const durTxt = t => t < 3600 ? `${Math.max(1, Math.floor(t / 60))} Min.` : `${Math.floor(t / 3600)} Std. ${Math.floor(t % 3600 / 60)} Min.`;
const curReg = () => { if (V.rg < 0 || !REG[V.rg]) { const n = pathNext(); V.rg = n < 0 ? REG.length - 1 : regOf(n); } return V.rg; };
const curSt = () => { const r = curReg(); if (V.st < 0 || regOf(V.st) !== r) { const n = pathNext(); V.st = n >= 0 && regOf(n) === r ? n : pathWon(r * 8) ? r * 8 + 7 : r * 8; } return V.st; };

SCREEN.path = () => {
  const g = pathGifts();
  return area("path", "Reise", segHTML("ptab", V.pt, [["map", "Nordpfad", g || ""], ["kb", "Karrierebuch", kbDone() ? "!" : ""]]), V.pt === "kb" ? bookScreen() : V.lm === 2 ? pathLineScreen() : mapScreen());
};

/* ---------- Nordpfad: Gegenden, Karte, Station ---------- */
function mapScreen() {
  const r = curReg(), i = curSt(), R = REG[r], P = NODES[r], nx = pathNext(), sh = shards(), last = S.np.st.slice(r * 8, r * 8 + 8).filter(v => v & 1).length, open = r === 0 || pathWon(r * 8 - 1);
  return `<section class="crw">${crownSVG(REG.map((_, k) => pathWon(k * 8 + 7)))}<div><h2>${sh === 6 ? "Die Krone des Nordens ist wieder ganz" : "Die Krone des Nordens"}</h2><p>${sh ? sh === 6 ? "Alle sechs Splitter liegen an ihrem Platz." : sh === 1 ? "1 von 6 Splittern habt ihr schon gefunden." : `${sh} von 6 Splittern habt ihr schon gefunden.` : "Vor langer Zeit zerbrach sie in sechs Splitter. In jeder Gegend liegt einer, und jeder wird bewacht."}</p></div><dl><dt>Sterne</dt><dd>${pathStars()}<small> von ${STARS_ALL}</small></dd></dl></section>
  <div class="rgs scrl">${REG.map((x, k) => { const ok = k === 0 || pathWon(k * 8 - 1), n = pathMsOpen(k).length; return `<button data-act="preg" data-i="${k}" class="rg ${k === r ? "on" : ""} ${ok ? "" : "lk"} ${pathWon(k * 8 + 7) ? "dn" : ""}" aria-pressed="${k === r}"><img src="${regURL(k)}" alt=""><b>${x.n}</b><span>${ok ? `${nst(1)}${regStars(k)}<small>/24</small>` : I.lock}</span>${n ? `<i class="cnt">${n}</i>` : ""}</button>`; }).join("")}</div>
  <section class="mp"><div class="mpt"><h2>${R.n}</h2><p>${R.d}</p></div><div class="mpw" id="mpw"><div class="mpi"><img src="${regURL(r)}" alt="">
    <svg viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true"><path d="${pathLineD(P, 7)}" class="p0"/>${last ? `<path d="${pathLineD(P, Math.min(7, last))}" class="p1"/>` : ""}<path d="${pathLineD(P, 7)}" class="p2"/></svg>
    ${P.map(([x, y], k) => { const j = r * 8 + k, s = STN[j], won = pathWon(j), op = pathOpen(j); return `<button class="nd ${isBoss(j) ? "bs" : ""} ${won ? "w" : op ? "o" : "l"} ${j === i ? "on" : ""} ${j === nx && op ? "nx" : ""}" data-act="pst" data-i="${j}" style="left:${(x / 12).toFixed(2)}%;top:${(y / 5.2).toFixed(2)}%" aria-pressed="${j === i}" aria-label="${s.city}${won ? `, ${starTxt(bitN(S.np.st[j]))}` : op ? ", offen" : ", noch verschlossen"}"><img src="${crestURL(pathClub(j))}" alt="">${won || op ? `<span class="n3">${nst3(S.np.st[j])}</span>` : `<i>${I.lock}</i>`}</button>`; }).join("")}</div></div></section>
  <div class="grid stg">${stationHTML(i, open)}${regionHTML(r)}</div>`;
}
const vsBars = (a, b) => { const w = v => clamp((v - 50) * 2, 6, 100); return `<div class="vsb"><span>Ihr</span><div class="bar"><i style="width:${w(a)}%;background:var(--blue)"></i></div><b>${a}</b><span>Gegner</span><div class="bar"><i style="width:${w(b)}%;background:var(--red)"></i></div><b>${b}</b></div>`; };
const ruleList = i => STN[i].r.map(k => `<li><b>${NRULE[k].n}.</b> ${NRULE[k].t}</li>`).join("");
const goalList = (i, v) => `<ul class="ngl">${["Gewinne das Spiel", ...STN[i].g.map(ngText)].map((t, k) => `<li class="${v & 1 << k ? "y" : ""}">${nst(v & 1 << k)}<span>${t}</span></li>`).join("")}</ul>`;
function stationHTML(i) {
  const s = STN[i], c = pathClub(i), r = regOf(i), k = i % 8, v = S.np.st[i], op = pathOpen(i), won = pathWon(i), bs = isBoss(i), F = pathFilter(i), R = REG[r], prev = i ? STN[i - 1] : null;
  const f = pathTeam(i), u = pathUser(i), cap = bs ? foeCard(poolId(39 + r * 8, 0, "C"), f) : null, fr = pathFirst(i);
  const lock = op ? "" : i && !pathWon(i - 1) ? `Gewinne zuerst bei der Station ${prev.city}.` : `Für das Spiel um den Splitter braucht ihr ${BOSS_NEED} Sterne aus dieser Gegend. Bis jetzt sind es ${bossStars(i)}. Spielt Stationen noch einmal und holt die fehlenden Sterne.`;
  return `<section class="pan c8 k stp ${bs ? "bs" : ""}" id="stp" style="--a:${s.a};--b:${s.b}"><div class="sth"><img src="${crestURL(c)}" alt=""><div><p class="mut">${bs ? "Spiel um den Splitter" : `Station ${k + 1} von 8`}</p><h2>${s.city} ${s.nick}</h2><p class="hsy"><img src="${hildeURL()}" alt="Hilde"><q>${s.t}</q></p></div>${cap ? `<div class="cap">${cardHTML(cap, { foe: 1, sm: 1, club: c })}<small>${bs ? `${R.c.fn} ${R.c.ln}` : ""}</small></div>` : ""}</div>
    ${bs ? `<blockquote><p>${won ? R.q[1] : R.q[0]}</p><cite>${R.c.fn} ${R.c.ln}</cite></blockquote>` : ""}
    <div class="st2"><div><h3>${s.r.length ? s.r.length > 1 ? "Zwei besondere Regeln" : "Besondere Regel" : "Regeln"}</h3><ul class="nrl">${ruleList(i) || "<li>Hier gelten die normalen Regeln.</li>"}</ul>${vsBars(Math.round(u.rating), f.rating)}</div><div><h3>Drei Sterne</h3>${goalList(i, v)}<p class="frw">${won ? `<span class="mut">Jeder weitere Sieg bringt ${40 + 15 * r} Taler, jeder neue Stern Eisspäne.</span>` : `<b>Beim ersten Sieg:</b> ${fr.map(x => `<span>${rewardText(x)}</span>`).join(", ")}${bs ? `, <span>${decoName(REG_DECO[r])}</span>` : ""}`}</p></div></div>
    ${op ? `<div class="row wrap"><button class="btn red big" data-act="pplay" data-i="${i}">${I.play}Aufs Eis</button><button class="btn gh" data-act="pquick" data-i="${i}">Nur Ergebnis</button>${F ? `<button class="btn gh" data-act="pline" data-i="${i}">Aufstellung ändern</button>` : ""}</div>${F && loans(i) ? `<p class="mut" style="margin-top:10px">${loans(i) === 1 ? "Auf einem Platz hilft ein Leihspieler aus" : `Auf ${loans(i)} Plätzen helfen Leihspieler aus`}, weil dir passende Karten fehlen.</p>` : ""}` : `<p class="lck">${I.lock}<span>${lock}</span></p>`}</section>`;
}
const loans = i => { const l = pathLine(i); return [...l.b.flat(), l.g].filter(isLoan).length; };
function regionHTML(r) {
  const R = REG[r], n = regStars(r), can = pathMsOpen(r), won = pathWon(r * 8 + 7);
  return `<section class="pan c4 k rgp"><div class="hsy big"><img src="${hildeURL()}" alt=""><q>${R.t}</q></div><h3>Sterne in dieser Gegend</h3><div class="msb"><div class="bar"><i style="width:${n / 24 * 100}%"></i></div><b class="num">${n}<small>/24</small></b></div>
  <ul class="msl">${PATH_MS.map((m, k) => { const got = S.np.ms.includes(r * 3 + k), ok = can.includes(k), w = pathMsReward(r, k); return `<li class="${got ? "got" : ok ? "ok" : ""}"><span class="pi">${rwIcon(w)}</span><span><b>${rewardText(w)}</b><small>${m} Sterne</small></span>${ok ? `<button class="btn red" data-act="pms" data-i="${r}" data-k="${k}">Abholen</button>` : got ? `<em>${I.ok}</em>` : ""}</li>`; }).join("")}
  <li class="${won ? "got" : ""}"><span class="pi">${decoPrev(REG_DECO[r])}</span><span><b>${decoName(REG_DECO[r])}</b><small>Für den Splitter</small></span>${won ? `<em>${I.ok}</em>` : ""}</li></ul></section>`;
}
function pathLineScreen() {
  const s = STN[S.np.lk], F = s && s.r.find(k => NRULE[k].f); if (!F || !S.np.line) { V.lm = 0; return mapScreen(); }
  return `<div class="row wrap" style="margin-bottom:14px"><button class="btn" data-act="pback">Zurück zur Station</button><p class="mut"><span>${s.city}:</span> <span>${NRULE[F].t}</span></p></div>${lineScreen()}`;
}
// Karte so schieben, dass die gewählte Station zu sehen ist
function pathScroll(soft) { const w = $("#mpw"), e = w && $(".nd.on"); if (!e || w.scrollWidth <= w.clientWidth + 2) return; const x = e.offsetLeft - w.clientWidth / 2; if (soft != null) { w.scrollLeft = soft; w.scrollTo({ left: x, behavior: "smooth" }); } else w.scrollLeft = x; }

/* ---------- Vor und nach dem Spiel ---------- */
function pathIntro(x) {
  const i = x.path, s = STN[i], r = regOf(i), bs = isBoss(i), v = S.np.st[i], R = REG[r];
  mov(`<div class="pin"><img src="${crestURL(pathClub(i))}" alt=""><div><p class="mut">${bs ? "Spiel um den Splitter" : `${R.n}, Station ${i % 8 + 1}`}</p><h2>${s.city} ${s.nick}</h2></div></div>${bs ? `<blockquote><p>${v & 1 ? R.q[1] : R.q[0]}</p><cite>${R.c.fn} ${R.c.ln}</cite></blockquote>` : ""}${s.r.length ? `<ul class="nrl">${ruleList(i)}</ul>` : ""}<h3 style="margin:14px 0 4px">Drei Sterne</h3>${goalList(i, v)}<button class="btn red big" style="width:100%;margin-top:16px" data-act="mstay">Los geht's</button>`, "s");
}
const pathGoals = o => `<div class="pgo">${["Sieg", ...STN[o.i].g.map(ngText)].map((t, k) => { const y = k ? o.win && o.hit[k - 1] : o.win, had = o.old & 1 << k; return `<div class="${y || had ? "y" : ""} ${o.add & 1 << k ? "nw" : ""}" style="--i:${k}">${nst(y || had)}<span>${t}</span></div>`; }).join("")}</div>`;
function pathLines(o) {
  const s = STN[o.i], L = [];
  if (o.win) L.push(`<b>${o.boss ? `Splitter ${o.shard} von 6 gehört euch!` : `Sieg bei: ${s.city} ${s.nick}.`}</b> ${o.r.map(r => `<span>${rewardText(r)}</span>`).join(", ")}${o.chips ? `, <span>${o.chips === 1 ? "1 Eisspan" : o.chips + " Eisspäne"}</span>` : ""}.`);
  else L.push("<b>Diesmal nicht.</b> Am Nordpfad kostet eine Niederlage nichts. Du kannst es sofort noch einmal versuchen.");
  if (pathMsOpen(regOf(o.i)).length) L.push("<b>Eine Sternen-Belohnung</b> wartet auf der Karte.");
  return L;
}
function starLines(o) {
  return [`<b>${o.title ? "Der Polarstern gehört euch!" : o.med ? o.med === 2 ? "Silber im Polarstern-Cup!" : "Bronze im Polarstern-Cup!" : o.over ? "Für euch ist der Cup vorbei." : o.r > 1 ? "Ihr steht im Halbfinale!" : o.win ? "Ein Sieg gegen die Besten." : "Noch ist alles möglich."}</b> ${nf(o.coins)} Taler Prämie.${o.p ? ` Dazu ein ${PACKS[o.p].n}.` : ""}`];
}
let _after = null; // läuft, sobald der offene Dialog geschlossen wird
function pathAfter(o) {
  if (!o) return false; const nx = pathNext(); if (o.first && nx >= 0) { V.st = nx; V.rg = regOf(nx); } else { V.st = o.i; V.rg = regOf(o.i); }
  if (!o.boss) return false; const r = regOf(o.i), R = REG[r], N = REG[r + 1]; render(); Snd.play("aurora");
  _after = () => { if (spQueue.length) showSpecial(); };
  dialog(`<div class="shd"><div class="crx">${crownSVG(REG.map((_, k) => pathWon(k * 8 + 7)), r)}</div><h2>${N ? `Splitter ${o.shard} von 6` : "Die Krone ist wieder ganz!"}</h2><blockquote><p>${R.q[1]}</p><cite>${R.c.fn} ${R.c.ln}</cite></blockquote><p>Neu in deiner Werkstatt: <b>${decoName(REG_DECO[r])}</b></p>${N ? `<div class="nxr"><img src="${regURL(r + 1)}" alt=""><div><small>Als Nächstes</small><h3>${N.n}</h3><p>${N.d}</p></div></div>` : `<p>Alle sechs Gegenden sind bereist. Auf der Karte warten noch Sterne, und das Karrierebuch hat auch noch leere Zeilen.</p>`}<button class="btn red big" data-act="close">${N ? "Weiter nach Norden" : "Zurück zur Karte"}</button></div>`, "m");
  return true;
}

/* ---------- Karrierebuch ---------- */
function bookScreen() {
  const K = S.kb, c = K.c, C = CHAP[c], pc = journey(), all = kbDone();
  const clock = `<dl class="kst"><div><dt>Spielzeit</dt><dd>${durTxt(K.t)}</dd>${K.old ? "<small>seit dem letzten großen Update</small>" : ""}</div><div><dt>Spiele</dt><dd>${nf(S.st.gp)}</dd></div><div><dt>Saisons</dt><dd>${S.season.n}</dd></div><div><dt>Eure Reise</dt><dd>${pc} %</dd></div></dl>`;
  const book = C ? `<section class="bok"><div class="pgl"><p>Kapitel ${c + 1} von ${CHAP.length}</p><h2>${C.n}</h2><div class="vig">${chapSVG(c)}</div><p class="hsy"><img src="${hildeURL()}" alt="Hilde"><q>${C.t}</q></p></div><div class="pgr"><ul class="kgl">${C.g.map((g, i) => { const ok = K.d >> i & 1, now = Math.min(g[1], kgNow(g)), one = g[1] === 1 || kgOnce(g); return `<li class="${ok ? "y" : ""}"><i>${ok ? I.ok : ""}</i><span><b>${kgText(g)}</b>${ok || one ? "" : `<span class="bar"><i style="width:${now / g[1] * 100}%"></i></span>`}</span>${ok ? "" : one ? `<button class="btn gh" data-act="kgo" data-k="${g[0]}">Hin</button>` : `<em class="num">${nf(now)}<small>/${nf(g[1])}</small></em>`}</li>`; }).join("")}</ul><div class="krw"><span>${C.r.map(r => `<span class="pi">${rwIcon(r)}</span>`).join("")}</span><p><small>Belohnung</small>${C.r.map(r => `<b>${rewardText(r)}</b>`).join(", ")}</p>${all ? `<button class="btn red big" data-act="kbc">Seite umblättern</button>` : ""}</div></div></section>`
    : `<section class="bok"><div class="pgl"><p>Alle ${CHAP.length} Kapitel</p><h2>Das Buch ist voll</h2><div class="vig">${chapSVG(9)}</div></div><div class="pgr"><p class="hsy big"><img src="${hildeURL()}" alt="Hilde"><q>Ich habe jede Zeile aufgehoben. Die Krone steht im Vereinsheim, und ihr habt immer noch Lust auf Eis. Genau so habe ich mir das vorgestellt.</q></p>${pathStars() < STARS_ALL ? `<p style="margin-top:16px">Am Nordpfad fehlen noch ${STARS_ALL - pathStars() === 1 ? "1 Stern" : STARS_ALL - pathStars() + " Sterne"}.</p>` : `<p style="margin-top:16px">Sogar alle ${STARS_ALL} Sterne am Nordpfad gehören euch.</p>`}<button class="btn" style="margin-top:14px" data-act="kbfin">Noch einmal ansehen</button></div></section>`;
  return `${book}${clock}<h2 style="margin:26px 0 12px">Alle Kapitel</h2><ol class="chl">${CHAP.map((x, i) => `<li class="${i < c ? "y" : i === c ? "on" : ""}"><span class="vig">${i <= c ? chapSVG(i) : I.lock}</span><div><small>Kapitel ${i + 1}</small><b>${x.n}</b></div>${i < c ? `<em>${I.ok}</em>` : ""}</li>`).join("")}</ol>`;
}
// Wohin ein Ziel aus dem Karrierebuch führt
const KGO = { coach: () => { V.team = "coach"; go("team"); }, star2: () => { V.team = "coach"; go("team"); }, team: () => { V.team = "line"; go("team"); }, level: () => { V.team = "line"; go("team"); }, build: () => { V.team = "arena"; go("team"); }, path: () => { V.pt = "map"; render(); }, stars: () => { V.pt = "map"; render(); }, boss: () => { V.pt = "map"; render(); }, cup: () => { V.liga = "cup"; go("liga"); }, ev: () => { V.liga = "ev"; go("liga"); }, psw: () => { V.liga = "star"; go("liga"); }, psr: () => { V.liga = "star"; go("liga"); }, po: () => { V.liga = "po"; go("liga"); }, lg: () => { V.liga = "py"; go("liga"); }, leg: () => go("album"), cards: () => go("packs"), ach: () => { V.cl = "ach"; go("club"); } };
function finale() {
  const K = S.kb, st = S.st, D = [["Spielzeit", durTxt(K.t)], ["Spiele", nf(st.gp)], ["Siege", nf(st.w)], ["Tore", nf(st.gf)], ["Titel", st.titles + (st.cups || 0) + S.ct.pc], ["Sterne", `${pathStars()}/${STARS_ALL}`]];
  dialog(`<div class="fin2"><div class="crx">${trophySVG("krone")}</div><h2>Die Krone des Nordens</h2><p>Vom zugefrorenen Teich bis hierher: ${esc(cname(userClub()))} hat alle zehn Kapitel geschrieben. Hilde wischt sich eine Träne weg und behauptet, es sei der Wind.</p><dl>${D.map(([a, b], i) => `<div style="--i:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><p class="mut">Dein Klub spielt weiter, so lange du möchtest. Es warten neue Saisons, neue Talente und vielleicht noch ein paar Sterne.</p><button class="btn red big" data-act="close">Weiter geht's</button></div>`, "m");
}

/* ---------- Polarstern-Cup ---------- */
const PS_ROUNDS = ["1. Gruppenspiel", "2. Gruppenspiel", "3. Gruppenspiel", "Halbfinale", "Finale"], starIMG = i => `<img src="${crestURL(starClub(i))}" alt="">`, starNick = i => esc(starClub(i).nick);
function starScreen() {
  const N = S.ps, live = starLive(), won = S.ct.pc;
  const head = (t, p, x = "") => `<section class="nth psh"><div class="nfl" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7].map(starIMG).join("")}</div><div class="nt1"><p>${STAR}${live ? `, Saison ${N.n}` : ""}</p><h2>${t}</h2><p class="nt2">${p}</p>${x}</div><div class="nt3">${trophySVG("stern", !(live && N.med === 1) && !won)}</div></section>`;
  if (!live) return `${head(S.psq ? "Ihr seid dabei!" : "Der Cup der Besten", S.psq ? "In der nächsten Saison spielt ihr gegen sieben Klubs aus sieben Ländern." : `Acht Klubs aus acht Ländern spielen um den Polarstern. Dabei ist, wer in der ${LEAGUES[0]} die Hauptrunde unter den ersten zwei beendet oder Meister wird. Auch der Sieg im Nordlicht-Pokal reicht, wenn ihr in einer der beiden obersten Ligen spielt.`)}${starQual() && !S.psq ? `<p class="lck gd">${I.ok}<span>Die Qualifikation für die nächste Saison habt ihr schon sicher.</span></p>` : ""}<h2 style="margin:28px 0 14px">Die sieben Gegner</h2><div class="nas">${STARS.map((c, i) => i ? starCard(i) : starCard(0)).join("")}</div>`;
  const op = starOpen(), p = N.on ? starPair() : null, foe = p ? starFoeTeam(starFoe()) : null, U = userTeam(), out = !N.on;
  const t = N.med === 1 ? "Der Polarstern gehört euch!" : N.med === 2 ? "Silber im Polarstern-Cup" : N.med === 3 ? "Bronze im Polarstern-Cup" : out ? "Aus nach der Gruppe" : `${PS_ROUNDS[N.r]} gegen ${foe.club.nick}`;
  const tx = N.med === 1 ? "Ihr seid der beste Klub der nördlichen Welt. Der Stern steht in eurer Vitrine." : out ? `Den Cup holt: ${starNick(N.win)}. Qualifiziert euch wieder und greift neu an.` : op ? `Ihr habt Stärke ${U.rating}, der Gegner ${foe.rating}.${N.r > 2 ? " Wer verliert, ist raus." : " Die ersten beiden jeder Gruppe kommen weiter."}` : `Das Spiel steigt nach Spieltag ${STAR_DAYS[N.r]}.`;
  return `${head(t, tx, op ? `<div class="row wrap" style="margin-top:16px"><button class="btn red big" data-act="starplay">${I.play}Aufs Eis</button><button class="btn lt" data-act="starquick">Nur Ergebnis</button></div>` : "")}${starTables()}`;
}
const starCard = i => `<div class="pan na">${starIMG(i)}<div><h3>${STARS[i].city} ${STARS[i].nick}</h3><p class="mut">aus ${NATIONS[STARS[i].nat].n}</p></div></div>`;
function starTables() {
  const N = S.ps, row = (i, a, b) => i == null ? `<span><em>offen</em></span>` : `<span class="${a == null ? "" : a > b ? "w" : "l"} ${i === USER ? "u" : ""}">${starIMG(i)}${starNick(i)}<b>${a == null ? "" : a}</b></span>`;
  const tie = (r, k) => { const p = (N.ko[r - 3] || [])[k], g = N.r > r ? N.gm[r][k] : null; return `<div class="tie ${p && p.includes(USER) ? "me" : ""}">${row(p && p[0], g && g[2], g && g[3])}${row(p && p[1], g && g[3], g && g[2])}</div>`; }, last = N.r ? N.gm[N.r - 1] : null;
  return `<div class="grid" style="margin-top:18px">${[0, 1].map(g => `<section class="pan c6 k"><h3 style="margin-bottom:6px">Gruppe ${g ? "B" : "A"}</h3><table class="ntb"><thead><tr><th></th><th>Klub</th><th>Sp</th><th>Tore</th><th>Pkt</th></tr></thead><tbody>${starTable(g).map((t, k) => `<tr class="${t.i === USER ? "me" : ""} ${k === 2 ? "cut" : ""}"><td>${k + 1}</td><td><span class="t">${starIMG(t.i)}<span>${starNick(t.i)}</span></span></td><td>${t.gp}</td><td>${t.gf}:${t.ga}</td><td class="big">${t.p}</td></tr>`).join("")}</tbody></table></section>`).join("")}
    <section class="pan c8 k"><h3 style="margin-bottom:12px">Endrunde</h3><div class="nko"><div><small>Halbfinale</small>${tie(3, 0)}${tie(3, 1)}</div><div><small>Finale</small>${tie(4, 0)}</div><div class="nkw">${N.win >= 0 ? `${starIMG(N.win)}<b>${starNick(N.win)}</b><small>Gold</small>` : trophySVG("stern", 1)}</div></div></section>
    <section class="pan c4 k"><h3 style="margin-bottom:8px">${last ? PS_ROUNDS[N.r - 1] : "Prämien"}</h3>${last ? `<ul class="res">${last.map(([a, b, x, y, o]) => `<li>${starIMG(a)}<span>${starNick(a)} – ${starNick(b)}</span><b>${x}:${y}${o ? " n. V." : ""}</b></li>`).join("")}</ul>` : `<dl class="ndl"><dt>Gruppensieg je Spiel</dt><dd>${nf(STAR_PRIZE[0])} Taler</dd><dt>Halbfinale</dt><dd>${nf(STAR_PRIZE[3])} Taler</dd><dt>Finale</dt><dd>${nf(STAR_PRIZE[4])} Taler</dd><dt>Bronze</dt><dd>${PACKS.flut.n}</dd><dt>Silber</dt><dd>${PACKS.nacht.n}</dd><dt>Gold</dt><dd>${PACKS.polarlicht ? PACKS.polarlicht.n : CHESTS.polarlicht.n}</dd></dl>`}</section></div>`;
}

/* ---------- Kacheln in der Zentrale ---------- */
function starTile() {
  if (!starLive()) return ""; const N = S.ps, op = starOpen(); if (!N.on && !N.med) return "";
  return `<button class="ntl psh" data-act="liga2" data-k="star"><span class="nfl">${trophySVG("stern")}</span><span><small>${STAR}</small><b>${N.med ? ["Der Polarstern gehört euch!", "Silber im Polarstern-Cup", "Bronze im Polarstern-Cup"][N.med - 1] : op ? `${PS_ROUNDS[N.r]} gegen ${STARS[starFoe()].nick}` : `${PS_ROUNDS[N.r]} nach Spieltag ${STAR_DAYS[N.r]}`}</b></span>${op ? `<span class="btn red">Zum Spiel</span>` : ""}</button>`;
}
function roadTile() {
  const nx = pathNext(), r = nx < 0 ? 5 : regOf(nx), g = pathGifts(), K = S.kb, C = CHAP[K.c], d = kbDone(), op = nx >= 0 && pathOpen(nx);
  return `<button class="rdt" data-act="path2" data-k="map"><img src="${regURL(r)}" alt=""><span><small>Nordpfad, ${REG[r].n}</small><b>${nx < 0 ? "Alle Stationen bereist" : op ? isBoss(nx) ? "Spiel um den Splitter" : `Nächste Station: ${STN[nx].city}` : `Noch ${BOSS_NEED - bossStars(nx)} Sterne bis zum Splitter`}</b><em>${nst(1)}${pathStars()}<i>${crownSVG(REG.map((_, k) => pathWon(k * 8 + 7)))}</i></em></span>${g ? `<i class="cnt">${g}</i>` : ""}</button>
  <button class="rdt kb" data-act="path2" data-k="kb"><span class="vig">${chapSVG(Math.min(9, K.c))}</span><span><small>${C ? `Karrierebuch, Kapitel ${K.c + 1}` : "Karrierebuch"}</small><b>${C ? d ? "Kapitel geschafft!" : C.n : "Das Buch ist voll"}</b><em class="dts">${C ? C.g.map((_, i) => `<i class="${K.d >> i & 1 ? "y" : ""}"></i>`).join("") : ""}</em></span>${d ? `<i class="cnt">!</i>` : ""}</button>`;
}

/* ---------- Neu seit dem letzten Besuch ---------- */
function newsPath() {
  S.seen.v6 = 1; save();
  dialog(`<div class="hgr"><img src="${hildeURL()}" alt=""><div><h2 style="font-size:42px">Neu in Eiszeit</h2><p>Hej! Dein Klub, deine Karten und deine Saison sind alle noch da. Ich habe die Landkarte vom Dachboden geholt, und das hier ist dazugekommen:</p></div></div><ul class="how news">${[[I.way, "Nordpfad", "Sechs Gegenden, 48 Stationen mit eigenen Regeln und 144 Sterne. Hol die Splitter der alten Krone zurück."], [I.book, "Karrierebuch", "Zehn Kapitel führen vom Teich bis zur Krone des Nordens."], [I.cup, STAR, "Wer oben mitspielt, trifft auf die besten Klubs aus sieben Ländern."], [I.up, "Mehr Zeit zum Wachsen", "Karten entwickeln sich ruhiger, seltene Karten bleiben länger etwas Besonderes. Was du schon hast, behältst du."]].map(([i, a, b]) => `<li>${i}<span><b>${a}</b> ${b}</span></li>`).join("")}</ul><button class="btn red big" data-act="newsp">Zur Landkarte</button>`, "m");
}

/* ---------- Spielzeit: zählt nur, wenn das Spiel sichtbar ist und jemand spielt ---------- */
let _seen = 0, _clk = 0; const CLK = 5;
for (const e of ["pointerdown", "keydown", "wheel", "touchmove"]) addEventListener(e, () => { _seen = Date.now(); }, { passive: true });
setInterval(() => { if (!S || !S.kb || document.hidden || TUT.on || !(M && !M.paused) && Date.now() - _seen > 60000) return; S.kb.t += CLK; if (++_clk % 12 === 0) save(); }, CLK * 1000);

/* ---------- Bedienung ---------- */
function pathStart(i, quick) {
  if (!STN[i] || !pathOpen(i)) return; if (!pathFilter(i) && !lineOK()) { V.team = "line"; go("team"); return toast("Deine Aufstellung hat noch Lücken"); }
  V.st = i; V.rg = regOf(i); const T = pathTeam(i); if (quick) quickMatch("path", T); else playMatch(T, "path");
}
Object.assign(PACT, {
  ptab: d => { V.pt = d.k; V.lm = 0; render(); }, path2: d => { V.pt = d.k; V.rg = V.st = -1; go("path"); },
  preg: d => { V.rg = +d.i; V.st = -1; const w = $(".rgs").scrollLeft; render(1); const e = $(".rgs"); if (e) e.scrollLeft = w; Snd.play("tap"); },
  pst: d => { const w = $("#mpw").scrollLeft; V.st = +d.i; Snd.play("tap"); render(1); pathScroll(w); const p = $("#stp"), b = p.getBoundingClientRect(); if (b.top > innerHeight * .62) scrollBy({ top: b.top - innerHeight * .42, behavior: "smooth" }); },
  pplay: d => pathStart(+d.i), pquick: d => pathStart(+d.i, 1),
  pline: d => { pathLine(+d.i); if (S.np.lk !== +d.i) return; V.lm = 2; V.block = 0; render(); }, pback: () => { V.lm = 0; save(); render(); },
  pms: d => { const w = pathMsClaim(+d.i, +d.k); if (!w) return; save(); Snd.play("coin"); render(1); toast(rewardText(w) + " erhalten"); },
  kgo: d => { (KGO[d.k] || (() => go("home")))(); },
  kbc: () => { const x = kbClaim(); if (!x) return; const f = achFresh(); save(); Snd.play("aurora"); render(); if (x.end) { _after = () => { if (f.length) achPop(f); }; return finale(); } if (f.length) achPop(f);
    dialog(`<div style="text-align:center"><p class="mut">Kapitel ${x.c + 1} geschafft</p><h2 style="font-size:44px">${x.C.n}</h2><ul class="pgs">${x.C.r.map((r, i) => `<li style="--i:${i}"><span class="pi">${rwIcon(r)}</span><b>${rewardText(r)}</b></li>`).join("")}</ul>${x.C.r.some(r => r.p) ? `<p class="mut" style="margin-bottom:14px">Packs und Truhen liegen im Markt bei deinen Belohnungen.</p>` : ""}<p style="margin-bottom:16px">Als Nächstes: <b>${CHAP[x.c + 1].n}</b></p><button class="btn red big" data-act="close">Weiter</button></div>`, "m"); },
  kbfin: finale, newsp: () => { closeOv(); V.pt = "map"; go("path"); },
  starplay: () => startStar(), starquick: () => startStar(1),
});
function startStar(quick) { if (!starOpen()) return; if (!lineOK()) return toast("Deine Aufstellung hat noch Lücken"); const T = starFoeTeam(starFoe()); if (quick) quickMatch("star", T); else playMatch(T, "star"); }
