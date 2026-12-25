const CACHE_NAME='np-sales-tracker-v6-7-0';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
