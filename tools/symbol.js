// Zeichnet das App-Symbol und legt es in allen Größen in app/ ab. Aufruf: node tools/symbol.js (braucht Playwright)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..', 'app');
const arm = (k = 1) => `<path d="M0 0V-92M-23 -88L0 -66L23 -88M-19 -58L0 -40L19 -58" stroke-width="${15 * k}"/>`;
const flake = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${col}" stroke-linecap="round" stroke-linejoin="round">${[0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})">${arm()}</g>`).join('')}</g>`;
const card = (r, x, y, fill, inner) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-104 -146H104Q122 -146 122 -128V78Q122 146 54 146H-104Q-122 146 -122 128V-128Q-122 -146 -104 -146Z" fill="${fill}"/>${inner}</g>`;
const art = `<defs>
<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1e26"/><stop offset=".62" stop-color="#17414e"/><stop offset="1" stop-color="#2a6b7a"/></linearGradient>
<linearGradient id="i" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#dff0f5"/><stop offset="1" stop-color="#a9d3df"/></linearGradient>
<linearGradient id="p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fd0a0" stop-opacity="0"/><stop offset=".45" stop-color="#3fd0a0"/><stop offset="1" stop-color="#8b6be0"/></linearGradient></defs>
<rect width="512" height="512" fill="url(#n)"/>
<path d="M-20 170C90 60 190 190 300 110S470 40 540 90V10C440 -30 380 40 280 30S90 -10 -20 70Z" fill="url(#p)" opacity=".55"/>
<path d="M-10 420C130 372 380 372 522 420V522H-10Z" fill="#e6eff2"/><path d="M-10 446C130 398 380 398 522 446V462C380 414 130 414 -10 462Z" fill="#cf2438"/>`;
const cards = `${card(-15, 206, 268, '#a51729', '')}${card(7, 280, 252, '#0a191f55', '')}${card(7, 274, 244, 'url(#i)', `<path d="M-104 -146H-20L-122 40V-128Q-122 -146 -104 -146Z" fill="#fff" opacity=".7"/>${flake(0, -4, 1.02, '#cf2438')}`)}`;
const svg = k => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${art}<g transform="translate(256 256) scale(${k}) translate(-256 -256)">${cards}</g></svg>`;
(async () => {
  fs.writeFileSync(path.join(out, 'icon.svg'), svg(1.12));
  const b = await chromium.launch(), p = await b.newPage();
  for (const [n, s, k] of [['icon-180', 180, 1.12], ['icon-192', 192, 1.12], ['icon-512', 512, 1.12], ['icon-maskable', 512, .9]]) {
    await p.setViewportSize({ width: s, height: s });
    await p.setContent(`<style>body{margin:0}svg{display:block;width:${s}px;height:${s}px}</style>${svg(k)}`);
    await p.screenshot({ path: path.join(out, n + '.png') });
  }
  await b.close();
})();
