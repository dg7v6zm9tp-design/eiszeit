// Oberflächen: Ligaleiter mit fünf Ligen, Fundgrenze, Album nach Ligen, Auf- und Abstieg im Saisonbericht
"use strict";
Object.assign(I, { ladder: ic('<path d="M3 21 12 3l9 18ZM7.500 12h9M5 17h14"/>'), scout: ic('<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5M10.500 7.500v6M7.900 9l5.200 3M13.100 9l-5.200 3"/>') });
Object.assign(V, { al: null });
const clubLg = i => i === USER ? S.season.my : lgOf(i);
// Lange Namen dürfen auf schmalen Kacheln an der Wortfuge umbrechen
const softNick = n => n.replace(/^(Papagei|Moschus|Seepferd|Eich|Flaschen|Leucht|Mühl|Milch|Fliegen|Zaun|Bless|Steck|Stein)(?=.{4})/, "$1\u00ad");
// Die tiefste Liga, ab der sich eine Karte finden lässt
const findLg = id => { const p = worldPlayer(id); if (p.legend) return 0; for (let k = LGN - 1; k >= 0; k--) if (p.ovr <= FIND[k].o && p.pot <= FIND[k].p) return k; return 0; };
const rarLg = r => { for (let k = LGN - 1; k > 0; k--) if (canRar(r, k)) return k; return 0; };

/* ---------- Ligaleiter ---------- */
const lgSwitch = lg => `<div class="lgs scrl">${LEAGUES.map((n, i) => `<button class="chip ${lg === i ? "on" : ""}" data-act="lgv" data-k="${i}" aria-pressed="${lg === i}">${lgEmblem(i)}<span>${n}${S.season.my === i ? "<small>deine Liga</small>" : ""}</span></button>`).join("")}</div>`;
function ladderHTML() {
  const s = S.season, my = s.my;
  return `<div class="lgt">${LEAGUES.map((n, k) => { const me = k === my, op = S.tl <= k, F = FIND[k], C = s.lg[k].filter(i => i !== USER); return `<button class="lst ${me ? "mine" : ""} ${op ? "" : "nyt"}" style="--k:${k}" data-act="lgto" data-k="${k}" aria-label="${n}, Tabelle ansehen">${lgLand(k)}<span class="lem">${lgEmblem(k)}</span><span class="ltx"><b>${n}</b><small class="lf">${op ? I.ok : I.lock}${k ? `Karten bis ${F.o}, Potenzial bis ${F.p}` : "Alle Karten, auch Legenden"}</small><span class="lcr">${C.map(i => `<img src="${crestURL(CLUBS[i])}" alt="">`).join("")}</span></span>${me ? `<span class="lme"><img src="${crestURL(userClub())}" alt=""><em>Ihr seid hier</em></span>` : ""}</button>`; }).join("")}</div>`;
}
function ladderScreen() {
  if (!S.seen.lad) { S.seen.lad = 1; save(); } const F = FIND[S.tl], N = FIND[S.tl - 1];
  return `<div class="row wrap" style="margin-bottom:16px"><h2 style="font-size:44px">Die Ligaleiter</h2><p class="mut sp">Fünf Ligen, 40 Klubs und ein sehr weiter Weg nach oben.</p></div>${ladderHTML()}
  <div class="grid" style="margin-top:20px"><section class="pan c6 k"><h3>Auf und ab</h3><ul class="lru"><li>${I.up}<span>Beide Finalisten steigen auf. Es reicht also, das Finale zu erreichen.</span></li><li class="dw">${I.up}<span>Die letzten beiden der Tabelle steigen ab. In der ${LEAGUES[LGN - 1]} steigt niemand ab.</span></li><li>${I.cup}<span>Jede Liga hat einen eigenen Pokal für den Sieger, und je höher die Liga, desto höher die Prämien.</span></li></ul></section>
  <section class="pan c6 k"><h3>Deine Fundgrenze</h3><p style="margin-top:8px">Die besten Spieler des Landes wechseln nur zu Klubs, die weit oben spielen. In Packs, Truhen, auf dem Markt und beim Tauschen findest du zurzeit Karten bis Stärke ${F.o} und Potenzial ${F.p}${N ? "" : ", also alle"}.</p>${N ? `<p style="margin-top:8px"><b>Mit dem Aufstieg in die ${LEAGUES[S.tl - 1]}: Stärke ${N.o}, Potenzial ${N.p}.</b></p>` : ""}<p class="mut" style="margin-top:8px">Einmal erreicht, bleibt die Grenze auch nach einem Abstieg. Training und Schliff heben deine Karten jederzeit darüber hinaus.</p></section></div>`;
}
// Kleine Leiter auf der Zentrale
const ladderMini = () => `<button class="ldr" data-act="liga2" data-k="py" aria-label="Ligaleiter ansehen, ihr spielt in der ${LEAGUES[S.season.my]}">${LEAGUES.map((_, k) => LGN - 1 - k).map(k => `<i class="${k === S.season.my ? "on" : k > S.season.my ? "y" : ""}">${lgEmblem(k)}</i>`).join("")}</button>`;

