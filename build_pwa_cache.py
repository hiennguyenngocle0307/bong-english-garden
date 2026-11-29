"""Legacy helper name retained to retire version19's installed shell safely.
The requested product is a browser-only webapp. Never generate a precache here.
"""
from pathlib import Path
worker="""// Retire the former installable shell. Browser-only webapp; no fetch interception.
self.addEventListener('install',event=>{event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{try{for(const name of await caches.keys())if(name.startsWith('bong-pwa-'))await caches.delete(name)}catch{}try{await self.clients.claim()}catch{}await self.registration.unregister()})())});
"""
(Path(__file__).parent/'dist'/'service-worker.js').write_text(worker)
print('Browser-only webapp: legacy shell retirement endpoint prepared; no precache or installation.')
