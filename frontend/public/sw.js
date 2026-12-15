const C = 'liftlog-v2';
const ASSETS = ['liftlog.html', 'liftlog.webmanifest', 'liftlog-icon-192.png', 'liftlog-icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS))); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !/liftlog|fonts\.(googleapis|gstatic)/.test(e.request.url)) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
