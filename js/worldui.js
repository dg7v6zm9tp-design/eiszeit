// Oberflächen: Ligawechsel, Weltfrostspiele, Eispass, Kartenwerkstatt, Kacheln der Zentrale
"use strict";
Object.assign(V, { lg: null, dk: null, dt: "f" });

/* ---------- Zwei Ligen ---------- */
const lgSwitch = lg => `<div class="lgs">${LEAGUES.map((n, i) => `<button class="chip ${lg === i ? "on" : ""}" data-act="lgv" data-k="${i}" aria-pressed="${lg === i}">${n}${S.season.my === i ? "<small>deine Liga</small>" : ""}</button>`).join("")}</div>`;
// Kopf des Saisonberichts bei Auf- und Abstieg
function mvHTML(r) {
  const L = i => `<li class="${i === USER ? "u" : ""}"><img src="${crestURL(clubAt(i))}" alt=""><b>${esc(clubAt(i).nick)}</b></li>`; if (!r.auf || !r.auf.length) return "";
  return `<section class="mvb ${r.mv > 0 ? "up" : r.mv < 0 ? "dn" : ""}">${r.mv ? `<h2>${r.mv > 0 ? "Ihr seid aufgestiegen!" : "Ihr seid abgestiegen"}</h2><p>${r.mv > 0 ? `Willkommen in der ${LEAGUES[0]}. Hier sind die Gegner stärker und die Prämien höher.` : `In der ${LEAGUES[1]} warten andere Gegner. Erreicht ihr das Finale, seid ihr sofort wieder oben.`}</p>` : ""}<div><span><small>Steigen auf</small><ul>${r.auf.map(L).join("")}</ul></span><i>${I.up}</i><span><small>Steigen ab</small><ul>${r.ab.map(L).join("")}</ul></span></div></section>`;
}

