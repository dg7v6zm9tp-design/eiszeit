// Rundgang mit Hilde: Schritt für Schritt durch alle Bereiche, dazu Übungsspiel, erste Schritte und Nachschlagewerk
"use strict";
const TUT_RULE = { one: 1 };
const TUT = { on: false, i: -1, L: [], raf: 0, el: null, box: null, ask: 0, pay: 0 };
const ovFree = () => !$("#ov").innerHTML && !opening && !M;
const inTut = () => M && M.kind === "tut" && !M.m.over;
const mFree = q => () => inTut() && !$(".mov") && !M.ev?.goal && !M.rep && M.m.clock >= q; // der nächste Hinweis wartet auf eine ruhige Minute
const mStop = () => { M.paused = true; $("#mpause").innerHTML = I.play; }, mRun = () => { if (!inTut()) return; M.paused = false; $("#mpause").innerHTML = I.pause; };

/* ---------- Die Stationen ----------
   sel: worauf der Lichtkegel fällt, when: ab wann der Schritt erscheint, done: woran man merkt, dass er erledigt ist,
   btn: Text des Knopfs, wenn nichts zu tun ist */
const TOUR = [
  { id: "hi", t: () => TUT.pay ? `Willkommen, ${esc(S.club.nick)}!` : "Schön, dass du fragst!", d: () => TUT.pay ? "Ich bin Hilde, eure Zeugwartin. Seit vierzig Jahren schleife ich hier die Kufen, und ich kenne jede Ecke. Komm mit, in ein paar Minuten kennst du sie auch." : "Dann drehen wir eine Runde, von der Umkleide bis aufs Eis. Dein Spielstand bleibt dabei, wie er ist.", btn: "Los geht's", big: 1 },
  { id: "pack", skip: () => !S.inv.includes("kabine") || !TUT.pay, t: "Dein erstes Pack", d: "16 Spieler sitzen schon in der Kabine. Damit es enger wird, habe ich dir ein Kabinen-Pack hingestellt. Drin sind neue Karten, eingefroren in einem Eisblock.", btn: "Pack aufmachen", go: () => { const i = S.inv.indexOf("kabine"); if (i >= 0) startOpening(S.inv.splice(i, 1)[0]); }, big: 1 },
  { id: "ice", skip: () => !opening, sel: ".ice", t: "Klopf aufs Eis", d: "Dreimal kräftig drauf, dann bricht der Block.", done: () => !opening || opening.dealt, pad: 0 },
  { id: "flip", skip: () => !opening, sel: ".deal", t: "Dreh sie um", d: "Die Zahl im Kreis ist die Stärke. Das Potenzial verrät, wie gut jemand noch werden kann. Je seltener die Karte, desto bunter ihr Rahmen.", done: () => !opening || !$(".flip:not(.on)"), free: ".flip:not(.on)" },
  { id: "sort", skip: () => !opening, sel: '[data-act="opendone"]', t: "Ab ins Album", d: "Die sehen gut aus! Sortier sie ein, sie gehören jetzt für immer dir.", done: () => ovFree() },
  { id: "team", when: ovFree, skip: () => tab === "team", sel: '.nav [data-k="team"]', t: "In die Umkleide", d: "Hier stellst du deine Mannschaft auf.", done: () => tab === "team", pre: () => { V.team = "line"; V.block = 0; } },
  { id: "rink", sel: ".rink", t: "Das ist ein Block", d: "Drei Stürmer, zwei Verteidiger. Du hast drei Blöcke und wechselst im Spiel zwischen ihnen. Tippst du später auf eine Karte, kannst du sie austauschen.", btn: "Verstanden" },
  { id: "chem", sel: ".side .pan", t: "Die Chemie", d: "Gleicher Klub, gleiches Land, passende Rollen: Wer sich versteht, spielt besser. Die Chemie hebt oder senkt jeden Wert im Block.", btn: "Weiter" },
  { id: "auto", sel: '[data-act="auto"]', t: "Mein Lieblingsknopf", d: "Keine Lust zu tüfteln? Hier findest du sofort die beste Aufstellung. Drück mal.", act: "auto" },
  { id: "game", t: "Zeit für ein Übungsspiel", d: "Ein Drittel gegen die Eulen aus Dorfteich. Es zählt nicht für die Tabelle, aber ich stehe an der Bande und sage dir, worauf es ankommt.", btn: "Aufs Eis", big: 1, go: () => tutPlay() },
  { id: "m1", skip: () => !M, when: mFree(0), sel: "#ar", t: "Du bist der Trainer", d: () => `Deine Spieler laufen von allein und greifen nach ${M && M.rot ? "oben" : "rechts"} an. Du entscheidest, wer auf dem Eis steht und was gespielt wird.`, btn: "Bully!", pre: mStop, post: mRun, low: 1 },
  { id: "m2", skip: () => !inTut(), when: () => mFree(150)() && Math.min(...M.m.s[0].en) < 76, sel: ".bl", foc: "button:not(.on)", t: "Block 1 wird müde", d: "Siehst du den Balken schrumpfen? Müde Beine sind langsame Beine. Schick einen frischen Block aufs Eis.", pre: () => { mStop(); TUT.blk = M.m.s[0].blk; }, done: () => !M || M.m.s[0].blk !== TUT.blk, post: mRun },
  { id: "m3", skip: () => !inTut(), when: mFree(430), sel: ".tk", t: "Jetzt eine Taktik", d: "Vier hast du dabei, jede wirkt einmal pro Spiel. Such dir eine aus.", pre: () => { mStop(); TUT.tac = M.tacN || 0; }, done: () => !M || (M.tacN || 0) > TUT.tac || $("#tick").textContent.includes("Überzahl"), post: mRun },
  { id: "m4", skip: () => !inTut(), when: mFree(700), sel: ".ctl", t: "Tempo und Pause", d: "Hier spulst du vor, hältst an oder lässt den Trainer die Blöcke wechseln. Den Rest schaffst du allein, ich feuere dich an!", btn: "Weiter geht's", pre: mStop, post: mRun },
  { id: "chest", when: ovFree, skip: () => !S.box.some(chestReady), sel: '.nav [data-k="packs"]', t: "Riechst du das?", d: "Jedes Spiel heizt meinen Ofen an, und davor taut gerade eine Truhe auf. Komm mit auf den Markt.", done: () => tab === "packs" && V.shop === "box", pre: () => { V.shop = "box"; } },
  { id: "open", skip: () => !S.box.some(chestReady), sel: '[data-act="openbox"]', t: "Die ist so weit", d: "Truhen bekommst du nach Siegen, manchmal auch nach Niederlagen. Drin sind Karten, Taler und Trainingspunkte. Mach auf!", done: () => !!opening || !S.box.some(chestReady) },
  { id: "home", when: ovFree, skip: () => tab === "home", sel: '.nav [data-k="home"]', t: "Zurück in die Zentrale", d: "Von hier aus siehst du alles auf einen Blick.", done: () => tab === "home" },
  { id: "match", skip: () => !$('[data-act="match"]'), sel: () => { const e = $('[data-act="match"]'); return e && e.parentNode; }, t: "Hier geht es zum Ligaspiel", d: "„Aufs Eis“ spielt live. Hast du es eilig, rechnet „Nur Ergebnis“ die Partie in einer Sekunde aus.", btn: "Alles klar" },
  { id: "ladder", skip: () => !$(".ldr"), sel: ".ldr", t: "Fünf Ligen", d: () => `Ihr spielt gerade in der ${LEAGUES[S.season.my]}. Wer das Finale erreicht, steigt auf. Und je höher ihr spielt, desto stärkere Spieler stecken in Packs und Truhen. Die Besten des Landes kommen nicht auf einen Dorfteich.`, btn: "Dann nichts wie hoch" },
  { id: "pass", sel: ".pst", t: "Der Eispass", d: "Jedes Spiel, jeder Sieg und jede Aufgabe bringt Punkte. 30 Stufen, 30 Belohnungen, und kein Cent echtes Geld. Darauf bestehe ich.", btn: "Gefällt mir" },
  { id: "road", skip: () => !$(".rdt"), sel: ".rdt", t: "Der Nordpfad", d: "Zwischen den Ligaspielen gehen wir auf Reisen: sechs Gegenden, 48 Gegner mit eigenen Regeln und eine zerbrochene Krone. Eine Niederlage kostet dort nichts.", btn: "Da will ich hin" },
  { id: "book", skip: () => !$(".rdt.kb"), sel: ".rdt.kb", t: "Mein Karrierebuch", d: "Zehn Kapitel, je fünf Ziele. Ich hake alles ab, du brauchst nur zu spielen. Bist du mal unsicher, was als Nächstes kommt, schau hier hinein.", btn: "Verstanden" },
  { id: "fst", skip: () => !$(".fst"), sel: ".fst", t: "Deine ersten Schritte", d: "Diese Liste führt dich durch die erste Zeit. Jeder Haken bringt eine Belohnung.", btn: "Weiter" },
  { id: "bye", t: "Jetzt gehört die Bande dir", d: () => `Brauchst du mich, findest du mich in den Einstellungen unter „Hilfe“. Ist Besuch da, spielt ihr unter „Liga“, „Freunde“ live gegeneinander. Und jetzt raus mit dir, ich muss Kufen schleifen.${TUT.pay ? " Hier, 200 Taler für den Anfang!" : ""}`, btn: "Danke, Hilde!", big: 1, go: () => { if (TUT.pay) { S.coins += 200; Snd.play("coin"); } } },
];

