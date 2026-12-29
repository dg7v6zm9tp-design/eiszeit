// Alle Bilder entstehen hier aus Code: Porträts, Wappen, Schneekristalle, Kulisse
"use strict";
const INK = "#12262e";

/* ---------- Wappen, 120 x 120 ---------- */
const CREST = {
  walross: (a, b, c) => `
    <path d="M60 8C88 8 106 28 106 56c0 20-8 34-20 42H34C22 90 14 76 14 56 14 28 32 8 60 8Z" fill="${b}"/>
    <path d="M60 14c24 0 40 17 40 41 0 14-5 25-13 32H33c-8-7-13-18-13-32 0-24 16-41 40-41Z" fill="${a}"/>
    <path d="M60 14c24 0 40 17 40 41 0 14-5 25-13 32H72c8-18 8-50-12-73Z" fill="${shade(a, -.28)}"/>
    <path d="M44 66 47 112c1 4 5 4 6 0l5-44Z" fill="#fffaf0"/><path d="M76 66 73 112c-1 4-5 4-6 0l-5-44Z" fill="#e7dcc6"/>
    <path d="M60 50c-6-7-30-5-33 11-2 12 10 19 21 16 6-2 10-5 12-9 2 4 6 7 12 9 11 3 23-4 21-16-3-16-27-18-33-11Z" fill="${c}"/>
    <path d="M60 50c6-7 30-5 33 11 2 12-10 19-21 16-6-2-10-5-12-9Z" fill="${shade(c, -.18)}"/>
    <path d="M51 47c3-5 15-5 18 0 1 5-5 9-9 9s-10-4-9-9Z" fill="${INK}"/>
    <path d="M30 40c4-5 11-6 16-1M90 40c-4-5-11-6-16-1" stroke="${shade(a, -.5)}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="45" r="4" fill="${INK}"/><circle cx="80" cy="45" r="4" fill="${INK}"/><circle cx="39" cy="43.600" r="1.300" fill="#fff"/><circle cx="79" cy="43.600" r="1.300" fill="#fff"/>
    <g fill="${INK}"><circle cx="38" cy="61" r="1.800"/><circle cx="45" cy="66" r="1.800"/><circle cx="37" cy="69" r="1.800"/><circle cx="82" cy="61" r="1.800"/><circle cx="75" cy="66" r="1.800"/><circle cx="83" cy="69" r="1.800"/></g>`,
  laterne: (a, b, c) => `
    <path d="M60 4 112 60 60 116 8 60Z" fill="${b}"/><path d="M60 14 102 60 60 106 18 60Z" fill="${a}"/>
    <g fill="${b}" opacity=".9"><path d="M60 60 22 44l-3 8ZM60 60 22 76l-3-8ZM60 60l38-16 3 8ZM60 60l38 16 3-8Z"/></g>
    <path d="M46 34a14 14 0 0 1 28 0" fill="none" stroke="${c}" stroke-width="5"/>
    <path d="M44 34h32l6 10H38Z" fill="${c}"/><path d="M60 34h16l6 10H60Z" fill="${shade(b, -.12)}"/>
    <path d="M42 44h36l4 34H38Z" fill="${b}"/><path d="M47 48h26l3 26H44Z" fill="${shade(a, -.25)}"/>
    <path d="M60 47c10 10 9 16 9 19 0 6-4 9-9 9s-9-3-9-9c0-6 7-9 9-19Z" fill="${shade(b, .1)}"/><path d="M60 59c5 5 4 8 4 10 0 3-2 5-4 5s-4-2-4-5c0-3 3-5 4-10Z" fill="#fff"/>
    <path d="M36 78h48l3 10H33Z" fill="${c}"/><path d="M60 78h24l3 10H60Z" fill="${shade(b, -.12)}"/>`,
  narwal: (a, b, c) => `
    <circle cx="60" cy="62" r="50" fill="${b}"/><circle cx="60" cy="62" r="44" fill="${a}"/>
    <path d="M16 78c10-7 18 5 28-1s18-6 28 0 20 6 32-1c-6 17-23 30-44 30S22 95 16 78Z" fill="${shade(a, -.35)}"/>
    <path d="M24 88C18 62 34 40 58 40c17 0 28 9 30 20 1 8-6 11-13 11-15 0-23 8-25 22-1 5-3 9-7 12-8-3-15-9-19-17Z" fill="${c}"/>
    <path d="M88 60c1 8-6 11-13 11-15 0-23 8-25 22-1 5-3 9-7 12l-7-4c6-24 20-39 52-41Z" fill="#fff"/>
    <path d="M78 46 116 4 87 54Z" fill="#fff"/><path d="M116 4 87 54l-4-4Z" fill="${shade(b, -.18)}"/>
    <path d="m88 37 6 5M95 29l6 4M102 21l4 3" stroke="${a}" stroke-width="2.500"/>
    <circle cx="71" cy="54" r="3.600" fill="${INK}"/><circle cx="70" cy="53" r="1.200" fill="#fff"/>
    <path d="M52 66c2 10-3 18-12 21 0-9 3-17 12-21Z" fill="${shade(a, -.15)}"/>
    <g fill="${shade(a, .1)}" opacity=".75"><circle cx="44" cy="52" r="3"/><circle cx="54" cy="47" r="2.200"/><circle cx="37" cy="62" r="2.400"/><circle cx="33" cy="74" r="3"/><circle cx="49" cy="58" r="1.800"/></g>`,
  irrlicht: (a, b, c) => `
    <path d="M62 2c4 20 40 32 40 68 0 28-19 46-42 46S18 98 18 72c0-18 10-26 14-40 6 4 9 10 10 16C52 38 62 24 62 2Z" fill="${a}"/>
    <path d="M62 16c6 16 33 28 33 55 0 24-16 38-35 38S25 94 25 72c0-13 6-19 9-28 4 5 6 11 6 18C52 52 62 38 62 16Z" fill="${b}"/>
    <path d="M62 16c6 16 33 28 33 55 0 24-16 38-35 38 20-14 26-52 2-93Z" fill="${shade(b, -.22)}"/>
    <path d="M60 52c4 9 20 14 20 30 0 13-9 21-20 21s-20-8-20-20c0-7 4-11 6-16 3 2 4 5 4 8 5-5 10-12 10-23Z" fill="${c}"/>
    <path d="M44 78c5-4 10-3 13 2-4 5-10 4-13-2ZM76 78c-5-4-10-3-13 2 4 5 10 4 13-2Z" fill="${shade(a, -.4)}"/>
    <path d="M52 92c4 4 12 4 16 0" stroke="${shade(a, -.4)}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
  steinbock: (a, b, c) => `
    <path d="M50 46C40 18 20 6 6 22c-9 12-3 32 12 38 4 2 7-2 4-5C10 44 12 30 22 32c10 2 14 12 16 24Z" fill="${c}"/>
    <path d="M70 46C80 18 100 6 114 22c9 12 3 32-12 38-4 2-7-2-4-5 12-11 10-25 0-23-10 2-14 12-16 24Z" fill="${shade(c, -.25)}"/>
    <path d="M41 24 33 35M29 16l-4 14M15 17l2 13M7 32l10 1M79 24l8 11M91 16l4 14M105 17l-2 13M113 32l-10 1" stroke="${shade(a, -.45)}" stroke-width="3.600" stroke-linecap="round"/>
    <path d="M36 56 14 62c4 9 14 11 23 8ZM84 56l22 6c-4 9-14 11-23 8Z" fill="${shade(a, -.2)}"/>
    <path d="M60 36c14 0 25 8 25 22 0 12-7 18-10 30-2 8-7 13-15 13s-13-5-15-13c-3-12-10-18-10-30 0-14 11-22 25-22Z" fill="${a}"/>
    <path d="M60 36c14 0 25 8 25 22 0 12-7 18-10 30-2 8-7 13-15 13Z" fill="${shade(a, -.3)}"/>
    <path d="M60 40c5 8 6 20 5 34 6 3 8 7 8 12-1 9-7 13-13 13s-12-4-13-13c0-5 2-9 8-12-1-14 0-26 5-34Z" fill="${b}"/>
    <path d="M41 60c5-1 9 1 11 5-5 1-9 0-11-5ZM79 60c-5-1-9 1-11 5 5 1 9 0 11-5Z" fill="${INK}"/>
    <path d="M53 84c2-3 12-3 14 0-1 4-4 6-7 6s-6-2-7-6Z" fill="${INK}"/><path d="M52 99c2 12 5 17 8 19 3-2 6-7 8-19-4 3-12 3-16 0Z" fill="${shade(a, -.4)}"/>`,
  salamander: (a, b, c) => `
    <circle cx="60" cy="60" r="55" fill="${b}"/><circle cx="60" cy="60" r="49" fill="${a}"/>
    <path d="M60 11a49 49 0 0 1 0 98c26-22 26-76 0-98Z" fill="${shade(a, -.18)}"/>
    <g stroke="${b}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M46 44 26 40l-4-9M71 38l17-10 9 5M43 74 25 82l-1 10M72 77l18 6 4 10"/></g>
    <path d="M65 26C44 34 42 50 57 58s16 20 2 28-24 2-28 12c10 10 30 8 42-4 14-14 12-32-2-42-8-6-6-14 6-20Z" fill="${b}"/>
    <path d="M58 12c12-5 24 2 24 13 0 9-8 15-16 15s-16-5-16-13c0-7 3-12 8-15Z" fill="${b}"/>
    <g fill="${c}"><circle cx="60" cy="22" r="3.400"/><circle cx="74" cy="22" r="3.400"/><ellipse cx="56" cy="45" rx="4" ry="6" transform="rotate(20 56 45)"/><ellipse cx="68" cy="60" rx="4" ry="6.500" transform="rotate(-35 68 60)"/><ellipse cx="72" cy="77" rx="4" ry="6" transform="rotate(20 72 77)"/><ellipse cx="59" cy="93" rx="6" ry="3.500" transform="rotate(-20 59 93)"/><circle cx="43" cy="99" r="2.600"/></g>`,
  amboss: (a, b, c) => `
    <path d="M60 4 109 32v56L60 116 11 88V32Z" fill="${b}"/><path d="M60 13 101 37v46L60 107 19 83V37Z" fill="${a}"/>
    <path d="M60 13 101 37v46L60 107Z" fill="${shade(a, -.25)}"/>
    <g fill="${c}"><path d="m60 20 4 12h-8ZM38 26l9 10-7 3ZM82 26l-9 10 7 3ZM26 42l12 3-5 5ZM94 42l-12 3 5 5Z"/></g>
    <path d="M24 52h72c0 10-9 17-22 18-2 8 1 12 10 15v8H36v-8c9-3 12-7 10-15-12-1-20-7-22-18Z" fill="${b}"/>
    <path d="M60 52h36c0 10-9 17-22 18-2 8 1 12 10 15v8H60Z" fill="${shade(b, -.2)}"/><path d="M24 52h72l-1 5H25Z" fill="#fff"/>
    <path d="M55 42h10l2 10H53Z" fill="#fff"/>`,
  fuchs: (a, b, c) => `
    <path d="M14 10 44 34h32l30-24 4 48c0 26-24 44-50 56C34 102 10 84 10 58Z" fill="${b}"/>
    <path d="M20 22 45 42h30l25-20 3 36c0 21-21 37-43 48C38 95 17 79 17 58Z" fill="${a}"/>
    <path d="M60 42h15l25-20 3 36c0 21-21 37-43 48Z" fill="${shade(a, -.25)}"/>
    <path d="M26 34 38 45l-13 8ZM94 34 82 45l13 8Z" fill="${shade(a, -.5)}"/>
    <path d="M18 62c14-2 27 6 35 26l7 18C39 95 18 81 18 62ZM102 62c-14-2-27 6-35 26l-7 18c21-11 42-25 42-44Z" fill="#fff"/>
    <path d="M34 60c7-2 13 1 16 7-7 3-13 0-16-7ZM86 60c-7-2-13 1-16 7 7 3 13 0 16-7Z" fill="${INK}"/>
    <path d="M52 93h16l-8 13Z" fill="${INK}"/>`,
  eule: (a, b, c) => `
    <path d="M12 14c16 2 28 4 48 4s32-2 48-4c-4 12-4 18-4 34 0 38-20 60-44 68C36 108 16 86 16 48c0-16 0-22-4-34Z" fill="${b}"/>
    <path d="M22 24c12 2 24 3 38 3s26-1 38-3c-1 8-2 14-2 25 0 32-15 51-36 59-21-8-36-27-36-59 0-11-1-17-2-25Z" fill="${a}"/>
    <path d="M60 27c14 0 26-1 38-3-1 8-2 14-2 25 0 32-15 51-36 59Z" fill="${shade(a, -.25)}"/>
    <circle cx="42" cy="50" r="17" fill="${b}"/><circle cx="78" cy="50" r="17" fill="${shade(b, -.1)}"/><circle cx="42" cy="50" r="10" fill="#ffc83d"/><circle cx="78" cy="50" r="10" fill="#ffc83d"/>
    <circle cx="43" cy="50" r="5.500" fill="${INK}"/><circle cx="77" cy="50" r="5.500" fill="${INK}"/><circle cx="41" cy="48" r="1.800" fill="#fff"/><circle cx="75" cy="48" r="1.800" fill="#fff"/>
    <path d="M60 52 52 62l8 15 8-15Z" fill="#ffc83d"/><path d="M60 52l8 10-8 15Z" fill="#d99a1c"/>
    <path d="m44 82 5 6 5-6 6 7 6-7 5 6 5-6M50 94l5 5 5-5 5 5 5-5" stroke="${b}" stroke-width="3.500" fill="none" stroke-linejoin="round"/>`,
  tanne: (a, b, c) => `
    <circle cx="60" cy="60" r="55" fill="${b}"/><circle cx="60" cy="60" r="49" fill="${shade(a, -.35)}"/>
    <path d="M12 74c20-10 34 4 50-2s30-8 46 0a49 49 0 0 1-96 2Z" fill="${b}"/>
    <path d="M60 14 82 42H72l18 23H76l20 25H66v12H54V90H24l20-25H30l18-23H38Z" fill="${a}"/><path d="M60 14 82 42H72l18 23H76l20 25H66v12h-6Z" fill="${shade(a, -.25)}"/>
    <path d="M60 14 71 28 60 34 49 28ZM48 42l12 7 12-7-5 11-7-3-7 3ZM44 65l16 9 16-9-7 14-9-4-9 4Z" fill="#fff"/>`,
  anker: (a, b, c) => `
    <path d="M60 4c18 8 34 10 46 10 2 50-10 82-46 102C24 96 12 64 14 14 26 14 42 12 60 4Z" fill="${b}"/><path d="M60 13c14 6 27 8 38 8 0 41-9 67-38 85-29-18-38-44-38-85 11 0 24-2 38-8Z" fill="${a}"/>
    <path d="M60 13c14 6 27 8 38 8 0 41-9 67-38 85Z" fill="${shade(a, -.25)}"/>
    <g fill="none" stroke="${b}" stroke-width="7"><circle cx="60" cy="32" r="7"/><path d="M60 39v52M44 50h32M34 66c2 16 12 24 26 26 14-2 24-10 26-26" stroke-linecap="round"/></g>
    <path d="m26 72 8-13 9 11ZM94 72l-8-13-9 11Z" fill="${b}"/>`,
  blitz: (a, b, c) => `
    <path d="M30 6h72L92 46h22L42 116l12-44H18Z" fill="${b}"/><path d="M36 14h57L83 53h15l-44 44 9-33H27Z" fill="${a}"/><path d="M66 14h27L83 53h15l-44 44 9-33H50Z" fill="${shade(a, -.22)}"/>
    <path d="M42 22h30L58 56H34Z" fill="#fff" opacity=".28"/>`,
  gipfel: (a, b, c) => `
    <path d="M60 6 114 100c-32 14-76 14-108 0Z" fill="${b}"/><path d="M60 20 104 95c-28 10-60 10-88 0Z" fill="${a}"/><path d="M60 20 104 95c-14 5-29 8-44 8Z" fill="${shade(a, -.3)}"/>
    <path d="M60 20 79 52l-8 5-6-7-6 10-7-8-9 4Z" fill="#fff"/><path d="M60 20 79 52l-8 5-6-7-5 8Z" fill="${shade(a, .72)}"/>
    <path d="M24 86c14-10 20-3 32-9s24-4 40 8" stroke="${b}" stroke-width="5" fill="none"/>`,
};
const crestSVG = (k, a, b, c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${CREST[k](a, b, c || shade(b, -.12))}</svg>`;

/* ---------- Bild-Speicher: SVG wird einmal gezeichnet und als Bild wiederverwendet ---------- */
const _img = new Map();
function svgURL(key, make) {
  let u = _img.get(key);
  if (!u) { u = "data:image/svg+xml," + encodeURIComponent(make()); _img.set(key, u); }
  return u;
}
const crestURL = c => svgURL("c" + c.crest + c.a + c.b + (c.c || ""), () => crestSVG(c.crest, c.a, c.b, c.c));

/* ---------- Porträts, 200 x 230, Licht von links oben ---------- */
const SKIN = [["#f3cfb3", "#d39c7c"], ["#eebd98", "#c98a66"], ["#e2a67c", "#b57650"], ["#c98a5e", "#965d3a"], ["#a0683f", "#714526"], ["#74482c", "#4d2c19"]];
const HAIR = ["#2a1d18", "#4a2f1f", "#7a4b26", "#b57a3a", "#d9b26a", "#a8451f", "#8d8d90", "#e6e1d6"];

function portraitSVG(p, club) {
  const r = RNG(hash(p.id, 77)), goalie = p.pos === "T", legend = p.legend;
  const A = club.a, B = club.b, C = club.c || shade(B, -.15);
  const [sk, ss] = SKIN[r.weighted([0, 1, 2, 3, 4, 5], i => [26, 26, 16, 11, 11, 10][i])];
  const dark = sk === SKIN[4][0] || sk === SKIN[5][0] || sk === SKIN[3][0];
  const hr = legend ? r.pick([HAIR[6], HAIR[7], HAIR[0], HAIR[1]]) : dark ? HAIR[r.int(0, 1)] : HAIR[r.int(0, 5)];
  const w = r.int(31, 36), jw = r.int(15, 24), jl = r.int(130, 138), cx = 100;
  const sh = r.int(-5, 6) + (p.role === "power" || p.role === "crush" ? 8 : p.role === "whirl" ? -5 : 0);
  const face = `M${cx - w} 62V98Q${cx - w + 1} 116 ${cx - jw - 4} 127Q${cx - jw + 6} ${jl + 2} ${cx} ${jl + 2}Q${cx + jw - 6} ${jl + 2} ${cx + jw + 4} 127Q${cx + w - 1} 116 ${cx + w} 98V62Z`;
  const beard = r.weighted(["none", "stub", "full", "stache", "goat", "long"], k => ({ none: 30, stub: 26, full: 20, stache: 9, goat: 9, long: legend ? 16 : 6 }[k]));
  const mood = r.pick(["grim", "smile", "gap", "smirk", "grim"]);
  const brow = r.int(-3, 4), vis = r.weighted(["clear", "tint", "none"], k => ({ clear: 60, tint: 14, none: 26 }[k]));
  const stripe = r.int(0, 2), flow = r.chance(.45), scar = r.chance(.16), tape = r.chance(.1);
  const jA = A, jS = shade(A, -.28), yoke = stripe === 1 ? B : shade(A, .1), yS = stripe === 1 ? shade(B, -.2) : shade(A, -.18);

  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230"><defs><clipPath id="f"><path d="${face}"/></clipPath>
    <linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".45" stop-color="#d9eef5" stop-opacity=".18"/><stop offset="1" stop-color="#8fc4d8" stop-opacity=".34"/></linearGradient>
    <linearGradient id="h" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="${shade(legend ? hr : A, .28)}"/><stop offset=".5" stop-color="${legend ? hr : A}"/><stop offset="1" stop-color="${shade(legend ? hr : A, -.3)}"/></linearGradient></defs>`;

  // Rumpf mit Schulterpolstern
  const L = 10 - sh, R = 190 + sh;
  if (club.kit) s += kitTorso(club, L, R); else {
  s += `<path d="M${L - 8} 230 ${L} 188Q${L + 6} 164 ${L + 40} 156L78 142Q100 158 122 142L${R - 40} 156Q${R - 6} 164 ${R} 188L${R + 8} 230Z" fill="${jA}"/>
    <path d="M100 152Q112 150 122 142L${R - 40} 156Q${R - 6} 164 ${R} 188L${R + 8} 230H112Q120 190 100 152Z" fill="${jS}"/>
    <path d="M${L + 2} 184Q${L + 8} 164 ${L + 40} 156L78 142 88 149 70 172Q40 172 ${L + 2} 184Z" fill="${yoke}"/><path d="M${R - 2} 184Q${R - 8} 164 ${R - 40} 156L122 142 112 149 130 172Q160 172 ${R - 2} 184Z" fill="${yS}"/>`;
  if (stripe !== 1) s += `<path d="M${L + 2} 184Q40 172 70 172L88 149" stroke="${B}" stroke-width="3.500" fill="none"/><path d="M${R - 2} 184Q160 172 130 172L112 149" stroke="${shade(B, -.22)}" stroke-width="3.500" fill="none"/>`;
  s += `<path d="M${L - 5} 212Q14 204 36 206V216Q12 214 ${L - 7} 222Z" fill="${B}"/><path d="M${R + 5} 212Q186 204 164 206V216Q188 214 ${R + 7} 222Z" fill="${shade(B, -.22)}"/>`;
  s += `<g transform="translate(74 172) scale(.44)">${CREST[club.crest](shade(A, -.08), B, C)}</g>`; }
  // Kragen und Hals
  s += `<path d="M76 143 100 168 124 143 130 148 100 180 70 148Z" fill="${B}"/><path d="M100 168 124 143 130 148 100 180Z" fill="${shade(B, -.22)}"/>
    <path d="M80 112H120V146Q100 170 80 146Z" fill="${sk}"/><path d="M80 126Q104 148 120 118V146Q100 170 80 146Z" fill="${ss}"/>`;

  if (goalie && !legend) {
    // Bemalte Torhütermaske mit Gitter
    const m = r.int(0, 3), M = "M58 88C54 44 74 22 100 22s46 22 42 66c-2 24-12 42-24 52-10 7-26 7-36 0C70 130 60 112 58 88Z";
    s += `<defs><clipPath id="m"><path d="${M}"/></clipPath></defs><path d="${M}" fill="${B}" stroke="${shade(A, -.45)}" stroke-width="6" stroke-linejoin="round"/><g clip-path="url(#m)">`;
    s += [`<path d="M50 20H150V56L100 74 50 56ZM50 104 84 130 80 150H50ZM150 104l-34 26 4 20h30Z" fill="${A}"/>`,
      `<path d="M50 40 92 20 84 78 50 92ZM150 40l-42-20 8 58 34 14ZM80 122h40l-8 30H88Z" fill="${A}"/>`,
      `<path d="M88 18h24l8 60H80ZM50 84l30 6v12l-30 10ZM150 84l-30 6v12l30 10Z" fill="${A}"/>`,
      `<path d="M50 20H150V88C132 84 118 66 100 36 82 66 68 84 50 88ZM86 124h28l-6 30H92Z" fill="${A}"/>`][m];
    s += `<path d="M102 16C124 46 128 100 108 150H160V16Z" fill="${INK}" opacity=".24"/></g>`;
    s += `<path d="M69 76Q100 60 131 76L127 108Q116 128 100 128T73 108Z" fill="${INK}"/><path d="M74 78Q100 66 126 78L123 106Q114 120 100 121 86 120 77 106Z" fill="${ss}"/>
      <path d="M76 80Q88 74 99 77V98Q86 100 78 100Z" fill="${sk}"/>
      <ellipse cx="86" cy="88" rx="5.500" ry="3.800" fill="#fff"/><ellipse cx="114" cy="88" rx="5.500" ry="3.800" fill="#e8eef0"/><circle cx="87" cy="88" r="2.700" fill="${INK}"/><circle cx="113" cy="88" r="2.700" fill="${INK}"/>
      <path d="M78 ${82 + brow * .5} 95 84M122 ${82 + brow * .5} 105 84" stroke="${hr}" stroke-width="4" stroke-linecap="round"/>
      <g stroke="#eef4f6" stroke-width="2.600" fill="none"><path d="M71 88Q100 78 129 88M72 100Q100 92 128 100M76 112Q100 106 124 112M85 72 83 118M100 69V127M115 72l2 46"/></g>
      <g stroke="#9fb2ba" stroke-width="1" fill="none"><path d="M71 89.500Q100 79.500 129 89.500M72 101.500Q100 93.500 128 101.500M76 113.500Q100 107.500 124 113.500"/></g>
      <path d="M64 58C68 42 78 33 90 30 78 40 72 50 70 62Z" fill="#fff" opacity=".45"/>`;
    return s + "</svg>";
  }

  // Haare hinter dem Kopf
  if (flow || legend) s += `<path d="M62 84C54 104 56 124 62 134 70 130 74 120 72 100ZM138 84c8 20 6 40 0 50-8-4-12-14-10-34Z" fill="${shade(hr, -.15)}"/>`;
  s += `<path d="M${cx - w - 5} 88q-5 10 2 20l6 2V86ZM${cx + w + 5} 88q5 10-2 20l-6 2V86Z" fill="${ss}"/>`;
  // Gesicht mit harter Schattenkante
  s += `<path d="${face}" fill="${sk}"/><g clip-path="url(#f)"><path d="M104 56C112 70 104 84 110 96 114 104 106 108 107 114 110 122 106 130 104 146H150V56Z" fill="${ss}"/>
    <path d="M60 58H140V76Q100 66 60 80Z" fill="${shade(ss, -.25)}" opacity=".55"/>`;
  const bs = shade(hr, -.3);
  if (beard === "stub") s += `<path d="M64 100Q70 118 86 114 100 108 114 114 130 118 136 100V150H64Z" fill="${shade(hr, -.1)}" opacity=".32"/>`;
  if (beard === "full" || beard === "long") s += `<path d="M62 92Q68 112 82 110 100 102 118 110 132 112 138 92V150H62Z" fill="${hr}"/><path d="M104 105Q112 106 118 110 132 112 138 92V150H104Z" fill="${bs}"/>`;
  if (beard === "goat") s += `<path d="M86 112Q100 104 114 112L112 146H88Z" fill="${hr}"/><path d="M104 107 114 112 112 146H104Z" fill="${bs}"/>`;
  s += `</g>`;
  if (beard === "long") s += `<path d="M76 124Q100 138 124 124L116 152Q100 172 86 154Z" fill="${hr}"/><path d="M104 132Q116 130 124 124L116 152Q108 160 102 162Z" fill="${bs}"/>`;
  // Nase, Mund
  s += `<path d="M99 84 93 106Q100 111 108 106Z" fill="${shade(sk, .14)}"/><path d="M101 84 108 106Q104 110 99 109Z" fill="${shade(ss, -.16)}"/>`;
  const my = 119, lip = shade(ss, -.42), hasB = beard === "full" || beard === "long" || beard === "goat";
  if (hasB) s += `<path d="M86 ${my - 4}Q100 ${my - 9} 114 ${my - 4}Q112 ${my + 8} 100 ${my + 9} 88 ${my + 8} 86 ${my - 4}Z" fill="${ss}"/>`;
  if (mood === "grim") s += `<path d="M89 ${my + 1}Q100 ${my - 2} 112 ${my + 1}" stroke="${lip}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (mood === "smirk") s += `<path d="M89 ${my + 1}Q102 ${my + 4} 113 ${my - 4}" stroke="${lip}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (mood === "smile" || mood === "gap") s += `<path d="M87 ${my - 3}Q100 ${my} 113 ${my - 3}Q110 ${my + 7} 100 ${my + 7} 90 ${my + 7} 87 ${my - 3}Z" fill="#4a1d1c"/><path d="M89 ${my - 2}Q100 ${my + .5} 111 ${my - 2}L110 ${my + 2}Q100 ${my + 4} 90 ${my + 2}Z" fill="#fff"/>` + (mood === "gap" ? `<path d="M96 ${my - 1}H102V${my + 4}H96Z" fill="#4a1d1c"/>` : "");
  if (beard === "stache") s += `<path d="M82 118Q90 106 100 110 110 106 119 118 108 116 100 115 92 116 82 118Z" fill="${hr}"/><path d="M100 110Q110 106 119 118 108 116 100 115Z" fill="${bs}"/>`;
  // Augen
  s += `<path d="M77 91Q85 84 94 91 85 96 77 91Z" fill="#fff"/><path d="M106 91Q115 84 123 91 115 96 106 91Z" fill="#e6ecee"/>
    <circle cx="86.500" cy="90.500" r="3.200" fill="${r.pick(["#3a2a1e", "#2b5d73", "#3f5a3a", "#241a16"])}"/><circle cx="113.500" cy="90.500" r="3.200" fill="${INK}"/><circle cx="85.500" cy="89.400" r="1" fill="#fff"/><circle cx="112.500" cy="89.400" r="1" fill="#fff"/>
    <path d="M76 90.500Q85 83 95 90M105 90Q115 83 124 90.500" stroke="${shade(ss, -.6)}" stroke-width="2.200" fill="none"/>
    <path d="M75 ${82 - brow}Q84 ${78 - brow * .5} 95 ${82 + brow * .7}" stroke="${shade(hr, -.2)}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M125 ${82 - brow}Q116 ${78 - brow * .5} 105 ${82 + brow * .7}" stroke="${shade(hr, -.4)}" stroke-width="4.500" fill="none" stroke-linecap="round"/>`;
  if (scar) s += `<path d="m74 100 9 9M75 106l5-3" stroke="${shade(ss, -.2)}" stroke-width="2" stroke-linecap="round"/>`;
  if (tape) s += `<path d="M92 93h17v5H92Z" fill="#fff" opacity=".92"/>`;

  if (legend) {
    // Legenden aus der Zeit ohne Helm
    const cut = r.int(0, 2);
    s += `<path d="M${cx - w - 1} 92L${cx - w - 1} 58Q100 30 ${cx + w + 1} 58V92L${cx + w - 5} 70Q100 58 ${cx - w + 5} 70Z" fill="${shade(hr, -.12)}"/>` + [`<path d="M62 86C56 46 72 26 102 26s44 22 36 60c-4-12-8-20-12-24-18 4-40 2-52-4-6 8-10 16-12 28Z" fill="url(#h)"/>`,
      `<path d="M61 88C52 44 74 22 106 26c30 2 40 28 33 62-5-14-7-22-9-28C112 68 88 58 82 48 78 62 66 70 61 88Z" fill="url(#h)"/>`,
      `<path d="M63 86C58 56 66 36 84 32c20-10 52 0 54 30 1 10 0 18-2 24-3-10-5-16-8-20-12-10-40-14-54 0-5 5-8 12-11 20Z" fill="url(#h)"/>`][cut];
    return s + "</svg>";
  }
  // Helm
  const hx = w + 7;
  s += `<path d="M${cx - hx} 92C${cx - hx - 7} 44 ${cx - 24} 24 100 24S${cx + hx + 7} 44 ${cx + hx} 92L${cx + hx - 5} 104Q${cx + hx - 10} 106 ${cx + hx - 11} 98L${cx + w - 1} 74Q100 60 ${cx - w + 1} 74L${cx - hx + 11} 98Q${cx - hx + 10} 106 ${cx - hx + 5} 104Z" fill="url(#h)"/>
    <path d="M${cx - w + 1} 74Q100 60 ${cx + w - 1} 74L${cx + w - 2} 67Q100 53 ${cx - w + 2} 67Z" fill="${shade(A, -.42)}"/>
    <path d="M78 31Q82 42 80 56M100 26V52M122 31Q118 42 120 56" stroke="${shade(A, -.38)}" stroke-width="3" fill="none"/>
    <path d="M86 34h8l-1 9h-6ZM106 34h8l-1 9h-6Z" fill="${shade(A, -.5)}"/><path d="M70 46C75 36 82 31 90 29 82 36 78 44 76 54Z" fill="#fff" opacity=".4"/>
    <circle cx="${cx - hx + 6}" cy="86" r="3.200" fill="${B}"/><circle cx="${cx + hx - 6}" cy="86" r="3.200" fill="${shade(B, -.2)}"/>
    <path d="M${cx - hx + 6} 102Q${cx - 30} 134 ${cx - 9} ${jl + 4}M${cx + hx - 6} 102Q${cx + 30} 134 ${cx + 9} ${jl + 4}" stroke="${shade(A, -.5)}" stroke-width="2.600" fill="none"/><path d="M89 ${jl}Q100 ${jl + 5} 111 ${jl}L109 ${jl + 8}Q100 ${jl + 12} 91 ${jl + 8}Z" fill="${shade(A, -.45)}"/>`;
  if (vis !== "none") {
    const f = vis === "tint" ? `fill="${shade(A, -.3)}" fill-opacity=".55"` : `fill="url(#v)"`;
    s += `<path d="M${cx - w - 3} 71Q100 58 ${cx + w + 3} 71L${cx + w + 1} 98Q100 112 ${cx - w - 1} 98Z" ${f}/><path d="M${cx - w - 1} 98Q100 112 ${cx + w + 1} 98" stroke="#fff" stroke-opacity=".75" stroke-width="1.600" fill="none"/><path d="M74 72 84 70 76 98 70 96ZM88 69 91 68.500 83 100 80 99Z" fill="#fff" opacity=".5"/>`;
  }
  return s + "</svg>";
}
const portraitURL = (p, club) => svgURL("p" + p.id + club.a + club.crest + (club.sig || ""), () => portraitSVG(p, club));

/* ---------- Schneekristall: sechs Arme, sechs Werte ---------- */
function flakeSVG(vals, o = {}) {
  const S = o.size || 100, c = S / 2, R = c * (o.r || .96), col = o.col || "#fff", sw = o.sw || S * .035;
  let g = "";
  for (let i = 0; i < 6; i++) {
    const t = clamp((vals[i] - 30) / 69, .12, 1), len = R * (.34 + .66 * t), n = t > .82 ? 3 : t > .55 ? 2 : 1;
    let d = `M0 0V${-len.toFixed(1)}`;
    for (let k = 0; k < n; k++) { const y = len * (.94 - k * .24), b = len * (.2 + .05 * k); d += `M${(-b).toFixed(1)} ${(-y - b * .45).toFixed(1)} 0 ${(-y + b * .42).toFixed(1)} ${b.toFixed(1)} ${(-y - b * .45).toFixed(1)}`; }
    g += `<path d="${d}" transform="rotate(${i * 60})"/>`;
  }
  return `<svg class="fl" viewBox="0 0 ${S} ${S}" aria-hidden="true"><g transform="translate(${c} ${c})" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${g}</g></svg>`;
}

/* ---------- Truhen: Koffer aus der Kabine, je nach Fund verschieden, mit schmelzendem Eis ---------- */
const CHESTLOOK = {
  holz:       { a: "#9a6238", l: "#b87a49", m: "#d5dfe3", k: "#12262e" },
  eisen:      { a: "#6d838e", l: "#8ba1ac", m: "#2b3d46", k: "#cf2438" },
  gletscher:  { a: "#3f9fc6", l: "#74c5e2", m: "#f4fbfe", k: "#12262e" },
  polarlicht: { a: "#173f4d", l: "#1f5566", m: "#35d6a4", k: "#ffffff" },
};
// frost 1 = tief gefroren, 0 = aufgetaut; open 0 zu, 1 Spalt, 2 offen
function chestSVG(k, frost = 0, open = 0) {
  const L = CHESTLOOK[k], id = "q" + k + Math.round(frost * 99) + open, D = shade(L.a, -.28), r = RNG(hash(k.length, 5));
  const skin = {
    holz: `<path d="M34 134H206M34 160H206" stroke="${D}" stroke-width="3"/><path d="M52 122h34M112 147h40M60 173h28M152 122h22" stroke="${shade(L.a, .16)}" stroke-width="3" stroke-linecap="round"/>`,
    eisen: `<g fill="${shade(L.a, .3)}">${[46, 96, 144, 194].map(x => `<circle cx="${x}" cy="124" r="3.500"/><circle cx="${x}" cy="176" r="3.500"/>`).join("")}</g><path d="M46 150H194" stroke="${D}" stroke-width="3"/>`,
    gletscher: `<path d="M34 112 88 188H34ZM206 112l-40 76h40ZM88 188l34-76 44 76Z" fill="#fff" opacity=".2"/>`,
    polarlicht: `<path d="M34 152q30-34 58-14t56-8 58 2v22q-30-16-60 4t-56 2-56 14Z" fill="url(#${id}g)"/><g fill="#fff">${[[52, 126], [98, 122], [186, 124], [70, 180], [140, 178], [190, 176]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800"/>`).join("")}</g>`,
  }[k];
  const lidSkin = { holz: `<path d="M34 82H206" stroke="${D}" stroke-width="3"/>`, eisen: `<path d="M44 78H196" stroke="${D}" stroke-width="3"/>`, gletscher: `<path d="M34 106 74 46h36L84 106ZM150 106l22-60 32 34v26Z" fill="#fff" opacity=".24"/>`, polarlicht: `<path d="M31 92q40-34 76-16t102-14v14q-46 26-94 12T31 104Z" fill="url(#${id}g)"/>` }[k];
  const lid = `<path d="M30 110V86Q30 44 74 42H166Q210 44 210 86V110Z" fill="${L.l}"/><path d="M150 42h16q44 2 44 44v24h-60Z" fill="${shade(L.l, -.26)}"/>${lidSkin}<path d="M40 82Q44 54 76 51" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/>
    <path d="M62 43h17v67H62ZM161 43h17v67h-17Z" fill="${L.m}"/><path d="M73 43h6v67h-6ZM172 43h6v67h-6Z" fill="#000" opacity=".16"/><path d="M26 98H214V112H26Z" fill="${L.m}"/><path d="M150 98h64v14h-64Z" fill="#000" opacity=".16"/>`;
  const lock = `<circle cx="120" cy="${open ? 122 : 113}" r="21" fill="${L.k}"/><circle cx="120" cy="${open ? 122 : 113}" r="21" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.500"/><path d="M120 ${open ? 110 : 101}v24M109.600 ${open ? 116 : 107}l20.800 12M130.400 ${open ? 116 : 107}l-20.800 12" stroke="${L.k === "#ffffff" ? "#173f4d" : "#fff"}" stroke-width="3.200" stroke-linecap="round"/>`;
  const box = `<path d="M34 104H206V178Q206 190 194 190H46Q34 190 34 178Z" fill="${L.a}"/><path d="M150 104h56v74q0 12-12 12h-44Z" fill="${D}"/>${skin}<path d="M62 104h17v86H62ZM161 104h17v86h-17Z" fill="${L.m}"/><path d="M73 104h6v86h-6ZM172 104h6v86h-6Z" fill="#000" opacity=".16"/><path d="M34 178Q34 190 46 190H60L34 164ZM206 178q0 12-12 12h-14l26-26Z" fill="${L.m}"/>`;
  // Eiszapfen und Schneehaube werden mit jeder Glut kleiner
  let ice = "";
  if (frost > .02) {
    ice = `<path d="M24 ${lerp(60, 92, frost).toFixed(0)}Q22 40 72 34H168Q218 40 216 ${lerp(58, 88, frost).toFixed(0)}Q198 ${lerp(52, 78, frost).toFixed(0)} 182 ${lerp(50, 94, frost).toFixed(0)} 164 ${lerp(48, 70, frost).toFixed(0)} 146 ${lerp(50, 86, frost).toFixed(0)} 118 ${lerp(46, 66, frost).toFixed(0)} 96 ${lerp(50, 90, frost).toFixed(0)} 72 ${lerp(48, 72, frost).toFixed(0)} 54 ${lerp(52, 96, frost).toFixed(0)} 38 ${lerp(54, 74, frost).toFixed(0)} 24 ${lerp(60, 92, frost).toFixed(0)}Z" fill="#eefafe" opacity=".94"/>`;
    for (let x = 30; x < 210; x += 13) { const h = (14 + r() * 40) * frost; ice += `<path d="M${x} 110h11l-5.500 ${h.toFixed(0)}Z" fill="${x > 145 ? "#a8dbec" : "#d6f3fb"}" opacity=".95"/>`; }
    ice += `<path d="M20 190q18-${(26 * frost).toFixed(0)} 44-${(8 * frost).toFixed(0)}t52 0 50-2 54 10v10H20Z" fill="#dff4fa"/>`;
  }
  const gl = `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#35d6a4"/><stop offset=".55" stop-color="#4fb3f2"/><stop offset="1" stop-color="#c06bf0"/></linearGradient><linearGradient id="${id}b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6d0" stop-opacity=".95"/><stop offset="1" stop-color="${L.m}" stop-opacity="0"/></linearGradient></defs>`;
  const sh = `<ellipse cx="122" cy="192" rx="100" ry="11" fill="#000" opacity=".26"/>`;
  if (open === 2) return `<svg viewBox="0 -40 240 246" aria-hidden="true">${gl}${sh}<path d="M46 104 60 32Q62 20 76 20H164Q178 20 180 32L194 104Z" fill="${shade(L.a, -.55)}"/><path d="M40 104 54 30Q58 12 76 12H164Q182 12 186 30L200 104H190L176 34Q174 24 164 24H76Q66 24 64 34L50 104Z" fill="${L.m}"/><path d="M52 104H188L236-40H4Z" fill="url(#${id}b)"/><ellipse cx="120" cy="104" rx="80" ry="12" fill="#fffbe6"/>${box}<path d="M28 100H212V114H28Z" fill="${L.m}"/>${lock}</svg>`;
  return `<svg viewBox="0 0 240 206" aria-hidden="true">${gl}${sh}${box}${open ? `<path d="M36 92H204V108H36Z" fill="#fff3bf"/>` : ""}<g ${open ? 'transform="translate(2 -13) rotate(-2.500 120 80)"' : ""}>${lid}</g>${lock}${ice}</svg>`;
}
const flameSVG = `<svg class="flm" viewBox="0 0 120 40" aria-hidden="true"><path d="M8 40C4 26 16 22 18 8c10 8 12 14 11 20C36 22 38 12 36 2c14 8 18 18 16 28 6-6 8-12 7-20 12 8 14 14 13 22 6-6 8-12 6-22 14 10 18 18 14 26 6-4 8-8 8-14 8 8 8 14 4 18Z" fill="#ee5a24"/><path d="M20 40c-1-8 6-10 8-16 6 6 7 10 6 14 6-4 8-10 7-18 9 7 11 13 9 18 6-3 8-8 7-14 8 6 10 11 8 16h4c5-3 7-7 7-12 7 5 9 9 7 12Z" fill="#ffc22e"/></svg>`;

