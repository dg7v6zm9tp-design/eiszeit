// Legt alle Dateien auf dem Gerät ab. VERSION setzt GitHub bei jedem Hochladen neu.
const V = 'eiszeit-VERSION', FILES = ['./', 'manifest.webmanifest', 'app/app.js', 'app/app.css', 'app/icon-180.png', 'app/icon-192.png', 'app/icon-512.png',
  ...['style', 'match', 'plus', 'club', 'world', 'path', 'league', 'net'].map(n => `css/${n}.css`),
  ...['familjen', 'familjen-ext', 'sofia', 'sofia-italic', 'sofia-ext-italic'].map(n => `fonts/${n}.woff2`),
  ...['util', 'data', 'art', 'plusart', 'clubart', 'worldart', 'leagueart', 'scenes', 'pathart', 'game', 'plus', 'club', 'world', 'path', 'press', 'engine', 'audio', 'ui', 'match', 'net', 'scan', 'duel', 'replay', 'plusui', 'clubui', 'worldui', 'leagueui', 'pathui', 'duelui', 'tutorial', 'en', 'main'].map(n => `js/${n}.js`)];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('eiszeit-') && n !== V).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
