// Kleine Helfer: Zufall mit Startwert, Mathe, Text
"use strict";
let LANG = "de"; // Sprache der Oberfläche, siehe en.js
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const hash = (a, b = 0) => {
  let h = (a * 374761393 + b * 668265263 + 1274126177) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return (h ^ (h >>> 15)) >>> 0;
};
function RNG(seed) {
  let s = seed >>> 0 || 1;
  const r = () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.pick = a => a[Math.floor(r() * a.length)];
  r.chance = p => r() < p;
  r.weighted = (items, w) => {
    let sum = 0; for (const i of items) sum += w(i);
    let x = r() * sum;
    for (const i of items) { x -= w(i); if (x <= 0) return i; }
    return items[items.length - 1];
  };
  r.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nf = n => Math.round(n).toLocaleString(LANG === "en" ? "en-GB" : "de-DE");
// Farbe aufhellen (t>0) oder abdunkeln (t<0)
function shade(hex, t) {
  const n = parseInt(hex.slice(1), 16), to = t > 0 ? 255 : 0, k = Math.abs(t);
  const c = i => Math.round(lerp((n >> i) & 255, to, k));
  return "#" + [16, 8, 0].map(i => c(i).toString(16).padStart(2, "0")).join("");
}
const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const lum = hex => { const [r, g, b] = rgb(hex).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const inkOn = hex => lum(hex) > .36 ? "#12262e" : "#ffffff";
const colDist = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
