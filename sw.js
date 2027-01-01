/* NP SALES TRACKER V6.8C — unified network-first PWA update controller */
'use strict';
const CACHE_NAME = 'np-sales-tracker-v6-8-c';
const APP_SCOPE = new URL('./', self.location.href).pathname;

self.addEventListener('install', event => {
  // Activate the new controller promptly; the page performs one guarded reload
  // only when an existing controller is actually replaced.
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('np-sales-tracker-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_SCOPE)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      // Bypass the browser HTTP cache so Safari and Home Screen ask the server
      // for the current app shell and assets on each request.
      const response = await fetch(request, { cache: 'no-store' });
      if (response && response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        return new Response('NP SALES TRACKER is unavailable offline. Reconnect and reopen the app.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }
        });
      }
      throw error;
    }
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