/* ---------- Weltfrostspiele ---------- */
const flagIMG = i => `<img src="${crestURL(natClub(i))}" alt="">`;
const natNext = () => S.natl ? S.natl + 3 : 2;
function natScreen() {
  const N = S.nat, live = natLive(), won = S.tro.filter(t => t.k === "land").length;
  const head = (t, p, x = "") => `<section class="nth"><div class="nfl" aria-hidden="true">${NATIONS.map((_, i) => flagIMG(i)).join("")}</div><div class="nt1"><p>${NAT_NAME}${live ? `, Saison ${N.n}` : ""}</p><h2>${t}</h2><p class="nt2">${p}</p>${x}</div><div class="nt3">${trophySVG("land", !(live && N.med === 1) && !won)}</div></section>`;
  const cnt = NATIONS.map((_, i) => natMine(i).length);
  if (!live) return `${head(`Zurück in Saison ${natNext()}`, `Alle drei Jahre treffen sich acht Länder in ${NAT_CITY}. Dann führst du eine Auswahl aufs Eis: deine eigenen Karten aus dem Land, dazu die besten Spieler der Liga.`)}<h2 style="margin:28px 0 14px">Die acht Länder</h2><div class="nas">${NATIONS.map((x, i) => `<div class="pan na">${flagIMG(i)}<div><h3>${x.n}</h3><p class="mut">${x.t}</p><p><b>${cnt[i] === 1 ? "1 Karte" : cnt[i] + " Karten"}</b> im Album</p></div></div>`).join("")}</div>`;
  if (N.me < 0) {
    if (!N.on) return `${head(`${NATIONS[N.win].n} holt Gold`, "Diesmal warst du nicht dabei. In drei Jahren geht es wieder los.")}${natTables()}`;
    const R = NATIONS.map((_, i) => natUser(i).rating), top = Math.max(...R);
    return `${head("Für wen spielst du?", `Acht Länder, zwei Gruppen, ein Finale. Du trainierst eine Auswahl, zusammengestellt aus deinen Karten und den besten Spielern des Landes. Die Spiele liegen zwischen deinen Ligaspielen, los geht es ${S.season.day >= NAT_DAYS[0] || S.season.phase !== "reg" ? "sofort" : `nach Spieltag ${NAT_DAYS[0]}`}.`)}
    <div class="nas pk2">${NATIONS.map((x, i) => `<article class="pan na n2" style="--a:${x.a};--b:${x.b};--i:${inkOn(x.a)}"><div class="nk">${jerseySVG(natClub(i), { flat: 1 })}${flagIMG(i)}</div><h3>${x.n}</h3><p class="mut">${x.t}</p><dl><dt>Stärke</dt><dd>${R[i]}${R[i] === top ? " <small>Favorit</small>" : ""}</dd><dt>Eigene Karten</dt><dd>${cnt[i]}</dd></dl>${i > 5 ? `<p class="und">Außenseiter: 50 % mehr Prämie</p>` : ""}<button class="btn red" data-act="natpick" data-i="${i}">Auswahl übernehmen</button></article>`).join("")}</div>`;
  }
  const me = natClub(N.me), op = natOpen(), p = N.on ? natPair() : null, foe = p ? natTeam(natFoe()) : null, U = natUser(), out = !N.on;
  const t = N.med === 1 ? "Gold für " + me.nick : N.med === 2 ? "Silber für " + me.nick : N.med === 3 ? "Bronze für " + me.nick : out ? "Aus nach der Gruppe" : `${NAT_ROUNDS[N.r]} gegen ${foe.club.nick}`;
  const tx = N.med === 1 ? "Ganz oben auf dem Treppchen. Die Weltfrost-Krone steht in deiner Vitrine." : out ? `Gold holt ${NATIONS[N.win].n}. In drei Jahren greift ihr wieder an.` : op ? `Deine Auswahl hat Stärke ${U.rating}, der Gegner ${foe.rating}.${N.r > 2 ? " Wer verliert, ist raus." : " Die ersten beiden jeder Gruppe kommen weiter."}` : `Das Spiel steigt nach Spieltag ${NAT_DAYS[N.r]}.`;
  return `${head(t, tx, op ? `<div class="row wrap" style="margin-top:16px"><button class="btn red big" data-act="natplay">${I.play}Aufs Eis</button><button class="btn lt" data-act="natquick">Nur Ergebnis</button></div>` : "")}${natTables()}
  <section class="pan" style="margin-top:18px"><div class="row wrap"><h2>Deine Auswahl für ${me.nick}</h2><span class="sp mut">Stärke ${U.rating}</span></div><p class="mut" style="margin:6px 0 14px">Jede Karte aus ${me.nick}, die du neu bekommst oder trainierst, macht die Auswahl stärker.</p><div class="evt">${(L => [...L.b.flat(), L.g])(natLine(N.me, 1)).map(id => cardHTML(player(id), { sm: 1, nat: N.me, ...(S.own[id] || S.world[id] ? { act: "detail" } : {}), tag: S.own[id] ? "Deine" : "" })).join("")}</div></section>`;
}
function natTables() {
  const N = S.nat, row = (i, a, b) => i == null ? `<span><em>offen</em></span>` : `<span class="${a == null ? "" : a > b ? "w" : "l"} ${i === N.me ? "u" : ""}">${flagIMG(i)}${NATIONS[i].n}<b>${a == null ? "" : a}</b></span>`;
  const tie = (r, k) => { const p = (N.ko[r - 3] || [])[k], g = N.r > r ? N.gm[r][k] : null; return `<div class="tie ${p && p.includes(N.me) ? "me" : ""}">${row(p && p[0], g && g[2], g && g[3])}${row(p && p[1], g && g[3], g && g[2])}</div>`; };
  const last = N.r ? N.gm[N.r - 1] : null;
  return `<div class="grid" style="margin-top:18px">${[0, 1].map(g => `<section class="pan c6 k"><h3 style="margin-bottom:6px">Gruppe ${g ? "B" : "A"}</h3><table class="ntb"><thead><tr><th></th><th>Land</th><th>Sp</th><th>Tore</th><th>Pkt</th></tr></thead><tbody>${natTable(g).map((t, k) => `<tr class="${t.i === N.me ? "me" : ""} ${k === 2 ? "cut" : ""}"><td>${k + 1}</td><td><span class="t">${flagIMG(t.i)}<span>${NATIONS[t.i].n}</span></span></td><td>${t.gp}</td><td>${t.gf}:${t.ga}</td><td class="big">${t.p}</td></tr>`).join("")}</tbody></table></section>`).join("")}
    <section class="pan c8 k"><h3 style="margin-bottom:12px">Endrunde</h3><div class="nko"><div><small>Halbfinale</small>${tie(3, 0)}${tie(3, 1)}</div><div><small>Finale</small>${tie(4, 0)}</div><div class="nkw">${N.win >= 0 ? `${flagIMG(N.win)}<b>${NATIONS[N.win].n}</b><small>Gold</small>` : trophySVG("land", 1)}</div></div></section>
    <section class="pan c4 k"><h3 style="margin-bottom:8px">${last ? NAT_ROUNDS[N.r - 1] : "Prämien"}</h3>${last ? `<ul class="res">${last.map(([a, b, x, y, o]) => `<li>${flagIMG(a)}<span>${NATIONS[a].n} – ${NATIONS[b].n}</span><b>${x}:${y}${o ? " n. V." : ""}</b></li>`).join("")}</ul>` : `<dl class="ndl"><dt>Gruppensieg je Spiel</dt><dd>${nf(NAT_PRIZE[0])} Taler</dd><dt>Halbfinale</dt><dd>${nf(NAT_PRIZE[3])} Taler</dd><dt>Finale</dt><dd>${nf(NAT_PRIZE[4])} Taler</dd><dt>Bronze</dt><dd>${PACKS.kabine.n}</dd><dt>Silber</dt><dd>${PACKS.flut.n}</dd><dt>Gold</dt><dd>${PACKS.nacht.n}</dd></dl>`}</section></div>`;
}

