// Oberflächen: Trainer, Stadion, Transfermarkt, Tausch, Sonderkarten, Pokal, Wochenevent, private Liga
"use strict";
Object.assign(I, {
  market: ic('<path d="M4 8h13l-4-4M20 16H7l4 4"/>'), cup: ic('<path d="M7 3h10v6a5 5 0 0 1-10 0ZM7 5H3c0 4 1 5 4 5M17 5h4c0 4-1 5-4 5M12 14v4M8 21h8M9 18h6"/>'),
  bolt: ic('<path d="M13 2 5 14h6l-1 8 9-13h-7Z" fill="currentColor"/>'), pals: ic('<circle cx="8" cy="8" r="3.500"/><circle cx="17" cy="9" r="2.800"/><path d="M2 20c0-8 12-8 12 0M15 14c4-1 7 1 7 5"/>'),
  coach: ic('<circle cx="12" cy="7" r="4"/><path d="M4 21c0-9 16-9 16 0M12 13v5"/>'), arena: ic('<path d="M3 20V11q9-9 18 0v9ZM3 13h18M10 20v-4h4v4"/>'), heart: ic('<path d="M12 20C2 13 4 5 9 5q2 0 3 2 1-2 3-2c5 0 7 8-3 15Z" fill="currentColor"/>'),
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 7 7 .6-5.400 4.800L18.300 22 12 17.800 5.700 22l1.700-7.600L2 9.600 9 9Z" fill="currentColor"/></svg>',
});
Object.assign(V, { team: "line", shop: "box", lm: 0, pl: -1, tk: null, ts: [], plc: "", pln: "" });
const segHTML = (act, cur, L) => `<div class="seg" style="margin-bottom:20px">${L.map(([k, n, b]) => `<button data-act="${act}" data-k="${k}" class="${cur === k ? "on" : ""}">${n}${b ? `<span class="cnt">${b}</span>` : ""}</button>`).join("")}</div>`;
const inl = (icon, t) => `<span class="il">${icon}${t}</span>`;
const games = n => n === 1 ? "1 Spiel" : n + " Spiele";

/* ---------- Aufstellung für Liga oder Wochenevent ---------- */
const LN = () => V.lm === 2 ? S.np.line : V.lm ? S.ev.line : S.line;
const setLN = l => { if (V.lm === 2) S.np.line = l; else if (V.lm) S.ev.line = l; else S.line = l; };
SCREEN.team = () => area("team", "Team", segHTML("vteam", V.team, [["line", "Aufstellung"], ["coach", "Trainer", S.co.free || ""], ["arena", "Stadion"]]), V.team === "coach" ? coachScreen() : V.team === "arena" ? arenaScreen() : lineScreen());

/* ---------- Trainer ---------- */
function coachCard(k, o = {}) {
  const C = COACHES[k], s = S.co.own[k] || 0, el = o.act ? "button" : "div";
  return `<${el} class="tc ${s || o.show ? "" : "off"} ${S.co.on === k && !o.show ? "on" : ""}" ${o.act && s ? `data-act="${o.act}" data-k="${k}"` : o.act ? "disabled" : ""} style="--tc:${COACHLOOK[k].co};--ts:${COACHLOOK[k].sc}"><img src="${coachURL(k)}" alt=""><span class="tp"><b>${C.st}</b><small>${C.fn} ${C.ln}</small><span class="st">${[1, 2, 3].map(i => `<i class="${i <= Math.max(s, o.show ? 1 : 0) ? "y" : ""}">${I.star}</i>`).join("")}</span></span></${el}>`;
}
function coachScreen() {
  const on = S.co.on, n = Object.keys(S.co.own).length, C = COACHES[on];
  return `<div class="cos"><section class="pan bench">${on ? `${coachCard(on, { show: 1 }).replace('class="tc', 'class="tc big')}<div><p class="mut">Steht an deiner Bande</p><h2 style="font-size:40px;margin:4px 0 8px">${C.st}</h2><p style="font-size:18px">${coachText(on, S.co.own[on])}.</p>${S.co.own[on] < 3 ? `<p class="mut" style="margin-top:8px">Mit dem nächsten Stern: ${coachText(on, S.co.own[on] + 1)}.</p>` : ""}</div>` : `<div><h2>Noch kein Trainer</h2><p style="margin-top:8px">Dein erster Trainer kostet nichts. Er gibt deinem Team einen eigenen Stil.</p></div>`}</section>
    <section class="pan"><h2>Trainer anwerben</h2><p style="margin:8px 0 14px">Du weißt vorher nicht, wer kommt: Alle zehn sind gleich wahrscheinlich. Kommt jemand doppelt, gibt es einen Stern mehr, höchstens drei.</p><button class="btn red" data-act="hire" ${S.co.free || S.coins >= COACH_COST ? "" : "disabled"}>${S.co.free ? "Kostenlos anwerben" : `Anwerben ${I.coin}${nf(COACH_COST)}`}</button><p class="mut" style="margin-top:12px">Trainer stecken auch in Gletscher- und Polarlichttruhen. Der Pokalsieg bringt immer einen.</p></section></div>
  <h2 style="margin:28px 0 14px">${n} von 10 Trainern</h2><div class="tcs">${Object.keys(COACHES).map(k => `<div>${coachCard(k, { act: "coach" })}<p>${S.co.own[k] ? coachText(k, S.co.own[k]) : COACHES[k].d(COACHES[k].v[0])}</p></div>`).join("")}</div>`;
}
function coachReveal(o) {
  dialog(`<div style="text-align:center"><h2 style="font-size:40px">${o.back ? "Schon in Bestform" : o.from ? "Ein Stern mehr!" : "Willkommen an der Bande!"}</h2><div class="pop" style="width:210px;margin:18px auto">${coachCard(o.k).replace('class="tc', 'class="tc card')}</div><p style="font-size:18px">${coachText(o.k, o.s)}.</p>${o.back ? `<p class="mut">Mehr als drei Sterne gibt es nicht, dafür bekommst du ${o.back} Taler.</p>` : ""}<div class="row wrap" style="justify-content:center;margin-top:18px">${S.co.on !== o.k ? `<button class="btn red" data-act="coach" data-k="${o.k}">An die Bande holen</button>` : ""}<button class="btn ${S.co.on === o.k ? "red" : "gh"}" data-act="close">Weiter</button></div></div>`, "s");
}

