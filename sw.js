const C='ucha-1',CORE=['./','logo.jpg','logo-s.jpg','img/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Own files only: network first, saved copy when offline. Orders and prices always go straight to the server. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.url.split('?')[0],y)))}return x}).catch(()=>caches.match(r.url.split('?')[0]).then(x=>x||(r.mode==='navigate'&&!r.url.includes('admin')?caches.match('./'):Response.error()))))});