/* ---------- Kulisse: Eisfläche unter freiem Himmel zur blauen Stunde ---------- */
function sceneSVG(col = "#d02a3c") {
  const r = RNG(41);
  const firs = (n, y, h, f, x0 = -20, x1 = 1260) => Array.from({ length: n }, () => {
    const x = Math.round(lerp(x0, x1, r())), k = h * (.65 + r() * .6), w = k * .36;
    return `<path d="M${x} ${(y - k).toFixed(0)}l${(w * .5).toFixed(0)} ${(k * .38).toFixed(0)}h${(-w * .16).toFixed(0)}l${(w * .34).toFixed(0)} ${(k * .32).toFixed(0)}h${(-w * .16).toFixed(0)}l${(w * .36).toFixed(0)} ${(k * .32).toFixed(0)}h${(-w * 1.76).toFixed(0)}l${(w * .36).toFixed(0)} ${(-k * .32).toFixed(0)}h${(-w * .16).toFixed(0)}l${(w * .34).toFixed(0)} ${(-k * .32).toFixed(0)}h${(-w * .16).toFixed(0)}Z" fill="${f}"/>`;
  }).join("");
  const mast = (x, y, h, d) => `<path d="M${x - 3} ${y}L${x - 1.500} ${y - h}h3L${x + 3} ${y}Z" fill="#0c1d25"/><path d="M${x - 26} ${y - h - 14}h52v18h-52Z" fill="#0c1d25"/>
    ${[-20, -7, 6].map(q => `<rect x="${x + q}" y="${y - h - 11}" width="12" height="11" rx="2" fill="#fff6dc"/>`).join("")}
    <path d="M${x - 24} ${y - h + 4}L${x + d - 210} ${y + 130}H${x + d + 210}L${x + 24} ${y - h + 4}Z" fill="url(#bm)"/>`;
  const crowd = Array.from({ length: 150 }, (_, i) => { const x = 300 + i * 4.300 + r() * 3, y = 322 + r() * 9; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="3.400" fill="${r.pick(["#20414d", "#2d5563", "#f3d9b8", col, "#e9f3f4", "#16323c"])}"/>`; }).join("");
  const scr = Array.from({ length: 34 }, () => { const x = r() * 1200, y = 370 + r() * 150, l = 40 + r() * 150; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}q${(l / 2).toFixed(0)} ${(r() * 16 - 8).toFixed(0)} ${l.toFixed(0)} ${(r() * 8 - 4).toFixed(0)}"/>`; }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
    <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12303c"/><stop offset=".42" stop-color="#2f5a70"/><stop offset=".72" stop-color="#b9808a"/><stop offset="1" stop-color="#f6b994"/></linearGradient>
    <linearGradient id="ic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c9b4"/><stop offset=".3" stop-color="#c9dbe2"/><stop offset="1" stop-color="#eaf3f5"/></linearGradient>
    <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d2" stop-opacity=".5"/><stop offset="1" stop-color="#fff3d2" stop-opacity="0"/></linearGradient></defs>
    <path d="M0 0H1200V330H0Z" fill="url(#sk)"/>
    <g fill="#fff">${Array.from({ length: 60 }, () => `<circle cx="${(r() * 1200).toFixed(0)}" cy="${(r() * 150).toFixed(0)}" r="${(.5 + r() * 1.100).toFixed(1)}" opacity="${(.3 + r() * .6).toFixed(1)}"/>`).join("")}</g>
    <path d="M0 250 90 196l70 34 110-92 80 62 60-30 120 88 90-60 70 34 130-112 110 86 80-44 90 62 100-46V340H0Z" fill="#8a6c82"/>
    <path d="m270 138 80 62-26 10-34-24-20 18-18-14-32 14ZM820 120l110 86-40 2-44-40-22 20-20-16-46 32ZM530 258l-60-44-30 6-30-50-24 14 24-14Z" fill="#f7d5c0"/>
    <path d="M0 292 120 244l90 30 120-54 130 60 110-38 120 44 130-60 110 46 110-34 160 50V350H0Z" fill="#46596f"/>
    ${firs(60, 318, 52, "#234653")}${firs(46, 332, 74, "#16343f")}
    <g>${[[88, 306], [112, 309], [140, 304], [1062, 307], [1090, 303], [1118, 309], [1040, 311]].map(([x, y]) => `<path d="M${x - 11} ${y}v14h22v-14L${x} ${y - 11}Z" fill="#0f2731"/><rect x="${x - 4}" y="${y + 2}" width="7" height="7" fill="#ffd88a"/>`).join("")}</g>
    ${mast(210, 338, 210, 160)}${mast(990, 338, 210, -160)}
    <path d="M280 312H930l16 26H264Z" fill="#1b3a46"/>${crowd}
    <path d="M0 336H1200V356H0Z" fill="#fbfdfd"/><path d="M0 336H1200v4H0Z" fill="${col}"/><path d="M0 352H1200v5H0Z" fill="#f2c14b"/>
    <path d="M0 357H1200V520H0Z" fill="url(#ic)"/>
    <g stroke="#fff" stroke-width="1.600" fill="none" opacity=".75">${scr}</g>
    <path d="M594 357h12l16 163h-44Z" fill="${col}" opacity=".85"/><path d="M322 357h12L248 520h-34ZM866 357h12l108 163h-34Z" fill="#2a66ad" opacity=".8"/>
    <ellipse cx="600" cy="452" rx="190" ry="42" fill="none" stroke="${col}" stroke-width="6" opacity=".7"/></svg>`;
}