/* ---------- Eispass ---------- */
// Kleine Vorschau einer Verzierung auf einer leeren Karte
function decoPrev(k) {
  const t = k[0], n = k.slice(1);
  return `<span class="dpv p-${t}">${t === "h" ? `<span class="fol g-${FOIL[n].g}" style="--m:url(&quot;${foilURL(n)}&quot;)"></span>` : ""}${t === "f" ? `<img src="${frameURL(n, 0)}" alt="">` : ""}${t === "i" ? signSVG({ id: 5, fn: "Emil", ln: "Frost" }, n) : ""}</span>`;
}
const rwIcon = r => r.o ? decoPrev(r.o) : r.c ? I.coin : r.s ? I.chip : r.t ? I.tp : CHESTS[r.p] ? chestSVG(r.p, 0) : iceSVG(PACKS[r.p].tint);
const PASS_HOW = [["Jedes Spiel", 8], ["Jeder Sieg", 6], ["Jedes Tor, höchstens fünf je Spiel", 1], ["Aufgabe abholen", 8], ["Derbysieg", 4], ["Playoffspiel", 3], ["Sieg im Pokal oder bei den Weltfrostspielen", 3], ["Freiluftspiel", 6], ["Neuer Bestwert im Wochenevent", 10]];
// Weiche Trennstellen für schmale Felder
const shy = t => t.replace(/([a-z]{4,})(truhe|bogen|kette|staub|muster)$/, "$1\u00ad$2");
function passScreen() {
  const P = S.pass, th = passTheme(P.n), lv = passLvl(), n = passOpen(), full = lv >= PASS_N, into = P.x - lv * PASS_PT;
  const cell = i => { const r = passReward(i), got = P.c.includes(i), ok = i < lv, big = i % 5 === 4, lab = r.o ? decoDef(r.o).n : r.p ? DROP[r.p].n : r.t ? r.t + " Punkte" : rewardText(r); return `<${ok && !got ? `button data-act="passc" data-i="${i}"` : "div"} class="pc ${big ? "big" : ""} ${got ? "got" : ok ? "ok" : ""} ${i === lv ? "nx" : ""}"><i>${i + 1}</i><span class="pi">${rwIcon(r)}</span><b>${shy(lab)}</b>${r.o ? `<small>${DECO_T[r.o[0]]}</small>` : r.t ? "<small>Training</small>" : ""}${got ? `<em>${I.ok}</em>` : ok ? "<u>Abholen</u>" : ""}</${ok && !got ? "button" : "div"}>`; };
  return `<section class="psh" style="--a:${th.a};--b:${th.b};--c:${th.c}">${passArt(th)}<div class="ps1"><div class="plv"><small>Stufe</small><b>${lv}</b></div><div><p>Eispass, Saison ${P.n}</p><h2>${th.n}</h2><div class="bar"><i style="width:${full ? 100 : into / PASS_PT * 100}%"></i></div><p class="num">${full ? `Alles geschafft! Alle ${PASS_MORE} Punkte gibt es weiter 10 Eisspäne.` : `Noch ${PASS_PT - into === 1 ? "1 Punkt" : PASS_PT - into + " Punkte"} bis Stufe ${lv + 1}`}</p></div>${n ? `<button class="btn red big" data-act="passall">${n === 1 ? "1 Belohnung" : n + " Belohnungen"} abholen</button>` : ""}</div></section>
  <div class="ptr" style="--b:${th.b}">${[0, 1, 2, 3, 4, 5].map(c => `<div class="pch">${[0, 1, 2, 3, 4].map(k => cell(c * 5 + k)).join("")}</div>`).join("")}</div>
  <div class="grid" style="margin-top:22px"><section class="pan c7 k"><h2>So sammelst du Punkte</h2><dl class="phw">${PASS_HOW.map(([t, v]) => `<dt>${t}</dt><dd>+${v}</dd>`).join("")}</dl></section><section class="pan c5 k"><h2>Fair gespielt</h2><p style="margin-top:8px">Der Eispass kostet nichts und lässt sich auch nicht kaufen. Jede Saison kommt ein neuer mit fünf Verzierungen für deine Karten.</p><p style="margin-top:10px">Vergessene Belohnungen landen am Saisonende von allein bei dir. Verzierungen, die du verpasst hast, gibt es in der Kartenwerkstatt für Eisspäne.</p><button class="btn gh" style="margin-top:14px" data-act="club" data-k="shop">Zur Kartenwerkstatt</button></section></div>`;
}
function passBar(p) {
  const at = x => { const l = passLvl(x); return l >= PASS_N ? 100 : (x - l * PASS_PT) / PASS_PT * 100; }, up = p.to > p.from, th = passTheme();
  return `<div class="pbr" style="--a:${th.a};--b:${th.b}"><span class="plv"><small>Eispass</small><b>${p.to}</b></span><div><p><b>+${p.add} Punkte</b> <span>${p.list.map(([n, t]) => `${t} ${n}`).join(", ")}</span></p><div class="bar"><i style="--f:${up ? 0 : at(p.x0)}%;width:${at(p.x)}%"></i></div>${up ? `<p class="pup">${p.to - p.from === 1 ? `Stufe ${p.to} erreicht` : `${p.to - p.from} Stufen geschafft`}, deine Belohnung liegt im Verein.</p>` : ""}${p.more ? `<p class="pup">+${p.more} Eisspäne aus dem fertigen Eispass.</p>` : ""}</div></div>`;
}