/* ---------- Ablauf ---------- */
const val = v => typeof v === "function" ? v() : v;
function tutStart(first) {
  if (M || opening) return; if ($("#ov .dlg")) closeOv(); if (first) { S.fs = { c: [] }; S.tut = "hi"; S.tutp = 1; }
  TUT.pay = S.tutp ? 1 : 0; TUT.on = true; TUT.i = -1; if (!first && tab !== "home") go("home"); save(); tutNext();
}
function tutResume() {
  if (!S.tut) return; let i = TOUR.findIndex(s => s.id === S.tut); if (i < 0) { S.tut = null; return; }
  if (/^m\d/.test(S.tut)) i = TOUR.findIndex(s => s.id === "game"); else if (/^(ice|flip|sort)$/.test(S.tut)) i = TOUR.findIndex(s => s.id === "team"); else if (S.tut === "open") i--;
  TUT.pay = S.tutp ? 1 : 0; TUT.on = true; TUT.i = i - 1; tutNext();
}
function tutNext() {
  const old = TOUR[TUT.i]; if (old && old.post) old.post();
  do TUT.i++; while (TOUR[TUT.i] && !TOUR[TUT.i].when && TOUR[TUT.i].skip && TOUR[TUT.i].skip());
  const s = TOUR[TUT.i]; if (!s) return tutStop(1);
  S.tut = s.id; save(); TUT.shown = 0; TUT.hit = 0; TUT.ask = 0; $("#tut").innerHTML = ""; cancelAnimationFrame(TUT.raf); tutLoop();
}
function tutStop(done) {
  TUT.on = false; cancelAnimationFrame(TUT.raf); $("#tut").innerHTML = ""; if (S) { S.tut = null; if (done || S.tutp) S.tutp = 0; save(); } mRun();
}
function tutLoop() {
  if (!TUT.on) return; const s = TOUR[TUT.i];
  if (!TUT.shown) { if (!s.when || s.when()) { if (s.skip && s.skip()) return tutNext(); if (s.pre) s.pre(); TUT.shown = 1; tutShow(); } else if (/^m\d/.test(s.id) && !inTut()) { if (!M) return tutNext(); } }
  else if (s.done && s.done() || s.act && TUT.hit) return tutNext();
  else tutPlace();
  TUT.raf = requestAnimationFrame(tutLoop);
}
const tutEl = s => { const q = val(s.sel); return !q ? null : typeof q === "string" ? $(q) : q; };
function tutShow() {
  const s = TOUR[TUT.i], n = TOUR.length, need = !s.btn, el = tutEl(s); if (el && !/^m\d/.test(s.id) && !el.closest(".nav,#ov")) { const r = el.getBoundingClientRect(), y = scrollY + r.top - Math.max(90, (innerHeight - r.height) / 2 - (innerWidth < 761 ? 90 : 0)); scrollTo({ top: Math.max(0, y), behavior: "instant" }); }
  $("#tut").innerHTML = `${s.sel ? `<i class="td"></i><i class="td"></i><i class="td"></i><i class="td"></i><i class="tr0 ${need ? "" : "cov"}"></i>` : '<i class="td all"></i>'}<div class="tb ${s.big ? "big" : ""}" role="dialog" aria-label="Hilde" aria-describedby="tbt"><img src="${hildeURL()}" alt=""><div id="tbt" aria-live="polite">${TUT.ask ? `<h3>Soll ich gehen?</h3><p>Kein Problem. Du findest mich jederzeit in den Einstellungen unter „Hilfe“.</p>` : `<h3>${val(s.t)}</h3><p>${val(s.d)}</p>`}</div><div class="tbb">${TUT.ask ? `<button class="btn red" data-act="tutno">Weitermachen</button><button class="btn gh" data-act="tutq">Rundgang beenden</button>` : `${s.btn ? `<button class="btn red ${s.big ? "big" : ""}" data-act="tutok">${s.btn}</button>` : `<em>${I.up}<span>Du bist dran</span></em>`}${s.id === "bye" ? "" : `<button class="tsk" data-act="tutask">Rundgang beenden</button>`}`}<span class="tpr" aria-hidden="true"><i style="width:${(TUT.i + 1) / n * 100}%"></i></span></div></div>`;
  TUT.box = null; tutPlace(1); if (!TUT.ask) Snd.play("pop"); const b = $("#tut .tb .btn"), t = need && el && (el.matches("button") ? el : $(s.foc || "button:not([disabled])", el)); (TUT.ask || !t ? b : t) && (TUT.ask || !t ? b : t).focus({ preventScroll: true });
}
// Lichtkegel und Sprechblase folgen dem Ziel, auch wenn sich die Seite neu aufbaut
function tutPlace(now) {
  const s = TOUR[TUT.i]; if (!s.sel) return; const el = tutEl(s), W = innerWidth, H = innerHeight, tb = $("#tut .tb"), D = $$("#tut .td"), ring = $("#tut .tr0"); if (!tb || !ring) return;
  let x = W / 2, y = H * .4, w = 0, h = 0; if (el) { const r = el.getBoundingClientRect(), p = s.pad == null ? 8 : s.pad; x = Math.max(4, r.left - p); y = Math.max(4, r.top - p); w = Math.min(W - 4, r.right + p) - x; h = Math.min(H - 4, r.bottom + p) - y; h = Math.max(0, h); }
  const key = [x, y, w, h, W, H, tb.offsetHeight, s.free ? $$(s.free).length : 0].map(Math.round).join(); if (key === TUT.box && !now) return; TUT.box = key;
  const set = (e, a, b, c, d) => { e.style.cssText = `left:${a}px;top:${b}px;width:${Math.max(0, c)}px;height:${Math.max(0, d)}px`; };
  set(D[0], 0, 0, W, y); set(D[1], 0, y + h, W, H - y - h); set(D[2], 0, y, x, h); set(D[3], x + w, y, W - x - w, h); set(ring, x, y, w, h); ring.hidden = !w;
  const bw = tb.offsetWidth, bh = tb.offsetHeight, gap = 18, side = W > 900 || H < 480; let bx = clamp(x + w / 2 - bw / 2, 12, W - bw - 12), by, pt = "";
  if (y + h + gap + bh < H - 8) { by = y + h + gap; pt = "t"; } else if (y - gap - bh > 8) { by = y - gap - bh; pt = "b"; } else if (side && x + w + gap + bw < W) { bx = x + w + gap; by = clamp(y + h / 2 - bh / 2, 12, H - bh - 12); } else if (side && x - gap - bw > 0) { bx = x - gap - bw; by = clamp(y + h / 2 - bh / 2, 12, H - bh - 12); } else { by = s.low || y < H * .3 ? H - bh - 14 : 12; if (H < 480) { const v = s.free && $(s.free), q = v ? v.getBoundingClientRect() : null; bx = (q ? q.left + q.width / 2 : x + w / 2) > W / 2 ? 12 : W - bw - 12; } }
  tb.style.left = bx + "px"; tb.style.top = by + "px"; tb.dataset.p = pt; tb.style.setProperty("--ax", clamp(x + w / 2 - bx, 34, bw - 34) + "px");
}
document.addEventListener("click", ev => { if (!TUT.on) return; const s = TOUR[TUT.i], e = ev.target.closest("[data-act]"); if (s && s.act && e && e.dataset.act === s.act) setTimeout(() => TUT.hit = 1); });
function tutKey(ev) {
  if (!TUT.shown || !$("#tut .tb")) return false;
  if (ev.key === "Escape") { PACT[TUT.ask ? "tutno" : "tutask"](); return true; }
  if (ev.key === "Tab") {
    const s = TOUR[TUT.i], el = !s.btn && !TUT.ask ? tutEl(s) : null, ok = 'button:not([disabled]):not([tabindex="-1"])', L = [...(el ? el.matches("button") ? [el] : $$(ok, el) : []), ...$$("#tut button")]; const i = L.indexOf(document.activeElement);
    ev.preventDefault(); if (L.length) L[(i + (ev.shiftKey ? L.length - 1 : 1) + (i < 0 && !ev.shiftKey ? 0 : 0)) % L.length].focus({ preventScroll: true }); return true;
  }
  if (M && ["1", "2", "3"].includes(ev.key) && TOUR[TUT.i].id === "m2") return false; return !!M && !["Enter", " "].includes(ev.key);
}

