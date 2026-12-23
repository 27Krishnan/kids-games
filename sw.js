// Veera's Learning World - network first, so a new version shows as soon as it is online; works offline from cache.
const CACHE="veera-v5-2-1-23-Dec-2026";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:"no-cache"}).then(r=>c.put(f,r)).catch(()=>{})))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);const req=u.origin===location.origin?fetch(e.request.url,{cache:"no-cache"}):fetch(e.request);
 e.respondWith(req.then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));});
