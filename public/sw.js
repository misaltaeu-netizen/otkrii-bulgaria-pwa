const CACHE_NAME = 'otkrii-bulgaria-v11';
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
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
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

  event.respondWith(
    caches.match(event.request).then((response) => {
      return (
        response ||
        fetch(event.request)
          .then((fetchResponse) => {
            if (
              fetchResponse &&
              fetchResponse.status === 200 &&
              event.request.url.startsWith(self.location.origin)
            ) {
              const clone = fetchResponse.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return fetchResponse;
          })
          .catch(() => {
            if (event.request.mode === 'navigate') {
              return caches.match('/offline') || caches.match('/');
            }
            if (event.request.url.includes('/markers/')) {
              return caches.match(event.request);
            }
            return new Response('Offline', { status: 503 });
          })
      );
    })
  );
});
