const C='e36-v16';const SHELL=['./','index.html','config.js','manifest.json','circuits.json','icons/icon-192.png','icons/icon-512.png','img/e36-hero.jpg','img/e36-hero-m.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='e36-tiles').map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))}
  else if(/tile\.openstreetmap\.org|tile\.opentopomap\.org|arcgisonline\.com/.test(u.host)){e.respondWith(caches.open('e36-tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque')c.put(e.request,res.clone());return res}))))}
  else if(/unpkg\.com/.test(u.host)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})))}
  else if(/gstatic\.com|googleapis\.com/.test(u.host)&&/\.(js|css|woff2?)(\?|$)|fonts\.googleapis/.test(u.href)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})))}});