/* ---------- Kartenwerkstatt ---------- */
const DECO_TABS = [["f", "Rahmen"], ["h", "Folie"], ["i", "Unterschrift"]];
function decoScreen() {
  queueMicrotask(tiltCard);
  const line = [...S.line.b.flat(), S.line.g].filter(x => x != null); if (V.dk == null || !S.own[V.dk]) V.dk = best(line.slice(0, 15)).id;
  const id = V.dk, p = player(id), d = S.own[id].d || {}, t = V.dt, sg = canSign(id), gp = S.own[id].gp, all = DECO_ALL.filter(k => decoDef(k).w !== "free"), got = all.filter(decoHas).length;
  const others = Object.keys(S.own).map(Number).filter(i => S.own[i].d && !line.includes(i)), strip = [...new Set([id, ...line, ...others])];
  const opt = (k, x) => { const key = t + k, has = decoHas(key), on = d[t] === k, can = has && (t !== "i" || sg); return `<div class="dop ${on ? "on" : ""} ${has ? "" : "lk"}"><button data-act="dset" data-k="${k}" aria-pressed="${on}" ${can ? "" : "disabled"}>${decoPrev(key)}<b>${x.n}</b></button>${has ? "" : x.c ? `<button class="btn ${S.chips >= x.c ? "" : "gh"}" data-act="dbuy" data-k="${key}" ${S.chips < x.c ? "disabled" : ""} aria-label="${x.n} für ${x.c} Eisspäne">${I.chip}${x.c}</button>` : `<small>${x.t}</small>`}</div>`; };
  return `<div class="wks"><section class="wkc"><i class="wkl"></i><div class="big" id="tilt">${cardHTML(p, { shine: 1, sign: V.sg === id ? "now" : "" })}</div><div class="wkt"><h2 translate="no">${esc(p.fn)} ${esc(p.ln)}</h2><p>${Object.keys(d).length ? Object.entries(d).map(([a, b]) => decoDef(a + b).n).join(", ") : "Noch ohne Verzierung"}</p></div></section>
  <section class="pan wko"><div class="row wrap"><h2>Kartenwerkstatt</h2><span class="sp row num" style="gap:6px;font-weight:700"><span style="width:20px">${I.chip}</span>${nf(S.chips)}</span></div><p class="mut" style="margin:4px 0 14px">Rahmen, Folien und Unterschriften ändern nur das Aussehen. ${got} von ${all.length} gesammelt.</p>
    <div class="seg b3">${DECO_TABS.map(([k, n]) => `<button data-act="dtab" data-k="${k}" class="${t === k ? "on" : ""}" aria-pressed="${t === k}">${n}</button>`).join("")}</div>
    ${t === "i" && !sg ? `<p class="wkn">${I.pen}<span>${esc(p.ln)} unterschreibt nach ${SIGN_GP} Spielen für dich. Bisher ${gp === 1 ? "war es 1 Spiel" : `waren es ${gp} Spiele`}.</span></p>` : ""}
    <div class="dos"><div class="dop ${d[t] ? "" : "on"}"><button data-act="dset" data-k="" aria-pressed="${!d[t]}"><span class="dpv no"></span><b>${t === "i" ? "Keine" : "Schlicht"}</b></button></div>${Object.entries(DECO[t]).map(([k, x]) => opt(k, x)).join("")}</div>
    <div class="row wrap" style="margin-top:16px"><button class="btn gh" data-act="dline" ${d[t] ? "" : "disabled"}>Für die ganze Aufstellung übernehmen</button></div></section></div>
  <h2 style="margin:28px 0 12px">Welche Karte?</h2><div class="wkp">${strip.map(i => `<div class="${i === id ? "on" : ""}">${cardHTML(player(i), { sm: 1, act: "shopfor" })}</div>`).join("")}<button class="empty" data-act="dpick">Andere Karte wählen</button></div>`;
}
function decoPick() {
  const L = Object.keys(S.own).map(player0).sort((a, b) => b.eff - a.eff).slice(0, 120);
  dialog(`<h2>Welche Karte willst du verzieren?</h2><div class="pick">${L.map(p => `<div>${cardHTML(p, { sm: 1, act: "shopfor" })}</div>`).join("")}</div>`);
}
const player0 = id => player(+id);
function tiltCard() { const t = $("#tilt"), card = t && $(".card", t); if (!card || $("#ov").innerHTML) return; t.onpointermove = e => { const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; card.style.transform = `rotateY(${(x - .5) * 24}deg) rotateX(${(.5 - y) * 20}deg)`; card.style.setProperty("--p", x * 80 + 10 + "%"); }; t.onpointerleave = () => card.style.transform = ""; }

