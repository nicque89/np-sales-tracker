const CACHE_NAME='np-sales-tracker-v6-5-6a';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
