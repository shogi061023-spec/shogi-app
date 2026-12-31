const CACHE='shogi-v17-3';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shogi-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const urls=ASSETS.map(x=>new URL(x,self.registration.scope).href);if(!urls.includes(e.request.url))return;e.respondWith(fetch(e.request).catch(async()=>{let c=await caches.open(CACHE);return (await c.match(e.request))||Response.error();}));});