/* ---------- Übungsspiel: ein Drittel, zählt nirgends ---------- */
function tutPlay() {
  if (!lineOK()) S.line = autoLine(Object.keys(S.own).map(Number)); const c = AMATEURS[0], opp = tunedTeam(poolLine(0), { idx: AM, club: c, ab: c.ab, name: c.nick }, userTeam().rating - 9); playMatch(opp, "tut");
}
function tutMatch() { M.spd = 1; $("#mspd").textContent = "1×"; $("#mauto").classList.remove("on"); $("#mauto").setAttribute("aria-pressed", "false"); if (!TUT.on) { TUT.on = false; } }
function tutEnd() {
  const m = M.m, [a, b] = m.score, n = M; M.hold = 1; lastKind = "tut"; if (a > b) Snd.play("rare");
  mov(`<div style="text-align:center"><h2 style="font-size:48px;margin-bottom:10px">${a > b ? "So wird das gemacht!" : a === b ? "Unentschieden" : "Halb so wild"}</h2>${finRow(m)}</div><div class="hgr" style="margin:20px 0"><img src="${hildeURL()}" alt=""><p>${a > b ? "Hilde strahlt: „Wechseln im richtigen Moment, dazu eine Taktik, mehr braucht es nicht.“" : "Hilde zwinkert: „Dafür ist ein Übungsspiel da. In der Liga geht es über drei Drittel, da bleibt mehr Zeit.“"}</p></div><button class="btn red big" style="width:100%" data-act="mdone">Weiter</button>`, "s");
  cancelAnimationFrame(n.raf); n.ro && n.ro.disconnect(); Hall.stop(); H = null; M = null;
}
// Der Ofen ist nach dem ersten Übungsspiel heiß genug für die erste Truhe
function tutDone() { Snd.song(null); if (TUT.pay && S.tutp === 1) { S.tutp = 2; const b = S.box[0]; if (b) { b.h = CHESTS[b.k].heat; b.on = 0; ovenHeat(0); } } closeOv(); tab = "home"; save(); render(); }
function tutLeft() { tutDone(); }

