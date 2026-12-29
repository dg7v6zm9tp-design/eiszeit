// QR-Code mit der Kamera lesen, ganz auf dem Gerät. Gelesen werden nur Codes, die das Spiel selbst zeichnet.
"use strict";
// Graustufen in Schwarz und Weiß teilen, gemessen an der Umgebung jedes Punktes
function qrInk(px, W, H) {
  const g = new Uint8Array(W * H), I2 = new Float64Array((W + 1) * (H + 1)), B = new Uint8Array(W * H), R = Math.max(8, Math.round(Math.min(W, H) / 11));
  for (let i = 0; i < g.length; i++) g[i] = (px[i * 4] * 5 + px[i * 4 + 1] * 9 + px[i * 4 + 2] * 2) >> 4;
  for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) { s += g[y * W + x]; I2[(y + 1) * (W + 1) + x + 1] = I2[y * (W + 1) + x + 1] + s; } }
  for (let y = 0; y < H; y++) { const a = Math.max(0, y - R), b = Math.min(H, y + R + 1); for (let x = 0; x < W; x++) { const c = Math.max(0, x - R), d = Math.min(W, x + R + 1), m = (I2[b * (W + 1) + d] - I2[a * (W + 1) + d] - I2[b * (W + 1) + c] + I2[a * (W + 1) + c]) / ((b - a) * (d - c)); B[y * W + x] = g[y * W + x] < m * .92 ? 1 : 0; } }
  return B;
}
// Die drei Suchmuster: Schwarz und Weiß im Verhältnis 1:1:3:1:1, waagerecht und senkrecht
function qrEyes(B, W, H) {
  const L = [], ok = r => { const m = (r[0] + r[1] + r[2] + r[3] + r[4]) / 7; return m >= 1 && Math.abs(r[0] - m) < m * .7 && Math.abs(r[1] - m) < m * .7 && Math.abs(r[2] - 3 * m) < m * 1.500 && Math.abs(r[3] - m) < m * .7 && Math.abs(r[4] - m) < m * .7 ? m : 0; };
  const run = (x, y, dx, dy) => { // von der Mitte in beide Richtungen
    const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? -1 : B[y * W + x], r = [0, 0, 0, 0, 0]; if (at(x, y) !== 1) return null; let a = 0, b = 0, c = x, d = y;
    for (const [k, v] of [[2, 1], [1, 0], [0, 1]]) while (at(c, d) === v) { r[k]++; if (k === 2) a++; c -= dx; d -= dy; if (r[k] > W) return null; } c = x + dx; d = y + dy;
    for (const [k, v] of [[2, 1], [3, 0], [4, 1]]) while (at(c, d) === v) { r[k]++; if (k === 2) b++; c += dx; d += dy; if (r[k] > W) return null; } const m = ok(r); return m ? { m, o: (b - a + 1) / 2 } : null;
  };
  for (let y = 1; y < H; y += 2) {
    const r = [0, 0, 0, 0, 0]; let v = 0; for (let x = 0; x <= W; x++) {
      const b = x < W ? B[y * W + x] : 1 - v; if (b === v) { r[4]++; continue; }
      if (v === 1 && ok(r)) { const cx = Math.round(x - r[4] - r[3] - r[2] / 2), q = run(cx, y, 0, 1); if (q) { const cy = Math.round(y + q.o), h = run(cx, cy, 1, 0); if (h) { const X = cx + h.o, Y = y + q.o, m = (h.m + q.m) / 2, e = L.find(p => Math.hypot(p.x - X, p.y - Y) < 3 * m); if (e) { e.x = (e.x * e.n + X) / (e.n + 1); e.y = (e.y * e.n + Y) / (e.n + 1); e.m = (e.m * e.n + m) / (e.n + 1); e.n++; } else L.push({ x: X, y: Y, m, n: 1 }); } } }
      r.shift(); r.push(1); v = b;
    }
  }
  return L.sort((a, b) => b.n - a.n).slice(0, 8);
}
// Vier Punktepaare ergeben die Umrechnung vom Code ins Bild
function qrWarp(P, Q) {
  const A = []; P.forEach(([x, y], i) => { const [u, v] = Q[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]); });
  for (let i = 0; i < 8; i++) { let p = i; for (let j = i + 1; j < 8; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; if (Math.abs(A[i][i]) < 1e-9) return null; for (let j = 0; j < 8; j++) if (j !== i) { const f = A[j][i] / A[i][i]; for (let k = i; k < 9; k++) A[j][k] -= f * A[i][k]; } }
  const h = A.map((r, i) => r[8] / r[i]); return (x, y) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
}
// Reed-Solomon: bis zur halben Zahl der Prüfwörter wird repariert
const QR_G = (() => { const E = [], L = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = x; L[x] = i; x <<= 1; if (x > 255) x ^= 285; } return { E, L, mul: (a, b) => a && b ? E[(L[a] + L[b]) % 255] : 0, inv: a => E[(255 - L[a]) % 255] }; })();
function qrFix(d, ne) {
  const { E, mul, inv } = QR_G, n = d.length, S0 = []; let bad = 0; for (let i = 0; i < ne; i++) { let s = 0; for (const x of d) s = mul(s, E[i]) ^ x; S0.push(s); bad |= s; } if (!bad) return d;
  let C = [1], B = [1], L = 0, m = 1, b = 1; for (let k = 0; k < ne; k++) { let q = S0[k]; for (let i = 1; i <= L; i++) q ^= mul(C[i] || 0, S0[k - i]); if (!q) { m++; continue; } const T = C.slice(), f = mul(q, inv(b)); for (let i = 0; i < B.length; i++) C[i + m] = (C[i + m] || 0) ^ mul(f, B[i]); if (2 * L <= k) { L = k + 1 - L; B = T; b = q; m = 1; } else m++; }
  for (let i = 0; i < C.length; i++) C[i] = C[i] || 0; if (L > ne / 2) return null; const O = []; for (let i = 0; i < ne; i++) { let s = 0; for (let j = 0; j <= i && j < C.length; j++) s ^= mul(C[j], S0[i - j]); O.push(s); }
  const out = d.slice(); let hit = 0; for (let i = 0; i < n; i++) { const xi = E[(255 - i) % 255]; let s = 0, p = 1; for (const c of C) { s ^= mul(c, p); p = mul(p, xi); } if (s) continue; hit++; let num = 0, den = 0; p = 1; for (const o of O) { num ^= mul(o, p); p = mul(p, xi); } p = 1; for (let j = 1; j < C.length; j += 2) { den ^= mul(C[j], p); p = mul(p, mul(xi, xi)); } if (!den) return null; out[n - 1 - i] ^= mul(E[i % 255], mul(num, inv(den))); }
  if (hit !== L) return null; for (let i = 0; i < ne; i++) { let s = 0; for (const x of out) s = mul(s, E[i]) ^ x; if (s) return null; } return out;
}
// Aus dem Raster wird Text
function qrText(M1) {
  const n = M1.length, v = (n - 17) / 4, ref = qrFree(v); let mk = -1, low = 4;
  for (let k = 0; k < 8; k++) { const q = qrBch(8 | k, 1335, 10) ^ 21522; let a = 0, b = 0; for (let i = 0; i < 15; i++) { const w = q >> i & 1; a += M1[i < 6 ? i : i < 8 ? i + 1 : n - 15 + i][8] !== w; b += M1[8][i < 8 ? n - 1 - i : i === 8 ? 7 : 14 - i] !== w; } const e = Math.min(a, b); if (e < low) { low = e; mk = k; } }
  if (mk < 0) return null; const f = QR_MK[mk], W = [], nb = QR_BL[v], sh = Math.floor(QR_L[v] / nb), lo = QR_L[v] % nb, ne = QR_EC[v]; let c = 0;
  ref.forEach(([y, x], i) => { c = c << 1 | (M1[y][x] ^ (f(y, x) ? 0 : 1)); if (i % 8 === 7) { W.push(c); c = 0; } });
  const bl = Array.from({ length: nb }, () => []); let at = 0; for (let i = 0; i <= sh; i++) bl.forEach((d, b) => { if (i < sh || b >= nb - lo) d.push(W[at++]); }); for (let i = 0; i < ne; i++) bl.forEach(d => d.push(W[at++]));
  const D = []; for (const d of bl) { const r = qrFix(d, ne); if (!r) return null; D.push(...r.slice(0, r.length - ne)); }
  let p = 0; const bits = k => { let x = 0; while (k--) { x = x << 1 | (D[p >> 3] >> (7 - p % 8) & 1); p++; } return x; }; if (bits(4) !== 4) return null; const len = bits(v > 9 ? 16 : 8), o = []; if (len > D.length) return null; for (let i = 0; i < len; i++) o.push(bits(8)); return new TextDecoder().decode(new Uint8Array(o));
}
function qrRead(px, W, H) {
  const B = qrInk(px, W, H), L = qrEyes(B, W, H), T = [];
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
    const t = [L[i], L[j], L[k]], m = t.map(p => p.m), d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y); if (Math.max(...m) > Math.min(...m) * 1.900) continue;
    const s = [[d(t[1], t[2]), 0], [d(t[0], t[2]), 1], [d(t[0], t[1]), 2]].sort((a, b) => b[0] - a[0]), tl = t[s[0][1]], o = t.filter(p => p !== tl), q = Math.abs(s[0][0] / Math.hypot(s[1][0], s[2][0]) - 1) + Math.abs(s[1][0] / s[2][0] - 1); if (q > .7) continue;
    const cr = (o[0].x - tl.x) * (o[1].y - tl.y) - (o[0].y - tl.y) * (o[1].x - tl.x); T.push({ q, tl, tr: cr > 0 ? o[0] : o[1], bl: cr > 0 ? o[1] : o[0] });
  }
  for (const { tl, tr, bl } of T.sort((a, b) => a.q - b.q).slice(0, 4)) {
    const m = (tl.m + tr.m + bl.m) / 3, est = (Math.hypot(tr.x - tl.x, tr.y - tl.y) + Math.hypot(bl.x - tl.x, bl.y - tl.y)) / 2 / m + 7, v0 = Math.round((est - 17) / 4);
    for (const v of [v0, v0 + 1, v0 - 1, v0 + 2, v0 - 2]) {
      if (v < 2 || v > 15) continue; const n = 17 + v * 4, e = n - 3.500, br = [tr.x + bl.x - tl.x, tr.y + bl.y - tl.y], P = [[3.500, 3.500], [e, 3.500], [3.500, e]], Q = [[tl.x, tl.y], [tr.x, tr.y], [bl.x, bl.y]], h0 = qrWarp([...P, [e, e]], [...Q, br]); if (!h0) continue;
      // Das kleine Ausrichtungsmuster unten rechts gleicht schräge Aufnahmen aus
      const c = n - 6.500, at = (x, y) => { x = Math.floor(x); y = Math.floor(y); return x < 0 || y < 0 || x >= W || y >= H ? 0 : B[y * W + x]; }, cand = [], [ax, ay] = h0(c, c), ux = [(tr.x - tl.x) / (n - 7), (tr.y - tl.y) / (n - 7)], uy = [(bl.x - tl.x) / (n - 7), (bl.y - tl.y) / (n - 7)], rad = Math.max(3, Math.round(m * 5)), st = Math.max(1, Math.floor(m / 3));
      for (let dy = -rad; dy <= rad; dy += st) for (let dx = -rad; dx <= rad; dx += st) { const X = ax + dx, Y = ay + dy; if (!at(X, Y)) continue; let s = 0; for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) s += at(X + ux[0] * j + uy[0] * i, Y + ux[1] * j + uy[1] * i) === (Math.max(Math.abs(i), Math.abs(j)) === 1 ? 0 : 1) ? 1 : 0; if (s > 21) cand.push([s, X, Y, Math.hypot(dx, dy)]); }
      const top = cand.length ? Math.max(...cand.map(x => x[0])) : 0, near = cand.filter(x => x[0] === top).sort((a, b) => a[3] - b[3])[0], cl = near ? cand.filter(x => x[0] >= top - 1 && Math.hypot(x[1] - near[1], x[2] - near[2]) < m * 1.200) : [], mid = near && [cl.reduce((a, x) => a + x[1], 0) / cl.length, cl.reduce((a, x) => a + x[2], 0) / cl.length];
      for (const h of [mid && qrWarp([...P, [c, c]], [...Q, mid]), h0]) {
        if (!h) continue; const M1 = []; for (let y = 0; y < n; y++) { const r = []; for (let x = 0; x < n; x++) { let s = 0; for (const [i, j] of [[0, 0], [-.2, 0], [.2, 0], [0, -.2], [0, .2]]) { const [X, Y] = h(x + .5 + i, y + .5 + j); s += at(X, Y); } r.push(s > 2 ? 1 : 0); } M1.push(r); }
        const t = qrText(M1); if (t) return t;
      }
    }
  }
  return null;
}

