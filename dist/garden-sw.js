// Separate from service-worker.js, which still retires pre-2026 installations.
const scope = self.registration.scope;
const cacheName = 'bong-library-v1:' + scope;
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

async function serve(request, url) {
  if (url.pathname.endsWith('/')) url.pathname += 'index.html';
  url.search = '';
  const core = /\.(html|css|js|json|webmanifest)$/.test(url.pathname);
  // Get current lessons and code online. Offline copies are explicitly downloaded.
  if (core) {
    try {
      const response = await fetch(request);
      if (response.ok || response.status < 500) return response;
    } catch {}
  }
  let cached;
  try {
    cached = await (await caches.open(cacheName)).match(url.href, {ignoreSearch:true,ignoreVary:true});
  } catch {}
  if (!cached) return fetch(request);
  const range = request.headers.get('range');
  if (!range) return cached;
  // Safari probes audio with bytes=0-1 and then requests the remainder.
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || (!match[1] && !match[2])) return cached;
  const blob = await cached.blob(), size = blob.size;
  const first = match[1] ? +match[1] : Math.max(0, size - Number(match[2]));
  const last = match[1] && match[2] ? Math.min(+match[2],size-1) : size-1;
  if (first > last) return new Response(null,{status:416, headers:{'Content-Range':'bytes */'+size}});
  return new Response(blob.slice(first,last+1),{status:206,headers:{
    'Content-Type':blob.type,'Content-Length':String(last-first+1),'Accept-Ranges':'bytes',
    'Content-Range':`bytes ${first}-${last}/${size}`
  }});
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  if (url.searchParams.has('bongPack') || /\/(garden-sw|service-worker)\.js$/.test(url.pathname)) return;
  event.respondWith(serve(request,url));
});