/* ---------- Erste Schritte: Liste mit Belohnungen auf der Zentrale ---------- */
const FIRST = [
  { k: "liga", n: "Spiele dein erstes Ligaspiel", r: { c: 150 }, ok: () => S.st.gp > 0, go: () => { go("home"); } },
  { k: "pfad", n: "Gewinne die erste Station am Nordpfad", r: { c: 100 }, ok: () => pathWins() > 0, go: () => { V.pt = "map"; V.rg = V.st = -1; go("path"); } },
  { k: "coach", n: "Hol dir einen Trainer, der erste ist kostenlos", r: { t: 60 }, ok: () => Object.keys(S.co.own).length > 0, go: () => { V.team = "coach"; go("team"); } },
  { k: "spon", n: "Unterschreibe bei einem Sponsor", r: { c: 100 }, ok: () => !!S.spn || !spCan(), go: () => { V.cl = "spo"; go("club"); } },
  { k: "level", n: "Steigere einen Spieler um ein Level", r: { s: 8 }, ok: () => S.ct.lv > 0, go: () => { V.team = "line"; go("team"); const e = $(".trn"); if (e) e.scrollIntoView({ block: "center" }); } },
  { k: "deco", n: "Verziere eine Karte in der Werkstatt", r: { s: 10 }, ok: () => Object.values(S.own).some(o => o.d), go: () => { V.cl = "shop"; go("club"); } },
  { k: "markt", n: "Kaufe oder verkaufe eine Karte auf dem Transfermarkt", r: { p: "kabine" }, ok: () => S.ct.mk > 0, go: () => { V.shop = "market"; go("packs"); } },
  { k: "leiter", n: "Schau dir die Ligaleiter an", r: { c: 80 }, ok: () => !!S.seen.lad, go: () => { V.liga = "py"; go("liga"); } },
  { k: "album", n: "Sammle sechs Karten desselben Klubs", r: { t: 60 }, ok: () => clubCounts().some(x => x.own > 5), go: () => { const N = clubCounts(), c = PROS.slice().sort((a, b) => N[b].own - N[a].own)[0]; V.club = c; go("album"); } },
  { k: "drei", n: "Gewinne drei Ligaspiele", r: { p: "eisen" }, ok: () => S.st.w > 2, go: () => { go("home"); } },
];
function stepsHTML() {
  if (!S.fs || S.fs.off) return ""; const n = FIRST.filter(f => S.fs.c.includes(f.k)).length;
  return `<section class="pan c12 k fst"><div class="fsh"><img src="${hildeURL()}" alt=""><div><h2>Erste Schritte</h2><p class="mut">Hilde hat dir eine Liste an die Kabinentür gehängt. ${n} von ${FIRST.length} sind abgehakt.</p></div><button class="icb" data-act="fsoff" aria-label="Liste ausblenden">${I.x}</button></div><ul>${FIRST.map(f => { const got = S.fs.c.includes(f.k), ok = !got && f.ok(); return `<li class="${got ? "got" : ok ? "ok" : ""}"><i>${got || ok ? I.ok : ""}</i><span><b>${f.n}</b><small>${rewardText(f.r)}</small></span>${got ? "" : ok ? `<button class="btn red" data-act="fsget" data-k="${f.k}">Abholen</button>` : `<button class="btn gh" data-act="fsgo" data-k="${f.k}">Los</button>`}</li>`; }).join("")}</ul></section>`;
}

