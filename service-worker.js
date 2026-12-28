const CACHE='essazlife-babiez-2-pwa-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./index.html','./manifest.json'])));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('essazlife-babiez-2-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope)||u.pathname.endsWith('/version.json')||e.request.headers.has('range'))return;
e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){try{await c.put(e.request.mode==='navigate'?'./index.html':e.request,r.clone());}catch{}}return r;}catch{return (await c.match(e.request.mode==='navigate'?'./index.html':e.request))||Response.error();}})());});
