const CACHE_NAME = 'calc-m3-v2-cache';
const urlsToCache = ['/', '/index.html', '/manifest.json', '/icone.svg'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
