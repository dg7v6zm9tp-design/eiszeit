// Live-Duell: direkte Verbindung zwischen zwei Geräten, ohne Server und ohne Konto.
// Einladung und Antwort sind kurze Codes, die von Hand, per Link oder als QR-Bild hinübergehen.
"use strict";
// Bewusst leer: Es wird kein fremder Dienst gefragt, darum müssen beide Geräte im selben WLAN sein.
const ICE_HELP = [];
const NET_V = 1, APP_URL = "https://dg7v6zm9tp-design.github.io/eiszeit/";
const netOK = () => typeof RTCPeerConnection === "function" && !!document.querySelector('link[rel="manifest"]');
let Net = null;

/* ---------- Kurze Codes: aus der langen Verbindungsbeschreibung bleibt nur das Nötige ---------- */
function sdpPack(sdp, role, ref) {
  const get = k => (new RegExp("^a=" + k + ":(.+)$", "m").exec(sdp) || [])[1], u = (get("ice-ufrag") || "").trim(), p = (get("ice-pwd") || "").trim(), f = ((get("fingerprint") || "").trim().split(" ")[1] || "").split(":").map(x => parseInt(x, 16));
  if (!u || !p || f.length !== 32 || u.length > 60 || p.length > 90) return null;
  const str = s => [s.length, ...[...s].map(c => c.charCodeAt(0))], C = [];
  for (const m of sdp.matchAll(/^a=candidate:\S+ 1 udp \d+ (\S+) (\d+) typ (\w+)/gim)) {
    const port = +m[2], a = m[1]; if (C.length > 5 || !port) continue; let b = null;
    if (/^[0-9a-f-]{36}\.local$/i.test(a)) b = [1, ...a.slice(0, 36).replace(/-/g, "").match(/../g).map(x => parseInt(x, 16))];
    else if (/^\d+\.\d+\.\d+\.\d+$/.test(a)) b = [2, ...a.split(".").map(Number)];
    else if (a.includes(":") && /^[0-9a-f:]+$/i.test(a)) { const [x, y] = a.split("::"), l = x ? x.split(":") : [], r = y ? y.split(":") : [], w = a.includes("::") ? [...l, ...Array(Math.max(0, 8 - l.length - r.length)).fill("0"), ...r] : l; if (w.length === 8) b = [3, ...w.flatMap(h => { const n = parseInt(h, 16) || 0; return [n >> 8, n & 255]; })]; }
    if (b) C.push([...b, port >> 8, port & 255]);
  }
  if (!C.length) return null;
  const o = [NET_V, role, ref >> 8, ref & 255, ...str(u), ...str(p), ...f, C.length, ...C.flat()]; let c = 11; for (const x of o) c = (c * 31 + x) & 65535; o.push(c >> 8, c & 255);
  return (role ? "DUA-" : "DUE-") + toCode(o);
}
// Liest Einladung (DUE) oder Antwort (DUA), auch mitten aus einem Link oder einer Nachricht
function sdpRead(txt) { const s = String(txt || "").slice(0, 4000); return sdpOne(s) || sdpOne(s.replace(/\s+/g, "")); } // manche Messenger brechen den Code um
function sdpOne(txt) {
  const m = /(DU[EA])-([\w-]{40,900})/.exec(txt); if (!m) return null; const o = fromCode(m[2]); if (!o || o.length < 60) return null;
  const chk = o.pop() + o.pop() * 256; let c = 11; for (const x of o) c = (c * 31 + x) & 65535; if (c !== chk) return null; if (o[0] !== NET_V) return { old: 1 };
  let i = 4; const str = () => { const n = o[i++], s = String.fromCharCode(...o.slice(i, i + n)); i += n; return s; }, h2 = x => (x || 0).toString(16).padStart(2, "0"), u = str(), p = str(), f = o.slice(i, i + 32); i += 32;
  if (!/^[\w+/-]{4,60}$/.test(u) || !/^[\w+/-]{20,90}$/.test(p) || f.length !== 32) return null;
  const C = [], n = o[i++]; for (let k = 0; k < n && k < 6; k++) {
    const t = o[i++], L = { 1: 16, 2: 4, 3: 16 }[t]; if (!L || i + L + 2 > o.length) return null; const b = o.slice(i, i + L); i += L; const port = o[i++] * 256 + o[i++], x = b.map(h2).join("");
    C.push([t === 1 ? `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}.local` : t === 2 ? b.join(".") : x.match(/.{4}/g).join(":"), port]);
  }
  return { role: o[1] ? 1 : 0, ref: o[2] * 256 + o[3], id: refOf(u), u, p, f: f.map(h2).join(":").toUpperCase(), C };
}
const refOf = u => { let c = 5; for (const x of u) c = (c * 33 + x.charCodeAt(0)) & 65535; return c; };
// Der Gastgeber beginnt mit der Verschlüsselung. Finge der Gast an, gäbe er nach gut drei Minuten ohne Antwort auf.
const sdpCand = d => d.C.map(([a, p], i) => `candidate:${i + 1} 1 udp ${2122260223 - i * 512} ${a} ${p} typ host generation 0`);
function sdpMake(d, cand) {
  return ["v=0", "o=- 4711 2 IN IP4 127.0.0.1", "s=-", "t=0 0", "a=group:BUNDLE 0", "a=msid-semantic: WMS", "m=application 9 UDP/DTLS/SCTP webrtc-datachannel", "c=IN IP4 0.0.0.0", "a=ice-ufrag:" + d.u, "a=ice-pwd:" + d.p, "a=fingerprint:sha-256 " + d.f, "a=setup:" + (d.role ? "passive" : "active"), "a=mid:0", "a=sctp-port:5000", "a=max-message-size:262144",
    ...(cand ? sdpCand(d).map(x => "a=" + x) : [])].join("\r\n") + "\r\n";
}
const duelLink = code => location.protocol.startsWith("http") ? location.origin + location.pathname + "#" + code : APP_URL + "#" + code;