/* ---------- Zentrale: Checkliste, Eispass, Weltfrostspiele ---------- */
function passTile() {
  const P = S.pass, th = passTheme(P.n), lv = passLvl(), n = passOpen(), into = P.x - lv * PASS_PT, nx = lv < PASS_N ? passReward(lv) : null;
  return `<button class="pst" data-act="club" data-k="pass" style="--a:${th.a};--b:${th.b}">${passArt(th).replace(/pa1|pa2|pas/g, "t$&")}<span class="plv"><small>Stufe</small><b>${lv}</b></span><span class="pt1"><small>Eispass „${th.n}“</small><b>${n ? n === 1 ? "1 Belohnung wartet" : n + " Belohnungen warten" : nx ? `Als Nächstes: ${nx.o ? decoDef(nx.o).n : rewardText(nx)}` : "Alles geschafft!"}</b><span class="bar"><i style="width:${lv >= PASS_N ? 100 : into / PASS_PT * 100}%"></i></span></span>${nx ? `<span class="pni">${rwIcon(nx)}</span>` : ""}</button>`;
}
function natTile() {
  if (!natLive()) return ""; const N = S.nat, me = N.me >= 0 ? natClub(N.me) : null, op = N.on && N.me >= 0 && natOpen(); if (!N.on && !N.med) return "";
  return `<button class="ntl" data-act="liga2" data-k="nat"><span class="nfl">${(me ? [N.me] : [0, 1, 2, 3, 4, 5, 6, 7]).map(flagIMG).join("")}</span><span><small>${NAT_NAME} in ${NAT_CITY}</small><b>${N.med ? ["Gold", "Silber", "Bronze"][N.med - 1] + " für " + me.nick + "!" : !me ? "Für welches Land trittst du an?" : op ? `${NAT_ROUNDS[N.r]} gegen ${NATIONS[natFoe()].n}` : `${NAT_ROUNDS[N.r]} nach Spieltag ${NAT_DAYS[N.r]}`}</b></span>${op || !me ? `<span class="btn red">${me ? "Zum Spiel" : "Land wählen"}</span>` : ""}</button>`;
}
const homeTop = () => stepsHTML() + starTile() + natTile() + roadTile() + passTile();

