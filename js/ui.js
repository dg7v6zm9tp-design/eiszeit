// Bildschirme und Dialoge
"use strict";
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const ic = (d, o = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${o}>${d}</svg>`;
const I = {
  home: ic('<rect x="2" y="5" width="20" height="14" rx="6"/><path d="M12 5v14M7 5v14M17 5v14"/>'),
  team: ic('<path d="m8 3-6 4 2 5 3-1v10h10V11l3 1 2-5-6-4c-1 3-7 3-8 0Z"/>'),
  packs: ic('<path d="m12 2 9 5v10l-9 5-9-5V7Z"/><path d="m3 7 9 5 9-5M12 12v10M7 9.500l3 5"/>'),
  album: ic('<rect x="3" y="6" width="11" height="15" rx="2"/><path d="m9 3 9.500 2a2 2 0 0 1 1.500 2.400L17.500 18"/>'),
  liga: ic('<path d="M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3c0 4 1 6 4 6M17 5h4c0 4-1 6-4 6M12 15v4M8 21h8"/>'),
  coin: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#f2c14b"/><circle cx="12" cy="12" r="7.500" fill="none" stroke="#a9780f" stroke-width="1.500"/><path d="M12 7v10M7.700 9.500l8.600 5M16.300 9.500l-8.600 5" stroke="#a9780f" stroke-width="1.800" stroke-linecap="round"/></svg>',
  chip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 15 5-11 5 6Z" fill="#c9effb"/><path d="m11 20 3-9 7 5Z" fill="#8fd3ea"/><path d="m3 20 3-3 2 4Z" fill="#e9fbff"/></svg>',
  tp: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500" fill="#ee6a3c"/><path d="m7 12.500 5-5 5 5M7 17l5-5 5 5" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  chest: ic('<path d="M3 11V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2ZM3 11h18v8H3Z"/><circle cx="12" cy="12" r="2.200" fill="currentColor"/>'),
  gear: ic('<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>'),
  x: ic('<path d="M5 5l14 14M19 5 5 19"/>'), wand: ic('<path d="M4 20 15 9M17 3v4M15 5h4M20 11v3M18.500 12.500h3M9 3v3M7.500 4.500h3"/>'),
  play: ic('<path d="M7 4v16l13-8Z" fill="currentColor"/>'), pause: ic('<path d="M8 5v14M16 5v14" stroke-width="4"/>'), fast: ic('<path d="M4 5v14l8-7ZM12 5v14l8-7Z" fill="currentColor"/>'),
  snow: ic('<path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 3.500l3 3 3-3M9 20.500l3-3 3 3"/>'), shov: ic('<path d="M12 2v11M9 2h6M7 13h10v5q0 4-5 4t-5-4Z"/>'), pen: ic('<path d="m4 20 1-5L16 4l4 4L9 19ZM14 6l4 4M12 21h9"/>'), globe: ic('<path d="M4 21V3M4 4q5-3 9 0t8 0v10q-4 3-8 0t-9 0"/>'), pass: ic('<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4ZM14 7v2M14 11v2M14 15v2"/>'), ok: ic('<path d="m4 13 5 5L20 6" stroke-width="3.500"/>'), up: ic('<path d="M12 21V4M5 11l7-7 7 7" stroke-width="3"/>'), help: ic('<circle cx="12" cy="12" r="9.500"/><path d="M9 9.500q0-3 3-3t3 2.500-3 4M12 17v.200"/>'),
  copy: ic('<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>'),
};
const TI = {
  press: '<path d="M4 6l6 6-6 6M12 6l6 6-6 6"/>', trap: '<path d="M4 4v16M20 4v16M4 12h16M9 8v8M15 8v8"/>', timeout: '<path d="M5 5h14M12 5v13"/><path d="M8 21h8"/>',
  storm: '<circle cx="18" cy="6" r="2.500"/><path d="M3 21 14 10M3 14l7-7M10 21l7-7"/>', counter: '<path d="M20 7H9a5 5 0 0 0 0 10h9"/><path d="m15 13 4 4-4 4"/>',
  body: '<path d="M4 12h5M20 12h-5M9 7l3 5-3 5M15 7l-3 5 3 5"/>', speech: '<path d="M4 9v6h4l7 5V4L8 9ZM19 9c1.500 2 1.500 4 0 6"/>', wall: '<path d="M3 5h18v14H3ZM3 12h18M9 5v7M15 12v7M15 5v3M9 16v3"/>',
  power: '<path d="M13 2 5 14h6l-1 8 9-13h-7Z"/>', fresh: '<path d="M4 9h14l-4-4M20 15H6l4 4"/>',
};
const tacIcon = k => ic(TI[k]);

/* ---------- Karten ---------- */
const cardClub = p => CLUBS[p.club];
function cardHTML(p, o = {}) {
  const c = o.club || cardClub(p), rar = rarity(p), off = o.off, bg = p.legend ? c.a === "#2a2c31" ? "#5b4a1a" : shade(c.a, -.35) : lum(c.b) < .1 ? c.c || shade(c.a, .55) : c.b;
  const tag = o.tag || (o.on ? "" : isLoan(p.id) ? "Leihe" : p.last ? "Letzte Saison" : ""), v = !off && p.v && SPECIAL[p.v] ? p.v : "";
  const el = o.act ? "button" : "div";
  return `<${el} class="card r-${rar} ${o.sm ? "sm" : ""} ${off ? "off" : ""} ${p.sharp ? "up" : ""} ${v ? "sp v-" + v : ""}" ${o.act ? `data-act="${o.act}" data-id="${p.id}"` : ""} ${o.x || ""} style="--bg:${bg};--ca:${lum(c.a) < .05 ? c.b : c.a}" aria-label="${esc(p.fn + " " + p.ln)}, ${POS[p.pos]}, Stärke ${p.eff}, ${RAR[rar].n}${off ? ", fehlt noch" : ""}">
    <span class="ci"><span class="in">${v ? `<span class="fx" style="background-image:url(&quot;${specialURL(v)}&quot;)"></span>` : ""}${foilHTML(p)}<img class="pt" src="${portraitURL(p, jersey(p, c, o))}" alt="" loading="lazy"><img class="cr" src="${crestURL(c)}" alt="">
    <span class="pl"></span>${signHTML(p, o.sign)}<span class="nm"><small>${esc(p.fn)}</small>${esc(p.ln)}</span><span class="ro"><b>${ROLES[p.role].n}</b>${off || p.pot == null || o.on ? c.nick : `Potenzial ${p.pot}`}</span></span>${frameHTML(p)}
    <span class="po">${p.pos}</span>${p.sharp ? `<span class="no">${"<i></i>".repeat(p.sharp)}</span>` : ""}${v ? `<span class="vt">${SPECIAL[v].n}</span>` : ""}${tag ? `<span class="tag">${tag}</span>` : ""}
    <span class="ov">${flakeSVG(attrs(p), { col: off ? "#8aa2ac" : lum(c.a) < .05 ? c.b : shade(c.a, .45), sw: 4.200 })}<b ${!off && p.lv ? `class="rg" style="--lv:${p.maxLv > 1 ? Math.round((p.lv - 1) / (p.maxLv - 1) * 100) : 100}%"` : ""}><u>${off ? "?" : p.eff}</u></b></span>${o.shine ? '<span class="shine"></span>' : ""}</span></${el}>`;
}
// Namen, die zu lang sind, schmaler setzen
function fitNames(root = document) {
  for (const n of $$(".card .nm", root)) { n.style.transform = ""; const room = n.clientWidth, w = n.scrollWidth; if (w > room && room > 0) { n.style.overflow = "visible"; n.style.transformOrigin = "0 100%"; n.style.transform = `scale(${Math.max(.62, room / w).toFixed(3)})`; } }
}

/* ---------- Rahmen ---------- */
let tab = "home";
const TABS = [["home", "Zentrale", I.home], ["team", "Team", I.team], ["packs", "Markt", I.chest], ["album", "Album", I.album], ["liga", "Liga", I.liga]];
const V = { club: 0, sort: "ovr", pos: "", own: false, block: 0, liga: "tab", packClub: 0, q: "" };
function render(keep) {
  if (!S) return startScreen();
  const y = scrollY, done = S.tasks.filter(t => t.c >= taskDef(t).n).length, c = userClub();
  const badge = { home: done, team: S.co.free, club: clubBadge(), packs: S.inv.length + S.box.filter(chestReady).length + S.mk.n, path: pathGifts() + (kbDone() ? 1 : 0) };
  $("#app").innerHTML = `<header class="top"><div class="cl"><img src="${crestURL(c)}" alt=""><span><i class="ct">${esc(c.city)} </i>${esc(c.nick)}</span></div>
    <nav class="nav" aria-label="Bereiche">${TABS.map(([k, n, i]) => `<button data-act="tab" data-k="${k}" class="${k === tab ? "on" : ""}" ${k === tab ? 'aria-current="page"' : ""} aria-label="${n}">${i}<span>${n}</span>${badge[k] ? `<span class="dot">${badge[k]}</span>` : ""}</button>`).join("")}</nav>
    <div class="cash num"><span title="Taler">${I.coin}${nf(S.coins)}</span><span title="Eisspäne">${I.chip}${nf(S.chips)}</span><span title="Trainingspunkte">${I.tp}${nf(S.tp)}</span></div><claude-share class="shr"></claude-share><button class="icb" data-act="settings" aria-label="Einstellungen">${I.gear}</button></header><main class="${keep ? "" : "enter"} t-${tab}">${SCREEN[tab]()}</main>`; cashUp();
  if (keep) scrollTo(0, y); else scrollTo(0, 0);
  // Aktiven Reiter in schmalen Leisten sichtbar halten
  for (const e of $$(".seg .on,.scrl .on")) { const b = e.parentNode; b.scrollLeft = e.offsetLeft - b.offsetLeft * (getComputedStyle(b).position === "static") - (b.clientWidth - e.offsetWidth) / 2; }
  if (tab === "path") pathScroll();
  fitNames(); if (!M) { if (kbCheck().length) save(); const f = achFresh(); if (f.length) { save(); achPop(f); } }
}
function go(k) { tab = k; V.lm = 0; try { history.replaceState(null, "", "#" + k); } catch (e) { /* in manchen Ansichten gesperrt */ } render(); }
let _tt; function toast(t) { if (!t) return; const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(_tt); _tt = setTimeout(() => e.classList.remove("on"), 2600); }
let _back; // Fokus nach dem Schließen zurückgeben
function dialog(html, cls = "") { $("#toast").classList.remove("on"); if (!$("#ov").innerHTML) _back = document.activeElement; $("#ov").innerHTML = `<div class="dim" data-act="dim"><div class="dlg ${cls}" role="dialog" aria-modal="true"><button class="icb x" data-act="close" aria-label="Schließen">${I.x}</button>${html}</div></div>`; fitNames($("#ov")); $(".dlg .x").focus({ preventScroll: true }); document.body.style.overflow = "hidden"; }
function closeOv() { $("#ov").innerHTML = ""; document.body.style.overflow = ""; if (_back && _back.isConnected) _back.focus({ preventScroll: true }); if (_after) { const f = _after; _after = null; f(); } }

/* ---------- Zentrale ---------- */
const best = ids => ids.map(id => player(id)).sort((a, b) => b.eff - a.eff)[0];
const SCREEN = {};
SCREEN.home = () => {
  const s = S.season, g = nextGame(), me = userTeam(), c = userClub();
  let hero;
  if (s.phase === "end") {
    const pr = seasonPrize(), ch = clubAt(s.po.champ), star = best(S.line.b.flat()), up = isUp(), dn = isDown();
    hero = `<div><p class="kick">${LEAGUES[s.my]}, Saison ${s.n} ist vorbei</p><h1>${pr.champ ? "Ihr seid Meister!" : up ? "Aufstieg!" : dn ? "Abstieg" : "Titel geht an " + esc(cname(ch))}</h1><p style="max-width:420px;margin-bottom:22px">${up ? `${pr.first ? "Als Sieger" : "Als Finalist"} der ${LEAGUES[1]} spielt ihr nächste Saison in der ${LEAGUES[0]}. ` : dn ? `Nächste Saison geht es in der ${LEAGUES[1]} weiter. Wer dort das Finale erreicht, kommt sofort zurück. ` : ""}Platz ${s.rank} in der Hauptrunde. Dafür gibt es ${nf(pr.coins)} Taler und ein ${PACKS[pr.pack].n}. Danach werden alle Spieler ein Jahr älter.</p><div class="row wrap"><button class="btn red big" data-act="season">Neue Saison beginnen</button>${cupOpen() ? `<button class="btn lt" data-act="liga2" data-k="cup">Erst noch Pokal spielen</button>` : ""}${natOpen() && S.nat.me >= 0 ? `<button class="btn lt" data-act="liga2" data-k="nat">Erst noch zu den Weltfrostspielen</button>` : ""}</div></div><div class="duo">${cardHTML(star)}<div class="card" style="aspect-ratio:1"><img src="${crestURL(ch)}" alt=""></div></div>`;
  } else {
    const o = foeTeam(g.opp), os = o.blocks.flatMap(b => b.p.map(p => worldPlayer(p.id))).sort((x, y) => y.eff - x.eff)[0], ms = best(S.line.b.flat()), w = v => clamp((v - 50) * 2, 6, 100), out = isOutdoor();
    hero = `<div><p class="kick">${out ? `<b class="dbk ob">Freiluftspiel</b> ` : ""}${isDerby(g.opp) ? `<b class="dbk">${derbyName(g.opp)}</b> ` : ""}${g.label} · ${out ? `am ${LAKE}` : g.h === USER ? "Heimspiel" : "auswärts, " + o.club.arena}</p><h1>${g.h === USER ? "Gegen" : "Bei"} ${esc(cname(o.club))}</h1>
      <div class="vs"><span>${esc(c.nick)}</span><div class="row"><div class="bar"><i style="width:${w(me.rating)}%;background:${lum(c.a) < .12 ? c.b : c.a}"></i></div><b>${me.rating}</b></div><span>${o.club.nick}</span><div class="row"><div class="bar"><i style="width:${w(o.rating)}%;background:${lum(o.club.a) < .12 ? o.club.b : o.club.a}"></i></div><b>${o.rating}</b></div></div>${out ? `<p class="outp">Einmal im Jahr spielt ihr auf dem zugefrorenen See. ${nf(21000 + hash(S.seed, s.n) % 6000)} Menschen kommen, und es schneit.</p>` : rivalSays(o, g.opp)}
      <div class="row wrap"><button class="btn red big" data-act="match">${I.play}Aufs Eis</button><button class="btn lt" data-act="quick">Nur Ergebnis</button></div></div>
      <div class="duo">${cardHTML(ms)}${cardHTML(os, { foe: 1 })}</div>`;
  }
  const rk = ranking(), my = rk.findIndex(x => x.i === USER), from = clamp(my - 2, 0, 3), top = rk.slice(from, from + 5);
  const day = s.sched.map((d, i) => { const m = d.find(x => x.includes(USER)), op = m[0] === USER ? m[1] : m[0], r = s.res[i] && s.res[i][0]; let k = ""; if (r) { const win = (r[0] === USER ? r[2] : r[3]) > (r[0] === USER ? r[3] : r[2]); k = win ? "w" : r[4] ? "o" : "l"; } return `<span class="${k} ${s.phase === "reg" && i === s.day ? "n" : ""} ${i === s.out ? "sno" : ""}" title="Spieltag ${i + 1}: ${CLUBS[op].nick}${r ? `, ${r[2]}:${r[3]}` : ""}${i === s.out ? ", Freiluftspiel" : ""}"><img src="${crestURL(CLUBS[op])}" alt="Spieltag ${i + 1}: ${CLUBS[op].nick}${k === "w" ? ", gewonnen" : k ? ", verloren" : ""}"></span>`; }).join("");
  const last = s.res[s.day - 1];
  return `<section class="hero ${isOutdoor() ? "see" : ""}"><div class="sc">${isOutdoor() ? lakeScene(c.a, c.b, S.season.n) : sceneSVG(S.club.a)}</div><i class="aul"></i><i class="snf"></i><div class="hin">${hero}</div></section>
  <div class="band grid">
    ${homeTop()}${compHTML()}${sponHTML()}<section class="pan c5"><h2>Aufgaben</h2>${S.tasks.map((t, i) => { const d = taskDef(t), ok = t.c >= d.n; return `<div class="task"><div class="row"><b>${d.t}</b><span class="sp mut">${rewardText(d.r)}</span></div><div class="row"><div class="bar"><i style="width:${t.c / d.n * 100}%;background:${ok ? "var(--ok)" : "var(--blue)"}"></i></div>${ok ? `<button class="btn red" data-act="claim" data-i="${i}">Abholen</button>` : `<span class="num">${t.c}/${d.n}</span>`}</div></div>`; }).join("")}</section>
    <section class="pan c7"><div class="row"><div><h2>Saison ${s.n}</h2><p class="mut">${LEAGUES[s.my]}</p></div><button class="btn gh sp" data-act="liga2" data-k="tab">Ganze Liga</button></div><div class="days" style="margin:16px 0 12px">${day}</div>${tableHTML(top, rk)}</section>
    <section class="pan c6 k">${homeOven()}</section>
    <section class="pan c6 k"><h2 style="margin-bottom:8px">${last ? `Spieltag ${s.day}` : "So läuft es"}</h2>${last ? `<ul class="res">${last.map(([h, a, x, y, ot]) => `<li><img src="${crestURL(clubAt(h))}" alt=""><span>${esc(clubAt(h).nick)} – ${esc(clubAt(a).nick)}</span><b>${x}:${y}${ot ? " n. V." : ""}</b></li>`).join("")}</ul>` : `<p>Drei Fünferblöcke, ein Torhüter. Auf dem Eis verliert jeder Block Kraft. Wechsle rechtzeitig, spiele deine vier Taktiken im richtigen Moment und sammle mit Siegen Truhen, Taler und Erfahrung für deine Spieler.</p>`}</section>
  </div>`;
};
function tableHTML(rows, rk, full, lg = S.season.my) {
  return `<table><thead><tr><th></th><th>Klub</th><th>Sp</th>${full ? '<th class="opt">S</th><th class="opt">SV</th><th class="opt">NV</th><th class="opt">N</th>' : ""}<th>Tore</th><th>Pkt</th></tr></thead><tbody>${rows.map(t => { const n = rk.findIndex(x => x.i === t.i) + 1, c = clubAt(t.i); return `<tr class="${t.i === USER ? "me" : ""} ${n === 5 ? "cut" : ""} ${!lg && n > 6 ? "dn" : ""}"><td>${n}</td><td><span class="t"><img src="${crestURL(c)}" alt=""><span>${esc(full ? cname(c) : c.nick)}</span></span></td><td>${t.gp}</td>${full ? `<td class="opt">${t.w}</td><td class="opt">${t.ow}</td><td class="opt">${t.ol}</td><td class="opt">${t.l}</td>` : ""}<td>${t.gf}:${t.ga}</td><td class="big">${t.p}</td></tr>`; }).join("")}</tbody></table>`;
}

/* ---------- Team ---------- */
const RINKBG = `<svg viewBox="0 0 600 700" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H600V700H0Z" fill="#f4f9fb"/><path d="M0 0H600V12H0Z" fill="#cf2438" opacity=".8"/><path d="M0 440H600V454H0Z" fill="#1f5fa8" opacity=".55"/><g fill="none" stroke="#cf2438" stroke-width="4" opacity=".35"><ellipse cx="300" cy="8" rx="120" ry="110"/><ellipse cx="130" cy="520" rx="96" ry="96"/><ellipse cx="470" cy="520" rx="96" ry="96"/></g><g stroke="#d5e3e8" stroke-width="3" fill="none"><path d="M40 90q150 60 260 10M330 240q120 60 240-20M60 420q170-70 330 30M260 640q130-60 300-10"/></g></svg>`;
function lineScreen() {
  const LL = LN(), cx = coachFx().chem || 0, b = V.block, ids = LL.b[b], ps = ids.map(id => id == null ? null : player(id)), ch = chemistry(ps, cx), t = Math.round(ratingOf(LL, undefined, cx)), g = LL.g == null ? null : player(LL.g);
  const slot = (p, i) => `<div class="slot">${p ? cardHTML(p, { act: "slot", x: `data-i="${i}"` }) : `<button class="empty" data-act="slot" data-i="${i}">Karte wählen</button>`}${p && p.pos !== SLOTS[i] ? `<span class="bad">Eigentlich ${p.pos}</span>` : `<em>${POS[SLOTS[i]]}</em>`}</div>`;
  const chems = LL.b.map(l => chemistry(l.map(id => id == null ? null : player(id)), cx).total);
  return `<div class="row wrap" style="margin-bottom:18px"><h2 style="font-size:44px">Teamstärke ${t}</h2><button class="btn sp" data-act="auto">${I.wand}Beste Aufstellung</button></div>
  <div class="team"><div><div class="seg b3" style="margin-bottom:16px">${[0, 1, 2].map(i => `<button data-act="block" data-i="${i}" class="${i === b ? "on" : ""}">Block ${i + 1}<small>Chemie ${chems[i]}</small></button>`).join("")}</div>
    <div class="rink">${RINKBG}<div class="pos">${ps.slice(0, 3).map((p, i) => slot(p, i)).join("")}</div><div class="pos">${slot(ps[3], 3)}<span></span>${slot(ps[4], 4)}</div></div></div>
  <div class="side"><section class="pan"><div class="gauge"><b>${ch.total}</b><h3>Chemie in Block ${b + 1}</h3></div><p class="mut" style="margin:8px 0 6px">Verändert jeden Wert im Block um ${ch.bonus > 0 ? "+" : ""}${ch.bonus}.</p><ul class="links">${ch.list.map(l => `<li><span>${l.n}</span><b class="${l.v < 0 ? "m" : ""}">${l.v > 0 ? "+" : ""}${l.v}</b></li>`).join("")}</ul></section>
    <section class="pan gk"><div class="slot">${g ? cardHTML(g, { act: "slot", sm: 1, x: 'data-i="g"' }) : '<button class="empty" data-act="slot" data-i="g">Wählen</button>'}</div><div><h3>Torhüter</h3><p class="mut" style="margin-top:6px">${g ? `${ROLES[g.role].n}. ${ROLES[g.role].d}` : ""}</p></div></section>
    ${trainPanel()}<section class="pan"><div class="row" style="margin-bottom:12px"><h3>Taktikbrett</h3><span class="sp mut">${S.tac.length} von 4</span></div><div class="tacs">${S.tacOwn.map(k => `<button class="tac ${S.tac.includes(k) ? "on" : ""}" data-act="tac" data-k="${k}" aria-pressed="${S.tac.includes(k)}" title="${esc(TACTICS[k].d)}">${tacIcon(k)}<b>${TACTICS[k].n}</b></button>`).join("")}</div><p class="mut" style="margin-top:12px">Vier Taktiken nimmst du mit, jede wirkt einmal pro Spiel. Neue gibt es im Markt bei den Packs.</p></section></div></div>`;
}
let slotAt = null;
function pickDialog(i) {
  slotAt = i; const isG = i === "g", want = isG ? "T" : SLOTS[+i], LL = LN(), cur = isG ? LL.g : LL.b[V.block][+i];
  const where = {}; LL.b.forEach((l, k) => l.forEach(id => where[id] = "Block " + (k + 1)));
  const base0 = ratingOf(LL), c0 = isG ? 0 : chemistry(LL.b[V.block].map(x => x == null ? null : player(x))).total;
  const L = Object.keys(S.own).map(Number).filter(id => id !== cur && (!V.lm || (V.lm === 2 ? pathFits(S.np.lk, id) : evFits(id))) && (isG ? base(id).pos === "T" : base(id).pos !== "T" && fits(base(id).pos, want))).map(id => { const ln = swapped(id, i); return { p: player(id), d: ratingOf(ln) - base0, c: isG ? 0 : chemistry(ln.b[V.block].map(x => x == null ? null : player(x))).total - c0 }; }).sort((a, b) => b.d - a.d).slice(0, 60);
  dialog(`<h2>${isG ? "Torhüter" : POS[want] + ", Block " + (V.block + 1)}</h2><p class="mut" style="margin-top:6px">Sortiert danach, was deinem Team am meisten hilft. Steht die Karte schon im Team, tauschen beide den Platz.</p>
    <div class="pick">${cur != null ? `<div>${cardHTML(player(cur), { sm: 1, act: "detail" })}<em>Spielt gerade, Details</em></div>` : ""}${L.map(x => `<div>${cardHTML(x.p, { sm: 1, act: "choose" })}<em class="${isG ? (x.d > 0 ? "g" : "b") : x.c > 0 ? "g" : x.c < 0 ? "b" : ""}">${isG ? `Stärke ${x.p.eff}` : `Chemie ${x.c > 0 ? "+" : ""}${x.c}`}${where[x.p.id] ? `<br>${where[x.p.id]}` : ""}</em></div>`).join("")}${L.length ? "" : "<p>Du hast keine weitere passende Karte. Öffne ein Pack!</p>"}</div>`);
}
function swapped(id, i) {
  const LL = LN(), l = { b: LL.b.map(x => x.slice()), g: LL.g }; if (i === "g") { l.g = id; return l; }
  const cur = l.b[V.block][+i]; for (const x of l.b) for (let k = 0; k < 5; k++) if (x[k] === id) x[k] = cur; l.b[V.block][+i] = id; return l;
}

/* ---------- Packs ---------- */
function iceSVG(tint, cr = 0, glow = 0) {
  return `<svg viewBox="0 0 220 210" aria-hidden="true"><ellipse cx="112" cy="192" rx="86" ry="12" fill="#000" opacity=".3"/><path d="M24 62 108 22l88 38-4 96-82 38-82-42Z" fill="${shade(tint, .35)}"/><path d="M24 62 110 100v94l-82-42Z" fill="${shade(tint, .16)}"/><path d="M196 60 110 100v94l82-38Z" fill="${shade(tint, -.18)}"/><path d="M24 62 108 22l88 38-86 40Z" fill="${shade(tint, .68)}"/>
  <g transform="translate(60 82) rotate(-6)"><rect width="52" height="74" rx="5" fill="${glow ? "#fff" : shade(tint, -.42)}" opacity="${.4 + glow * .15}"/><rect x="5" y="5" width="42" height="64" rx="3" fill="${tint}" opacity=".75"/></g><g transform="translate(110 86) rotate(8)"><rect width="50" height="70" rx="5" fill="${shade(tint, -.5)}" opacity=".5"/><path d="M25 16v38M9 26l32 18M41 26 9 44" stroke="#fff" stroke-width="3.500" opacity=".7" stroke-linecap="round"/></g>
  <path d="M32 72 60 85l-2 52-24-13ZM118 108l20-9-2 30-18 24ZM62 56l46-22 20 9-46 22Z" fill="#fff" opacity=".34"/><path d="M24 62 110 100 196 60M110 100v94" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>
  <g stroke="#fff" stroke-width="3.500" fill="none" stroke-linejoin="round">${cr > 0 ? '<path d="m112 98-18 24 10 14-22 26M94 122l-26-6"/>' : ""}${cr > 1 ? '<path d="m112 98 26 20-6 22 24 14M138 118l22-12M112 98l-10-32-24-8M102 66l22-20"/>' : ""}</g></svg>`;
}
const DROP = { ...PACKS, ...CHESTS };
const chestBtn = (b, i) => { const C = CHESTS[b.k], ok = chestReady(b), c = thawCost(b); return `<div class="bx ${b.on && !ok ? "hot" : ""} ${ok ? "ok" : ""}"><div class="cs">${chestSVG(b.k, 1 - b.h / C.heat)}</div>${b.on && !ok ? flameSVG : ""}<h3>${C.n}</h3>${ok ? `<p>Aufgetaut</p><button class="btn red" data-act="openbox" data-i="${i}">Öffnen</button>` : `<div class="bar"><i style="width:${b.h / C.heat * 100}%;background:#ee6a3c"></i></div><p class="num">${b.h} von ${C.heat} Glut</p>${b.on ? `<button class="btn lt" data-act="thaw" data-i="${i}" ${S.coins < c ? "disabled" : ""} aria-label="Sofort auftauen für ${c} Taler">Sofort ${I.coin}${nf(c)}</button>` : `<button class="btn lt" data-act="oven" data-i="${i}">An den Ofen</button>`}`}</div>`; };
function homeOven() {
  const r = S.box.findIndex(chestReady), b = r >= 0 ? S.box[r] : S.box.find(x => x.on) || S.box[0], C = b && CHESTS[b.k];
  if (!b) return `<h2 style="margin-bottom:8px">Am Ofen</h2><p class="mut" style="margin-bottom:14px">Noch keine Truhe da. Für jeden Sieg bekommst du eine, manchmal auch nach Niederlagen.</p><button class="btn gh" data-act="tab" data-k="packs">Zu den Truhen</button>`;
  return `<div class="hov"><div>${chestSVG(b.k, 1 - b.h / C.heat)}</div><div><h2>${r >= 0 ? C.n + " ist aufgetaut" : C.n + " am Ofen"}</h2>${r >= 0 ? `<button class="btn red" style="margin-top:14px" data-act="openbox" data-i="${r}">Truhe öffnen</button>` : `<div class="bar" style="margin:12px 0 6px"><i style="width:${b.h / C.heat * 100}%;background:#ee6a3c"></i></div><p class="mut" style="margin-bottom:12px">${b.h} von ${C.heat} Glut. Spiele, Tore und Siege heizen ein.</p><button class="btn gh" data-act="tab" data-k="packs">Alle Truhen</button>`}</div></div>${S.inv.length ? `<p style="margin-top:14px" class="row wrap"><span class="mut">${S.inv.length === 1 ? "Außerdem wartet eine Belohnung" : `Außerdem warten ${S.inv.length} Belohnungen`}.</span><button class="btn" data-act="openinv" data-i="0">${DROP[S.inv[0]].n} öffnen</button></p>` : ""}`;
}
// Vorschläge: Wer in der Aufstellung hat am meisten Luft nach oben?
function trainPanel() {
  const L = [...S.line.b.flat(), S.line.g].filter(x => x != null).map(id => player(id)).filter(p => p.pot > p.ovr).sort((a, b) => (b.pot - b.ovr) - (a.pot - a.ovr)).slice(0, 4);
  return `<section class="pan"><div class="row" style="margin-bottom:6px"><h3>Training</h3><span class="sp row" style="gap:6px;font-weight:700"><span style="width:20px">${I.tp}</span>${nf(S.tp)}</span></div>${L.length ? `<ul class="trn">${L.map(p => { const c = trainCost(p.id); return `<li><button class="who" data-act="detail" data-id="${p.id}"><img src="${portraitURL(p, CLUBS[p.club])}" alt=""><span><b>${esc(p.ln)}</b><small>${p.ovr} von ${p.pot} möglich</small></span></button><button class="btn" data-act="train" data-id="${p.id}" ${S.tp < c ? "disabled" : ""} aria-label="${esc(p.ln)} für ${c} Trainingspunkte um ein Level steigern">+1 ${I.tp}${c}</button></li>`; }).join("")}</ul>` : "<p>Alle Spieler in deiner Aufstellung sind ausgereift.</p>"}<p class="mut" style="margin-top:10px">Einsätze, Tore und Siege bringen von allein Erfahrung. Trainingspunkte aus Truhen beschleunigen das.</p></section>`;
}
const shopBox = () => `${S.inv.length ? `<section class="pan" style="margin-bottom:24px"><h2 style="margin-bottom:14px">Deine Belohnungen</h2><div class="inv">${S.inv.map((k, i) => `<button class="btn red" data-act="openinv" data-i="${i}">${DROP[k].n} öffnen</button>`).join("")}</div></section>` : ""}
  <section class="oven"><div class="row wrap"><h2 style="font-size:44px">Truhen am Ofen</h2><p class="sp">Jedes Ligaspiel gibt ${HEAT.play} Glut, jedes Tor ${HEAT.goal}, ein Sieg ${HEAT.win} dazu.</p></div>
    <div class="bxs">${[0, 1, 2, 3].map(i => S.box[i] ? chestBtn(S.box[i], i) : `<div class="bx no"><p>Freier Platz.<br>Truhen gibt es nach Siegen, ab und zu auch nach Niederlagen.</p></div>`).join("")}</div>
    <details><summary>Was steckt in welcher Truhe?</summary><div class="cont">${Object.entries(CHESTS).map(([k, C]) => `<div><h3>${C.n}</h3><p>${C.d}</p><dl><dt>Karten</dt><dd>${C.size}</dd><dt>Taler</dt><dd>${C.coins.join(" bis ")}</dd><dt>Trainingspunkte</dt><dd>${C.tp.join(" bis ")}</dd><dt>Eisspäne</dt><dd>${C.chips.join(" bis ")}</dd>${Object.entries(C.odds).map(([r, v]) => `<dt>${RAR[r].n} je Karte</dt><dd>${v.toLocaleString("de-DE")} %</dd>`).join("")}<dt>Fund nach Sieg</dt><dd>${CHEST_DROP.win[k]} %</dd></dl></div>`).join("")}</div></details></section>`;
const shopPacks = () => `<div class="row wrap" style="margin-bottom:16px"><h2 style="font-size:44px">Packs kaufen</h2><p class="mut sp">Nur für erspielte Taler, niemals für echtes Geld.</p></div>
  <div class="packs">${Object.entries(PACKS).map(([k, p]) => `<article class="pk"><div class="block">${iceSVG(p.tint)}</div><h3>${p.n}</h3><p>${p.size} Karten. ${p.d}</p>${p.club ? `<label><span class="mut" style="position:absolute;clip-path:inset(50%)">Klub</span><select id="packclub" data-in="packclub" style="color:var(--ink)">${LEAGUES.map((n, l) => `<optgroup label="${n}">${CLUBS.map((c, i) => l === (i > 7 ? 1 : 0) ? `<option value="${i}" ${i === V.packClub ? "selected" : ""}>${cname(c)}</option>` : "").join("")}</optgroup>`).join("")}</select></label>` : ""}
    <details><summary>Ziehungsquoten</summary><dl>${Object.entries(p.odds).map(([r, v]) => `<dt>${RAR[r].n}</dt><dd>${v.toLocaleString("de-DE")} %</dd>`).join("")}</dl><p style="font-size:14px;margin-top:6px">Je Karte. Mindestens eine Karte ist ${RAR[p.floor].n} oder besser.</p></details>
    <button class="btn ${S.coins >= p.cost ? "red" : ""}" data-act="buy" data-k="${k}" ${S.coins < p.cost ? "disabled" : ""}>${I.coin}${nf(p.cost)}</button></article>`).join("")}</div>
  ${Object.keys(TACTICS).some(k => !S.tacOwn.includes(k)) ? `<h2 style="margin:34px 0 14px">Neue Taktiken</h2><div class="grid">${Object.entries(TACTICS).filter(([k]) => !S.tacOwn.includes(k)).map(([k, t]) => `<div class="tac c4">${tacIcon(k)}<b>${t.n}</b><span style="font-size:15px">${t.d}</span><button class="btn" style="margin-top:auto;align-self:start" data-act="buytac" data-k="${k}" ${S.coins < t.cost ? "disabled" : ""}>${I.coin}${nf(t.cost)}</button></div>`).join("")}</div>` : ""}`;

let opening = null;
function startOpening(k, club) {
  const chest = !!CHESTS[k], got = chest ? openChest(k) : { cards: openPack(k, club) };
  opening = { k, chest, cards: got.cards, loot: got.loot, hit: 0 }; save();
  document.body.style.overflow = "hidden"; const top = Math.max(...opening.cards.map(c => RARK.indexOf(c.rar)));
  opening.top = top; drawIce();
}
function drawIce() {
  if (opening.chest) {
    const o = opening; $("#ov").innerHTML = `<div class="open ${o.hit && o.top >= 3 ? "aur" : ""}"><h2 style="font-size:44px">${CHESTS[o.k].n}</h2><button class="ice chs ${o.hit ? "hit" : ""}" data-act="hit" aria-label="Truhe öffnen">${chestSVG(o.k, 0, o.hit)}</button><p>${["Tippe auf die Truhe.", "Das Schloss gibt nach. Noch einmal!", ""][o.hit]}</p></div>`; return;
  }
  const o = opening, tint = o.hit ? RAR[RARK[o.top]].col : PACKS[o.k].tint;
  $("#ov").innerHTML = `<div class="open ${o.hit > 1 && o.top >= 3 ? "aur" : ""}"><h2 style="font-size:44px">${PACKS[o.k].n}</h2><button class="ice ${o.hit ? "hit" : ""}" data-act="hit" aria-label="Eis aufschlagen">${iceSVG(tint, o.hit, o.hit)}</button><p>${["Tippe auf den Block, um das Eis zu brechen.", "Es knackt schon!", "Noch ein Schlag!"][o.hit]}</p></div>`;
}
function hitIce() {
  const o = opening; if (!o || o.dealt) return; o.hit++;
  if (o.chest && o.hit === 2) { o.dealt = 1; drawIce(); $(".chs").classList.replace("hit", "opn"); Snd.play("chest"); setTimeout(() => opening === o && deal(), 850); return; }
  if (o.hit < (o.chest ? 2 : 3)) { Snd.play("crack"); drawIce(); return; }
  Snd.play("shatter"); o.dealt = 1; deal();
}
function deal() {
  const o = opening, col = RAR[RARK[o.top]].col;
  $("#ov").innerHTML = `<div class="open ${o.top >= 3 ? "aur" : ""}"><h2 style="font-size:38px" id="odh">Deck deine Karten auf</h2>${o.loot ? `<ul class="loot"><li>${I.coin}<b>${nf(o.loot.coins)}</b> Taler</li><li>${I.tp}<b>${o.loot.tp}</b> Trainingspunkte</li>${o.loot.chips ? `<li>${I.chip}<b>${o.loot.chips}</b> ${o.loot.chips > 1 ? "Späne" : "Span"}</li>` : ""}${o.loot.coach ? `<li class="lc"><img src="${coachURL(o.loot.coach.k)}" alt=""><b>${COACHES[o.loot.coach.k].st}</b> ${o.loot.coach.back ? "doppelt, 600 Taler" : o.loot.coach.from ? "Trainer mit neuem Stern" : "Neuer Trainer"}</li>` : ""}</ul>` : ""}<div class="deal">${o.cards.map((c, i) => { const p = player(c.id), t = RAR[c.rar].col; return `<div class="flip" style="animation-delay:${i * .08}s" data-n="${i}"><button class="back" style="--bk:${t}" data-act="flip" data-i="${i}" aria-label="Karte ${i + 1} aufdecken">${flakeSVG([90, 70, 90, 70, 90, 70], { col: "#ffffffd9" })}</button>${cardHTML(p, { x: 'aria-hidden="true"' })}<em class="${c.isNew ? "n" : ""}">${c.isNew ? `Neu, Potenzial ${p.pot}` : `Doppelt, ${S.own[c.id] ? S.own[c.id].n : 1}-mal da`}</em></div>`; }).join("")}</div><div class="row wrap" style="justify-content:center;min-height:58px;margin-top:22px"><button class="btn lt" data-act="flipall">Alle aufdecken</button></div></div>`;
  fitNames($("#ov"));
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) for (let i = 0; i < 26; i++) { const e = document.createElement("i"), a = Math.random() * 6.300, d = 160 + Math.random() * 420, z = .3 + Math.random() * 1.300; e.className = "shard"; e.style.background = i % 3 ? "#e9fbff" : col; e.style.clipPath = "polygon(50% 0,100% 70%,20% 100%)"; $(".open").append(e); e.animate([{ transform: `scale(${z})`, opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 160}px) rotate(${Math.random() * 720}deg) scale(${z * .4})`, opacity: 0 }], { duration: 700 + Math.random() * 600, easing: "cubic-bezier(.1,.7,.5,1)" }).onfinish = () => e.remove(); }
}
function flipCard(i) {
  const f = $(`.flip[data-n="${i}"]`); if (!f || f.classList.contains("on")) return; f.classList.add("on"); const c = opening.cards[i], card = $(".card", f); card.removeAttribute("aria-hidden"); $(".back", f).tabIndex = -1; fitNames(f);
  Snd.play(c.rar === "aurora" || c.rar === "ewig" ? "aurora" : c.rar === "polar" ? "rare" : "flip");
  if ($$(".flip:not(.on)").length === 0) { const n = opening.cards.filter(c => c.isNew).length; const gv = grindValue([...new Set(opening.cards.map(c => c.id))]); $("#odh").textContent = n ? (n === 1 ? "Eine neue Karte" : n + " neue Karten") : "Alles schon im Album"; $(".open .row").innerHTML = `<button class="btn red big" data-act="opendone">Einsortieren</button>${gv ? `<button class="btn lt" data-act="grindnew">Doppelte schleifen ${I.chip}${gv}</button>` : ""}${S.inv.length ? `<button class="btn lt" data-act="openinv" data-i="0">${DROP[S.inv[0]].n} öffnen</button>` : S.box.some(chestReady) ? `<button class="btn lt" data-act="openbox" data-i="${S.box.findIndex(chestReady)}">Nächste Truhe öffnen</button>` : ""}`; }
}

/* ---------- Album ---------- */
const albumChips = c => `<div class="scrl" style="margin-bottom:14px"><button class="chip ${c === -1 ? "on" : ""}" data-act="aclub" data-i="-1">Alle eigenen</button><button class="chip ${c === -2 ? "on" : ""}" data-act="aclub" data-i="-2">Sonderkarten</button>${CLUBS.map((x, i) => { const n = clubCount(i); return `${i === 0 || i === 8 ? `<span class="lgl">${LEAGUES[i ? 1 : 0]}</span>` : ""}<button class="chip ${i === c ? "on" : ""}" data-act="aclub" data-i="${i}"><img src="${crestURL(x)}" alt="">${x.nick} <span class="num">${n.own}/${n.all}</span></button>`; }).join("")}</div>`;
SCREEN.album = () => {
  if (V.club === -2) return spAlbum();
  const all = V.club === -1, c = V.club, ids = Object.keys(S.world).map(Number), q = V.q.trim().toLowerCase();
  let L = ids.filter(id => (all || base(id).club === c) && (!V.pos || base(id).pos === V.pos) && (!V.own && !all || S.own[id]) && (!q || (base(id).fn + " " + base(id).ln).toLowerCase().includes(q))).map(id => player(id));
  L.sort((a, b) => V.sort === "pot" ? b.pot - a.pot || b.eff - a.eff : V.sort === "age" ? a.age - b.age : V.sort === "name" ? a.ln.localeCompare(b.ln) : b.eff - a.eff);
  const cnt = all ? null : clubCount(c), k = all ? null : CLUBS[c], total = ids.filter(id => S.own[id]).length;
  return area("album", "Album", albumChips(c), `<div class="row wrap" style="margin-bottom:16px"><h2 style="font-size:44px">${all ? "Alle deine Karten" : cname(k)}</h2><span class="sp mut">${total} von ${ids.length} Karten im Album</span></div>
  ${all ? "" : `<div class="steps" style="margin-bottom:18px">${ALBUM_STEPS.map(([n, r], i) => { const done = (S.album[c] || []).includes(i), ok = cnt.own >= n, rt = i === 3 ? `Legende ${base(legendId(c)).ln}` : rewardText(r); return done ? `<div class="done"><b>${n} Karten</b>${rt}, abgeholt</div>` : ok ? `<button class="go" data-act="album" data-i="${i}"><b>${n} Karten</b>${rt} abholen</button>` : `<div><b>${n} Karten</b>${rt}</div>`; }).join("")}</div>`}
  <div class="row wrap" style="margin-bottom:18px"><input type="text" id="q" data-in="q" placeholder="Name suchen" aria-label="Name suchen" value="${esc(V.q)}" style="width:190px;flex:1 1 150px;max-width:260px"><select id="posf" data-in="pos" aria-label="Position" style="flex:1 1 130px;max-width:190px"><option value="">Alle Positionen</option>${POSI.map(p => `<option value="${p}" ${V.pos === p ? "selected" : ""}>${POS[p]}</option>`).join("")}</select><select id="sortf" data-in="sort" aria-label="Sortierung" style="flex:1 1 130px;max-width:190px">${[["ovr", "Nach Stärke"], ["pot", "Nach Potenzial"], ["age", "Nach Alter"], ["name", "Nach Name"]].map(([a, b]) => `<option value="${a}" ${V.sort === a ? "selected" : ""}>${b}</option>`).join("")}</select>${all ? "" : `<button class="chip ${V.own ? "on" : ""}" data-act="own" aria-pressed="${V.own}">Nur eigene</button>`}</div>
  <div class="cards">${L.map(p => cardHTML(p, { act: "detail", off: !S.own[p.id] })).join("") || `<p>Hier ist noch nichts. ${all ? "Öffne dein erstes Pack." : "Ändere die Filter."}</p>`}</div>`);
};
function detail(id, stay) {
  const p = player(id), o = S.own[id], c = cardClub(p), a = attrs(p), names = ATTR[p.pos === "T" ? "T" : "S"], cost = o && o.s < 5 ? SHARP_COST[o.s] : null, r = rarity(p);
  const next = p.legend ? "Legenden altern nicht" : p.last ? "Letzte Saison vor dem Abschied" : p.age >= 32 ? "Baut im Alter langsam ab" : p.age < p.peak ? "Lernt im Sommer von allein dazu" : "In den besten Jahren", tc = o ? trainCost(id) : null, need = o ? xpNeed(p.ovr) : 1;
  const html = `<div class="det"><div class="big" id="tilt">${cardHTML(p, { shine: r === "aurora" || r === "ewig" || r === "polar", off: !o && !isLoan(id) })}</div><div><p class="mut">${POS[p.pos]} · ${cname(c)} · Nr. ${p.nr}</p><h2 style="font-size:42px;margin:4px 0 8px">${esc(p.fn)} ${esc(p.ln)}</h2><p><b>${ROLES[p.role].n}.</b> ${ROLES[p.role].d}</p>
    ${o ? `<div class="six">${flakeSVG(a, { sw: 3.600 })}<ul>${a.map((v, i) => `<li><span>${names[i][1]}</span><div class="bar"><i style="width:${v}%;background:${v >= 80 ? "var(--ok)" : v >= 60 ? "var(--blue)" : "#8a9da6"}"></i></div><b>${v}</b></li>`).join("")}</ul></div>
    <div class="fac"><div><b>${p.legend ? "–" : p.age}</b>Jahre</div><div><b>${o.gp}</b>Spiele</div><div><b>${o.g}</b>Tore</div><div><b>${o.a}</b>Vorlagen</div></div><div class="lvl"><div class="row"><h3>Level ${p.lv}<small> von ${p.maxLv}</small></h3><span class="sp">${potWord(p)}</span></div><div class="pbar" style="--a:${(p.start - 40) / 60 * 100}%;--b:${(p.ovr - 40) / 60 * 100}%;--c:${(p.pot - 40) / 60 * 100}%"><i class="c"></i><i class="b"></i><i class="a"></i></div><div class="row num" style="font-size:15px"><span>Stärke ${p.ovr}</span><span class="sp">Potenzial ${p.pot}</span></div>
      ${tc != null ? `<div class="bar" style="margin-top:10px"><i style="width:${p.xp / need * 100}%;background:#ee6a3c"></i></div><p class="mut num" style="font-size:15px;margin:4px 0 10px">${p.xp} von ${need} Erfahrung bis zum nächsten Level</p><div class="row wrap"><button class="btn red" data-act="train" data-id="${id}" ${S.tp < tc ? "disabled" : ""}>+1 Level ${I.tp}${tc}</button><button class="btn gh" data-act="trainmax" data-id="${id}" ${S.tp < tc ? "disabled" : ""}>So weit wie möglich</button></div>` : "<p style=\"margin-top:8px\">Volles Potenzial erreicht. Weitere Erfahrung wird zur Hälfte zu Trainingspunkten für andere.</p>"}</div>
    <div class="lvl"><div class="row"><h3>Schliff ${o.s}<small> von 5</small></h3><span class="sp">Zählt über das Potenzial hinaus</span></div>${cost != null ? `<button class="btn" style="margin-top:10px" data-act="sharpen" data-id="${id}" ${S.chips < cost ? "disabled" : ""}>+1 Schliff ${I.chip}${cost}</button>` : "<p style=\"margin-top:8px\">Schärfer geht es nicht.</p>"}</div>${plusDetail(id)}<button class="btn gh" style="margin-bottom:12px" data-act="shopfor" data-id="${id}">${I.pen}In die Kartenwerkstatt</button><p class="mut">${RAR[r].n}-Karte. ${next}.</p>` : `<p style="margin-top:16px">${isLoan(id) ? "Leihspieler helfen nur im Wochenevent aus." : "Diese Karte fehlt dir noch."} ${isLoan(id) ? "" : p.legend ? `Du bekommst sie für eine volle Albumseite der ${c.nick} oder mit viel Glück aus einem Pack.` : `Am ehesten steckt sie in einem Klub-Pack der ${c.nick}.`}</p>${isLoan(id) ? "" : wishHTML(id)}`}</div></div>`;
  if (stay) { const d = $(".dlg"); d.innerHTML = $(".dlg .x").outerHTML + html; fitNames(d); } else dialog(html);
  const t = $("#tilt"), card = $(".card", t);
  t.onpointermove = e => { const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; card.style.transform = `rotateY(${(x - .5) * 22}deg) rotateX(${(.5 - y) * 18}deg)`; card.style.setProperty("--p", x * 80 + 10 + "%"); }; t.onpointerleave = () => card.style.transform = "";
}

/* ---------- Liga ---------- */
SCREEN.liga = () => {
  const s = S.season, T = [["tab", "Tabelle"], ["po", "Playoffs"], ["cup", "Pokal", cupOpen() ? "!" : ""], ["ev", "Wochenevent"], ["nat", "Länder", natLive() && (S.nat.me < 0 && S.nat.on || natOpen()) ? "!" : ""], ["star", "Polarstern", starOpen() ? "!" : ""], ["fr", "Freunde"], ["sc", "Scorer"], ["hall", "Ruhmeshalle"]], rk = ranking(); let h = "";
  if (V.liga === "tab") {
    const lg = V.lg == null ? s.my : V.lg, R = lg === s.my ? rk : ranking(lg), next = s.phase === "reg" ? (lg === s.my ? s.sched : s.sch2)[s.day] : null;
    h = `${lgSwitch(lg)}<div class="grid"><section class="pan c8 k"><h2 style="margin-bottom:8px">${LEAGUES[lg]}, Saison ${s.n}</h2>${tableHTML(R, R, 1, lg)}<p class="mut" style="margin-top:12px">Die ersten vier ziehen in die Playoffs ein. ${lg ? `Wer das Finale erreicht, steigt in die ${LEAGUES[0]} auf.` : `Die letzten beiden steigen in die ${LEAGUES[1]} ab.${s.safe ? " In dieser Saison bist du davor noch geschützt." : ""}`} Drei Punkte für einen Sieg, zwei nach Verlängerung.</p></section><section class="pan c4 k">${next ? `<h3 style="margin-bottom:8px">Nächster Spieltag</h3><ul class="res">${next.map(([a, b]) => `<li><img src="${crestURL(clubAt(a))}" alt=""><span>${esc(clubAt(a).nick)} – ${esc(clubAt(b).nick)}</span><img src="${crestURL(clubAt(b))}" alt=""></li>`).join("")}</ul>` : `<h3>Hauptrunde beendet</h3><p style="margin-top:8px">${lg === s.my ? `Du hast sie auf Platz ${s.rank} abgeschlossen.` : `Platz 1 geht an ${esc(cname(clubAt(R[0].i)))}.`}</p>`}${S.hist.length ? `<h3 style="margin:22px 0 8px">Frühere Saisons</h3><ul class="res">${S.hist.slice(0, 6).map(x => `<li><b>${x.n}</b><span>${x.champ ? "Meister" : "Platz " + x.rank}${x.up ? `, ${x.up > 0 ? "Aufstieg" : "Abstieg"}` : ""}<small class="mut" style="display:block">${LEAGUES[x.l ? 1 : 0]}</small></span><span class="num">${x.p} Pkt</span></li>`).join("")}</ul>` : ""}</section></div>`;
  } else if (V.liga === "po") {
    const lg = V.lg == null ? s.my : V.lg, P = lg === s.my ? s.po : s.po2;
    if (!P) { const q = ranking(lg).slice(0, 4); h = `${lgSwitch(lg)}<section class="pan"><h2>Wenn heute Schluss wäre</h2><p class="mut" style="margin:6px 0 16px">Gespielt wird auf zwei Siege.</p><div class="grid">${[[0, 3], [1, 2]].map(([a, b]) => serHTML({ a: q[a].i, b: q[b].i, wa: 0, wb: 0 }, "Halbfinale")).join("")}</div></section>`; }
    else { const semi = P.round ? P.semis : P.series; h = `${lgSwitch(lg)}<section class="pan"><h2 style="margin-bottom:16px">${P.champ != null ? (lg ? "Sieger: " : "Meister: ") + esc(cname(clubAt(P.champ))) : "Playoffs"}</h2><div class="grid">${semi.map(x => serHTML(x, "Halbfinale")).join("")}${P.round ? serHTML(P.series[0], lg ? "Finale, beide steigen auf" : "Finale", 1) : ""}</div></section>`; }
  } else if (V.liga === "sc") {
    const L = Object.entries(s.sc).map(([id, x]) => ({ id: +id, g: x[0], a: x[1], t: x[2] })).sort((a, b) => b.g + b.a - a.g - a.a || b.g - a.g).slice(0, 15);
    h = `<section class="pan"><h2 style="margin-bottom:8px">Beste Scorer</h2>${L.length ? `<table><thead><tr><th></th><th>Spieler</th><th>Tore</th><th>Vorl.</th><th>Pkt</th></tr></thead><tbody>${L.map((x, i) => `<tr class="${x.t === USER ? "me" : ""}"><td>${i + 1}</td><td><span class="t"><img src="${crestURL(clubAt(x.t))}" alt="${esc(clubAt(x.t).nick)}"><span>${esc(base(x.id).fn[0])}. ${esc(base(x.id).ln)}</span></span></td><td>${x.g}</td><td>${x.a}</td><td class="big">${x.g + x.a}</td></tr>`).join("")}</tbody></table>` : "<p>Noch ist kein Tor gefallen.</p>"}</section>`;
  } else if (V.liga === "hall") {
    h = `<section class="pan"><h2>Ruhmeshalle</h2><p class="mut" style="margin:6px 0 16px">Wer bei dir die Schlittschuhe an den Nagel hängt, bekommt hier seinen Platz.</p>${S.hall.length ? `<div class="cards">${S.hall.slice(0, 60).map(x => `<div>${cardHTML({ ...base(x.id), ovr: x.ovr, sharp: x.s, vb: x.vb || 0, v: x.v, d: x.d, eff: x.ovr + x.s + (x.vb || 0), age: 0 }, { on: 1 })}<p style="text-align:center;margin-top:8px;font-size:15px"><b>${x.g} Tore, ${x.a} Vorlagen</b><br><span class="mut">${x.gp} Spiele, bis Saison ${x.n}</span></p></div>`).join("")}</div>` : "<p>Noch ist die Halle leer. Spieler ab 35 kündigen irgendwann ihre letzte Saison an.</p>"}</section>`;
  } else if (V.liga === "cup") h = cupScreen();
  else if (V.liga === "ev") h = evScreen();
  else if (V.liga === "nat") h = natScreen();
  else if (V.liga === "star") h = starScreen();
  else if (V.pl >= 0 && S.pl[V.pl]) h = plView();
  else {
    h = `<div class="grid"><section class="pan c6 k"><h2>Dein Team-Code</h2><p class="mut" style="margin:6px 0 14px">Schick ihn Freunden. Er enthält nur Klubname, Wappen und deine 16 Karten.</p><textarea id="mycode" readonly aria-label="Dein Team-Code">${teamCode()}</textarea><button class="btn" style="margin-top:12px" data-act="copy" data-t="mycode">${I.copy}Code kopieren</button></section>
    <section class="pan c6 k"><h2>Freunde herausfordern</h2><p class="mut" style="margin:6px 0 14px">Füge einen Code ein und spiele gegen dieses Team, ganz ohne Server oder Konto.</p><textarea id="foe" placeholder="EIS-…" aria-label="Code deines Gegners">${esc(V.foe || "")}</textarea><button class="btn red" style="margin-top:12px" data-act="duel">Duell starten</button></section></div>${plPanel()}`;
  }
  return area("liga", "Liga", segHTML("liga", V.liga, T), h);
};
const serHTML = (x, n, fin) => `<div class="${fin ? "c12 k" : "c6 k"}" style="background:${fin ? "var(--ink)" : "var(--ice)"};color:${fin ? "#fff" : "inherit"};border-radius:14px;padding:18px"><p style="font-weight:600;margin-bottom:10px">${n}</p>${[[x.a, x.wa], [x.b, x.wb]].map(([i, w]) => `<div class="row" style="padding:5px 0;opacity:${x.done && w < 2 ? .6 : 1}"><img src="${crestURL(clubAt(i))}" alt="" width="44"><h3>${esc(cname(clubAt(i)))}</h3><b class="d sp" style="font-size:34px">${w}</b></div>`).join("")}</div>`;

/* ---------- Saisonbericht, Einstellungen ---------- */
function reportDialog(r) {
  const row = (x, t) => { const p = base(x.id); return `<li><img src="${crestURL(CLUBS[p.club])}" alt=""><span>${esc(p.fn)} ${esc(p.ln)}</span><b style="color:${t > 0 ? "var(--ok)" : t < 0 ? "var(--red)" : "inherit"}">${t > 0 ? "+" : ""}${t}</b></li>`; }, own = r.ret.filter(x => x.own);
  dialog(`${mvHTML(r)}<h2 style="font-size:40px">Ein Jahr später</h2><p style="margin:8px 0 18px">${nf(r.prize.coins)} Taler Prämie sind auf dem Konto, das ${PACKS[r.prize.pack].n} liegt bei deinen Belohnungen. Die Konkurrenz hat aufgerüstet.${r.pass && r.pass.n ? ` Aus dem alten Eispass ${r.pass.n === 1 ? "liegt noch 1 Belohnung" : `liegen noch ${r.pass.n} Belohnungen`} für dich bereit.` : ""}</p>${r.schild || r.spn ? `<div class="xtr">${r.schild ? `<span class="xs">${trophySVG("schild")}</span>` : sponsorSVG(r.spn.k)}<div>${r.schild ? `<p><b>Das Derbyschild gehört euch!</b> 300 Taler für den gewonnenen Vergleich mit den Nachbarn.</p>` : ""}${r.spn ? `<p><b>${SPONS[r.spn.k].n}:</b> ${r.spn.ok ? "Ziel erreicht, die Treue wächst." : "Ziel verpasst, die Treue beginnt von vorn."}</p>` : ""}</div></div>` : ""}<div class="grid"><div class="c6 k"><h3 style="margin-bottom:6px">Stärker geworden</h3><ul class="res">${r.up.slice(0, 6).map(x => row(x, x.d)).join("") || "<li>Niemand</li>"}</ul></div><div class="c6 k"><h3 style="margin-bottom:6px">Nachgelassen</h3><ul class="res">${r.down.slice(0, 6).map(x => row(x, x.d)).join("") || "<li>Niemand</li>"}</ul></div>
  <div class="c12"><p>${own.length ? `<b>Karriereende:</b> ${own.map(x => esc(base(x.id).ln)).join(", ")} ${own.length > 1 ? "stehen" : "steht"} jetzt in deiner Ruhmeshalle. ` : ""}${r.youth.length ? `<b>Aus deiner Jugendakademie:</b> ${r.youth.map(i => esc(base(i).fn + " " + base(i).ln)).join(", ")}. ` : ""}${r.rook.length ? `<b>Neue Talente in den Packs:</b> ${r.rook.map(i => esc(base(i).ln)).join(", ")}.` : ""}</p></div></div><div class="row wrap" style="margin-top:20px"><button class="btn red big" data-act="club" data-k="spo">Sponsor wählen</button><button class="btn gh" data-act="close">Später</button></div>`);
}
function settingsDialog() {
  dialog(`<h2>Einstellungen</h2><div style="display:grid;gap:18px;margin-top:18px"><div class="row"><b>Sprache</b><span class="sp row" style="gap:6px" translate="no">${langChips()}</span></div>${togHTML("snd", S.set.snd, "Ton")}${mixHTML()}${togHTML("reps", S.set.rep, "Wiederholung nach Toren")}
  <div><h3>Hilfe</h3><p class="mut" style="margin:6px 0 10px">Hilde zeigt dir alles noch einmal, oder du schlägst kurz nach.</p><div class="row wrap"><button class="btn" data-act="tutnew">Rundgang mit Hilde</button><button class="btn gh" data-act="help">Nachschlagen</button></div></div>
  <claude-share></claude-share><div><h3>Spielstand sichern</h3><p class="mut" style="margin:6px 0 10px">Dein Stand liegt nur in diesem Browser. Kopiere den Text und bewahre ihn auf, zum Beispiel vor einem Gerätewechsel.</p><textarea id="bak" readonly aria-label="Sicherung" style="min-height:76px">${esc(backup())}</textarea><button class="btn" style="margin-top:8px" data-act="copy" data-t="bak">${I.copy}Sicherung kopieren</button></div>
  <div><h3>Spielstand laden</h3><textarea id="imp" placeholder="Sicherung hier einfügen" aria-label="Sicherung einfügen" style="min-height:76px;margin-top:8px"></textarea><button class="btn gh" style="margin-top:8px" data-act="import">Laden</button></div>
  <div><h3>Neu anfangen</h3><p class="mut" style="margin:6px 0 10px">Löscht Klub, Karten und Saison auf diesem Gerät.</p><button class="btn gh" data-act="reset">Spielstand löschen</button></div>
  <p class="mut" style="font-size:14px">Alle Klubs, Spieler, Wappen und Bilder sind frei erfunden. Ähnlichkeiten mit echten Personen oder Vereinen sind nicht beabsichtigt. Kein Konto, keine Werbung, kein Tracking. Schriften: Sofia Sans und Familjen Grotesk, Open Font License.</p></div>`, "s");
}
const backup = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function restore(t) { try { const o = JSON.parse(decodeURIComponent(escape(atob(t.trim())))); return validSave(o) ? upgradeSave(cleanSave(o)) : null; } catch (e) { return null; } }
// Fremde Texte und Werte aus einer Sicherung absichern
function cleanSave(o) {
  const cr = CREST_CHOICES.some(c => c[0] === o.club.crest), co = COLOR_CHOICES.find(c => c[1] === o.club.a); if (!cr || !co) return null;
  o.club0 = o.club.ar; o.club = { city: String(o.club.city).slice(0, 18), nick: String(o.club.nick).slice(0, 18), ab: String(o.club.ab).slice(0, 3), a: co[1], b: co[2], crest: o.club.crest };
  const num = v => { if (typeof v === "string") return /^[a-z0-9]{1,12}$/i.test(v) ? v : 0; if (Array.isArray(v)) return v.map(num); if (v && typeof v === "object") { const q = {}; for (const k in v) if (/^[a-z0-9]{1,12}$/i.test(k)) q[k] = num(v[k]); return q; } return v; };
  if (typeof o.club0 === "string") o.club.ar = o.club0.slice(0, 22); delete o.club0;
  const c = o.club, pl = o.pl; delete o.club; delete o.pl; const n = num(o); n.club = c; n.pl = pl; return n; // private Ligen prüft plusState
}

/* ---------- Gründung ---------- */
const F = { city: "Seefrost", nick: "Füchse", crest: "fuchs", col: 0 };
function startScreen() {
  const [, a, b] = COLOR_CHOICES[F.col], show = [155, 12 * 0 + bestOf(2), bestOf(5)];
  $("#app").innerHTML = `<div class="start"><div class="sc">${sceneSVG(a)}</div><i class="aul"></i><i class="snf"></i><div><h1>Eiszeit</h1><p style="font-size:20px;max-width:440px;margin-top:18px">Sammle Spielerkarten, forme drei Blöcke und führe deinen Klub aus der Tundra-Liga bis ganz nach oben.</p><div class="fan">${show.map((id, i) => cardHTML({ ...base(id), sharp: 0, eff: base(id).ovr }, { x: "" }).replace('style="', `style="transform:translateX(${i * 62}%) rotate(${[-7, 1, 8][i]}deg);`)).join("")}</div></div>
  <form class="pan" id="found"><div class="row"><img id="fcrest" src="${crestURL({ crest: F.crest, a, b })}" alt="" width="92"><h2 id="fname">${esc(F.city)}<br>${esc(F.nick)}</h2></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><label class="f">Ort<input type="text" id="city" maxlength="18" value="${esc(F.city)}" autocomplete="off" required></label><label class="f">Name<input type="text" id="nick" maxlength="18" value="${esc(F.nick)}" autocomplete="off" required></label></div>
  <div><p style="font-weight:600;margin-bottom:6px">Wappen</p><div class="opts">${CREST_CHOICES.map(([k, n]) => `<button type="button" data-act="fc" data-k="${k}" class="${k === F.crest ? "on" : ""}" aria-label="${n}" aria-pressed="${k === F.crest}"><img src="${crestURL({ crest: k, a, b })}" alt=""></button>`).join("")}</div></div>
  <div><p style="font-weight:600;margin-bottom:6px">Farben</p><div class="opts">${COLOR_CHOICES.map(([n, x, y], i) => `<button type="button" data-act="fk" data-i="${i}" class="${i === F.col ? "on" : ""}" aria-label="${n}" aria-pressed="${i === F.col}"><span class="sw" style="background:linear-gradient(115deg,${x} 58%,${y} 58%)"></span></button>`).join("")}</div></div>
  <button class="btn red big" type="submit">Klub gründen</button><div class="row" style="justify-content:center;gap:6px" translate="no">${langChips()}</div><button class="btn gh" type="button" data-act="imp0">Sicherung laden</button></form></div>`;
  fitNames(); for (const k of ["city", "nick"]) $("#" + k).oninput = e => { F[k] = e.target.value; $("#fname").innerHTML = esc(F.city) + "<br>" + esc(F.nick); };
  $("#found").onsubmit = e => { e.preventDefault(); found(); };
}
const bestOf = c => [...Array(22).keys()].map(i => c * 22 + i).filter(i => base(i).pos !== "T").sort((x, y) => base(y).ovr - base(x).ovr)[0];
function found() {
  const old = loadSave(); if (old) { S = old; tab = "home"; render(); return toast("Dein Spielstand ist wieder da"); } // niemals einen vorhandenen Klub überschreiben
  const [, a, b] = COLOR_CHOICES[F.col], city = F.city.trim() || "Seefrost", nick = F.nick.trim() || "Füchse"; V.team = "line"; V.shop = "box"; V.liga = "tab"; V.pl = -1;
  newGame({ city, nick, ab: city.slice(0, 3).toUpperCase(), a, b, crest: F.crest }); save(); tab = "home"; render(); Snd.play("rare");
  tutStart(1);
}