/* ---------- Verbindung ---------- */
function netOpen(role) {
  netClose(); const pc = new RTCPeerConnection({ iceServers: ICE_HELP }), ch = pc.createDataChannel("eis", { negotiated: true, id: 0 }), N = { pc, ch, role, st: "neu", code: "", peer: null, on: null, seen: 0, hb: 0, t0: 0 };
  ch.onopen = () => { if (Net !== N) return; N.st = "da"; N.seen = performance.now(); N.hb = setInterval(() => netBeat(N), 1000); netSay({ k: "hallo", v: NET_V, me: netMe() }); };
  ch.onmessage = e => { if (Net !== N) return; N.seen = performance.now(); let o = null; try { o = typeof e.data === "string" && e.data.length < 60000 ? JSON.parse(e.data) : null; } catch (x) { /* unlesbar */ } if (o && typeof o === "object" && typeof o.k === "string" && o.k !== "hb") netMsg(o); };
  ch.onclose = () => netLost(N, "zu"); pc.onconnectionstatechange = () => { if (pc.connectionState === "failed" && N.st === "da") netLost(N, "weg"); };
  return Net = N;
}
// Nach zwei bis drei Sekunden sind alle Adressen da, die ein Gerät im WLAN hat
const netAddr = pc => new Promise(r => { let t = 0; const fin = () => { clearTimeout(t); r(); }; if (pc.iceGatheringState === "complete") return r(); t = setTimeout(r, 3500); pc.addEventListener("icegatheringstatechange", () => pc.iceGatheringState === "complete" && fin()); pc.addEventListener("icecandidate", e => { if (e.candidate && e.candidate.candidate) { clearTimeout(t); t = setTimeout(r, 700); } else if (!e.candidate) fin(); }); });
async function netHost() {
  const N = netOpen(0); await N.pc.setLocalDescription(await N.pc.createOffer()); await netAddr(N.pc); if (Net !== N) return null;
  const c = sdpPack(N.pc.localDescription.sdp, 0, 0); if (!c) throw new Error("keine Adresse"); N.id = sdpRead(c).id; N.st = "lädt"; return N.code = c;
}
// Der Gast klopft immer wieder an, bis der Gastgeber die Antwort hat. Firefox gibt auf, sobald kein Versuch mehr offen ist,
// darum bekommt es alle fünf Sekunden einen neuen Anschluss genannt, auch wenn dort niemand wartet.
async function netJoin(txt) {
  const d = sdpRead(txt); if (!d || d.old || d.role !== 0) return null; const N = netOpen(1); N.id = d.id;
  await N.pc.setRemoteDescription({ type: "offer", sdp: sdpMake(d, false) }); await N.pc.setLocalDescription(await N.pc.createAnswer()); await netAddr(N.pc); if (Net !== N) return null;
  const c = sdpPack(N.pc.localDescription.sdp, 1, d.id); if (!c) throw new Error("keine Adresse"); N.st = "wartet"; const ff = /firefox/i.test(navigator.userAgent), add = x => N.pc.addIceCandidate({ candidate: x, sdpMid: "0", sdpMLineIndex: 0 }).catch(() => {}); let k = 0;
  const knock = () => { if (N.st !== "wartet") return; if (!ff || !k) sdpCand(d).forEach(add); if (ff && k) sdpCand({ C: [[d.C[0][0], 40000 + k % 20000]] }).forEach(x => add(x.replace("candidate:1", "candidate:" + (20 + k)))); k++; }; N.re = setInterval(knock, ff ? 5000 : 10000); knock();
  return N.code = c;
}
// Antwort des Gastes übernehmen, ab hier suchen sich beide Geräte
async function netAnswer(txt) {
  const N = Net, d = sdpRead(txt); if (!N || N.role || !d || d.old || d.role !== 1) return "falsch"; if (d.ref !== N.id) return "alt"; if (N.st !== "lädt") return "ok";
  N.st = "sucht"; try { await N.pc.setRemoteDescription({ type: "answer", sdp: sdpMake(d, true) }); } catch (e) { N.st = "lädt"; return "falsch"; }
  N.t0 = setTimeout(() => { if (Net === N && N.st === "sucht") netLost(N, "nie"); }, 25000); return "ok";
}
function netSay(o) { const N = Net; if (!N || N.ch.readyState !== "open") return false; try { N.ch.send(JSON.stringify(o)); return true; } catch (e) { return false; } }
function netBeat(N) { if (Net !== N) return clearInterval(N.hb); netSay({ k: "hb" }); const q = performance.now() - N.seen, s = q > 4500; if (N.slow !== s) { N.slow = s; duelSlow(s); } if (q > 30000) netLost(N, "weg"); }
function netLost(N, why) { if (Net !== N || N.st === "ende") return; N.st = "ende"; clearInterval(N.hb); clearInterval(N.re); clearTimeout(N.t0); try { N.pc.close(); } catch (e) { /* schon zu */ } Net = null; duelLost(N, why); }
function netClose() { const N = Net; if (!N) return; netSay({ k: "tschüss" }); Net = null; N.st = "ende"; clearInterval(N.hb); clearInterval(N.re); clearTimeout(N.t0); setTimeout(() => { try { N.pc.close(); } catch (e) { /* schon zu */ } }, 250); }

