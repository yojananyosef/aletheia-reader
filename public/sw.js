const CACHE_NAME = 'aletheia-reader-v1';
// Cachés legacy de la marca anterior (sin E) — se eliminan en activate.
const LEGACY_CACHE_PREFIX = 'alethia-';

// El worker vive en /<repo>/sw.js. El scope da la base real, así que las rutas
// funcionan tanto en GitHub Pages (/aletheia-reader/) como en un dominio raíz.
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, '');
const ROOT = `${BASE}/`;
const STATIC_ASSETS = [
  ROOT,
  `${BASE}/manifest.webmanifest`,
  `${BASE}/icon-192.png`,
  `${BASE}/icon-512.png`,
  `${BASE}/fonts/OpenDyslexic-Regular.ttf`,
  `${BASE}/fonts/OpenDyslexic-Bold.ttf`,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        STATIC_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' }))
        )
      ).then((results) => {
        results.forEach((result, i) => {
          if (result.status === 'rejected') {
            console.warn('[SW] precache falló:', STATIC_ASSETS[i], result.reason);
          }
        });
      })
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (k) =>
              k !== CACHE_NAME &&
              (k.startsWith(LEGACY_CACHE_PREFIX) ||
                k.startsWith('aletheia-reader-'))
          )
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Network-first for navigation requests
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => caches.match(ROOT))
    );
    return;
  }

  // Cache-first for static assets, fonts, JSON bible data y Piper/Kokoro WASM (cross-origin)
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        const isJson = request.url.endsWith('.json') || request.url.includes('/data/bibles/');
        const isFont = request.url.includes('/fonts/');
        const isKokoro = request.url.includes('huggingface.co') && (request.url.includes('Kokoro') || request.url.includes('piper-voices') || request.url.includes('rhasspy'));
        const isOnnx = request.url.endsWith('.onnx') || request.url.endsWith('.wasm') || request.url.endsWith('.onnx.json') || request.url.endsWith('.bin') || request.url.endsWith('.data');
        if (response.ok && (isJson || isFont || isKokoro || isOnnx)) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      }).catch(() => caches.match(request));
    })
  );
});