/* ---------- Nachschlagen ---------- */
const HELP = [
  [I.album, "Karten", ["Die Zahl im Kreis ist die Stärke. Sie setzt sich aus sechs Werten zusammen, die Eisblume dahinter zeigt sie.", "Das Potenzial ist die Obergrenze fürs Training. Einsätze, Tore und Trainingspunkte bringen Level.", "Mit Eisspänen schleifst du eine Karte bis zu fünfmal, auch über das Potenzial hinaus.", "Seltenheiten: Stahl, Frost, Polar, Aurora, Ewiges Eis. Steigt die Stärke, steigt auch die Seltenheit."]],
  [I.team, "Aufstellung", ["Drei Blöcke mit je fünf Feldspielern und ein Torhüter. Ein Spieler auf fremder Position verliert Stärke.", "Chemie gibt es für gleichen Klub, gleiches Land und Rollen, die zusammenpassen.", "Ein Trainer und dein Stadion geben dauerhafte Vorteile."]],
  [I.play, "Auf dem Eis", ["Wer spielt, verliert Kraft. Wechsle, bevor der Balken rot wird.", "Vier Taktiken nimmst du mit, jede wirkt einmal pro Spiel.", "Liegst du am Ende knapp zurück, kannst du den Torhüter für einen sechsten Feldspieler herausnehmen.", "Tasten: 1, 2, 3 für die Blöcke, Q, W, E, R für die Taktiken, P für Pause."]],
  [I.way, "Nordpfad", ["Sechs Gegenden mit je acht Stationen. Jede hat eigene Regeln, und eine Niederlage kostet nichts.", "Drei Sterne pro Station: einer für den Sieg, zwei für Zusatzziele. Du musst sie nicht alle im selben Spiel holen.", "Für das letzte Spiel einer Gegend brauchst du zwölf Sterne. Der Sieg bringt einen Splitter der Krone und eine Verzierung für die Werkstatt.", "Manche Stationen lassen nur bestimmte Karten zu. Fehlen dir welche, springen Leihspieler ein."]],
  [I.book, "Karrierebuch", ["Zehn Kapitel mit je fünf Zielen. Was erreicht ist, bleibt abgehakt.", "Sind alle fünf Ziele geschafft, blätterst du um und bekommst eine Belohnung.", "Das Buch zeigt auch deine Spielzeit. Sie zählt nur, wenn du wirklich spielst."]],
  [I.liga, "Liga", ["14 Spieltage, danach Playoffs der besten vier. Drei Punkte für einen Sieg, zwei nach Verlängerung, einer für eine Niederlage nach Verlängerung.", "Es gibt fünf Ligen, von der Teich-Liga bis zur Polarkreis-Liga. Beide Finalisten steigen auf, die letzten beiden der Tabelle steigen ab.", "Je höher die Liga, desto höher sind die Prämien und desto stärker die Gegner.", "Zwischen den Saisons werden alle ein Jahr älter: Junge lernen dazu, Alte bauen ab."]],
  [I.cup, "Turniere", ["Pokal: vier Runden, wer verliert, ist raus.", "Wochenevent: jede Woche andere Regeln, fünf Gegner, eine Niederlage ist erlaubt.", "Weltfrostspiele: alle drei Jahre mit einer Länderauswahl.", "Polarstern-Cup: für die ersten zwei der Hauptrunde der Polarkreis-Liga, für den Meister und für den Pokalsieger, wenn er in einer der beiden obersten Ligen spielt. Gespielt wird in der Saison danach.", "Freiluftspiel: ein Heimspiel im Jahr auf dem See. Im Schnee zählt Kraft mehr als Technik, und du kannst einmal pro Drittel räumen lassen."]],
  [ND.link, "Live-Duell", ["Zwei Geräte spielen gleichzeitig gegeneinander, zu finden unter Liga, Freunde. Beide müssen im selben WLAN oder am selben Hotspot sein.", "Einer lädt ein und zeigt einen Code. Der andere scannt ihn und zeigt eine Antwort, die der Gastgeber zurückscannt. Dann seid ihr verbunden.", "Beide wechseln, setzen Taktiken und dürfen pausieren. Im Penaltyschießen wählen Schütze und Torhüter ihre Ecke gleichzeitig.", "Fällt die Verbindung aus, kannst du gegen den Computer zu Ende spielen. Belohnungen gibt es keine, nur die Bilanz zählt."]],
  [I.chest, "Truhen, Packs und Markt", ["Truhen tauen durch Spiele, Tore und Siege auf. Packs kaufst du mit Talern.", "Es gibt eine Fundgrenze: Die stärksten Spieler findest du erst, wenn du in höheren Ligen spielst. Sie gilt für Packs, Truhen, Markt und Tausch und steigt mit jedem Aufstieg.", "Hast du eine Fundgrenze einmal erreicht, bleibt sie auch nach einem Abstieg. Legenden gibt es ab der Polarkreis-Liga.", "Doppelte Karten kannst du verkaufen, tauschen oder zu Eisspänen schleifen.", "Echtes Geld gibt es in diesem Spiel nirgends."]],
  [I.pass, "Eispass und Werkstatt", ["Punkte gibt es für Spiele, Siege, Tore und Aufgaben. 12 Punkte sind eine Stufe.", "Rahmen, Folien und Unterschriften ändern nur das Aussehen. Ein Spieler unterschreibt nach fünf Spielen für dich."]],
];
function helpDialog() {
  dialog(`<div class="hgr"><img src="${hildeURL()}" alt=""><div><h2 style="font-size:40px">Nachschlagen</h2><p>Alles Wichtige auf einen Blick.</p></div></div><div class="hlp">${HELP.map(([i, n, L], k) => `<details ${k ? "" : "open"}><summary>${i}<b>${n}</b></summary><ul>${L.map(x => `<li>${x}</li>`).join("")}</ul></details>`).join("")}</div><button class="btn" data-act="tutnew">Rundgang mit Hilde starten</button>`, "m");
}