/* ---------- QR-Bild, selbst gezeichnet (Byte-Modus, Fehlerkorrektur L) ---------- */
const QR_L = [0, 19, 34, 55, 80, 108, 136, 156, 194, 232, 274, 324, 370, 428, 461, 523], QR_EC = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22], QR_BL = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6];
const QR_AL = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70]];
const QR_MK = [(y, x) => (y + x) % 2, y => y % 2, (y, x) => x % 3, (y, x) => (y + x) % 3, (y, x) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2, (y, x) => y * x % 2 + y * x % 3, (y, x) => (y * x % 2 + y * x % 3) % 2, (y, x) => ((y + x) % 2 + y * x % 3) % 2];
const qrBch = (x, g, k) => { let r = x << k; for (let i = 31 - Math.clz32(r); i >= k; i--) if (r >> i & 1) r ^= g << (i - k); return x << k | r; };
// Feld mit Suchmustern, Takt und Ausrichtung, alles Übrige bleibt null
function qrBase(v) {
  const n = 17 + v * 4, M0 = Array.from({ length: n }, () => Array(n).fill(null)), set = (y, x, b) => { if (y >= 0 && x >= 0 && y < n && x < n) M0[y][x] = b; };
  for (const [y, x] of [[0, 0], [0, n - 7], [n - 7, 0]]) for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) { const q = Math.max(Math.abs(i - 3), Math.abs(j - 3)); set(y + i, x + j, q === 3 || q < 2 ? 1 : 0); }
  for (let i = 8; i < n - 8; i++) M0[6][i] = M0[i][6] = i % 2 ? 0 : 1;
  for (const y of QR_AL[v]) for (const x of QR_AL[v]) { if (y === 6 && (x === 6 || x === n - 7) || x === 6 && y === n - 7) continue; for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) M0[y + i][x + j] = Math.max(Math.abs(i), Math.abs(j)) === 1 ? 0 : 1; }
  const F = [...Array(9).keys()]; F.forEach(i => { for (const [y, x] of [[8, i], [i, 8]]) if (M0[y][x] == null) M0[y][x] = 0; }); for (let i = 0; i < 8; i++) { M0[8][n - 1 - i] = 0; M0[n - 1 - i][8] = 0; } M0[n - 8][8] = 1;
  if (v > 6) { const q = qrBch(v, 7973, 12); for (let i = 0; i < 18; i++) { const b = q >> i & 1, y = Math.floor(i / 3), x = n - 11 + i % 3; M0[y][x] = b; M0[x][y] = b; } }
  return M0;
}
// Reihenfolge der freien Felder: in Doppelspalten von rechts nach links, auf und ab
function qrFree(v, M0 = qrBase(v)) {
  const n = M0.length, free = []; for (let x = n - 1, up = 1; x > 0; x -= 2, up ^= 1) { if (x === 6) x--; for (let k = 0; k < n; k++) for (const c of [x, x - 1]) { const y = up ? n - 1 - k : k; if (M0[y][c] == null) free.push([y, c]); } } return free;
}
function qrBits(txt) {
  const D = [...new TextEncoder().encode(txt)]; let v = 1; while (v < 16 && D.length + (v > 9 ? 3 : 2) > QR_L[v]) v++; if (v > 15) return null;
  const B = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) B.push((x >> i) & 1); }; put(4, 4); put(D.length, v > 9 ? 16 : 8); D.forEach(x => put(x, 8)); put(0, Math.min(4, QR_L[v] * 8 - B.length)); while (B.length % 8) B.push(0);
  const W = []; for (let i = 0; i < B.length; i += 8) W.push(parseInt(B.slice(i, i + 8).join(""), 2)); for (let q = 0; W.length < QR_L[v]; q++) W.push(q % 2 ? 17 : 236);
  // Reed-Solomon über GF(256)
  const E = [], L = []; for (let i = 0, x = 1; i < 255; i++) { E[i] = x; L[x] = i; x <<= 1; if (x > 255) x ^= 285; } const mul = (a, b) => a && b ? E[(L[a] + L[b]) % 255] : 0, ne = QR_EC[v]; let G = [1]; for (let i = 0; i < ne; i++) { const q = Array(G.length + 1).fill(0); G.forEach((g, j) => { q[j] ^= g; q[j + 1] ^= mul(g, E[i]); }); G = q; }
  const nb = QR_BL[v], sh = Math.floor(QR_L[v] / nb), lo = QR_L[v] % nb, bl = [], ec = []; let at = 0;
  for (let b = 0; b < nb; b++) { const d = W.slice(at, at += sh + (b >= nb - lo ? 1 : 0)), r = [...d, ...Array(ne).fill(0)]; for (let i = 0; i < d.length; i++) { const f = r[i]; if (f) G.forEach((g, j) => { r[i + j] ^= mul(g, f); }); } bl.push(d); ec.push(r.slice(d.length)); }
  const O = []; for (let i = 0; i <= sh; i++) bl.forEach(d => { if (i < d.length) O.push(d[i]); }); for (let i = 0; i < ne; i++) ec.forEach(d => O.push(d[i]));
  const M0 = qrBase(v), n = M0.length, free = qrFree(v, M0); let best = null, low = Infinity;
  QR_MK.forEach((f, k) => {
    const M1 = M0.map(r => r.slice()); free.forEach(([y, x], i) => { M1[y][x] = ((O[i >> 3] || 0) >> (7 - i % 8) & 1) ^ (f(y, x) ? 0 : 1); });
    const q = qrBch(8 | k, 1335, 10) ^ 21522; for (let i = 0; i < 15; i++) { const b = q >> i & 1; M1[i < 6 ? i : i < 8 ? i + 1 : n - 15 + i][8] = b; M1[8][i < 8 ? n - 1 - i : i === 8 ? 7 : 14 - i] = b; }
    let s = 0, dark = 0; const line = g => { let run = 0, last = -1, h = 0; for (let i = 0; i < n; i++) { const b = g(i); if (b === last) { if (++run === 5) s += 3; else if (run > 5) s++; } else { run = 1; last = b; } h = (h << 1 | b) & 2047; if (i > 9 && (h === 1488 || h === 93)) s += 40; } };
    for (let i = 0; i < n; i++) { line(j => M1[i][j]); line(j => M1[j][i]); for (let j = 0; j < n; j++) { dark += M1[i][j]; if (i && j && M1[i][j] === M1[i - 1][j] && M1[i][j] === M1[i][j - 1] && M1[i][j] === M1[i - 1][j - 1]) s += 3; } } s += Math.floor(Math.abs(dark * 20 / (n * n) - 10)) * 10; if (s < low) { low = s; best = M1; }
  });
  return best;
}
function qrSVG(txt, label) {
  const Q = qrBits(txt); if (!Q) return ""; const n = Q.length; let d = ""; Q.forEach((r, y) => { for (let x = 0; x < n; x++) if (r[x]) { let w = 1; while (r[x + w]) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}Z`; x += w; } });
  return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="${label}"><path d="M0 0H${n + 8}V${n + 8}H0Z" fill="#fff"/><path d="${d}" fill="#12262e"/></svg>`;
}
