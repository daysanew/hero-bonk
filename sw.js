// Lets the game run with no internet (car rides!). Tries the network first so updates show up right away.
const CACHE = 'hero-bonk-v5';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'js/draw.js', 'js/sound.js', 'js/heroes.js', 'js/heroes2.js', 'js/heroes3.js', 'js/wear.js', 'js/grumps.js', 'js/grumps2.js', 'js/grumps3.js', 'js/stages.js', 'js/stages2.js', 'js/stages3.js', 'js/dress.js', 'js/moves.js', 'js/storm.js', 'js/pals.js', 'js/players.js', 'js/game.js', 'js/supers2.js', 'js/supers3.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hero-bonk-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (!saved) return net;
    net.catch(() => {}); // on slow or no signal, use the saved copy after 2 seconds
    return Promise.race([net.catch(() => saved), new Promise(r => setTimeout(() => r(saved), 2000))]);
  })());
});