/* ---------- Kamera ---------- */
let Cam = null;
const camOK = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
async function camStart(video, hit) {
  camStop(); const C = Cam = { on: 1, s: null, t: 0 }; try { C.s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 960 } } }); } catch (e) { if (Cam === C) Cam = null; return false; }
  if (Cam !== C) { C.s.getTracks().forEach(t => t.stop()); return true; } video.srcObject = C.s; video.play().catch(() => {});
  const cv = document.createElement("canvas"), c = cv.getContext("2d", { willReadFrequently: true }); let n = 0;
  const look = () => {
    if (Cam !== C) return; if (!video.isConnected) return camStop(); const w = video.videoWidth, h = video.videoHeight;
    if (w && h) { const q = Math.min(w, h) * [1, .72][n++ % 2], z = Math.min(1, 720 / q); cv.width = cv.height = Math.round(q * z); c.drawImage(video, (w - q) / 2, (h - q) / 2, q, q, 0, 0, cv.width, cv.height); let t = null; try { t = qrRead(c.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height); } catch (e) { /* unscharfes Bild */ } if (t && hit(t)) return camStop(); }
    C.t = setTimeout(look, 110);
  }; look(); return true;
}
function camStop() { const C = Cam; if (!C) return; Cam = null; clearTimeout(C.t); if (C.s) C.s.getTracks().forEach(t => t.stop()); }
