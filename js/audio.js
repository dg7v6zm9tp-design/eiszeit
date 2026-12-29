// Klang: Alles wird live erzeugt, es gibt keine Klangdateien und damit auch keine fremden Rechte
"use strict";
// Fünf eigene Tormelodien. Noten als [Tonhöhe, Schläge], 0 ist eine Pause.
const SONGS = {
  polka: { n: "Kufenpolka", d: "Quetschkommode und Hopser", bpm: 138, bar: 2, lead: "reed", mel: [[64, .5], [67, .5], [72, .5], [67, .5], [69, .5], [67, .5], [64, 1], [65, .5], [69, .5], [74, .5], [69, .5], [71, .5], [69, .5], [67, 1], [64, .5], [67, .5], [72, .5], [67, .5], [76, .5], [74, .5], [72, .5], [69, .5], [67, .5], [71, .5], [74, .5], [71, .5], [72, 1], [72, 1]], ch: [[48, 0], [48, 0], [50, 1], [43, 0], [48, 0], [53, 0], [43, 0], [48, 0]], beat: "polka" },
  fanfare: { n: "Nordlicht-Fanfare", d: "Blech, Pauken, Gänsehaut", bpm: 118, bar: 4, lead: "brass", mel: [[62, 1.5], [69, .5], [74, 1], [73, .5], [71, .5], [69, 1.5], [66, .5], [67, 1], [64, 1], [62, 1.5], [69, .5], [74, 1], [76, .5], [78, .5], [79, .5], [78, .5], [76, 1], [74, 2]], ch: [[50, 0], [45, 0], [50, 0], [43, 0]], beat: "pauke" },
  stampf: { n: "Bandenstampfer", d: "Stampfen, klatschen, brüllen", bpm: 106, bar: 4, lead: "riff", mel: [[40, .5], [40, .5], [43, .5], [40, .5], [45, .75], [43, .25], [40, 1], [40, .5], [40, .5], [47, .5], [45, .5], [43, .5], [38, .5], [40, 1], [40, .5], [40, .5], [43, .5], [40, .5], [45, .75], [43, .25], [47, 1], [52, .5], [50, .5], [47, .5], [45, .5], [43, .5], [38, .5], [40, 1]], ch: [], beat: "stampf" },
  disco: { n: "Eisdisco", d: "Glitzer auf dem Glatteis", bpm: 126, bar: 4, lead: "synth", mel: [[69, .5], [0, .25], [72, .25], [76, .5], [72, .5], [74, .75], [72, .25], [69, 1], [65, .5], [0, .25], [69, .25], [72, .5], [69, .5], [71, .75], [69, .25], [65, 1], [67, .5], [0, .25], [72, .25], [76, .5], [79, .5], [77, .75], [76, .25], [72, 1], [74, .5], [71, .5], [67, .5], [71, .5], [74, .5], [76, .5], [79, 1]], ch: [[45, 1], [41, 0], [48, 0], [43, 0]], beat: "disco" },
  shanty: { n: "Fjord-Shanty", d: "Die ganze Kurve schunkelt", bpm: 300, bar: 6, lead: "choir", mel: [[62, 2], [65, 1], [69, 2], [69, 1], [67, 2], [65, 1], [64, 3], [60, 2], [64, 1], [67, 2], [67, 1], [65, 2], [64, 1], [62, 3], [69, 2], [69, 1], [72, 2], [69, 1], [67, 2], [64, 1], [60, 2], [64, 1], [65, 2], [64, 1], [62, 2], [60, 1], [62, 6]], ch: [[50, 1], [48, 0], [48, 0], [50, 1], [53, 0], [48, 0], [50, 1], [50, 1]], beat: "wiege" },
};
// Klangfarben der Selbstlaute: drei Formanten
const VOW = { a: [760, 1180, 2600], e: [480, 1900, 2560], i: [300, 2250, 2950], o: [520, 860, 2450], u: [330, 760, 2300], ä: [620, 1720, 2480], ö: [420, 1480, 2300], ü: [290, 1750, 2300] };
// Silben eines Klubnamens, damit die Kurve ihn rufen kann
function syllables(name) { const L = []; for (const m of name.toLowerCase().matchAll(/([^aeiouäöü]*)([aeiouäöü]+)/g)) { let v = m[2]; v = v === "ie" ? "i" : v === "ei" || v === "ai" ? "ai" : v === "au" ? "au" : v === "eu" ? "oi" : v; L.push({ s: /[sßzxcfh]/.test(m[1]) ? 1 : 0, v }); } return (L.length ? L : [{ s: 0, v: "o" }, { s: 0, v: "e" }]).slice(0, 5); }
const Snd = (() => {
  let ac, out, bus = {}, crowd, noiseBuf, rev, song = null, live = true;
  // Ausgleich, damit Effekte neben der Halle gut zu hören sind
  const BOOST = { fx: 2.300, hall: 1, mus: 2 }, vol = k => (S ? S.set.snd ? (S.set[k] == null ? 70 : S.set[k]) / 100 : 0 : { fx: .8, hall: .7, mus: 0 }[k]) * BOOST[k];
  const on = () => !S || S.set.snd, hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function build(ctx) {
    ac = ctx; const g = v => { const x = ac.createGain(); x.gain.value = v; return x; }, lim = ac.createDynamicsCompressor(); lim.threshold.value = -16; lim.ratio.value = 6; lim.attack.value = .004; lim.release.value = .2; out = g(.6); out.connect(lim).connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // Hall aus Rauschen, das ausklingt: klingt nach großer Halle
    const L = Math.floor(ac.sampleRate * 1.500), ir = ac.createBuffer(2, L, ac.sampleRate); for (const c of [0, 1]) { const q = ir.getChannelData(c); for (let i = 0; i < L; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3.200) * .5; }
    rev = ac.createConvolver(); rev.buffer = ir; const wet = g(.35); rev.connect(wet).connect(out);
    bus = {}; for (const k of ["fx", "hall", "mus"]) { bus[k] = g(vol(k)); bus[k].connect(out); } bus.hall.connect(rev); bus.mus.connect(rev);
  }
  function init() {
    if (ac) { if (ac.state === "suspended" && live) ac.resume().catch(() => {}); return ac; }
    try { build(new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { ac = null; }
    return ac;
  }
  function levels() { if (ac) for (const k in bus) bus[k].gain.setTargetAtTime(vol(k), ac.currentTime, .08); }
  let to = null; // Ziel der gerade erzeugten Töne
  const dst = () => to || bus.fx;
  function tone(f, t, len, vol, type = "sine", slide) { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (slide) o.frequency.exponentialRampToValueAtTime(slide, n + len); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(vol, n + .008); g.gain.exponentialRampToValueAtTime(.0008, n + len); o.connect(g).connect(dst()); o.start(n); o.stop(n + len + .03); }
  function hiss(t, len, vol, f, q = 1, type = "bandpass", f2) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), n = ac.currentTime + t; s.buffer = noiseBuf; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, n); if (f2) b.frequency.exponentialRampToValueAtTime(f2, n + len); b.Q.value = q; g.gain.setValueAtTime(vol, n); g.gain.exponentialRampToValueAtTime(.0008, n + len); s.connect(b).connect(g).connect(dst()); s.start(n, Math.random()); s.stop(n + len + .03); }
  // Gehaltener Ton mit weichem Anfang und Ende
  function note(f, t, len, vol, { type = "sawtooth", a = .02, r = .08, cut = 0, det = 0, q = .7, slide = 0 } = {}) {
    const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.setValueAtTime(f, n); if (slide) o.frequency.linearRampToValueAtTime(slide, n + len); o.detune.value = det; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(vol, n + Math.min(a, len * .5)); g.gain.setValueAtTime(vol, n + Math.max(a, len - r)); g.gain.linearRampToValueAtTime(0, n + len);
    if (cut) { const b = ac.createBiquadFilter(); b.type = "lowpass"; b.frequency.value = cut; b.Q.value = q; o.connect(b).connect(g); } else o.connect(g); g.connect(dst()); o.start(n); o.stop(n + len + .02);
  }
  const drum = (t, v = 1) => { tone(98, t, .34, .62 * v, "sine", 44); hiss(t, .06, .2 * v, 260, .7); }, clap = (t, v = 1) => { for (let i = 0; i < 9; i++) hiss(t + Math.random() * .035, .05 + Math.random() * .04, (.05 + Math.random() * .07) * v, 1100 + Math.random() * 1300, 1.200); };
  // Viele Stimmen auf einem Ton, durch die Formanten eines Selbstlauts gefiltert
  function choir(f, t, len, v, vol = 1, o = {}) {
    const n = ac.currentTime + t, seq = [...v].filter(x => VOW[x]), A = VOW[seq[0] || "o"], B = VOW[seq[1] || seq[0] || "o"], mix = ac.createGain(), env = ac.createGain(), N = o.n || 8; mix.gain.value = 1 / N;
    env.gain.setValueAtTime(0, n); env.gain.linearRampToValueAtTime(vol, n + (o.a || .05)); env.gain.setValueAtTime(vol, n + Math.max(o.a || .05, len - (o.r || .12))); env.gain.linearRampToValueAtTime(0, n + len);
    [[1, 7], [.62, 9], [.3, 10]].forEach(([g, q], i) => { const b = ac.createBiquadFilter(), k = ac.createGain(); b.type = "bandpass"; b.frequency.setValueAtTime(A[i], n); b.frequency.linearRampToValueAtTime(B[i], n + len * .7); b.Q.value = q; k.gain.value = g * 3.400; mix.connect(b).connect(k).connect(env); });
    const low = ac.createBiquadFilter(), lg = ac.createGain(); low.type = "lowpass"; low.frequency.value = 420; lg.gain.value = .5; mix.connect(low).connect(lg).connect(env); env.connect(dst());
    for (let i = 0; i < N; i++) { const q = ac.createOscillator(), d = (Math.random() - .5) * (o.wide || 44), s = n + Math.random() * .04, p = f * (i % 3 === 2 ? .5 : 1) * Math.pow(2, d / 1200); q.type = "sawtooth"; q.frequency.setValueAtTime(p * (o.scoop || .97), s); q.frequency.linearRampToValueAtTime(p, s + .07); if (o.to) q.frequency.linearRampToValueAtTime(p * o.to, n + len); q.connect(mix); q.start(s); q.stop(n + len + .03); }
    hiss(t, len, .02 * vol, A[1], 2);
  }
  const F = {
    tap: () => tone(520, 0, .06, .1, "triangle"),
    pass: () => { hiss(0, .05, .12, 2400, 2); tone(300, 0, .04, .06, "square"); },
    shot: () => { hiss(0, .09, .4, 1500, 1); tone(170, 0, .09, .3, "triangle", 80); },
    save: () => { tone(120, 0, .12, .4, "sine", 60); hiss(0, .1, .2, 700); },
    post: () => { tone(1240, 0, .7, .16); tone(1870, 0, .5, .09); },
    hit: () => { tone(80, 0, .18, .5, "sine", 40); hiss(0, .16, .3, 400); },
    skate: () => hiss(0, .22, .1, 3600, 1.500, "bandpass", 5200),
    whistle: () => { for (let i = 0; i < 5; i++) tone(i % 2 ? 2520 : 2380, i * .05, .07, .09, "square"); },
    horn: () => { [110, 138.600, 165, 220].forEach(f => { tone(f, 0, 1.900, .13, "sawtooth"); tone(f * 1.006, 0, 1.900, .09, "sawtooth"); }); hiss(.1, 2.600, .3, 1000, .5); },
    boo: () => hiss(0, 1.400, .16, 340, .8),
    roar: () => hiss(0, 1.200, .16, 1100, .6),
    crack: () => { hiss(0, .14, .5, 2800, .8); tone(900, .01, .08, .16, "square", 200); tone(2100, .05, .12, .08); },
    shatter: () => { hiss(0, .6, .5, 3800, .6, "highpass"); for (let i = 0; i < 12; i++) tone(1600 + Math.random() * 3000, Math.random() * .4, .24, .06); },
    flip: () => hiss(0, .1, .16, 1800, 1, "bandpass", 3600),
    rare: () => [392, 494, 587, 784].forEach((f, i) => tone(f, i * .08, .8, .11, "triangle")),
    aurora: () => { [262, 330, 392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, 1.700, .1, "triangle")); hiss(0, 2, .05, 6000, 2); },
    level: () => { [523, 659, 784].forEach((f, i) => tone(f, i * .07, .3, .1, "triangle")); },
    chest: () => { tone(150, 0, .16, .3, "square", 90); hiss(0, .2, .25, 900); [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, .18 + i * .08, 1.100, .1, "triangle")); },
    coin: () => { tone(1180, 0, .1, .1, "triangle"); tone(1760, .07, .22, .1, "triangle"); },
    sharp: () => { hiss(0, .7, .2, 4200, 5, "bandpass", 7000); tone(2600, .55, .6, .06); },
    paper: () => { hiss(0, .16, .14, 2600, .7, "bandpass", 4200); hiss(.13, .2, .1, 3400, .8, "bandpass", 1800); },
    badge: () => { [659, 784, 988, 1319].forEach((f, i) => tone(f, i * .09, .9, .1, "triangle")); hiss(.3, .8, .04, 7000, 2); },
    pen: () => { [[0, .16, 5200], [.2, .1, 4400], [.34, .26, 5600], [.66, .12, 4800], [.84, .3, 5000]].forEach(([t, l, f]) => hiss(t, l, .11, f, 3, "bandpass", f * .8)); },
    sweep: () => { [0, .34, .68].forEach(t => hiss(t, .3, .2, 900, .8, "bandpass", 2600)); hiss(0, 1.200, .06, 500, .7); },
    pop: () => { tone(620, 0, .09, .07, "triangle", 880); },
    needle: () => [0, .09, .18, .27].forEach(t => hiss(t, .05, .12, 3000, 4)),
  };
  const organ = (m, t, len, v = .05) => [1, 2, 3, 4, 6].forEach((h, i) => note(hz(m) * h, t, len, v * [1, .8, .45, .4, .18][i], { type: "sine", a: .012, r: .04, det: Math.sin(m + h) * 5 }));
  const LEAD = {
    reed: (f, t, l) => { note(f, t, l * .92, .06, { type: "square", cut: 2600, det: -7 }); note(f, t, l * .92, .06, { type: "sawtooth", cut: 2600, det: 8 }); note(f / 2, t, l * .92, .035, { type: "square", cut: 1400 }); },
    brass: (f, t, l) => { [0, -9, 9].forEach(d => note(f, t, l * .96, .055, { cut: 2200, det: d, a: .035 })); note(f * 1.4983, t, l * .96, .026, { cut: 1700, a: .04 }); note(f / 2, t, l * .96, .05, { cut: 1100, a: .04 }); },
    riff: (f, t, l) => [1, 1.4983, 2].forEach((h, i) => [-8, 8].forEach(d => note(f * h, t, l * .82, [.075, .055, .045][i], { type: "square", cut: 1500, det: d, a: .006, q: 2 }))),
    synth: (f, t, l) => { note(f, t, l * .8, .055, { cut: 3400, det: 9, a: .006 }); note(f, t, l * .8, .055, { cut: 3400, det: -9, a: .006 }); note(f * 2, t, l * .5, .02, { type: "triangle" }); },
    choir: (f, t, l) => { choir(f, t, l * .97, "o", .42, { n: 9 }); note(f, t, l * .92, .03, { type: "square", cut: 1900, det: 6 }); },
  };
  // Eine Tormelodie: Melodie, Begleitung und Schlagzeug
  function playSong(k) {
    const s = SONGS[k] || SONGS.polka, b = 60 / s.bpm; let t = .05, end; s.mel.forEach(([m, l]) => { if (m) LEAD[s.lead](hz(m), t, l * b); t += l * b; }); end = t; const bars = Math.round((end - .05) / b / s.bar);
    for (let i = 0; i < bars; i++) {
      const q = .05 + i * s.bar * b, [r, mi] = s.ch.length ? s.ch[i % s.ch.length] : [0, 0], C = r ? [r + 12, r + (mi ? 15 : 16), r + 19] : [];
      const hit = (at, l, v = .03, type = "triangle") => C.forEach(m => note(hz(m), q + at * b, l * b, v, { type, cut: 1800, a: .008 })), bass = (m, at, l, v = .16) => note(hz(m), q + at * b, l * b, v, { type: "triangle", a: .008 });
      if (s.beat === "polka") { bass(r, 0, .45); bass(r - 5, 1, .45); hit(.5, .3, .045); hit(1.500, .3, .045); drum(q, .5); drum(q + b, .4); hiss(q + b * .5, .06, .12, 5000, 1); hiss(q + b * 1.500, .06, .12, 5000, 1); }
      if (s.beat === "pauke") { bass(r, 0, 3.800, .14); hit(0, 3.800, .026, "sawtooth"); drum(q, 1); drum(q + b * 2.500, .5); drum(q + b * 3, .8); if (i === bars - 1) for (let x = 0; x < 8; x++) drum(q + b * (2 + x * .25), .3 + x * .08); if (!i) hiss(q, 1.600, .16, 6500, .6); }
      if (s.beat === "stampf") { [0, .75, 2, 2.500].forEach(x => { drum(q + x * b, .95); hiss(q + x * b, .1, .16, 180, .8); }); [1, 3, 3.500].forEach(x => clap(q + x * b, 1.500)); if (i % 2) choir(hz(57), q + 3 * b, b * .55, "e", .9, { a: .02, wide: 220, scoop: .9 }); }
      if (s.beat === "disco") { for (let x = 0; x < 4; x++) { drum(q + x * b, .75); hiss(q + (x + .5) * b, .09, .13, 8200, 1, "highpass"); bass(r - 12, x, .4, .13); bass(r, x + .5, .4, .11); } [1, 3].forEach(x => clap(q + x * b, 1.100)); hit(0, 3.700, .017, "sawtooth"); }
      if (s.beat === "wiege") { bass(r, 0, 2.600, .15); bass(r - 5, 3, 2.600, .13); [1, 2, 4, 5].forEach(x => hit(x, .7, .026)); drum(q, .6); drum(q + 3 * b, .45); [2, 5].forEach(x => clap(q + x * b, .55)); }
    }
    return end;
  }
  const RIFF = [[[60, .22], [64, .22], [67, .22], [69, .34], [67, .22], [72, .6]], [[55, .16], [59, .16], [62, .16], [67, .3], [0, .1], [67, .16], [71, .5]], [[72, .3], [71, .15], [69, .15], [67, .3], [64, .3], [65, .15], [67, .5]], [[48, .4], [51, .36], [54, .32], [57, .28], [60, .24], [63, .2], [66, .18], [69, .16], [72, .7]]];
  const FAN = {
    // Die Kurve ruft den Klubnamen, Silbe für Silbe, dann wird geklatscht
    name: (v, n) => { const Y = syllables(n); let t = 0; for (let r = 0; r < 3; r++) { Y.forEach((y, i) => { const l = i === Y.length - 1 ? .62 : .34; if (y.s) hiss(t, .09, .07 * v, 4800, 1); choir(hz(i === Y.length - 1 ? 53 : 57), t + (y.s ? .05 : 0), l - .05, y.v, .8 * v, { n: 10, wide: 90, a: .025 }); drum(t, .35 * v); t += l; }); [0, .24, .48].forEach(q => clap(t + q, 1.200 * v)); t += .86; } return t; },
    wave: v => { let t = 0; [[57, .55, "o"], [60, .28, "o"], [62, .28, "o"], [64, .85, "o"], [62, .28, "o"], [60, .55, "o"], [57, 1.100, "o"], [55, .55, "e"], [57, .28, "e"], [60, .28, "e"], [62, .85, "o"], [60, .28, "o"], [57, .55, "o"], [57, 1.200, "o"]].forEach(([m, l, w]) => { choir(hz(m), t, l * .98, w, .62 * v, { n: 11 }); t += l; }); for (let q = 0; q < t - .3; q += .56) { drum(q, .5 * v); clap(q + .28, .7 * v); } return t; },
    drums: v => { const P = "x..x..x.x.x.x...x..x..x.x.xxx..."; [...P].forEach((c, i) => c === "x" && drum(i * .15, (i % 8 ? .7 : 1) * v)); [14, 30, 31].forEach(i => clap(i * .15, 1.600 * v)); [14, 30].forEach(i => choir(hz(56), i * .15, .3, "e", .9 * v, { a: .02, wide: 260, scoop: .9 })); return P.length * .15; },
    claps: v => { let t = 0; [.42, .42, .21, .21, .42, .42, .21, .21, .21, .21, .42, .38, .34, .3, .26, .23, .2, .18, .16, .15, .14, .13].forEach(l => { clap(t, 1.500 * v); t += l; }); choir(hz(58), t, .8, "e", .8 * v, { wide: 260, to: .9 }); return t + .8; },
    organ: v => { let t = 0; RIFF[Math.floor(Math.random() * RIFF.length)].forEach(([m, l]) => { if (m) { organ(m, t, l * .92, .05 * v); organ(m - 12, t, l * .92, .03 * v); } t += l; }); return t; },
    cheer: v => { hiss(0, 2.800, .24 * v, 1100, .6); hiss(0, 2.200, .12 * v, 2600, .7); for (let i = 0; i < 9; i++) choir(150 + Math.random() * 190, Math.random() * .5, 1.200 + Math.random() * 1.400, "ae"[i % 2], .22 * v, { n: 3, wide: 160, a: .15, r: .6 }); for (let i = 0; i < 26; i++) clap(Math.random() * 2.600, .5 * v); return 2.800; },
    groan: v => { for (let i = 0; i < 7; i++) choir(130 + Math.random() * 90, Math.random() * .18, 1.100 + Math.random() * .5, "ou", .3 * v, { n: 4, wide: 200, to: .72, a: .08, r: .5 }); hiss(0, 1.300, .1 * v, 380, .8); return 1.500; },
    ooh: v => { for (let i = 0; i < 6; i++) choir(170 + Math.random() * 90, Math.random() * .1, .7 + Math.random() * .3, "u", .3 * v, { n: 4, wide: 180, to: 1.180, a: .06, r: .3 }); for (let i = 0; i < 16; i++) clap(.6 + Math.random() * 1.300, .5 * v); return 1.900; },
    boo: v => { for (let i = 0; i < 7; i++) choir(105 + Math.random() * 50, Math.random() * .3, 1.500 + Math.random() * .6, "u", .32 * v, { n: 4, wide: 150, to: .92, a: .15, r: .5 }); for (let i = 0; i < 3; i++) tone(1900 + Math.random() * 500, Math.random() * 1.200, .5, .025 * v, "sine", 2700); return 2; },
  };
  const into = (b, f) => { const old = to; to = b; try { return f(); } finally { to = old; } };
  // Ruhige Musik für die Kabine: wandernde Akkorde, Glöckchen, weicher Bass; jedes Mal ein wenig anders
  const PROG = [[45, 48, 52, 55, 59], [41, 45, 48, 52, 55], [48, 52, 55, 59, 62], [43, 47, 50, 52, 57], [45, 48, 52, 55, 60], [38, 45, 48, 53, 57], [41, 45, 48, 52, 57], [43, 47, 50, 55, 59]], PENT = [69, 72, 74, 76, 79, 81, 84];
  let mus = null;
  function bell(m, t, v) { const f = hz(m); note(f, t, 2.400, .001, { type: "sine" }); tone(f, t, 2.200, .075 * v, "sine"); tone(f * 4.020, t, .5, .02 * v, "sine"); tone(f * 2, t, 1.100, .022 * v, "triangle"); }
  function musBar(i, at, r) {
    const B = 60 / 76, C = PROG[i % 8], t = at - ac.currentTime, sec = Math.floor(i / 8) % 4;
    C.slice(1).forEach((m, k) => [-6, 6].forEach(d => note(hz(m + (k > 2 ? 0 : 12)), t, 4 * B + .9, .013, { cut: 900 + sec * 220, det: d, a: 1.100, r: 1.300 }))); note(hz(C[0] - (C[0] > 43 ? 12 : 0)), t, 3.600 * B, .085, { type: "sine", a: .06, r: .8 }); if (sec > 0) note(hz(C[0]), t + 2.500 * B, 1.200 * B, .035, { type: "sine", a: .04, r: .3 });
    if (!(i % 2)) mus.p = Math.floor(r() * 7); const steps = sec === 0 ? [0, 1.500, 3] : sec === 2 ? [0, .5, 1.500, 2, 3, 3.500] : [0, 1, 1.500, 2.500, 3]; steps.forEach(x => { if (r() < .2) return; mus.p = clamp(mus.p + r.pick([-2, -1, -1, 1, 1, 2]), 0, 6); let m = PENT[mus.p]; if (x === 0) { m = C[2 + Math.floor(r() * 3)] + 24; while (m > 84) m -= 12; } bell(m, t + x * B + r() * .02, x === 0 ? .9 : .5 + r() * .3); });
    if (sec > 0) for (let x = 0; x < 8; x++) hiss(t + x * B * .5 + (x % 2 ? .05 : 0), .07, x % 2 ? .012 : .02, 6200, 1.500); if (sec === 3 || sec === 1) [0, 2.500].forEach(x => tone(70, t + x * B, .3, .12, "sine", 42));
  }
  function musTick() { if (!mus || !ac || ac.state !== "running") return; const bar = 4 * 60 / 76; if (mus.t < ac.currentTime) mus.t = ac.currentTime + .1; while (mus.t < ac.currentTime + 1.500) { into(mus.g, () => musBar(mus.i, mus.t, mus.r)); mus.t += bar; mus.i++; } }
  function musStop(fade = .8) { if (!mus) return; const m = mus; mus = null; clearInterval(m.h); m.g.gain.setTargetAtTime(0, ac.currentTime, fade / 3); setTimeout(() => m.g.disconnect(), fade * 1500 + 200); }
  const quiet = (g, s) => { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setTargetAtTime(0, ac.currentTime, s); setTimeout(() => { try { g.disconnect(); } catch (e) { /* schon getrennt */ } }, s * 6000 + 200); };
  const layer = () => { const g = ac.createGain(); g.connect(bus.hall); return g; };
  return {
    play(n) { if (!on() || !init()) return; try { F[n](); } catch (e) { /* Ton ist nur Beiwerk */ } },
    levels, use: build,
    // Ein Ruf der Fans; gibt die Dauer zurück
    fan(n, v = 1, name) { if (!on() || !vol("hall") || !init()) return 0; try { return into(bus.hall, () => FAN[n](v, name)); } catch (e) { return 0; } },
    song(k) { if (song && ac) { quiet(song, .12); song = null; } if (!k || !on() || !vol("hall") || !init()) return 0; try { song = layer(); return into(song, () => playSong(k)); } catch (e) { return 0; } },
    crowd(v) {
      if (v == null) { if (crowd) { const c = crowd; crowd = null; c.g.gain.setTargetAtTime(0, ac.currentTime, .25); setTimeout(() => { try { c.s.forEach(x => x.stop()); } catch (e) { /* schon beendet */ } }, 1500); } return; }
      if (!on() || !init()) return;
      if (!crowd) { const g = ac.createGain(), L = [[520, .5, 1], [1350, .8, .4], [240, .7, .5]].map(([f, q, k], i) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), w = ac.createGain(), l = ac.createOscillator(), a = ac.createGain(); s.buffer = noiseBuf; s.loop = true; s.playbackRate.value = .8 + i * .13; b.type = "bandpass"; b.frequency.value = f; b.Q.value = q; w.gain.value = k; l.frequency.value = .11 + i * .17; a.gain.value = k * .3; l.connect(a).connect(w.gain); s.connect(b).connect(w).connect(g); s.start(0, i * .6); l.start(); return [s, l]; }).flat(); g.gain.value = 0; g.connect(bus.hall); crowd = { s: L, g }; }
      crowd.g.gain.setTargetAtTime(v, ac.currentTime, .4);
    },
    // Menümusik läuft nur außerhalb der Spiele und erst nach dem ersten Tippen
    music() { const want = !!S && on() && vol("mus") > 0 && !M && live; if (!want) return musStop(); if (mus || !init()) return; const g = ac.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, ac.currentTime + .05, .6); g.connect(bus.mus); mus = { g, t: ac.currentTime + .15, i: 0, p: 3, r: RNG(Math.floor(Math.random() * 1e9)) }; mus.h = setInterval(musTick, 350); musTick(); },
    musicTest(bars) { mus = { g: bus.mus, t: 0, i: 0, p: 3, r: RNG(4) }; for (let i = 0; i < bars; i++) into(mus.g, () => musBar(i, .1 + i * 4 * 60 / 76, mus.r)); mus = null; },
    sleep(q) { live = !q; if (!ac || !ac.suspend) return; if (q) ac.suspend().catch(() => {}); else { ac.resume().catch(() => {}); } },
  };
})();

