const C='mahjong-d75b3dbf',F=['./', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'index.html', 'lexend.woff2', 'manifest.webmanifest', 'wind0.woff2', 'wind1.woff2', 'wind2.woff2', 'wind3.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mahjong-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The page comes from the network when it can, so updates arrive; everything falls back to the saved copy
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(e.request.mode==='navigate'?fetch(e.request).catch(()=>caches.match('./')):caches.match(e.request).then(r=>r||fetch(e.request)))});
