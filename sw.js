// Gra dziala bez internetu: pliki w pamieci telefonu. Wersja zmienia sie przy kazdej aktualizacji gry.
const W='skok-3221d889',P=['./','index.html','manifest.webmanifest','ikona-180.png','ikona-192.png','ikona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(W).then(c=>c.addAll(P.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==W).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(W).then(q=>q.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
