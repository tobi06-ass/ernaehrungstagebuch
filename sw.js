/* Service Worker: lädt immer zuerst die neueste Version aus dem Netz, offline aus dem Speicher. Version ea4f4bba71 */
const C='et-ea4f4bba71';
const CORE=['./','index.html','manifest.webmanifest','vendor/anthropic-1.15.0.js','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined))))});
/* Erinnerungen vom Push-Dienst anzeigen */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Ernährungstagebuch',{body:d.body||'',tag:d.tag||'et',renotify:!!d.tag,icon:'icons/icon-192.png?v=2',badge:'icons/badge-96.png',lang:'de',timestamp:d.t||Date.now(),data:{url:/^[a-z]+$/.test(d.url||'')?d.url:'tagebuch'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'tagebuch';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>x.url.startsWith(self.registration.scope));
    if(c){c.postMessage({etNav:u});return c.focus()}return clients.openWindow(new URL('./#'+u,self.registration.scope).href)}))});
