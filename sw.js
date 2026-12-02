// OneSignal Web Push Worker (load safely if not already imported by outer worker)
if (!self._ONESIGNAL_WORKER_LOADED) {
  try {
    importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
    self._ONESIGNAL_WORKER_LOADED = true;
  } catch (e) {
    // Offline or standalone PWA environment
  }
}

/**
 * Harsh's Library Service Worker (Closed Mode)
 * Purges previous library caches and serves only the closure notice.
 */

const CACHE_NAME = 'harsh-library-closed-v1';

const RELATIVE_ASSETS = [
  '',
  'index.html',
  '404.html',
  'manifest.json',
  'assets/fonts/outfit.woff2',
  'assets/fonts/plus-jakarta-sans.woff2',
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png'
];

const PRECACHE_URLS = RELATIVE_ASSETS.map((asset) => {
  return new URL(asset, self.registration.scope).href;
});

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => {
        return Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation / HTML requests: Network-First, falling back to cached closure notice
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(async () => {
          return (
            (await caches.match(new URL('index.html', self.registration.scope).href)) ||
            (await caches.match(new URL('', self.registration.scope).href)) ||
            (await caches.match(new URL('404.html', self.registration.scope).href))
          );
        })
    );
    return;
  }

  // Fonts / icons / manifest: Cache-First with network fallback
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      return cachedResponse || fetch(request);
    })
  );
});