/* ---------- Die Halle: reagiert auf Heimrecht, Spielstand und Schwung ---------- */
const Hall = (() => {
  let h = null; const now = () => performance.now() / 1000;
  const fan = (n, v) => { const d = Snd.fan(n, v, h && h.home ? S.club.nick : h && h.foe); if (h && d) h.busy = now() + d; return d; };
  return {
    start(o) { h = { ...o, foe: M ? tr(M.opp.club.nick) : "", busy: 0, next: 5 + Math.random() * 4, org: 0 }; Snd.music(); Snd.crowd(.06); },
    // Alle 0,3 Sekunden: Lautstärke der Halle und neue Gesänge
    tick(m) {
      if (!h) return; const t = now(), my = m.m.mom / 100, side = h.home ? 1 : -1, d = (m.m.score[0] - m.m.score[1]) * side, last = m.m.period >= 3 && m.m.limit() - m.m.clock < 240; Snd.crowd(clamp(m.crowd * 1.300 + (h.derby ? .07 : .03) + my * side * .05 + (last ? .04 : 0), .03, .7));
      h.next -= .3; if (h.next > 0 || t < h.busy) return; const v = clamp((h.derby || h.big ? .85 : .62) + my * side * .15, .4, 1);
      const k = d > 0 ? ["name", "wave", "wave", "drums"] : d < 0 ? ["drums", "claps", "drums", "name"] : ["name", "drums", "claps", "wave"]; fan(k[Math.floor(Math.random() * 4)], v); h.next = (h.derby ? 5 : 8) + Math.random() * (h.derby ? 5 : 8) + (h.busy - t > 0 ? h.busy - t : 0);
    },
    say(k, team) {
      if (!h) return; const t = now(), mine = h.home ? 0 : 1;
      if (k === "face") { if (h.song && t - h.song > 4) { Snd.song(null); h.song = 0; } if (t > h.busy && t - h.org > 14 && Math.random() < .5) { h.org = t; fan("organ", .8); } }
      else if (k === "big") fan("ooh", team === mine ? .5 : .85); else if (k === "save") { if (Math.random() < .3 && t > h.busy) Snd.fan("ooh", .35); }
      else if (k === "pen") fan(team === mine ? "boo" : "cheer", team === mine ? .7 : .4); else if (k === "pause") { h.next = 6; Snd.crowd(.05); fan("organ", .7); }
    },
    // Tor: Sirene und Tormusik nur für das Heimteam
    goal(t, short) { const me = t === 0, home = !h || h.home === me; Snd.play(home ? "horn" : "hit"); if (h) { h.next = 9; if (home) { Snd.fan("cheer", h.derby ? 1 : .85); if (!short) { h.busy = now() + 7; h.song = now(); if (me) Snd.song(S.set.song); } } else { fan("groan", .9); Snd.fan("cheer", me ? .38 : .28); } } else Snd.fan(me ? "cheer" : "groan", .8); },
    stop() { h = null; Snd.song(null); setTimeout(() => { if (!M) { Snd.crowd(null); Snd.music(); } }, 500); },
  };
})();
document.addEventListener("visibilitychange", () => { Snd.sleep(document.hidden); });
