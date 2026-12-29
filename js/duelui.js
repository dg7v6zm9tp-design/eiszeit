// Live-Duell, Oberfläche: Einladen, Annehmen, Duellraum, Revanche und Bilanz
"use strict";
const DR = { v: "", inv: "", why: "", go: 0 };
const ND = {
  link: ic('<path d="M10 14a4 4 0 0 0 6 .4l3.500-3.500a4 4 0 0 0-5.700-5.700L12 7M14 10a4 4 0 0 0-6-.4L4.500 13.100a4 4 0 0 0 5.700 5.700L12 17"/>'), cam: ic('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>'),
  wifi: ic('<path d="M2.500 9.500a14 14 0 0 1 19 0M6 13.300a9 9 0 0 1 12 0M9.300 17a4.200 4.200 0 0 1 5.400 0"/><circle cx="12" cy="20" r="1.200" fill="currentColor"/>'),
};
// Zwei Handys mit derselben Eisfläche, dazwischen die Scheibe
function duelArt(a, b) {
  const ph = (x, c, d, r) => `<g transform="translate(${x} 104) rotate(${r})"><rect x="-47" y="-84" width="94" height="168" rx="15" fill="#0b161b"/><rect x="-41" y="-77" width="82" height="154" rx="10" fill="#f4fafc"/><path d="M-41-77H41V-55H-41Z" fill="${c}"/><path d="M-41 55H41V67a10 10 0 0 1-10 10H-31a10 10 0 0 1-10-10Z" fill="${d}"/><path d="M-41 0H41" stroke="#cf2438" stroke-width="4"/><path d="M-41-26H41M-41 26H41" stroke="#1f5fa8" stroke-width="3"/><circle r="15" fill="none" stroke="#1f5fa8" stroke-width="2.500"/><g fill="${c}" stroke="#fff" stroke-width="2"><circle cx="-21" cy="12" r="6"/><circle cx="17" cy="19" r="6"/><circle cx="3" cy="40" r="6"/></g><g fill="${d}" stroke="#fff" stroke-width="2"><circle cx="20" cy="-14" r="6"/><circle cx="-14" cy="-20" r="6"/><circle cx="-3" cy="-41" r="6"/></g></g>`;
  return `<svg class="ndart" viewBox="0 0 380 208" aria-hidden="true"><path d="M112 62Q190 12 268 62M112 146q78 50 156 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>${ph(72, a[0], b[0], -7)}${ph(308, b[0], a[0], 7)}<g><ellipse cx="190" cy="108" rx="25" ry="11" fill="#0b161b"/><path d="M165 98v10a25 11 0 0 0 50 0V98Z" fill="#0b161b"/><ellipse cx="190" cy="98" rx="25" ry="11" fill="#2a3b43"/></g></svg>`;
}
/* ---------- Bereich „Freunde“ ---------- */
function duelPanel() {
  const c = userClub(), dk = lum(c.a) < .04, B = duelBookClean(S.du), app = !!document.querySelector('link[rel="manifest"]'), ok = netOK();
  const act = ok ? `<div class="row wrap"><button class="btn red big" data-act="dhost">Gegner einladen</button><button class="btn lt big" data-act="djoin">Einladung annehmen</button></div><p class="ndn">${ND.wifi}<span>Ihr braucht beide dasselbe WLAN. Der Hotspot eines Handys geht auch.</span></p>`
    : app ? `<p class="ndn">${ND.wifi}<span>Dieser Browser kann sich nicht direkt mit einem anderen Gerät verbinden. Nimm bitte einen aktuellen Browser.</span></p>`
      : `<p style="max-width:52ch">Hier auf claude.ai dürfen sich Geräte nicht direkt verbinden. Im Browser oder als App geht es, und deinen Klub nimmst du mit: Kopiere in den Einstellungen deine Sicherung und lade sie dort.</p><div class="row wrap"><a class="btn red big" href="${APP_URL}" target="_blank" rel="noopener">Eiszeit im Browser öffnen</a></div>`;
  return `<section class="ndp" style="--a:${dk ? "#1f4150" : shade(c.a, -.45)};--b:${dk ? "#0f232c" : shade(c.a, -.72)}"><div><h2>Live-Duell</h2><p style="max-width:52ch">Zwei Geräte, ein Spiel. Ihr wechselt, setzt Taktiken und schießt Penaltys zur selben Zeit gegeneinander, ohne Konto und ohne Server.</p>${act}</div>${duelArt([dk ? c.b : c.a], ["#e8b32e"])}</section>
  ${B.length ? `<section class="pan" style="margin-bottom:18px"><h2>Eure Bilanz</h2><ul class="ndb">${B.slice(0, 8).map(x => { const k = CREST_CHOICES[x.k[0]], f = COLOR_CHOICES[x.k[1]]; return `<li><img src="${crestURL({ crest: k[0], a: f[1], b: f[2] })}" alt=""><span><b translate="no">${esc(x.n)}</b><small>Letztes Duell ${x.t[0]}:${x.t[1]}</small></span><strong class="num" aria-label="${x.w} Siege, ${x.l} Niederlagen">${x.w} : ${x.l}</strong></li>`; }).join("")}</ul></section>` : ""}`;
}

