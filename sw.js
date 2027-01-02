/* NP SALES TRACKER V6.8.2 — TOP 5 event eligibility and iPhone responsive fixes */
'use strict';
const CACHE_NAME='np-sales-tracker-v6-8-2-event-top5-responsive';
const APP_SCOPE=new URL('./',self.location.href).pathname;
self.addEventListener('install',event=>{self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('np-sales-tracker-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin!==self.location.origin||!u.pathname.startsWith(APP_SCOPE))return;event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME);try{const res=await fetch(req,{cache:'no-store'});if(res&&res.ok&&res.type==='basic')await cache.put(req,res.clone());return res}catch(e){const cached=await cache.match(req);if(cached)return cached;if(req.mode==='navigate')return new Response('NP SALES TRACKER unavailable offline. Reconnect and reopen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});throw e}})())});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting()});
