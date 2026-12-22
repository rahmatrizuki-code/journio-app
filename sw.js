const CACHE_NAME='journio-v15-2-photo-viewer-v4';
const APP_URL=new URL('./index.html',self.registration.scope).href;
const CORE=[APP_URL,new URL('./journio_v15.html',self.registration.scope).href,new URL('./manifest.webmanifest',self.registration.scope).href,new URL('./icons/icon-192.png',self.registration.scope).href,new URL('./icons/icon-512.png',self.registration.scope).href,new URL('./icons/icon-512-maskable.png',self.registration.scope).href,new URL('./icons/jourgo-v15-2-wallet-trash-label',self.registration.scope).href];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('journio-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE_NAME).then(c=>c.put(req,copy));}return res}).catch(async()=> (await caches.match(req))||(await caches.match(APP_URL))||Response.error()));return;}
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE_NAME).then(c=>c.put(req,copy));}return res}).catch(()=>Response.error())));
});
