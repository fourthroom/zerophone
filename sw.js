self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || '📞 Incoming ZeroPhone Call';
  const options = {
    body: data.body || 'Tap to answer your video call',
    icon: '/family-icon.svg',
    badge: '/family-icon.svg',
    vibrate: [300, 150, 300, 150, 300],
    requireInteraction: true,
    data: {
      url: data.url || '/elder.html',
      room: data.room || null,
      from: data.from || 'Family'
    }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const { url, room, from } = event.notification.data || {};
  const targetUrl = url || '/elder.html';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.includes('elder') && 'focus' in client) {
          client.postMessage({ type: 'INCOMING_CALL', url: targetUrl, room, from });
          return client.focus();
        }
      }
      return clients.openWindow(targetUrl);
    })
  );
});