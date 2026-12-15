const C = 'liftlog-v3';
const ASSETS = ['liftlog.html', 'liftlog.webmanifest', 'liftlog-icon-192.png', 'liftlog-icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS))); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('liftlog.html');
  }));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !/liftlog|fonts\.(googleapis|gstatic)/.test(e.request.url)) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
