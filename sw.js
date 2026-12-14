self.addEventListener('install', e => {
  e.waitUntil(caches.open('chess-v2').then(c => c.addAll(['/Chess-legend/', '/Chess-legend/index.html'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
