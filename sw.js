const CACHE='chrono-fm-shell-v0101';
const BASE=new URL('./',self.location.href);
const ASSETS=['index.html','library-builder.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('chrono-fm-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const req=event.request;const url=new URL(req.url);if(req.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){const cache=await caches.open(CACHE);await cache.put(url.pathname.endsWith("library-builder.html")?ASSETS[1]:ASSETS[0],response.clone());return response;}throw Error('navigation failed');}catch(e){return (await caches.match(url.pathname.endsWith("library-builder.html")?ASSETS[1]:ASSETS[0]))||Response.error();}})());return;}
 if(ASSETS.includes(url.href)){event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);await cache.put(req,response.clone());return response;}throw Error('asset failed');}catch(e){return (await caches.match(req))||Response.error();}})());}
});