// Taler, Späne und Punkte zählen sichtbar hoch
let _cash = null;
function cashUp() {
  const now = [S.coins, S.chips, S.tp], old = _cash; _cash = now; const E = $$(".top .cash span"); if (!old || old.s !== S.seed || matchMedia("(prefers-reduced-motion:reduce)").matches) { now.s = S.seed; return; } now.s = S.seed;
  now.forEach((v, i) => { const o = old[i], e = E[i]; if (v === o || !e) return; const t = e.lastChild; e.classList.add(v > o ? "gain" : "pay"); const t0 = performance.now(), f = q => { const k = Math.min(1, (q - t0) / 650), w = 1 - (1 - k) ** 3; t.textContent = nf(lerp(o, v, w)); if (k < 1 && e.isConnected) requestAnimationFrame(f); }; t.textContent = nf(o); requestAnimationFrame(f); });
}

/* ---------- Neu seit dem letzten Besuch ---------- */
function newsWorld() {
  S.seen.v5 = 1; save();
  const my = S.season.my;
  dialog(`<div class="hgr"><img src="${hildeURL()}" alt=""><div><h2 style="font-size:42px">Neu in Eiszeit</h2><p>Hej! Ich bin Hilde, eure neue Zeugwartin. Dein Klub, deine Karten und deine Saison sind alle noch da, und das hier ist dazugekommen:</p></div></div><ul class="how news">${[[I.up, "Zweite Liga", "Acht neue Karten-Klubs, Auf- und Abstieg." + (my ? "" : " In dieser Saison bist du davor noch geschützt.")], [I.globe, NAT_NAME, "Alle drei Jahre führst du eine Länderauswahl aufs Eis."], [I.snow, "Freiluftspiel", `Einmal im Jahr spielst du auf dem ${LAKE}, mitten im Schneefall.`], [I.pass, "Eispass", "30 Stufen voller Belohnungen, nur durch Spielen."], [I.pen, "Kartenwerkstatt", "Rahmen, Folien und echte Unterschriften für deine Karten."], [I.help, "Rundgang", "Ich zeige dir auf Wunsch alles Schritt für Schritt."]].map(([i, a, b]) => `<li>${i}<span><b>${a}</b> ${b}</span></li>`).join("")}</ul><div class="row wrap"><button class="btn red big" data-act="newsw" data-k="pass">Eispass ansehen</button><button class="btn gh" data-act="newsw" data-k="tour">Rundgang mit Hilde</button></div>`, "m");
}

