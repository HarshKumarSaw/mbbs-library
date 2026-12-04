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
 * Harsh's Library Service Worker (Restricted Mode)
 * Purges all previous caches and restricts all access.
 */

const CACHE_NAME = 'harsh-library-restricted-v1';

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

const ALLOWED_STATIC_RE = /\/(manifest\.(json|webmanifest)|assets\/(fonts|icons)\/[^/]+|favicon(-16x16|-32x32|-48x48|-192x192)?\.(ico|png)|apple-touch-icon\.png|OneSignalSDK(Updater)?Worker\.js|sw\.js)$/i;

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

  // Navigation / HTML requests: Network-First, falling back to cached restriction notice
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

  // Only allow minimal UI assets (fonts, icons, manifest, worker scripts)
  if (ALLOWED_STATIC_RE.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        return cachedResponse || fetch(request);
      })
    );
    return;
  }

  // Block any other same-origin content requests
  event.respondWith(
    new Response('All contents here have been restricted because of subhransu and sanchit', {
      status: 403,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    })
  );
});
