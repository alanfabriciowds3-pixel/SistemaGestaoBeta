
const CACHE_NAME = 'gestao-raiz-offline-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'no-cache' })
            .then((resp) => {
              if (resp && resp.ok) return cache.put(url, resp);
            })
            .catch(() => {})
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  // Nunca faz cache da fila em tempo real (ntfy.sh)
  if (url.hostname.includes('ntfy.sh')) return;

  // Navegação (abertura do app / PWA): tenta rede rápida e cai para o cache offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((c) => {
              c.put(req, copy.clone());
              c.put('./', copy);
            }).catch(() => {});
          }
          return resp;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          return (await cache.match(req)) || (await cache.match('./')) || (await cache.match('./index.html'));
        })
    );
    return;
  }

  // Recursos estáticos, Tailwind CDN e fontes: Cache com atualização em segundo plano
  const isSameOrigin = url.origin === self.location.origin;
  const isCdnAsset = url.hostname.includes('tailwindcss.com') || url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com');

  if (isSameOrigin || isCdnAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then((resp) => {
            if (resp && (resp.ok || resp.type === 'opaque')) {
              cache.put(req, resp.clone()).catch(() => {});
            }
            return resp;
          })
          .catch(() => null);

        return cached || (await networkPromise) || new Response('', { status: 503, statusText: 'Offline' });
      })
    );
  }
});