/* ---------- Stadion ---------- */
function arenaScreen() {
  queueMicrotask(() => arenaPan(V.pan || "t"));
  return `<section class="ars"><div class="arv">${stadiumSVG(S.ar, S.club)}</div><div class="arn"><div><p>Dein Zuhause</p><h2>${esc(arenaName())}</h2></div><button class="btn lt" data-act="arname">Umbenennen</button></div></section>
  <div class="blds">${Object.entries(BUILD).map(([k, b]) => { const l = S.ar[k], c = buildCost(k); return `<article class="pan bld"><div class="row"><h3>${b.n}</h3><span class="pips" role="img" aria-label="Stufe ${l} von 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= l ? "y" : ""}"></i>`).join("")}</span></div><p class="mut">${b.d}</p><dl>${l ? `<dt>Jetzt</dt><dd>${b.f(l)}</dd>` : ""}${c != null ? `<dt>${l ? "Danach" : "Bringt"}</dt><dd>${b.f(l + 1)}</dd>` : ""}</dl>${c != null ? `<button class="btn ${S.coins >= c ? "red" : ""}" data-act="build" data-k="${k}" ${S.coins < c ? "disabled" : ""}>${l ? "Ausbauen" : "Bauen"} ${I.coin}${nf(c)}</button>` : `<p><b>Voll ausgebaut</b></p>`}</article>`; }).join("")}</div>`;
}

// Am Handy ist das Gelände breiter als der Bildschirm: zum passenden Gebäude rücken
function arenaPan(k) { const e = $(".arv"); if (e) e.scrollLeft = { s: 100, o: 252, t: 600, h: 930, j: 1102 }[k] / 1200 * e.scrollWidth - e.clientWidth / 2; }

/* ---------- Markt: Truhen, Packs, Transfers, Tausch ---------- */
SCREEN.packs = () => {
  const bx = S.inv.length + S.box.filter(chestReady).length; if (V.shop === "market" && S.mk.n) setTimeout(() => { S.mk.n = 0; save(); });
  return area("packs", "Markt", segHTML("vshop", V.shop, [["box", "Truhen", bx], ["packs", "Packs"], ["market", "Transfermarkt", S.mk.n], ["trade", "Tauschen"]]), { box: shopBox, packs: shopPacks, market: marketScreen, trade: tradeScreen }[V.shop]());
};
function marketScreen() {
  const d = dupes(), nd = d.reduce((a, id) => a + spare(id), 0), quick = d.reduce((a, id) => a + spare(id) * r5(cardValue(worldPlayer(id)) * .5), 0), w = S.mk.w;
  const item = (x, i) => { const p = worldPlayer(x.id), me = x.t === USER, nb = nextBid(x); return `<article class="mk ${me ? "me" : ""}"><div class="mc">${cardHTML(p, { sm: 1, act: "detail", foe: 1 })}</div><div class="mi"><h3>${esc(p.ln)}</h3><p class="mut">${POS[p.pos]}, Potenzial ${p.pot}</p><p>${S.own[x.id] ? "Hast du schon" : `<b class="new">Fehlt dir noch</b>`}</p><dl><dt>Marktwert</dt><dd>${nf(x.v)}</dd><dt>${me ? "Dein Gebot" : "Höchstgebot"}</dt><dd>${nf(x.b)}</dd></dl><p class="who">${me ? "<b>Du führst.</b>" : `<img src="${crestURL(CLUBS[x.t])}" alt=""><span>${CLUBS[x.t].nick} führen.</span>`} <span class="mut">Endet nach ${x.l === 1 ? "1 Spiel" : x.l + " Spielen"}</span></p><div class="row">${me || nb >= x.k ? "" : `<button class="btn gh" data-act="bid" data-i="${i}" ${S.coins < nb ? "disabled" : ""}>Bieten</button>`}<button class="btn" data-act="buynow" data-i="${i}" ${S.coins + (me ? x.b : 0) < x.k ? "disabled" : ""} aria-label="Sofort kaufen für ${x.k} Taler">Kaufen ${I.coin}${nf(x.k)}</button></div></div></article>`; };
  return `<div class="row wrap" style="margin-bottom:14px"><h2 style="font-size:44px">Transfermarkt</h2><p class="mut sp">Der Markt bewegt sich nach jedem deiner Spiele.</p></div>${findHTML()}
  <div class="mks">${S.mk.l.map(item).join("")}</div>
  <div class="grid" style="margin-top:22px"><section class="pan c7"><div class="row wrap"><h2>Deine Verkäufe</h2><button class="btn red sp" data-act="sellpick" ${S.mk.s.length >= SELL_SLOTS ? "disabled" : ""}>Karte verkaufen</button></div>${S.mk.s.length ? `<ul class="sel">${S.mk.s.map((x, i) => { const p = worldPlayer(x.id); return `<li><img src="${portraitURL(p, CLUBS[p.club])}" alt=""><span><b>${esc(p.ln)}</b><small>Noch ${games(x.l)} im Angebot</small></span><span class="num">${inl(I.coin, nf(x.p))}</span><button class="btn gh" data-act="unlist" data-i="${i}">Zurückholen</button></li>`; }).join("")}</ul>` : `<p class="mut" style="margin-top:12px">Du bietest gerade nichts an. Bis zu ${SELL_SLOTS} Karten passen gleichzeitig ins Schaufenster.</p>`}
      ${nd ? `<div class="dup"><p><b>${nd === 1 ? "1 doppelte Karte" : nd + " doppelte Karten"} im Regal.</b> Verkaufe sie, schleife sie zu Spänen oder nutze sie für Tauschaufgaben.</p><div class="row wrap"><button class="btn" data-act="dupsell">Alle verkaufen ${I.coin}${nf(quick)}</button><button class="btn gh" data-act="dupgrind">Alle schleifen ${I.chip}${grindValue(d)}</button></div></div>` : ""}</section>
    <section class="pan c5"><h2>Wunschspieler</h2>${w != null && S.world[w] ? `<div class="wish"><div>${cardHTML(worldPlayer(w), { sm: 1, act: "detail" })}</div><div><p>Deine Scouts suchen <b>${esc(base(w).ln)}</b>. Nach jedem Spiel kann ein Angebot auftauchen.</p><button class="btn gh" style="margin-top:10px" data-act="wish" data-id="${w}">Suche beenden</button></div></div>` : `<p class="mut" style="margin:8px 0 12px">Tippe im Album auf eine fehlende Karte und schick deine Scouts los.</p><button class="btn gh" data-act="tab" data-k="album">Zum Album</button>`}
      ${S.mk.log.length ? `<h3 style="margin:22px 0 6px">Zuletzt</h3><ul class="log">${S.mk.log.slice(0, 6).map(x => `<li>${mlogText(x)}</li>`).join("")}</ul>` : ""}</section></div>`;
}
const mlogText = x => ({ won: `${esc(base(x.id).ln)} für ${nf(x.p)} Taler ersteigert`, out: `Bei ${esc(base(x.id).ln)} überboten, dein Gebot ist zurück`, sold: `${esc(base(x.id).ln)} für ${nf(x.p)} Taler verkauft`, back: `Niemand wollte ${esc(base(x.id).ln)}, die Karte ist zurück` })[x.k];
let bidAt = 0;
function bidDialog(i) {
  const x = S.mk.l[i], p = worldPlayer(x.id), lo = nextBid(x), hi = Math.min(x.k - 5, S.coins), st = clamp(r5(x.v), lo, Math.max(lo, hi)); bidAt = i;
  dialog(`<h2>Gebot für ${esc(p.ln)}</h2><p style="margin:8px 0 16px">Je näher du am Marktwert von ${nf(x.v)} Talern liegst, desto seltener wirst du überboten. Dann bekommst du dein Geld zurück.</p><p class="bidv">${I.coin}<b id="bidn">${nf(st)}</b></p><input type="range" id="bidr" min="${lo}" max="${Math.max(lo, hi)}" step="5" value="${st}" aria-label="Dein Gebot"><div class="row mut num" style="font-size:15px"><span>mindestens ${nf(lo)}</span><span class="sp">Sofortkauf ${nf(x.k)}</span></div><button class="btn red big" style="width:100%;margin-top:18px" data-act="bidgo">Gebot abgeben</button>`, "s");
  $("#bidr").oninput = e => { $("#bidn").textContent = nf(+e.target.value); };
}
function sellPick() {
  const L = Object.keys(S.own).map(Number).filter(canSell).map(id => ({ p: sellCard(id), d: spare(id) })).sort((a, b) => (b.d > 0) - (a.d > 0) || cardValue(b.p) - cardValue(a.p)).slice(0, 90);
  dialog(`<h2>Welche Karte willst du verkaufen?</h2><p class="mut" style="margin-top:6px">Doppelte stehen vorn. Karten aus deiner Aufstellung fehlen hier.</p><div class="pick">${L.map(x => `<div>${cardHTML(x.p, { sm: 1, act: "sell" })}<em>${x.d ? `<b class="g">${x.d}-mal doppelt</b><br>` : ""}Wert ${nf(cardValue(x.p))}</em></div>`).join("") || "<p>Du hast gerade keine Karte übrig.</p>"}</div>`);
}
const SELL_OPT = [["Günstig", .8], ["Marktwert", 1], ["Hoch pokern", 1.3]];
function sellDialog(id) {
  const p = sellCard(id), v = cardValue(p), d = spare(id), full = S.mk.s.length >= SELL_SLOTS;
  dialog(`<div class="wish" style="margin:0"><div>${cardHTML(p, { sm: 1 })}</div><div><h2>${esc(p.fn)} ${esc(p.ln)}</h2><p style="margin-top:6px">${d ? "Du verkaufst eine doppelte Karte." : "Das ist deine einzige Karte dieses Spielers. Level und Schliff gehen mit."}</p><p class="mut">Marktwert ${nf(v)} Taler</p></div></div>
    <div class="opt3">${SELL_OPT.map(([n, f]) => `<button data-act="sellat" data-id="${id}" data-f="${f}" ${full ? "disabled" : ""}><b>${n}</b>${inl(I.coin, nf(r5(v * f)))}<small>Chance je Spiel ${Math.round(sellChance(f) * 100)} %</small></button>`).join("")}</div>
    <p class="mut" style="margin:12px 0">Ein Angebot läuft ${games(3)}. Findet sich niemand, kommt die Karte zurück.${full ? " Dein Schaufenster ist gerade voll." : ""}</p><button class="btn gh" data-act="sellnow" data-id="${id}">Sofort verkaufen ${I.coin}${nf(r5(v * .5))}</button>`, "s");
}

/* ---------- Tauschen ---------- */
function tradeScreen() {
  return `<div class="row wrap" style="margin-bottom:14px"><h2 style="font-size:44px">Tauschaufgaben</h2><p class="mut sp">Gib Karten ab und hol dir etwas Besseres. Deine Aufstellung bleibt unangetastet.</p></div>
  <div class="trs">${Object.entries(TRADES).map(([k, T]) => { const L = tradeFill(k), ok = tradeOK(k, L), left = tradeLeft(k), have = T.same || T.each ? L.length : Math.min(T.need, tradeCards(k).length); return `<article class="tr ${tradeOpen(k) ? "" : "lok"}" style="--c:${T.r.rar ? RAR[T.r.rar].col : T.r.legend ? RAR.ewig.col : T.r.young ? "#ee6a3c" : "#e8b06a"}"><div class="tv" aria-hidden="true">${Array.from({ length: Math.min(4, T.need) }, (_, i) => `<i style="--i:${i}"></i>`).join("")}<span>${I.market}</span><u>${T.r.p === "eisen" ? chestSVG("eisen", 0) : T.r.p ? iceSVG(PACKS[T.r.p].tint) : flakeSVG([90, 70, 90, 70, 90, 70], { col: "#fff" })}</u></div><h3>${T.n}</h3><dl><dt>Du gibst</dt><dd>${T.t}</dd><dt>Du bekommst</dt><dd>${T.g}</dd></dl>${!tradeOpen(k) ? lockHTML(T.lg) : left ? `<button class="btn ${ok ? "red" : ""}" data-act="trade" data-k="${k}" ${have ? "" : "disabled"}>${ok ? "Karten wählen" : `${have} von ${T.need} passenden`}</button>` : `<p class="mut">Nächste Saison wieder</p>`}${T.lim && left ? `<small>Einmal pro Saison</small>` : ""}</article>`; }).join("")}</div>`;
}
let tradeL = [];
function tradeDialog(k, stay) {
  const T = TRADES[k]; if (!stay) { V.tk = k; tradeL = tradeCards(k).slice(0, 120); V.ts = []; }
  const sel = V.ts.map(i => tradeL[i]), ok = tradeOK(k, sel), y = stay && $(".dlg .pick") ? $(".dlg .pick").scrollTop : 0;
  const html = `<h2>${T.n}</h2><p style="margin-top:6px">${T.t}. ${T.g} wartet auf dich.</p><div class="pick" style="max-height:52vh">${tradeL.map((x, i) => `<div class="${V.ts.includes(i) ? "sl" : ""}">${cardHTML(x.dup ? worldPlayer(x.id) : player(x.id), { sm: 1, act: "tpick", x: `data-i="${i}" aria-pressed="${V.ts.includes(i)}"` })}<em class="${x.dup ? "g" : ""}">${x.dup ? "Doppelt" : S.own[x.id].l || S.own[x.id].s ? "Trainiert" : "Einzelstück"}</em></div>`).join("")}</div>
    <div class="row wrap" style="margin-top:14px"><b>${V.ts.length} von ${T.need} gewählt</b><button class="btn gh sp" data-act="tfill">Automatisch wählen</button><button class="btn red" data-act="tradego" ${ok ? "" : "disabled"}>Tauschen</button></div>`;
  if (stay) { const d = $(".dlg"); d.innerHTML = $(".dlg .x").outerHTML + html; fitNames(d); $(".dlg .pick").scrollTop = y; } else dialog(html);
}
function revealCards(cards) { opening = { k: null, cards, hit: 3, dealt: 1, top: Math.max(...cards.map(c => RARK.indexOf(c.rar))) }; document.body.style.overflow = "hidden"; Snd.play("shatter"); deal(); }

/* ---------- Kartendetails: Sonderkarten, Verkauf, Wunschliste ---------- */
const spLine = x => `${SPECIAL[x.v].n}: ${x.a}:${x.b} gegen ${esc(foeClub(x.o).nick)}, Saison ${x.n}`;
function plusDetail(id) {
  const o = S.own[id], d = spare(id), L = S.sp.filter(x => x.id === id).slice(0, 4), sell = canSell(id);
  return `${o.vs ? `<div class="lvl"><div class="row"><h3>Sonderkarte</h3><span class="sp">+${vBonus(o)} auf alle Werte</span></div>${o.vs.length > 1 ? `<div class="row wrap" style="gap:6px;margin-top:10px">${o.vs.map(v => `<button class="chip ${o.v === v ? "on" : ""}" data-act="vset" data-id="${id}" data-k="${v}">${SPECIAL[v].n}</button>`).join("")}</div>` : ""}<ul class="log" style="margin-top:8px">${L.map(x => `<li>${spLine(x)}</li>`).join("")}</ul></div>` : ""}
  ${d || sell ? `<div class="row wrap" style="margin-bottom:12px">${sell ? `<button class="btn gh" data-act="sell" data-id="${id}">Verkaufen</button>` : ""}${d ? `<button class="btn gh" data-act="grind" data-id="${id}">${d === 1 ? "Doppelte schleifen" : `${d} Doppelte schleifen`} ${I.chip}${grindValue([id])}</button>` : ""}</div>` : ""}`;
}
const wishHTML = id => base(id).legend || !S.world[id] ? "" : `<button class="btn ${S.mk.w === id ? "gh" : "red"}" style="margin-top:14px" data-act="wish" data-id="${id}">${S.mk.w === id ? "Suche beenden" : "Als Wunschspieler suchen"}</button>${S.mk.l.some(x => x.id === id) ? `<p style="margin-top:12px"><b>Steht gerade auf dem Transfermarkt.</b></p>` : ""}`;
function spAlbum() {
  const L = Object.keys(S.own).map(Number).filter(id => S.own[id].vs).map(player).sort((a, b) => b.vb - a.vb || b.eff - a.eff);
  return area("album", "Album", albumChips(-2), `<div class="row wrap" style="margin-bottom:16px"><h2 style="font-size:44px">Sonderkarten</h2><span class="sp mut">${L.length === 1 ? "1 Karte" : L.length + " Karten"}</span></div><p style="max-width:62ch;margin:4px 0 18px">Diese Karten kannst du nicht kaufen, nur erspielen. Deine Spieler verdienen sie mit großen Abenden und werden dadurch dauerhaft stärker.</p>
  <div class="cards">${L.map(p => cardHTML(p, { act: "detail" })).join("")}</div><h2 style="margin:28px 0 14px">So verdienst du sie</h2><div class="spk">${Object.entries(SPECIAL).map(([k, s]) => `<div><span class="sw2" style="background-image:url('${specialURL(k)}')"></span><h3>${s.n}</h3><p>${s.d}</p><b>+${s.b}</b></div>`).join("")}</div>${S.sp.length ? `<h2 style="margin:28px 0 10px">Große Abende</h2><section class="pan"><ul class="log">${S.sp.slice(0, 20).map(x => `<li><b>${esc(base(x.id).ln)}</b> <span>${spLine(x)}</span></li>`).join("")}</ul></section>` : ""}`);
}
let spQueue = [];
function showSpecial() {
  const x = spQueue.shift(); if (!x) { closeOv(); render(); return; } const p = { ...player(x.id), v: x.v }, s = SPECIAL[x.v]; Snd.play("aurora"); document.body.style.overflow = "hidden";
  $("#ov").innerHTML = `<div class="open aur"><p style="font-weight:600;font-size:18px">Neue Sonderkarte</p><h2 style="font-size:54px">${s.n}</h2><div class="spr">${cardHTML(p, { shine: 1 })}</div><p style="max-width:40ch">${esc(p.fn)} ${esc(p.ln)} bekommt dafür dauerhaft +${s.b} auf alle Werte.</p><button class="btn red big" data-act="spnext">Weiter</button></div>`; fitNames($("#ov")); $(".open .btn").focus({ preventScroll: true });
}

/* ---------- Zentrale: Pokal und Wochenevent auf einen Blick ---------- */
function compHTML() {
  const C = S.cup, E = evCheck(), d = evDef(), op = cupOpen(), out = !C.on && C.win !== USER;
  const ct = C.win === USER ? "Ihr habt den Pokal!" : out ? "Ausgeschieden" : op ? CUP_ROUNDS[C.r] + " ist bereit" : `${CUP_ROUNDS[C.r]} nach Spieltag ${CUP_DAYS[C.r]}`;
  return `<button class="cmp" data-act="liga2" data-k="cup" style="--k1:#123f6b;--k2:#1f5fa8"><span class="ca">${cupSVG()}</span><span><small>${CUP}</small><b>${ct}</b><span>${op ? `Gegen ${esc(cname(foeClub(cupFoe())))}` : out ? "Nächste Saison gibt es eine neue Chance." : C.win === USER ? "Der Pokal steht in deiner Vitrine." : "Vier Runden, ein Pokal."}</span></span></button>
  <button class="cmp" data-act="liga2" data-k="ev" style="--k1:#a2381a;--k2:#d9542b"><span class="ca ev">${I.bolt}</span><span><small>Wochenevent, noch ${daysLeft() === 1 ? "1 Tag" : daysLeft() + " Tage"}</small><b>${d.n}</b><span>${E.best >= 5 ? "Alle Belohnungen geholt" : d.t}</span></span></button>`;
}

/* ---------- Pokal ---------- */
function cupScreen() {
  const C = S.cup, op = cupOpen(), me = C.br.map(R => R.find(p => p[0] === USER || p[1] === USER)), lost = me.findIndex(p => p && p.length > 2 && (p[0] === USER ? p[2] < p[3] : p[3] < p[2]));
  const foe = C.on && C.win == null ? cupTeam(cupFoe()) : null, all = [8, 4, 2, 1];
  const row = (t, s, w, d) => { const c = t == null ? null : foeClub(t); return `<span class="${d ? w ? "w" : "l" : ""} ${t === USER ? "u" : ""}">${c ? `<img src="${crestURL(c)}" alt="">${esc(c.nick)}` : `<em>offen</em>`}<b>${s == null ? "" : s}</b></span>`; };
  return `<section class="cupb"><div class="cpi">${cupSVG()}</div><div><p>${CUP}, Saison ${C.n}</p><h2>${C.win === USER ? "Pokalsieger!" : lost >= 0 ? `Aus im ${CUP_ROUNDS[lost]}` : op ? `${CUP_ROUNDS[C.r]} gegen ${esc(foe.club.nick)}` : `Weiter nach Spieltag ${CUP_DAYS[C.r]}`}</h2>
    <p>${C.win === USER ? "16 Teams sind angetreten, ihr habt alle geschlagen." : lost >= 0 ? (C.win != null ? `Den Pokal holen ${esc(cname(foeClub(C.win)))}.` : "") : `${op ? `Ihr geht mit Stärke ${userTeam().rating} ins Spiel, der Gegner mit ${foe.rating}.` : `Im ${CUP_ROUNDS[C.r]} wartet ${esc(cname(foe.club))}.`} Wer verliert, ist raus.`}</p>
    ${op ? `<div class="row wrap" style="margin-top:16px"><button class="btn red big" data-act="cupplay">${I.play}Aufs Eis</button><button class="btn lt" data-act="cupquick">Nur Ergebnis</button></div>` : ""}</div>
    <ul class="pz">${CUP_ROUNDS.map((n, i) => `<li class="${me[i] && me[i].length > 2 && lost !== i ? "y" : ""}"><span>${n}</span><b>${inl(I.coin, nf(CUP_PRIZE[i]))}</b></li>`).join("")}<li><span>Extra für den Sieger</span><b>Gletschertruhe und Trainer</b></li></ul></section>
  <div class="brk" id="brk">${all.map((n, r) => `<div class="col"><h3>${CUP_ROUNDS[r]}</h3><div>${Array.from({ length: n }, (_, i) => { const p = C.br[r] && C.br[r][i], d = p && p.length > 2; return `<div class="tie ${p && (p[0] === USER || p[1] === USER) ? "me" : ""}">${row(p ? p[0] : null, d ? p[2] : null, d && p[2] > p[3], d)}${row(p ? p[1] : null, d ? p[3] : null, d && p[3] > p[2], d)}</div>`; }).join("")}</div></div>`).join("")}</div>`;
}

/* ---------- Wochenevent ---------- */
function evScreen() {
  const E = evCheck(), d = evDef(), over = evOver(), foe = over ? null : evTeam(E.i), me = eventTeam(), loans = [...E.line.b.flat(), E.line.g].filter(isLoan).length;
  if (V.lm) return `<div class="row wrap" style="margin-bottom:14px"><button class="btn" data-act="evback">Zurück zum Event</button><p class="mut">Regel: ${d.t}</p></div>${lineScreen()}`;
  return `<section class="evb"><div class="evi">${I.bolt}</div><div><p>Wochenevent, noch ${daysLeft() === 1 ? "1 Tag" : daysLeft() + " Tage"}</p><h2>${d.n}</h2><p class="ru">${d.t}</p>
    <ol class="lad">${[0, 1, 2, 3, 4].map(i => { const c = CLUBS[evTeamIdx(i)]; return `<li class="${i < E.i ? "y" : i === E.i && !over ? "n" : ""}"><img src="${crestURL(c)}" alt=""><span>${i < E.i ? "Besiegt" : i === E.i && !over ? "Jetzt" : c.nick}</span>${EV_STEPS[i + 1] ? `<b>${E.best > i ? "Geholt" : rewardText(EV_STEPS[i + 1])}</b>` : ""}</li>`; }).join("")}</ol>
    ${over ? `<p class="big">${E.i >= 5 ? "Fünf Siege, das Event ist geschafft!" : `Zwei Niederlagen, nach ${E.i === 1 ? "einem Sieg" : E.i + " Siegen"} ist Schluss.`}</p><div class="row wrap" style="margin-top:14px"><button class="btn lt" data-act="evnew">Neuer Versuch</button></div>` : `<p>Gegen ${esc(cname(foe.club))}: Stärke ${me.rating} gegen ${foe.rating}. ${E.x ? "Noch eine Niederlage, dann ist Schluss." : "Eine Niederlage ist erlaubt, bei der zweiten ist Schluss."}</p><div class="row wrap" style="margin-top:14px"><button class="btn red big" data-act="evplay">${I.play}Aufs Eis</button><button class="btn lt" data-act="evquick">Nur Ergebnis</button><button class="btn lt" data-act="evline">Aufstellung ändern</button></div>`}</div></section>
  <div class="grid" style="margin-top:18px"><section class="pan c12"><h2>Dein Event-Team</h2><p class="mut" style="margin:6px 0 14px">${loans ? `${loans === 1 ? "Ein Leihspieler füllt" : loans + " Leihspieler füllen"} die Lücken, weil dir passende Karten fehlen.` : "Alle Plätze sind mit deinen eigenen Karten besetzt."}</p><div class="evt">${E.line.b.flat().concat(E.line.g).map(id => cardHTML(player(id), { sm: 1, act: "detail" })).join("")}</div></section>
    <section class="pan c12"><h2>So funktioniert es</h2><ul class="log two" style="margin-top:8px"><li>Jede Woche gelten andere Regeln.</li><li>Fünf Gegner, jeder ist stärker als der letzte.</li><li>Belohnungen gibt es einmal pro Woche, Versuche so oft du willst.</li><li>Mit dem fünften Sieg wird dein bester Spieler zum Wochenhelden und bekommt eine Sonderkarte.</li></ul></section></div>`;
}

/* ---------- Private Liga ---------- */
const plMine = t => t.club.city === S.club.city && t.club.nick === S.club.nick && t.club.crest === S.club.crest;
function plPanel() {
  return `<div class="grid" style="margin-top:18px"><section class="pan c6 k"><h2>Private Liga gründen</h2><p class="mut" style="margin:6px 0 14px">Sammle die Team-Codes deiner Freunde, drei bis acht Teams passen hinein. Dein eigener Code steht schon drin.</p><label class="f">Name der Liga<input type="text" id="pln" maxlength="24" value="${esc(V.pln)}" placeholder="Zum Beispiel Bürorunde" autocomplete="off"></label><label class="f" style="margin-top:12px">Team-Codes, einer pro Zeile<textarea id="plc" placeholder="EIS-…">${esc(V.plc || teamCode() + "\n")}</textarea></label><button class="btn red" style="margin-top:12px" data-act="plnew">Liga gründen</button></section>
  <section class="pan c6 k"><h2>Deine Ligen</h2>${S.pl.length ? `<ul class="sel">${S.pl.map((l, i) => { const n = plData(l).days.length; return `<li><span><b>${esc(l.n)}</b><small>${l.c.length} Teams, ${l.d >= n ? "beendet" : `Spieltag ${l.d} von ${n}`}</small></span><button class="btn" data-act="plopen" data-i="${i}">Öffnen</button></li>`; }).join("")}</ul>` : `<p class="mut" style="margin:6px 0 0">Noch keine Liga. Gründe eine oder füge einen Liga-Code ein.</p>`}<h3 style="margin:20px 0 6px">Liga-Code einfügen</h3><p class="mut" style="margin-bottom:10px">Mit demselben Code sehen alle dieselben Ergebnisse, ganz ohne Server.</p><textarea id="pli" placeholder="EISL-…" aria-label="Liga-Code" style="min-height:76px"></textarea><button class="btn" style="margin-top:12px" data-act="plin">Beitreten</button></section></div>`;
}
function plView() {
  const l = S.pl[V.pl], { D, rows, top } = plTable(l), n = D.days.length, day = l.d ? D.res[l.d - 1] : null, c = i => D.T[i].club, end = l.d >= n;
  return `<div class="row wrap" style="margin-bottom:14px"><button class="btn gh" data-act="plback">Alle Ligen</button><h2 style="font-size:38px">${esc(l.n)}</h2><div class="sp row wrap">${end ? "" : `<button class="btn red" data-act="plday">${l.d ? "Nächster Spieltag" : "Ersten Spieltag starten"}</button><button class="btn gh" data-act="plall">Bis zum Ende</button>`}</div></div>
  ${end ? `<section class="pan plw"><img src="${crestURL(c(rows[0].i))}" alt=""><div><p>Meister der Liga</p><h2>${esc(cname(c(rows[0].i)))}</h2></div></section>` : ""}
  <div class="grid"><section class="pan c7"><h2 style="margin-bottom:8px">Tabelle nach Spieltag ${l.d}</h2><table><thead><tr><th></th><th>Klub</th><th>Sp</th><th class="opt">S</th><th class="opt">N</th><th>Tore</th><th>Pkt</th></tr></thead><tbody>${rows.map((t, k) => `<tr class="${plMine(D.T[t.i]) ? "me" : ""}"><td>${k + 1}</td><td><span class="t"><img src="${crestURL(c(t.i))}" alt=""><span>${esc(cname(c(t.i)))}</span></span></td><td>${t.gp}</td><td class="opt">${t.w + t.ow}</td><td class="opt">${t.l + t.ol}</td><td>${t.gf}:${t.ga}</td><td class="big">${t.p}</td></tr>`).join("")}</tbody></table></section>
  <section class="pan c5"><h2 style="margin-bottom:8px">${day ? `Spieltag ${l.d}` : "Gleich geht es los"}</h2>${day ? `<ul class="res">${day.map(x => `<li><img src="${crestURL(c(x.a))}" alt=""><span>${esc(c(x.a).nick)} – ${esc(c(x.b).nick)}</span><b>${x.x}:${x.y}${x.ot ? " n. V." : ""}</b></li>`).join("")}</ul>` : "<p>Jeder spielt gegen jeden, einmal zu Hause und einmal auswärts.</p>"}${top.length ? `<h3 style="margin:20px 0 6px">Beste Torschützen</h3><ul class="res">${top.map(x => `<li><img src="${crestURL(c(x.i))}" alt=""><span>${esc(x.name)}</span><b>${x.n}</b></li>`).join("")}</ul>` : ""}</section>
  <section class="pan c12 k"><h2>Freunde einladen</h2><p class="mut" style="margin:6px 0 12px">Schick diesen Liga-Code herum. Wer ihn einfügt, sieht dieselbe Tabelle und dieselben Ergebnisse. Mit neuen Aufstellungen gründet ihr einfach die nächste Runde.</p><textarea id="plcode" readonly aria-label="Liga-Code" style="min-height:90px">${esc(plCode(l))}</textarea><div class="row wrap" style="margin-top:12px"><button class="btn" data-act="copy" data-t="plcode">${I.copy}Liga-Code kopieren</button><button class="btn gh" data-act="plagain">Neue Runde vorbereiten</button><button class="btn gh sp" data-act="pldel">Liga löschen</button></div></section></div>`;
}

/* ---------- Bedienung ---------- */
const again = () => { save(); render(1); };
const PACT = {
  vteam: d => { V.team = d.k; V.lm = 0; V.pan = "t"; render(); }, vshop: d => { V.shop = d.k; render(); }, liga2: d => { V.liga = d.k; V.lm = 0; go("liga"); },
  hire: () => { const o = hireCoach(); if (!o) return; save(); Snd.play("rare"); render(1); coachReveal(o); },
  coach: d => { if (!S.co.own[d.k]) return; S.co.on = d.k; save(); Snd.play("whistle"); if ($(".dlg")) closeOv(); render(1); toast(`${COACHES[d.k].fn} ${COACHES[d.k].ln} übernimmt`); },
  build: d => { if (!build(d.k)) return; save(); Snd.play("level"); V.pan = d.k; render(1); toast(`${BUILD[d.k].n} ist jetzt auf Stufe ${S.ar[d.k]}`); },
  arname: () => { dialog(`<h2>Wie soll dein Stadion heißen?</h2><input type="text" id="arn" maxlength="22" value="${esc(arenaName())}" aria-label="Name des Stadions" autocomplete="off" style="margin:16px 0"><button class="btn red" data-act="arsave">Speichern</button>`, "s"); $("#arn").select(); },
  arsave: () => { S.club.ar = $("#arn").value.trim().slice(0, 22); closeOv(); again(); },
  bid: d => bidDialog(+d.i), bidgo: () => { const v = +$("#bidr").value; if (placeBid(bidAt, v)) { closeOv(); Snd.play("coin"); again(); toast(`Dein Gebot über ${nf(v)} Taler steht`); } },
  buynow: d => { const id = buyNow(+d.i); if (id === false) return; again(); revealCards([{ id, rar: rarity(worldPlayer(id)), isNew: S.own[id].n === 1 }]); },
  sellpick: sellPick, sell: d => sellDialog(+d.id), unlist: d => { unlist(+d.i); again(); },
  sellat: d => { if (listCard(+d.id, +d.f)) { closeOv(); Snd.play("tap"); again(); toast("Die Karte steht im Schaufenster"); } }, sellnow: d => { const c = sellNow(+d.id); if (c) { closeOv(); Snd.play("coin"); again(); toast(`Verkauft für ${nf(c)} Taler`); } },
  dupsell: () => { let c = 0; for (const id of dupes()) while (spare(id) > 0) c += sellNow(id); Snd.play("coin"); again(); toast(`Verkauft für ${nf(c)} Taler`); }, dupgrind: () => { const c = dupes().reduce((a, id) => a + grind(id), 0); Snd.play("sharp"); again(); toast(`${c} Späne dazu`); },
  grind: d => { const c = grind(+d.id); Snd.play("sharp"); save(); detail(+d.id, 1); render(1); toast(`${c} Späne dazu`); },
  grindnew: () => { const c = [...new Set(opening.cards.map(x => x.id))].reduce((a, id) => a + grind(id), 0); save(); Snd.play("sharp"); const b = $('[data-act="grindnew"]'); if (b) b.remove(); toast(`${c} Späne dazu`); },
  wish: d => { const id = +d.id; if (!canFind(id)) return; S.mk.w = S.mk.w === id ? null : id; save(); if ($(".dlg")) detail(id, 1); render(1); toast(S.mk.w === id ? "Deine Scouts sind unterwegs" : "Die Suche ist beendet"); },
  vset: d => { const o = S.own[+d.id]; if (o && o.vs.includes(d.k)) { o.v = d.k; save(); Snd.play("flip"); detail(+d.id, 1); render(1); } },
  trade: d => tradeDialog(d.k), tpick: d => { const i = +d.i, k = V.ts.indexOf(i); if (k >= 0) V.ts.splice(k, 1); else if (V.ts.length < TRADES[V.tk].need) V.ts.push(i); tradeDialog(V.tk, 1); const b = $(`.dlg [data-act=tpick][data-i="${i}"]`); if (b) b.focus({ preventScroll: true }); },
  tfill: () => { const want = tradeFill(V.tk), used = new Set(); V.ts = want.map(x => { const i = tradeL.findIndex((y, n) => !used.has(n) && y.id === x.id && y.dup === x.dup); used.add(i); return i; }).filter(i => i >= 0); tradeDialog(V.tk, 1); },
  tradego: () => { const r = doTrade(V.tk, V.ts.map(i => tradeL[i])); if (!r) return; closeOv(); again(); if (r.inv) startOpening(S.inv.pop()); else revealCards(r.cards); },
  spnext: () => showSpecial(),
  cupplay: () => startKind("cup"), cupquick: () => startKind("cup", 1), evplay: () => startKind("event"), evquick: () => startKind("event", 1),
  evline: () => { V.lm = 1; V.block = 0; render(); }, evback: () => { V.lm = 0; render(); }, evnew: () => { evRestart(); save(); render(1); },
  plnew: () => { V.pln = $("#pln").value; V.plc = $("#plc").value; const l = plMake(V.pln, V.plc.split(/[\s,;]+/)); if (!l) return toast("Drei bis acht gültige Team-Codes braucht eine Liga"); plAdd(l); V.pln = V.plc = ""; },
  plin: () => { const l = readPL($("#pli").value); if (!l) return toast("Dieser Liga-Code passt nicht. Prüfe, ob er vollständig ist."); plAdd(l); },
  plopen: d => { V.pl = +d.i; render(); }, plback: () => { V.pl = -1; render(); }, plday: () => { S.pl[V.pl].d++; save(); Snd.play("whistle"); render(1); }, plall: () => { S.pl[V.pl].d = plData(S.pl[V.pl]).days.length; save(); Snd.play("horn"); render(1); },
  plagain: () => { const l = S.pl[V.pl]; V.pln = l.n; V.plc = l.c.map(c => plMine(readTeamCode(c)) ? teamCode() : c).join("\n") + "\n"; V.pl = -1; render(); toast("Tausche die Codes aus und gründe die neue Runde"); },
  pldel: () => dialog(`<h2>Liga löschen?</h2><p style="margin:10px 0 20px">Sie verschwindet nur bei dir. Mit dem Liga-Code kannst du sie jederzeit zurückholen.</p><div class="row wrap"><button class="btn red" data-act="pldel2">Löschen</button><button class="btn gh" data-act="close">Behalten</button></div>`, "s"), pldel2: () => { S.pl.splice(V.pl, 1); V.pl = -1; closeOv(); save(); render(); },
  lang: d => { setLang(d.k); closeOv(); render(); if (S) settingsDialog(); },
};
function plAdd(l) { const same = S.pl.findIndex(x => x.s === l.s && x.c.join() === l.c.join()); if (same >= 0) V.pl = same; else { S.pl.unshift(l); S.pl.length = Math.min(S.pl.length, PL_MAX); V.pl = 0; } save(); Snd.play("whistle"); render(); }
function startKind(kind, quick) {
  if (kind === "cup" ? !cupOpen() || !lineOK() : kind === "nat" ? !natOpen() || S.nat.me < 0 || !lineOK() : evOver()) { if (!lineOK()) toast("Deine Aufstellung hat noch Lücken"); return; }
  const opp = kind === "cup" ? cupTeam(cupFoe()) : kind === "nat" ? natTeam(natFoe()) : evTeam(S.ev.i); if (quick) quickMatch(kind, opp); else playMatch(opp, kind);
}
