// Bedienung: ein Klick-Verteiler für alle Knöpfe
"use strict";
async function copyText(t, el) {
  try { await navigator.clipboard.writeText(t); toast("Kopiert"); }
  catch (e) { if (el) { el.focus(); el.select(); } toast("Text ist markiert, bitte selbst kopieren"); }
}
// Trainieren, mit Extrajubel, wenn die Karte dadurch eine Seltenheit aufsteigt
function levelUp(id, max) {
  const r0 = rarity(player(id)); let n = 0; while (n < max && train(id)) n++; if (!n) return;
  const p = player(id), r1 = rarity(p); save(); Snd.play(r1 !== r0 ? "aurora" : "level"); if ($(".dlg")) { detail(id, 1); $("#tilt").classList.add("pop"); } render(1);
  toast(r1 !== r0 ? `${p.ln} ist jetzt eine ${RAR[r1].n}-Karte!` : `${p.ln} hat jetzt Stärke ${p.ovr}`);
}
const ACT = {
  tab: d => go(d.k), close: closeOv, settings: settingsDialog, dim: (d, e, ev) => { if (ev.target === e) closeOv(); },
  claim: d => { const r = claimTask(+d.i); if (r) { save(); Snd.play("coin"); toast(rewardText(r) + " erhalten"); render(1); } },
  block: d => { V.block = +d.i; render(1); }, slot: d => pickDialog(d.i),
  choose: d => { setLN(swapped(+d.id, slotAt)); save(); Snd.play("tap"); closeOv(); render(1); },
  auto: () => { const a = ratingOf(LN()); const n = V.lm === 2 ? pathAuto(S.np.lk) : V.lm ? evAuto() : autoLine(Object.keys(S.own).map(Number), Date.now()); if (ratingOf(n) > a + .01) { setLN(n); save(); toast("Teamstärke jetzt " + Math.round(ratingOf(n))); } else toast("Besser geht es mit diesen Karten nicht"); render(1); },
  tac: d => { const i = S.tac.indexOf(d.k); if (i >= 0) S.tac.splice(i, 1); else if (S.tac.length < 4) S.tac.push(d.k); else { S.tac.shift(); S.tac.push(d.k); } save(); render(1); },
  buy: d => { const p = PACKS[d.k]; if (S.coins < p.cost || !packOpen(d.k) || p.club && V.packClub == null) return; S.coins -= p.cost; startOpening(d.k, p.club ? V.packClub : null); },
  buytac: d => { const t = TACTICS[d.k]; if (S.coins < t.cost || S.tacOwn.includes(d.k)) return; S.coins -= t.cost; S.tacOwn.push(d.k); save(); Snd.play("coin"); toast(t.n + " liegt auf dem Taktikbrett"); render(1); },
  openinv: d => { const k = S.inv.splice(+d.i, 1)[0]; if (k) startOpening(k); }, hit: hitIce, flip: d => flipCard(+d.i),
  flipall: () => $$(".flip:not(.on)").forEach((f, i) => setTimeout(() => flipCard(+f.dataset.n), i * 160)),
  openbox: d => { const b = S.box[+d.i]; if (!b || !chestReady(b)) return; S.box.splice(+d.i, 1); startOpening(b.k); },
  oven: d => { putOnOven(+d.i); save(); Snd.play("tap"); render(1); }, thaw: d => { if (thawNow(+d.i)) { save(); Snd.play("coin"); render(1); } },
  train: d => levelUp(+d.id, 1), trainmax: d => levelUp(+d.id, 99),
  opendone: () => { opening = null; closeOv(); render(1); },
  detail: d => detail(+d.id), aclub: d => { V.club = +d.i; render(1); }, own: () => { V.own = !V.own; render(1); },
  sharpen: d => { if (sharpen(+d.id)) { save(); Snd.play("sharp"); detail(+d.id, 1); render(1); } },
  album: d => { const r = albumClaim(V.club, +d.i); if (!r) return; save(); render(1); if (r.legend != null) { Snd.play("aurora"); detail(legendId(r.legend)); } else { Snd.play("coin"); toast(rewardText(r) + " erhalten"); } },
  liga: d => { V.liga = d.k; V.lm = 0; V.pl = -1; render(1); }, copy: d => { const e = $("#" + d.t); copyText(e.value, e); },
  duel: () => { V.foe = $("#foe").value; const t = readTeamCode(V.foe); if (!t) return toast("Dieser Code passt nicht. Prüfe, ob er vollständig ist."); if (!lineOK()) return toast("Deine Aufstellung hat noch Lücken"); playMatch(t, "duel"); },
  match: () => { V.lg = null; if (!lineOK()) { tab = "team"; render(); return toast("Deine Aufstellung hat noch Lücken"); } playMatch(foeTeam()); },
  quick: () => { if (!lineOK()) { tab = "team"; render(); return toast("Deine Aufstellung hat noch Lücken"); } quickMatch(); },
  season: () => { V.lg = null; const r = endSeason(); save(); tab = "home"; render(); reportDialog(r); Snd.play("rare"); },
  snd: () => { S.set.snd = !S.set.snd; save(); if (!S.set.snd) { Snd.crowd(null); Snd.song(null); } Snd.levels(); Snd.music(); if ($("#ov .dlg")) settingsDialog(); else render(1); },
  import: () => { const o = restore($("#imp").value); if (!o) return toast("Diese Sicherung lässt sich nicht lesen"); S = o; save(); closeOv(); tab = "home"; render(); toast("Spielstand geladen"); },
  imp0: () => dialog(`<h2>Sicherung laden</h2><textarea id="imp" aria-label="Sicherung einfügen" placeholder="Sicherung hier einfügen" style="margin:14px 0"></textarea><button class="btn red" data-act="import">Laden</button>`, "s"),
  reset: () => dialog(`<h2>Wirklich alles löschen?</h2><p style="margin:10px 0 20px">${esc(cname(userClub()))} mit ${Object.keys(S.own).length} Karten ist dann weg. Ohne Sicherung lässt sich das nicht rückgängig machen.</p><div class="row wrap"><button class="btn red" data-act="reset2">Endgültig löschen</button><button class="btn gh" data-act="close">Behalten</button></div>`, "s"),
  reset2: () => { S = null; try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* kein Speicher */ } closeOv(); render(); },
  fc: d => { F.crest = d.k; startScreen(); }, fk: d => { F.col = +d.i; startScreen(); },
};
document.addEventListener("click", ev => { const e = ev.target.closest("[data-act]"); if (!e || e.disabled) return; const f = ACT[e.dataset.act] || MACT[e.dataset.act] || PACT[e.dataset.act]; if (f) f(e.dataset, e, ev); });
document.addEventListener("input", ev => { const k = ev.target.dataset && ev.target.dataset.in; if (!k) return; if (k === "packclub") V.packClub = +ev.target.value; else { V[k] = ev.target.value; const p = ev.target.selectionStart; render(1); if (k === "q") { const q = $("#q"); q.focus({ preventScroll: true }); q.setSelectionRange(p, p); } } });
document.addEventListener("keydown", ev => {
  if (TUT.on && tutKey(ev)) return;
  if (ev.key === "Escape") { if ($("#npo")) return PACT.npx(); if ($("#hl")) return MACT.hlx(); if (M && M.rep) return endLive(); if ($("#ov .dim")) return closeOv(); }
  if (ev.key === "Tab" && $("#ov").innerHTML) { const l = $$('#ov button:not([disabled]):not([tabindex="-1"]),#ov textarea,#ov input,#ov select,#ov summary'); if (!l.length) return; const a = document.activeElement, i = l.indexOf(a); if (i < 0 || (ev.shiftKey ? i === 0 : i === l.length - 1)) { ev.preventDefault(); l[ev.shiftKey ? l.length - 1 : 0].focus(); } }
  if (M && !ev.target.matches("input,textarea,select")) matchKey(ev);
});
addEventListener("hashchange", () => { if (duelHash()) return; const k = location.hash.slice(1); if (S && !M && TABS.some(t => t[0] === k) && k !== tab) { tab = k; render(); } });
let _rz; addEventListener("resize", () => { clearTimeout(_rz); _rz = setTimeout(() => fitNames(), 120); });
function boot(d) {
  S = (d && d.save && validSave(d.save) && upgradeSave(d.save)) || loadSave(); const k = location.hash.slice(1), inv = duelHash(); tab = (d && d.tab) || (TABS.some(t => t[0] === k) ? k : "home");
  if (S && !S.seen.v4) achFresh(); // schon Erreichtes nicht einzeln melden
  if (TUT.on) tutStop(); render(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitNames());
  if (inv && S) { DR.v === "inv" && duelRoom(); } else if (S && !S.seen.v5) newsWorld(); else if (S && !S.seen.v6) newsPath(); else if (S && !S.seen.v7) newsLeagues(); else if (S) tutResume();
  if (S && !save()) toast("Dieser Browser speichert nichts. Sichere deinen Stand in den Einstellungen.");
}
{ const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ save: S, tab })); if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data); }
