const CACHE='groove-lab-pwa-v3';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('groove-lab-pwa-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{try{const res=await fetch(req);if(res.ok){const cache=await caches.open(CACHE);await cache.put('./index.html',res.clone());return res}throw Error('Unavailable')}catch(e){return (await caches.open(CACHE)).match('./index.html')}})());return;
  }
  if(ASSETS.some(path=>new URL(path,self.registration.scope).href===req.url))event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req)})());
});
