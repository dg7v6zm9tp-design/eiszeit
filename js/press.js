// Spielbericht: eine kleine Zeitungsseite zu jedem Spiel, geschrieben aus den echten Spieldaten
"use strict";
const PAPER = "Der Eiskurier", NEWS_MAX = 10;
const plG = n => n === 1 ? "einem Tor" : n + " Toren", plA = n => n === 1 ? "einer Vorlage" : n + " Vorlagen";
// Nur Zahlen und kurze Kürzel, damit der Bericht in den Spielstand passt
function newsOK(x) { const n = (v, hi) => Number.isInteger(v) && v >= -1 && v <= hi, A = (v, l) => Array.isArray(v) && v.length <= l; return !!x && typeof x === "object" && n(x.n, 999) && n(x.d, 14) && n(x.k, 5) && n(x.r, 4) && foeOK(x.o) && (x.k !== 5 || n(x.u, 7) && x.u >= 0 && x.o >= NAT) && n(x.a, 99) && n(x.b, 99) && n(x.x, 2) && n(x.h, 1) && n(x.y, 2) && n(x.c, 99999) && n(x.q, 1e9) && n(x.t, 3) && n(x.w, 107) && A(x.p, 6) && x.p.every(v => A(v, 2) && v.length === 2 && v.every(q => n(q, 99))) && A(x.g, 40) && x.g.every(v => A(v, 4) && v.length === 4 && v.every(q => n(q, 65535))) && A(x.s, 5) && x.s.length === 5 && x.s.every(q => n(q, 65535)) && A(x.sh, 2) && A(x.sv, 2) && [...x.sh, ...x.sv].every(q => n(q, 999)) && A(x.z, 3) && x.z.every(v => A(v, 5) && v.every(q => n(q, 99))); }
function makeNews(m, res, kind, info, extra = {}) {
  const st = starList(m), top = st.find(s => s.t === (res.me > res.op ? 0 : 1)) || st[0], s = S.season;
  return { ...(kind === "nat" ? { u: info.nat } : {}), n: s.n, d: Math.min(14, s.day + (s.phase === "reg" && kind === "liga" ? 1 : 0)), k: kind === "cup" ? 3 : kind === "event" ? 4 : kind === "nat" ? 5 : info.stage, r: kind === "cup" || kind === "nat" ? extra.r || 0 : 0, o: info.foe, a: res.me, b: res.op, x: res.so ? 2 : res.ot ? 1 : 0, h: info.home ? 1 : 0, y: info.out ? 2 : info.derby ? 1 : 0, c: info.c, q: hash(S.seed + s.n * 50 + s.day, res.me * 9 + res.op) % 1e9, t: extra.t || 0, w: -1,
    p: m.perScore.slice(0, 6).map(x => [x[0], x[1]]), g: res.goals.slice(0, 40).map(g => [g.team, g.by, g.min || 0, (g.pp ? 1 : 0) + (g.per > 3 ? 2 : 0)]), s: [top.t, top.id, top.g || 0, top.a || 0, top.sv != null ? top.sv : -1], sh: [m.shots[0], m.shots[1]], sv: [m.saves[0], m.saves[1]], z: [] };
}
const nm = id => esc(base(id).ln);
// Welche Geschichte erzählt dieses Spiel?
function newsKind(x) {
  const w = x.a > x.b, d = Math.abs(x.a - x.b), after2 = [0, 1].map(i => (x.p[0] ? x.p[0][i] : 0) + (x.p[1] ? x.p[1][i] : 0)), hat = newsHat(x);
  if (x.t === 1) return "meister"; if (x.t === 2) return "pokal"; if (x.t === 3) return "gold"; if (x.k === 5) return w ? "land" : "landL"; if (x.y === 2) return w ? "frei" : "freiL"; if (x.y) return w ? "derby" : "derbyL"; if (w && after2[0] < after2[1]) return "dreh"; if (w && hat) return "hat"; if (x.x === 2) return w ? "pen" : "penL"; if (w && !x.b) return "zu"; if (d >= 4) return w ? "hoch" : "hochL"; if (x.x) return w ? "ot" : "otL"; if (d === 1) return w ? "knapp" : "knappL"; return w ? "sieg" : "pleite";
}
const newsHat = x => { const c = {}; x.g.forEach(g => { if (g[0] === 0) c[g[1]] = (c[g[1]] || 0) + 1; }); const h = Object.entries(c).find(e => e[1] >= 3); return h ? +h[0] : null; };
const HEAD = {
  meister: ["{city} ist Meister!", "Die Krone gehört uns!"], pokal: ["Der Pokal kommt nach {city}!", "Nordlicht über {city}!"], derby: ["Das Derby gehört uns!", "{city} feiert den Derbysieg", "Nachbarn, das war deutlich!"], derbyL: ["Derbyfrust in {city}", "Die Nachbarn lachen zuletzt"],
  gold: ["{city} holt die Weltfrost-Krone!", "Ganz {city} steht kopf!"], land: ["{city} jubelt in Polarstadt", "Ein ganzes Land taut auf", "{star} trägt die Fahne voran"], landL: ["Kalte Dusche für {city}", "Polarstadt lässt {city} frieren"], frei: ["Der See hat gebebt", "Kalte Finger, warme Herzen", "Sieg unter freiem Himmel"], freiL: ["Vom Winde verweht", "Der Schnee schluckt alle Hoffnung"],
  dreh: ["Totgesagt und doch gewonnen", "Was für eine Aufholjagd!", "Das Wunder im letzten Drittel"], hat: ["{hat} schlägt dreimal zu", "Drei Tore, ein Name: {hat}"], pen: ["Nerven aus Eis", "Vom Punkt eiskalt"], penL: ["Vom Punkt verlässt sie das Glück", "Ein Penalty zu wenig"],
  zu: ["{gk} macht den Laden dicht", "Kein Durchkommen an {gk}", "Null Gegentore, volle Freude"], hoch: ["Ein Abend zum Einrahmen", "Torflut in {place}", "{star} und Co. im Rausch"], hochL: ["Ein Abend zum Vergessen", "Unter die Eismaschine geraten"], ot: ["Nachsitzen mit glücklichem Ende", "Erlösung in der Verlängerung"], otL: ["Ein Fehler zu viel", "Bitteres Ende in der Verlängerung"],
  knapp: ["Zittersieg in {place}", "Hauchdünn, aber gewonnen", "{star} rettet den Sieg"], knappL: ["Ein Tor fehlt am Ende", "So nah dran in {place}"], sieg: ["{star} führt {city} zum Sieg", "Verdienter Sieg in {place}", "{city} macht Ernst"], pleite: ["Nichts zu holen in {place}", "{star} verdirbt den Abend"],
};
const NQUOTE = {
  w: ["Wir haben einfach mehr Lust auf die Scheibe gehabt.", "So stelle ich mir einen Eishockeyabend vor.", "Ich habe dem Team gesagt: Schießt aufs Tor, der Rest ergibt sich.", "Heute gibt es Kakao für alle.", "Schöner wäre es nur mit weniger Herzklopfen gewesen.", "Jeder Block hat gearbeitet. Das ist unser Eishockey."],
  l: ["Darüber reden wir in der Kabine, und zwar lange.", "Wir haben geschossen, als hätten wir Fäustlinge an.", "Morgen um sieben ist Training. Freiwillig ist das nicht.", "Der Gegner war wacher, das müssen wir anerkennen.", "Ich möchte das Spiel nicht noch einmal sehen, muss aber leider.", "Aus solchen Abenden wird man besser oder grau."],
};
const NWEATHER = ["Morgen Schneefall, minus 14 Grad.", "Sternenklar, minus 22 Grad.", "Nebel bis zum Mittag, dann Nebel.", "Tauwetter abgesagt.", "Nordlicht wahrscheinlich, Mütze Pflicht.", "Leichter Ostwind, schwere Stiefel."];
// Eigene Mannschaft im Bericht: der Klub oder die Nationalmannschaft
const newsMe = x => x.k === 5 ? natClub(x.u) : userClub(), newsCity = x => x.k === 5 ? NATIONS[x.u].n : S.club.city;
const newsWhen = x => x.k === 5 ? `${NAT_NAME}, ${NAT_ROUNDS[x.r]}` : x.y === 2 ? `Freiluftspiel am ${LAKE}` : x.k === 3 ? `${CUP}, ${CUP_ROUNDS[x.r]}` : x.k === 4 ? "Wochenevent" : x.k === 2 ? "Finale der Playoffs" : x.k === 1 ? "Halbfinale der Playoffs" : `Spieltag ${x.d}`;
const newsPlace = x => { const f = foeClub(x.o); return x.k === 5 ? NAT_CITY : x.h ? S.club.city : f.city; };
function newsHead(x) {
  const L = HEAD[newsKind(x)], ok = L.filter(t => !(t.includes("{gk}") && x.s[4] < 0) && !(t.includes("{star}") && x.s[4] >= 0)), t = (ok.length ? ok : L)[x.q % (ok.length || L.length)], hat = newsHat(x);
  return t.replaceAll("{city}", esc(newsCity(x))).replace("{place}", esc(newsPlace(x))).replace("{star}", nm(x.s[1])).replace("{gk}", nm(x.s[1])).replace("{hat}", hat ? nm(hat) : "");
}
// Sätze einzeln, damit jeder für sich übersetzt werden kann
function newsText(x) {
  const w = x.a > x.b, F = foeClub(x.o), fo = esc(F.nick), T = [], g = x.g, P2 = [], q = x.q, sc = `${x.a}:${x.b}`, lead = [0, 1].map(i => (x.p[0] ? x.p[0][i] : 0) + (x.p[1] ? x.p[1][i] : 0));
  T.push(x.y === 2 ? `Auf dem zugefrorenen ${LAKE} sahen ${nf(x.c)} Zuschauer ein ${sc} gegen die ${fo}.` : x.k === 5 ? `In ${NAT_CITY} sahen ${nf(x.c)} Zuschauer ein ${sc} gegen ${fo}.` : `In ${esc(newsPlace(x))} sahen ${nf(x.c)} Zuschauer ein ${sc} gegen die ${fo}.`);
  T.push(x.t === 3 ? "Die Krone wiegt vier Kilo, getragen haben sie alle." : x.k === 5 ? (w ? "Die Fahnen flatterten noch lange nach der Schlusssirene." : "Die Fahnen wurden still zusammengerollt.") : x.y === 2 ? (w ? "Der Schnee fiel dicht, die Stimmung stieg trotzdem." : "Am Ende half auch der heiße Tee nicht mehr.") : x.t === 1 ? "Danach flogen Mützen, Schals und mindestens ein Schlitten aufs Eis." : x.t === 2 ? "Der Pokal reist jetzt im Mannschaftsbus nach Hause, natürlich angeschnallt." : x.y ? (w ? "Im Derby zählt nur der Sieg, und den gab es." : "Im Derby zählt nur der Sieg, und den hatten die anderen.") : w ? ["Auf den Rängen wurde früh gesungen.", "Schon beim Warmlaufen war die Halle voll.", "Selbst die Eismaschine bekam Applaus."][q % 3] : ["Auf den Rängen wurde es mit jeder Minute stiller.", "Am Ende gingen viele früh zum Schlitten.", "Trost gab es nur am Teestand."][q % 3]);
  if (g.length) { const f = g[0]; P2.push(f[0] === 0 ? `${nm(f[1])} traf in Minute ${f[2]} zur Führung.` : x.k === 5 ? `${fo} legte vor, ${nm(f[1])} traf in Minute ${f[2]}.` : `Die ${fo} legten vor, ${nm(f[1])} traf in Minute ${f[2]}.`); }
  if (w && lead[0] < lead[1]) P2.push(`Nach zwei Dritteln stand es noch ${lead[0]}:${lead[1]}, dann drehte sich alles.`);
  else if (!w && lead[0] > lead[1]) P2.push(`Nach zwei Dritteln führte ${esc(newsCity(x))} noch ${lead[0]}:${lead[1]}, doch das hielt nicht.`);
  else { const b = x.p.slice(0, 3).map((p, i) => ({ i, d: w ? p[0] - p[1] : p[1] - p[0], p })).sort((a, b) => b.d - a.d)[0]; if (b && b.d > 0) P2.push(`Entscheidend war das ${b.i + 1}. Drittel mit ${b.p[0]}:${b.p[1]}.`); }
  const wt = w ? 0 : 1, k = g.filter(v => v[0] === wt)[Math.min(x.a, x.b)];
  if (x.x === 2) P2.push(w ? `Im Penaltyschießen behielten die Schützen aus ${esc(newsCity(x))} die Nerven.` : "Im Penaltyschießen war dann der Gegner sicherer."); else if (x.x === 1 && k) P2.push(`Erst in der Verlängerung erlöste ${nm(k[1])} die Fans.`.replace("erlöste", w ? "erlöste" : "ärgerte")); else if (k && g.length > 1 && k !== g[0]) P2.push(`Das entscheidende Tor schoss ${nm(k[1])} in Minute ${k[2]}${k[3] & 1 ? ", und zwar in Überzahl" : ""}.`);
  const s = x.s; P2.push(s[4] >= 0 ? `Spieler des Abends war ${nm(s[1])} mit ${s[4]} Paraden.` : `Spieler des Abends war ${nm(s[1])} mit ${s[2] && s[3] ? `${plG(s[2])} und ${plA(s[3])}` : s[2] ? plG(s[2]) : plA(s[3])}.`);
  return [T, P2];
}
// Pressefoto: Halle, Bande, Lichtkegel; darüber liegt das Porträt
function newsScene(A, B, seed) {
  const r = RNG(seed); return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="nwi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfdee4"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><path d="M0 0H640V360H0Z" fill="#1a343f"/>
  ${Array.from({ length: 150 }, (_, i) => { const x = (i % 25) * 27 + r() * 12 - 10, y = Math.floor(i / 25) * 32 + 12 + r() * 8; return `<path d="M${x.toFixed(0)} ${(y + 32).toFixed(0)}q0-19 13-19t13 19Z" fill="${r.pick([A, B, "#3a5a66", "#28454f", "#56737e"])}"/><circle cx="${(x + 13).toFixed(0)}" cy="${(y + 7).toFixed(0)}" r="7" fill="${r.pick(["#e2b494", "#c98a5e", "#f0cdb2", "#8a5a38"])}"/>`; }).join("")}
  <path d="M90 0 250 236H-40ZM430 0l170 236H280Z" fill="#fff" opacity=".13"/><path d="M0 206H640V262H0Z" fill="#fbfdfd"/><path d="M0 206H640v8H0Z" fill="${A}"/><path d="M0 254H640v9H0Z" fill="#8fa3ad"/><path d="M0 263H640V360H0Z" fill="url(#nwi)"/><path d="M452 170h132v104H452Z" fill="#ffffff55" stroke="#8c2432" stroke-width="9"/><path d="${Array.from({ length: 9 }, (_, i) => `M${466 + i * 14} 174V272`).join("")}${Array.from({ length: 7 }, (_, i) => `M456 ${184 + i * 14}H580`).join("")}" stroke="#fff" stroke-width="1.500"/><g stroke="#9fb4bd" stroke-width="2" fill="none"><path d="M20 300q120 20 260-6M300 340q140-20 320 4M60 330q90 10 160-4"/></g><ellipse cx="420" cy="312" rx="16" ry="6" fill="#12262e"/></svg>`;
}
function paperHTML(x) {
  const F = foeClub(x.o), w = x.a > x.b, [p1, p2] = newsText(x), [st, sid] = x.s, sp = base(sid), K = x.k === 5 ? natClub(x.u) : kitClub(x.y || x.t || x.k === 2 ? "x" : x.h ? "h" : "a"), co = S.co.on, q = NQUOTE[w ? "w" : "l"], c = newsMe(x), per = x.p.map(v => v.join(":")).join(", ");
  const by = {}; x.g.forEach(g => { const k = g[0] + "_" + g[1]; (by[k] = by[k] || { t: g[0], id: g[1], m: [] }).m.push(g[2]); });
  const gl = t => Object.values(by).filter(v => v.t === t).map(v => `${nm(v.id)} ${v.m.map(z => z + ".").join(" ")}`).join(", ");
  const face = x.k === 5 ? natClub(st === 0 ? x.u : x.o - NAT) : st === 0 ? jersey(sp, CLUBS[sp.club], { kit: x.y || x.t || x.k === 2 ? "x" : x.h ? "h" : "a" }) : CLUBS[sp.club];
  return `<article class="npr"><header><div class="nh"><span>Saison ${x.n}</span><span>${newsWhen(x)}</span><span>Preis: ein warmer Tee</span></div><h2 class="nt">${PAPER}</h2><div class="nh"><span>Das Sportblatt vom Polarkreis</span><span>${NWEATHER[x.q % NWEATHER.length]}</span></div></header>
    <h1>${newsHead(x)}</h1>
    <div class="ng"><figure><div class="nf">${x.y === 2 ? lakeScene(K.a, K.b, x.q % 97) : newsScene(K.a, K.b, x.q % 97)}<img class="n1" src="${portraitURL(sp, face)}" alt=""><i></i><div class="ns"><img src="${crestURL(c)}" alt="${esc(c.nick)}"><b>${x.a}:${x.b}</b><img src="${crestURL(F)}" alt="${esc(F.nick)}"></div></div><figcaption>${esc(sp.fn)} ${esc(sp.ln)}, Spieler des Abends</figcaption></figure>
    <div class="nx"><p>${p1.map(s => `<span>${s}</span>`).join(" ")}</p><p>${p2.map(s => `<span>${s}</span>`).join(" ")}</p><blockquote><p>${q[(x.q >> 3) % q.length]}</p><cite>${co ? `<span translate="no">${COACHES[co].fn} ${COACHES[co].ln}</span>, <span>Trainer</span>` : x.k === 5 ? `Stimme aus der Kabine von ${esc(c.nick)}` : `Stimme aus der Kabine der ${esc(c.nick)}`}</cite></blockquote>${isPro(x.w) ? `<p><b>So geht es weiter:</b> <span>Als Nächstes warten die ${esc(foeClub(x.w).nick)}.</span></p>` : ""}</div>
    <aside><h3>Der Abend in Zahlen</h3><dl><dt>Drittel</dt><dd>${per}</dd><dt>Schüsse</dt><dd>${x.sh.join(":")}</dd><dt>Paraden</dt><dd>${x.sv.join(":")}</dd><dt>Zuschauer</dt><dd>${nf(x.c)}</dd></dl>${gl(0) ? `<p><b>${esc(c.nick)}:</b> <span translate="no">${gl(0)}</span></p>` : ""}${gl(1) ? `<p><b>${esc(F.nick)}:</b> <span translate="no">${gl(1)}</span></p>` : ""}
      ${x.z.length ? `<h3>Von den anderen Plätzen</h3><ul>${x.z.map(z => `<li><img src="${crestURL(CLUBS[z[0]] || CLUBS[0])}" alt=""><span>${esc((CLUBS[z[0]] || CLUBS[0]).nick)} – ${esc((CLUBS[z[1]] || CLUBS[0]).nick)}</span><b>${z[2]}:${z[3]}</b></li>`).join("")}</ul>` : ""}
      ${S.spn ? `<div class="nad" style="--a:${SPONS[S.spn.k].a};--b:${SPONS[S.spn.k].b}">${sponsorSVG(S.spn.k)}<div><small>Anzeige</small><b>${SPONS[S.spn.k].n}</b><span>${SPONS[S.spn.k].m}</span></div></div>` : `<div class="nad no"><div><small>Anzeige</small><b>Hier ist noch Platz</b><span>Für alles, was wärmt.</span></div></div>`}</aside></div></article>`;
}
// Über dem Ergebnisdialog oder als eigenes Fenster
function paperOver(x) { const e = $("#npo"); if (e) e.remove(); const d = document.createElement("div"); d.className = "npo"; d.id = "npo"; d.innerHTML = `<div>${paperHTML(x)}<button class="btn red big" data-act="npx">Zurück zum Ergebnis</button></div>`; $(".mt").append(d); Snd.play("paper"); $(".btn", d).focus({ preventScroll: true }); d.scrollTop = 0; }
const paperDialog = x => { dialog(paperHTML(x), "pap"); Snd.play("paper"); };
const newsFace = x => { const p = base(x.s[1]); return x.k === 5 ? natClub(x.s[0] === 0 ? x.u : x.o - NAT) : CLUBS[p.club]; };
const paperClip = (x, act = 'data-act="paper"') => `<button class="ncl" ${act}><span class="nc1"><img src="${portraitURL(base(x.s[1]), newsFace(x))}" alt=""></span><span><small>${PAPER}</small><b>${newsHead(x)}</b><em>Spielbericht lesen</em></span></button>`;