/* ---------- Fundgrenze im Markt ---------- */
function findHTML() {
  const F = FIND[S.tl], N = FIND[S.tl - 1], x = v => (v - 60) / 40 * 100;
  return `<section class="fdg" style="--a:${LGLOOK[S.tl].a}"><span class="fe">${lgEmblem(S.tl)}</span><div class="fdt"><h3>${N ? `Karten bis Stärke ${F.o}` : "Alle Karten sind im Topf"}</h3><p>${N ? `Dein Ruf reicht für Potenzial bis ${F.p}. In der ${LEAGUES[S.tl - 1]} findest du Karten bis Stärke ${N.o}.` : "Euer Ruf reicht für jeden Spieler des Landes, sogar für Legenden."}</p></div>
  <div class="fs" aria-hidden="true"><span class="fb"><i style="width:${x(F.o)}%"></i></span>${FIND.map((f, k) => `<span class="fm ${k >= S.tl ? "y" : ""}" style="left:${k ? x(f.o) : 100}%">${lgEmblem(k)}<b>${f.o}</b></span>`).join("")}</div><button class="btn lt" data-act="liga2" data-k="py">Ligaleiter</button></section>`;
}
// Ziehungsquoten, wie sie gerade gelten. Was es noch nicht gibt, steht mit der Liga dabei.
const oddsHTML = (O, each = "", l = S.tl) => { const N = oddsNow(O, l); return RARK.filter(r => O[r] || N[r]).map(r => `<dt>${RAR[r].n}${each}</dt><dd>${N[r] ? N[r].toLocaleString("de-DE") + " %" : `ab ${LEAGUES[rarLg(r)]}`}</dd>`).join(""); };
const floorText = (f, l = S.tl) => { const r = floorNow(f, l); return r === "stahl" ? "" : ` Mindestens eine Karte ist ${RAR[r].n} oder besser.`; };
const lockHTML = lg => `<p class="lkd">${lgEmblem(lg)}<span>Ab der <b>${LEAGUES[lg]}</b></span></p>`;
const findNote = id => canFind(id) ? "" : `<div class="fno">${lgEmblem(findLg(id))}<p>${base(id).legend ? `Legenden gibt es erst in der ${LEAGUES[0]}.` : `Noch ist diese Karte zu gut für euren Ruf. Du kannst sie ab der ${LEAGUES[findLg(id)]} finden.`}</p></div>`;

// Im Klub-Pack stehen nur Klubs, von denen du genug Karten finden kannst
function packClubs() {
  const N = clubCounts(), ok = i => N[i].can >= PACKS.klub.size; if (V.packClub == null || !ok(V.packClub)) V.packClub = S.season.lg[S.season.my].concat(...S.season.lg.slice().reverse()).filter(isPro).find(ok);
  return S.season.lg.map((L, l) => `<optgroup label="${LEAGUES[l]}">${L.filter(isPro).sort((a, b) => a - b).map(i => `<option value="${i}" ${i === V.packClub ? "selected" : ""} ${ok(i) ? "" : "disabled"}>${cname(CLUBS[i])}</option>`).join("")}</optgroup>`).reverse().join("");
}

/* ---------- Album: erst die Liga, dann der Klub ---------- */
function albumChips(c) {
  const N = clubCounts(), al = c >= 0 ? c === 7 ? S.season.my : clubLg(c) : V.al, sum = k => S.season.lg[k].filter(isPro).reduce((a, i) => [a[0] + N[i].own, a[1] + N[i].all], [0, 0]);
  return `<div class="scrl alg"><button class="chip ${c === -1 ? "on" : ""}" data-act="aclub" data-i="-1">Alle eigenen</button><button class="chip ${c === -2 ? "on" : ""}" data-act="aclub" data-i="-2">Sonderkarten</button>${LEAGUES.map((n, k) => LGN - 1 - k).map(k => { const [o, a] = sum(k); return `<button class="chip alc ${al === k ? "on" : ""}" data-act="alg" data-k="${k}" aria-pressed="${al === k}">${lgEmblem(k)}<span>${LEAGUES[k]}<small class="num">${o}/${a}</small></span></button>`; }).join("")}</div>
  ${al == null ? "" : `<div class="acl">${S.season.lg[al].filter(isPro).sort((a, b) => a - b).map(i => `<button class="${i === c ? "on" : ""}" data-act="aclub" data-i="${i}" aria-pressed="${i === c}"><img src="${crestURL(CLUBS[i])}" alt=""><b>${softNick(CLUBS[i].nick)}</b><small class="num">${N[i].own}/${N[i].all}</small></button>`).join("")}</div>`}`;
}