/* ---------- Fenster ---------- */
function ndShow(html, cls = "s") {
  camStop(); const o = $("#ndr"); if (o && o.closest(".dlg").classList.contains(cls)) { const f = o.contains(document.activeElement); o.innerHTML = html; fitNames(o); if (f) $(".dlg .x").focus({ preventScroll: true }); return; }
  dialog(`<div id="ndr">${html}</div>`, cls); const d = $("#ov .dim"); d.removeAttribute("data-act"); _after = duelLeave; }
// Das Fenster geht zu: Wer nicht gerade spielt, legt damit auf
function duelLeave() { camStop(); DR.v = ""; if (Net && !(M && M.net)) netClose(); duelSleep(); if (S && S.tut && !TUT.on && !M) tutResume(); }
const ndWait = t => `<p class="ndw"><i></i><span>${t}</span></p>`;
const ndPaste = (id, label) => `<textarea id="${id}" class="ndt" rows="2" aria-label="${label}" placeholder="${label}" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>`;
const ndSend = (t, share) => `<div class="row wrap ndc">${navigator.share ? `<button class="btn" data-act="dshare" data-k="${share}">${I.up}Link senden</button>` : ""}<button class="btn gh" data-act="copy" data-t="ndl">${I.copy}Link kopieren</button></div><textarea id="ndl" class="ndl" readonly tabindex="-1" aria-label="Link">${esc(duelLink(t))}</textarea>`;
const ND_WHY = {
  nie: ["Die Geräte finden sich nicht", "Seid ihr beide im selben WLAN? Gäste-WLANs und Netze in Schulen oder Firmen trennen Geräte oft voneinander. Mit dem Hotspot eines Handys klappt es fast immer. Ein VPN sollte aus sein."],
  alt: ["Verschiedene Fassungen", "Eure Spiele sind nicht auf demselben Stand. Ladet beide die Seite neu und versucht es noch einmal."],
  weg: ["Die Verbindung ist weg", "Vielleicht ist ein Gerät eingeschlafen oder hat das WLAN gewechselt."],
  adr: ["Kein Netz gefunden", "Verbinde dich mit einem WLAN oder schalte einen Hotspot ein und versuche es noch einmal."],
  "tschüss": ["Dein Gegner ist gegangen", "Ladet euch einfach noch einmal ein."],
};
function duelRoom() {
  const N = Net, v = DR.v;
  if (v === "host") ndShow(!N || !N.code ? `<h2>Gegner einladen</h2>${ndWait("Deine Einladung wird vorbereitet …")}` : `<h2>Gegner einladen</h2><ol class="nds"><li><h3>Einladung zeigen</h3><p>Dein Gegner scannt sie mit der Kamera-App oder im Spiel unter Liga, Freunde, „Einladung annehmen“.</p>${qrSVG(duelLink(N.code), "QR-Code mit deiner Einladung")}${ndSend(N.code, "inv")}</li>
    <li><h3>Antwort holen</h3><p>Auf dem anderen Gerät erscheint eine Antwort. Scanne sie oder füge sie hier ein.</p>${camOK() ? `<button class="btn red" data-act="dscan" data-k="ans">${ND.cam}Antwort scannen</button>` : ""}${ndPaste("nda", "Antwort hier einfügen")}</li></ol>`);
  else if (v === "join") ndShow(`<h2>Einladung annehmen</h2><p style="margin:8px 0 16px">Dein Gegner tippt unter Liga, Freunde auf „Gegner einladen“ und zeigt dir einen Code.</p>${camOK() ? `<button class="btn red big" data-act="dscan" data-k="inv">${ND.cam}Einladung scannen</button>` : ""}${ndPaste("ndi", "Oder Einladung hier einfügen")}`);
  else if (v === "inv") ndShow(`<h2>Du bist zum Live-Duell eingeladen</h2><p style="margin:10px 0 18px">Ihr spielt gleichzeitig auf zwei Geräten gegeneinander. Dafür müsst ihr beide im selben WLAN sein.</p><div class="row wrap"><button class="btn red big" data-act="dacc">Annehmen</button><button class="btn gh big" data-act="close">Nicht jetzt</button></div><p class="mut" style="margin-top:16px">Spielst du sonst mit der App auf dem Home-Bildschirm? Dann öffne sie und scanne die Einladung dort, denn sie hat einen eigenen Spielstand.</p>`);
  else if (v === "ans") ndShow(!N || !N.code ? `<h2>Einladung annehmen</h2>${ndWait("Deine Antwort wird vorbereitet …")}` : `<h2>Fast geschafft</h2><p style="margin:8px 0 14px">Zeig diese Antwort deinem Gegner. Er tippt auf „Antwort scannen“, danach geht es von allein weiter.</p>${qrSVG(duelLink(N.code), "QR-Code mit deiner Antwort")}${ndSend(N.code, "ans")}${ndWait("Warte auf deinen Gegner …")}`);
  else if (v === "try") ndShow(`<h2>Verbindung wird aufgebaut</h2>${ndWait("Die beiden Geräte suchen sich im WLAN. Das dauert meist nur ein paar Sekunden.")}`);
  else if (v === "scan") ndShow(`<h2>${DR.k === "inv" ? "Einladung scannen" : "Antwort scannen"}</h2><div class="ndcam"><video playsinline muted></video><i></i></div><p class="mut" style="margin:12px 0">Das Bild bleibt auf deinem Gerät und wird nicht gespeichert.</p><button class="btn gh" data-act="dback">Zurück</button>`);
  else if (v === "off") { const [a, b] = ND_WHY[DR.why] || ND_WHY.weg; ndShow(`<h2>${a}</h2><p style="margin:10px 0 18px">${b}</p><div class="row wrap"><button class="btn red" data-act="dhost">Neu einladen</button><button class="btn gh" data-act="djoin">Einladung annehmen</button></div>`); }
  else if (v === "tab") ndShow(`<h2>${DR.ok ? "Antwort angekommen" : "Hier wartet niemand"}</h2><p style="margin:10px 0 18px">${DR.ok ? "Wechsle zurück zu dem Tab, in dem du eingeladen hast. Dort geht es gleich los, diesen hier kannst du schließen." : "Diese Antwort gehört zu einer Einladung, die in diesem Browser nicht offen ist. Kopiere sie und füge sie dort ein, wo du eingeladen hast."}</p>${DR.ok ? "" : ndSend(DR.a, "ans")}`);
  else if (v === "lobby") ndLobby();
}
const segOpt = (k, on, L, me) => me ? `<div class="seg b3" role="group">${L.map((n, i) => `<button data-act="dopt" data-k="${k}" data-i="${i}" class="${on === i ? "on" : ""}" aria-pressed="${on === i}">${n}</button>`).join("")}</div>` : `<b>${L[on]}</b>`;
function ndLobby() {
  const N = Net; if (!N || !N.peer) return; const o = N.opt, T = duelTeams(N, 0), me = T.me.club, foe = T.foe.club, bk = duelBookClean(S.du).find(x => x.n === duText(cname(foe))), host = !N.role;
  const side = (c, r, on, t) => `<div class="ndt2 ${on ? "on" : ""}"><img src="${crestURL(c)}" alt=""><b translate="no">${esc(cname(c))}</b><span>Stärke ${r}</span><em>${on ? `${I.ok}Bereit` : t}</em></div>`;
  ndShow(`<h2>Duellraum</h2><p class="ndok"><i></i>Ihr seid verbunden</p><div class="ndv">${side(me, T.ra, N.meB, "Noch nicht bereit")}<span class="ndx">${bk ? `<small>Bilanz</small><b class="num">${bk.w} : ${bk.l}</b>` : "<b>gegen</b>"}</span>${side(foe, T.rb, N.foeB, "Noch nicht bereit")}</div>
  <ul class="ndo"><li><span>Länge<small>${o.l ? "Drei Drittel zu zehn Minuten, gespielt in knapp drei Minuten" : "Volle Spielzeit, gespielt in gut fünf Minuten"}</small></span>${segOpt("l", o.l, ["Normal", "Kurz"], host)}</li><li><span>Eis<small>${o.s ? "Freiluft im Schnee, Räumen einmal pro Drittel" : "Im Heimstadion"}</small></span>${segOpt("s", o.s, ["Halle", "See"], host)}</li><li><span>Stärke<small>${o.f ? "Das schwächere Team wird auf dieselbe Stärke angehoben" : "Jedes Team so stark, wie es ist"}</small></span>${segOpt("f", o.f, ["Echt", "Gleich"], host)}</li></ul>
  ${host ? "" : `<p class="mut" style="margin-bottom:12px">Wer einlädt, bestimmt die Regeln.</p>`}<button class="btn ${N.meB ? "gh" : "red"} big" style="width:100%" data-act="dready">${N.meB ? "Doch noch nicht" : "Bereit"}</button>`, "m");
}
/* ---------- Ablauf ---------- */
const ndLine = () => lineOK() || (toast("Deine Aufstellung hat noch Lücken"), false);
async function duelInvite() { if (!ndLine()) return; DR.v = "host"; const p = netHost(); duelRoom(); duelWake(); try { await p; } catch (e) { DR.why = "adr"; DR.v = "off"; netClose(); } if (DR.v === "host" || DR.v === "off") duelRoom(); }
async function duelAccept(t) {
  const d = sdpRead(t); if (!d || d.old || d.role) { toast(d && d.old ? "Eure Spiele sind nicht auf demselben Stand. Ladet beide die Seite neu." : d ? "Das ist eine Antwort. Hier wird eine Einladung gebraucht." : "Dieser Code passt nicht. Prüfe, ob er vollständig ist."); return false; } if (!ndLine()) return false;
  DR.v = "ans"; const p = netJoin(t); duelRoom(); duelWake(); try { await p; } catch (e) { DR.why = "adr"; DR.v = "off"; netClose(); } if (DR.v === "ans" || DR.v === "off") duelRoom(); return true;
}
async function duelAnswered(t) {
  const r = await netAnswer(t); if (r === "ok") { if (DR.v === "host" || DR.v === "scan") { DR.v = "try"; duelRoom(); } return true; }
  toast(r === "alt" ? "Diese Antwort gehört zu einer älteren Einladung." : /DUE-/.test(t) ? "Das ist eine Einladung. Hier wird die Antwort deines Gegners gebraucht." : "Dieser Code passt nicht. Prüfe, ob er vollständig ist."); return false;
}
function duelHello(N, o) {
  const m = o.me && typeof o.me === "object" ? o.me : {}, c = typeof m.c === "string" ? m.c.slice(0, 400) : "", ok = o.v === NET_V && readTeamCode(c); if (!ok) { netSay({ k: "alt" }); return netLost(N, "alt"); }
  clearTimeout(N.t0); clearInterval(N.re); N.peer = { c, co: Array.isArray(m.co) ? [String(m.co[0]).slice(0, 12), nI(m.co[1], 1, 3)] : null, au: m.au ? 1 : 0 }; N.opt = N.opt || { l: 0, s: 0, f: 0 }; N.meB = false; N.foeB = false; if (!N.role) netSay({ k: "o", o: N.opt }); DR.v = "lobby"; Snd.play("rare"); duelRoom();
}
function duelLobbyTick() {
  const N = Net; if (!N || !N.peer) return; if (DR.v === "lobby" && $("#ndr") && !N.cnt) { const a = document.activeElement && document.activeElement.dataset || {}, q = a.act ? `[data-act=${a.act}]${a.k ? `[data-k="${a.k}"]` : ""}${a.i ? `[data-i="${a.i}"]` : ""}` : ""; ndLobby(); const b = q && $("#ndr " + q); if (b) b.focus({ preventScroll: true }); if (!N.role && N.meB && N.foeB) { netSay({ k: "go", o: N.opt }); duelCount(); } }
  const e = $("#dend p"); if (e && N.foeB) e.textContent = `${duelFoeName(N)} wollen eine Revanche!`;
}
const duelFoeName = N => { const t = readTeamCode(N.peer.c); return t ? t.club.nick || t.club.city : "Dein Gegner"; };
function duelCount() {
  const N = Net; if (N.cnt) return; N.cnt = 1; let n = 3; const T = duelTeams(N, 0), tick = () => { if (Net !== N || DR.v !== "lobby") return; if (!n) { DR.v = ""; _after = null; return duelStart(); } ndShow(`<div class="ndcd"><div class="ndv"><img src="${crestURL(T.me.club)}" alt=""><b id="ndcd" class="num">${n}</b><img src="${crestURL(T.foe.club)}" alt=""></div><h2>Gleich geht's los</h2></div>`); Snd.play("tap"); n--; setTimeout(tick, 900); }; tick();
}
// Verbindung zu Ende: im Spiel, nach dem Spiel oder im Duellraum
function duelLost(N, why) {
  duelSleep();
  if (M && M.net === N) { if (M.m.over || N.role && M.m.q.some(x => x.k === "z")) { N.gone = why; return; } return duelCut(N, why); }
  const e = $("#dend"); if (e) { e.innerHTML = `<p>Dein Gegner ist gegangen.</p>`; const b = $("[data-act=dagain]"); if (b) b.remove(); return; }
  if ($("#ndr")) { DR.why = why === "zu" ? "weg" : why; DR.v = "off"; return duelRoom(); } if (why === "tschüss") toast("Dein Gegner ist gegangen");
}
const duelEnd = b => !Net ? `<p class="mut" style="margin:16px 0;text-align:center">Dein Gegner ist gegangen.</p><button class="btn red big" style="width:100%" data-act="mdone">Weiter</button>` : `<div class="ndend" id="dend"><span translate="no">${esc(b.n)}</span><b class="num">${b.w} : ${b.l}</b><p>${b.w + b.l === 1 ? "Euer erstes Duell" : b.w > b.l ? "In der Bilanz liegt ihr vorn" : b.w < b.l ? "In der Bilanz liegt ihr hinten" : "In der Bilanz steht es unentschieden"}</p></div><div class="row wrap"><button class="btn red big" data-act="dagain">Revanche</button><button class="btn gh big" data-act="mdone">Fertig</button></div>`;

