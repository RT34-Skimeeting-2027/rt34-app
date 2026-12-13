/* Haelt die App-Schale auf dem Handy, damit sie auch ohne Netz aufgeht. VERSION stempelt werkzeug/bauen.py. */
const VERSION='202612130954',C='rt34-'+VERSION;
const SCHALE=['./','index.html','manifest.webmanifest','fonts/Figtree-400-latin.woff2','fonts/Figtree-600-latin.woff2','bilder/logo.png','bilder/saalbach.jpg','bilder/golf.png','bilder/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SCHALE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('rt34-')===0&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 /* Die Seite selbst kommt zuerst aus dem Netz, damit Neues sofort da ist; ohne Netz aus dem Speicher. */
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(a=>{const k=a.clone();caches.open(C).then(c=>c.put('index.html',k));return a}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(r).then(a=>a||fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n})))});