/* ---------- Bedienung ---------- */
Object.assign(PACT, {
  lgv: d => { V.lg = +d.k; render(1); },
  natpick: d => { const N = S.nat; if (!natLive() || N.me >= 0 || !N.on) return; N.me = +d.i; save(); Snd.play("rare"); render(); toast(`Du führst ${NATIONS[N.me].n} zu den Weltfrostspielen`); },
  natplay: () => startKind("nat"), natquick: () => startKind("nat", 1),
  passc: d => { const r = passClaim(+d.i); if (!r) return; decoSeen(); save(); Snd.play(r.o ? "rare" : "coin"); render(1); toast(rewardText(r) + " erhalten"); },
  passall: () => { const L = passAll(); if (!L.length) return; decoSeen(); save(); Snd.play("rare"); render(1); dialog(`<div style="text-align:center"><h2 style="font-size:40px">Aus dem Eispass</h2><ul class="pgs">${L.map((r, i) => `<li style="--i:${i}"><span class="pi">${rwIcon(r)}</span><b>${rewardText(r)}</b></li>`).join("")}</ul>${L.some(r => r.p) ? `<p class="mut" style="margin-bottom:14px">Packs und Truhen liegen im Markt bei deinen Belohnungen.</p>` : ""}<button class="btn red big" data-act="close">Weiter</button></div>`, "m"); },
  shopfor: d => { if (!S.own[+d.id]) return; V.dk = +d.id; V.sg = null; if ($("#ov .dlg")) closeOv(); if (tab === "club" && V.cl === "shop") { render(1); if (scrollY > 380) scrollTo({ top: 120, behavior: "smooth" }); } else { V.cl = "shop"; go("club"); } },
  dtab: d => { V.dt = d.k; V.sg = null; render(1); }, dpick: decoPick,
  dset: d => { if (!decoSet(V.dk, V.dt, d.k)) return; save(); V.sg = V.dt === "i" && d.k ? V.dk : null; Snd.play(V.dt === "i" && d.k ? "pen" : V.dt === "f" ? "needle" : "flip"); render(1); V.sg = null; },
  dbuy: d => { if (!decoBuy(d.k)) return; decoSeen(); const t = d.k[0]; if (t !== "i" || canSign(V.dk)) decoSet(V.dk, t, d.k.slice(1)); save(); V.sg = t === "i" ? V.dk : null; Snd.play(t === "i" && canSign(V.dk) ? "pen" : "rare"); render(1); V.sg = null; toast(decoName(d.k) + " gehört jetzt dir"); },
  dline: () => { const k = (S.own[V.dk].d || {})[V.dt]; if (!k) return; const L = [...S.line.b.flat(), S.line.g], n = L.filter(id => id != null && decoSet(id, V.dt, k)).length; save(); Snd.play("needle"); render(1); toast(`${n} Karten tragen jetzt ${decoName(V.dt + k)}`); },
  newsw: d => { Object.assign(S.seen, { v3: 1, v4: 1, v5: 1 }); save(); closeOv(); if (d.k === "tour") tutStart(); else { V.cl = "pass"; go("club"); } },
});
const decoSeen = () => { decoFresh(); };
