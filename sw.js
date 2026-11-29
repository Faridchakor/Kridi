const CACHE="kridi-v1";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("kridi-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
/* answer from the cache, refresh it in the background when online */
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const cache=caches.open(CACHE);
  const fresh=cache.then(c=>fetch(r).then(async res=>{if(res.ok)await c.put(r,res.clone());return res}));
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(cache.then(c=>c.match(r,{ignoreSearch:true})).then(hit=>hit||fresh));
});