Object.assign(PACT, {
  tutok: () => { const s = TOUR[TUT.i]; if (!TUT.on || !s.btn) return; const g = s.go; tutHide(); if (g) g(); tutNext(); }, tutask: () => { TUT.ask = 1; tutShow(); }, tutno: () => { TUT.ask = 0; tutShow(); }, tutq: () => { const k = inTut(); if (TOUR[TUT.i].post) TOUR[TUT.i].post(); tutStop(); if (!k && !opening) render(1); toast("Hilde wartet in den Einstellungen unter „Hilfe“"); },
  tutnew: () => { if (M || opening) return; closeOv(); tutStart(); }, help: helpDialog,
  fsget: d => { const f = FIRST.find(x => x.k === d.k); if (!f || !S.fs || S.fs.c.includes(f.k) || !f.ok()) return; S.fs.c.push(f.k); reward(f.r); if (S.fs.c.length === FIRST.length) { S.fs.off = 1; toast("Alles abgehakt! Hilde ist stolz auf dich."); Snd.play("rare"); } else { toast(rewardText(f.r) + " erhalten"); Snd.play("coin"); } save(); render(1); },
  fsgo: d => { const f = FIRST.find(x => x.k === d.k); if (f) f.go(); },
  fsoff: () => dialog(`<h2>Liste abhängen?</h2><p style="margin:10px 0 20px">Offene Belohnungen aus der Liste gibt es dann nicht mehr.</p><div class="row wrap"><button class="btn red" data-act="close">Behalten</button><button class="btn gh" data-act="fsoff2">Abhängen</button></div>`, "s"), fsoff2: () => { S.fs.off = 1; save(); closeOv(); render(1); },
});
const tutHide = () => { $("#tut").innerHTML = ""; TUT.shown = 0; };
