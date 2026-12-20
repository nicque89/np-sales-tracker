const CACHE_NAME='np-sales-tracker-v6-6-2-c';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