/* ---------- Saisonbericht: Auf- und Abstieg, neue Fundgrenze ---------- */
function mvHTML(r) {
  const L = i => `<li class="${i === USER ? "u" : ""}"><img src="${crestURL(clubAt(i))}" alt=""><b>${esc(clubAt(i).nick)}</b></li>`, my = r.my, to = my - (r.mv || 0);
  if (!Array.isArray(r.mvs) || !(my >= 0)) return "";
  const q = r.mv > 0 ? my - 1 : r.mv < 0 ? my : my < LGN - 1 ? my : my - 1, P = r.mvs[q], F = r.fund && FIND[r.fund[1]];
  const head = r.mv ? `<div class="mvt">${lgEmblem(to)}<div><h2>${r.mv > 0 ? "Ihr seid aufgestiegen!" : "Ihr seid abgestiegen"}</h2><p>${r.mv > 0 ? `Willkommen in der ${LEAGUES[to]}. Hier sind die Gegner stärker und die Prämien höher.` : `In der ${LEAGUES[to]} warten andere Gegner. Erreicht ihr das Finale, seid ihr sofort wieder oben.`}</p></div></div>` : "";
  return `<section class="mvb ${r.mv > 0 ? "up" : r.mv < 0 ? "dn" : ""}">${head}${F ? `<div class="mvf">${I.scout}<p><b>${r.fund[1] ? `Neue Fundgrenze: Stärke ${F.o}, Potenzial ${F.p}` : "Keine Fundgrenze mehr"}</b><span>${r.fund[1] ? "Ab sofort stecken stärkere Spieler in Packs, Truhen und auf dem Markt." : "Ab sofort kannst du jeden Spieler des Landes finden, auch Legenden."}</span></p></div>` : ""}
  ${P ? `<div class="mvd"><span><small>In die ${LEAGUES[q]}</small><ul>${P[0].map(L).join("")}</ul></span><i>${I.up}</i><span><small>In die ${LEAGUES[q + 1]}</small><ul>${P[1].map(L).join("")}</ul></span></div>` : ""}
  <details><summary>Wechsel in allen Ligen</summary><ul class="mva">${r.mvs.map((m, k) => `<li>${lgEmblem(k)}<span>${m[0].map(i => `<img src="${crestURL(clubAt(i))}" alt="${esc(clubAt(i).nick)}">`).join("")}</span><i class="u">${I.up}</i><i class="dw">${I.up}</i><span>${m[1].map(i => `<img src="${crestURL(clubAt(i))}" alt="${esc(clubAt(i).nick)}">`).join("")}</span>${lgEmblem(k + 1)}</li>`).join("")}</ul></details></section>`;
}

/* ---------- Neu seit dem letzten Besuch ---------- */
function newsLeagues() {
  S.seen.v7 = 1; save(); const F = FIND[S.tl];
  dialog(`<div class="hgr"><img src="${hildeURL()}" alt=""><div><h2 style="font-size:42px">Neu in Eiszeit</h2><p>Hej! Dein Klub, deine Karten und deine Saison sind alle noch da. Unter der ${LEAGUES[1]} hat sich aber einiges getan:</p></div></div><ul class="how news">${[[I.ladder, "Fünf Ligen", `Taiga-Liga, Fjord-Liga und Teich-Liga sind neu, mit 24 weiteren Klubs und über 500 neuen Karten. Ihr bleibt in der ${LEAGUES[S.season.my]}.`], [I.scout, "Fundgrenze", S.tl ? `Die stärksten Spieler findest du erst weiter oben. Für dich gilt gerade Stärke ${F.o} und Potenzial ${F.p}. Was du schon hast, behältst du.` : "Die stärksten Spieler gibt es nur weit oben. Ihr wart schon ganz oben, für euch gilt keine Grenze."], [I.cup, "Neue Pokale", "Auch die Sieger der drei neuen Ligen bekommen eine Trophäe."], [I.book, "Karrierebuch", "Einige Ziele sind neu geordnet. Was abgehakt war, bleibt abgehakt."]].map(([i, a, b]) => `<li>${i}<span><b>${a}</b> ${b}</span></li>`).join("")}</ul><button class="btn red big" data-act="liga2" data-k="py">Zur Ligaleiter</button>`, "m");
}

Object.assign(PACT, {
  lgto: d => { V.lg = +d.k; V.liga = "tab"; render(); },
  alg: d => { const k = +d.k, L = S.season.lg[k].filter(isPro).sort((a, b) => a - b); V.al = null; V.club = L[0]; render(1); },
});
