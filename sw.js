self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || '📞 Incoming ZeroPhone Call';
  const options = {
    body: data.body || 'Tap to answer your video call',
    icon: '/family-icon.svg',
    badge: '/family-icon.svg',
    vibrate: [300, 150, 300, 150, 300],
    requireInteraction: true,
    data: { url: data.url || '/elder.html' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/elder.html';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});