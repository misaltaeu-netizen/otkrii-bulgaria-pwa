const CACHE_NAME = 'otkrii-bulgaria-v15';
const urlsToCache = [
  '/',
  '/places',
  '/profile',
  '/leaderboard',
  '/login',
  '/register',
  '/offline',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/markers/marker-icon-2x-green.png',
  '/markers/marker-icon-2x-red.png',
  '/markers/marker-icon-2x-blue.png',
  '/markers/marker-shadow.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(urlsToCache.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Never cache API calls
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(event.request).catch(
        () => new Response(JSON.stringify({ error: 'Offline' }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        })
      )
    );
    return;
  }

  // Network-first for navigations (fresh HTML when online)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(event.request).then(
            (cached) => cached || caches.match('/offline') || caches.match('/')
          )
        )
    );
    return;
  }

  // Cache-first for static assets
  event.respondWith(
    caches.match(event.request).then((response) => {
      return (
        response ||
        fetch(event.request)
          .then((fetchResponse) => {
            if (
              fetchResponse &&
              fetchResponse.status === 200 &&
              url.origin === self.location.origin
            ) {
              const clone = fetchResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return fetchResponse;
          })
          .catch(() => {
            if (url.pathname.includes('/markers/')) {
              return caches.match(event.request);
            }
            return new Response('Offline', { status: 503 });
          })
      );
    })
  );
});
