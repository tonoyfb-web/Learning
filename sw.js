// Online-only cleanup service worker: removes legacy caches and unregisters itself
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .then((clientList) => {
        for (const client of clientList) {
          client.navigate(client.url);
        }
      })
  );
});
