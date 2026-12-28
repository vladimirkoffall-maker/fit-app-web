// Минимальный service worker: нужен браузеру для установки. Сеть первична, кэша нет,
// поэтому пользователь всегда получает последнюю версию.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(fetch(event.request));
});
