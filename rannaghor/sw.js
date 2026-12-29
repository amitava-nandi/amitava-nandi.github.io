/* keeps a copy of the app on the phone, so it opens in a shop with no signal */
const C='rannaghor-2',F=['./','cloud.js','icon.png','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rannaghor-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(e.request.method!=='GET'||!(font||u.origin===location.origin))return;
 const get=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}),old=()=>caches.match(e.request,{ignoreSearch:u.origin===location.origin});
 e.respondWith(font?old().then(r=>r||get()):Promise.race([get(),new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>old().then(r=>r||get())))});
