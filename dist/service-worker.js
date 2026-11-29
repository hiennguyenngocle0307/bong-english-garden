// Retire the former installable shell. Browser-only webapp; no fetch interception.
self.addEventListener('install',event=>{event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{try{for(const name of await caches.keys())if(name.startsWith('bong-pwa-'))await caches.delete(name)}catch{}try{await self.clients.claim()}catch{}await self.registration.unregister()})())});
