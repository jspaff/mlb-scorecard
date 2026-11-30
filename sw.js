// App-shell cache for the installed PWA. Only intercepts same-origin GET
// requests, so statsapi.mlb.com and Google Fonts always hit the network
// directly — this never proxies or caches live game data.
//
// Page navigations go network-first (cache only as the offline fallback), so
// a deploy shows up on the very next load. Everything else in the shell is
// cache-first with a background refresh -- still bump this on every deploy
// that changes index.html, manifest.json, or the icons, so activate clears
// the old cache and install re-fetches the whole shell.
const CACHE_NAME = 'mlb-scorecard-v373';
const NAV_TIMEOUT_MS = 4000;
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    // cache: 'reload' bypasses the browser's HTTP cache (GitHub Pages sends
    // max-age=600), which could otherwise hand a fresh install the old
    // index.html and store it under the new CACHE_NAME.
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // contracts.json changes with each merged update, so like the page it
  // goes network-first, the cached copy only for offline.
  if (request.mode === 'navigate' || new URL(request.url).pathname.endsWith('/contracts.json')) {
    // A connection that stalls rather than fails never rejects, which left the
    // installed app on its splash screen; after NAV_TIMEOUT_MS the cached copy
    // answers instead, and the network response still refreshes the cache.
    const fromCache = () => caches.match(request).then((cached) => cached || caches.match('./index.html'));
    const network = fetch(request, { cache: 'no-cache' }).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    });
    event.waitUntil(network.catch(() => {}));
    event.respondWith(new Promise((resolve) => {
      let settled = false;
      const answer = (r) => { if (!settled && r) { settled = true; resolve(r); } };
      const timer = setTimeout(() => fromCache().then((cached) => answer(cached)), NAV_TIMEOUT_MS);
      network.then((response) => { clearTimeout(timer); answer(response); })
        .catch(() => { clearTimeout(timer); fromCache().then((cached) => answer(cached || Response.error())); });
    }));
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
