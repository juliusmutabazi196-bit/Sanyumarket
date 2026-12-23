self.addEventListener('install', e => {
  e.waitUntil(caches.open('sanyu-v1').then(c => c.addAll(['./sanyu.html'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});