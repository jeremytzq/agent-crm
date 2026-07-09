const CACHE = 'agent-crm-v1';
const ASSETS = ['/', '/index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('script.google.com')) return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});

// Receive follow-up check trigger from the app
self.addEventListener('message', e => {
  if (e.data?.type === 'CHECK_FOLLOWUPS') {
    const due = e.data.clients || [];
    due.forEach(client => {
      self.registration.showNotification(`Follow up: ${client.name}`, {
        body: `Grade ${client.grade} · Tap to open`,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: `followup-${client.id}`,
        data: { clientId: client.id },
      });
    });
  }
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window' }).then(windowClients => {
      const id = e.notification.data?.clientId;
      const url = id ? `/#/clients/${id}` : '/';
      if (windowClients.length > 0) {
        windowClients[0].focus();
        windowClients[0].navigate(url);
      } else {
        clients.openWindow(url);
      }
    })
  );
});
