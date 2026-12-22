/* BACKSTAGE service worker: network first (new versions show on the next open), cache as the offline fallback */
const V='backstage-v29-r1';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','desk-bg.js',
  'lib/mp4-muxer.js','lib/webm-muxer.js','lib/fix-webm-duration.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n => n.startsWith('backstage-v') && n !== V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('fonts.g'))){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
