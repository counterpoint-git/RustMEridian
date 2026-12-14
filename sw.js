const CACHE_NAME = 'rme-cache-v32';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './logo.svg',
  './plate.png',
  './icon-192.png',
  './icon-512.png',
  './manifest.json',
  './models/Textures/colormap.png',
  './models/sedan.glb',
  './models/supercar.glb',
  './models/suv.glb',
  './models/truck.glb',
  './models/bike.glb',
  './models/superbike.glb',
  './models/police.glb',
  './models/helicopter.glb',
  './models/jet.glb',
  './models/player.glb',
  './models/train.glb',
  './models/train_coach.glb',
  './models/building_a.glb',
  './models/building_b.glb',
  './models/building_c.glb',
  './models/spanish_villa.glb',
  './models/spanish_apartment.glb',
  './models/spanish_tower.glb'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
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
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Stale-while-revalidate for same-origin requests
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.ok) cache.put(event.request, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