/* ---------- Antwort über die Kamera-App: Sie landet in einem neuen Tab und wandert zum wartenden ---------- */
const DKEY = "eiszeit.antwort"; let _bc = null; try { _bc = new BroadcastChannel("eiszeit.duell"); _bc.onmessage = e => { const d = e.data; if (d && d.k === "da" && DR.v === "tab" && d.a === DR.a) { DR.ok = 1; duelRoom(); } else if (d && d.k === "ant" && typeof d.a === "string") duelTake(d.a); }; } catch (e) { /* älterer Browser */ }
function duelTake(a) { const N = Net, d = sdpRead(a); if (!N || N.role || !d || d.ref !== N.id || !["lädt", "sucht"].includes(N.st)) return; try { localStorage.removeItem(DKEY); localStorage.setItem(DKEY + ".ok", String(d.ref)); } catch (e) { /* kein Speicher */ } if (_bc) _bc.postMessage({ k: "da", a }); if (N.st === "lädt") duelAnswered(a); }
const duelPeek = () => { if (!Net || Net.role || Net.st !== "lädt") return; let a = null; try { a = localStorage.getItem(DKEY); } catch (e) { /* kein Speicher */ } if (a) duelTake(a); };
addEventListener("storage", e => { if (e.key === DKEY && e.newValue) duelPeek(); else if (e.key === DKEY + ".ok" && e.newValue && DR.v === "tab" && !DR.ok) { const d = sdpRead(DR.a); if (d && String(d.ref) === e.newValue) { DR.ok = 1; duelRoom(); } } });
document.addEventListener("visibilitychange", () => { if (!document.hidden) duelPeek(); });
// Link mit Einladung oder Antwort geöffnet
function duelHash() {
  const m = /^#(DU[EA]-[\w-]+)/.exec(location.hash); if (!m) return false; try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* Adresse bleibt stehen */ } if (M || opening || !netOK()) return false; const c = m[1], d = sdpRead(c);
  if (!d || d.old) { if (S) setTimeout(() => toast(d ? "Eure Spiele sind nicht auf demselben Stand. Ladet beide die Seite neu." : "Dieser Code passt nicht. Prüfe, ob er vollständig ist."), 300); return false; }
  if (d.role) { if (Net && !Net.role) { duelAnswered(c); return true; } DR.a = c; DR.ok = 0; DR.v = "tab"; try { localStorage.setItem(DKEY, c); } catch (e) { /* kein Speicher */ } if (_bc) _bc.postMessage({ k: "ant", a: c }); setTimeout(() => { if (DR.v === "tab" && !$("#ndr")) duelRoom(); }, 700); return true; }
  DR.inv = c; if (!S) return true; DR.v = "inv"; duelRoom(); return true;
}
Object.assign(PACT, {
  dhost: () => { netClose(); duelInvite(); }, djoin: () => { netClose(); DR.v = "join"; duelRoom(); }, dacc: () => { const c = DR.inv; DR.inv = ""; duelAccept(c); },
  dscan: async d => { DR.k = d.k; DR.v = "scan"; duelRoom(); const ok = await camStart($(".ndcam video"), t => { if (!sdpRead(t)) return false; const inv = DR.k === "inv"; (inv ? duelAccept(t) : duelAnswered(t)).then(r => { if (!r && DR.v === "scan") PACT.dback(); }); return true; }); if (!ok) { PACT.dback(); toast("Die Kamera ist nicht freigegeben. Du kannst den Code auch einfügen."); } },
  dback: () => { camStop(); DR.v = DR.k === "inv" ? "join" : "host"; duelRoom(); }, dready: () => { const N = Net; if (!N || N.cnt) return; N.meB = !N.meB; netSay({ k: "b", on: N.meB ? 1 : 0 }); Snd.play("tap"); duelLobbyTick(); },
  dopt: d => { const N = Net; if (!N || N.role || N.cnt) return; N.opt[d.k] = +d.i; N.meB = N.foeB = false; netSay({ k: "o", o: N.opt }); duelLobbyTick(); },
  dagain: () => { const N = Net; if (!N) return; stopHL(); H = null; Snd.song(null); _after = null; tab = "liga"; V.liga = "fr"; N.meB = true; netSay({ k: "b", on: 1 }); DR.v = "lobby"; $("#ov").innerHTML = ""; document.body.style.overflow = ""; render(); duelRoom(); duelWake(); duelLobbyTick(); },
  dshare: d => { const e = $("#ndl"); navigator.share({ title: "Eiszeit", text: d.k === "inv" ? tr("Live-Duell bei Eiszeit, ich warte auf dem Eis:") : tr("Hier ist meine Antwort für unser Live-Duell:"), url: e.value }).catch(() => {}); },
});
document.addEventListener("input", ev => { const id = ev.target.id; if (id !== "nda" && id !== "ndi") return; const t = ev.target.value; if (!sdpRead(t)) { if (/DU[EA]-[\w-]{60,}/.test(t)) toast("Dieser Code passt nicht. Prüfe, ob er vollständig ist."); return; } (id === "nda" ? duelAnswered(t) : duelAccept(t)).then(r => { if (!r && ev.target.isConnected) ev.target.value = ""; }); });
