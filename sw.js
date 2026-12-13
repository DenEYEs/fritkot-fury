/* Service worker de Fritkot Fury : met le jeu en cache pour jouer hors ligne.
   Après une mise à jour du jeu, change VERSION pour forcer le rafraîchissement. */
const VERSION = 'fritkot-v2';
const FILES = [
  './', 'index.html', 'manifest.json',
  'textes.js', 'sprites.js', 'audio.js', 'durbuy.js', 'tournai.js', 'ostende.js',
  'gand.js', 'liege.js', 'anvers.js', 'charleroi.js', 'bruxelles.js', 'moteur.js',
  'sauvegarde.js', 'fin.js', 'train.js', 'ecrans.js', 'manette.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Sert depuis le cache tout de suite, et met à jour le cache en arrière-plan
   (la police Google Fonts est aussi gardée pour le mode hors ligne). */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open(VERSION).then(cache =>
      cache.match(e.request, { ignoreSearch: true }).then(hit => {
        const net = fetch(e.request).then(res => {
          if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    )
  );
});
