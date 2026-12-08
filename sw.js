const C='bashaer-v1';
const A=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  const sameOrigin=u.origin===location.origin, lib=u.hostname==='www.gstatic.com'||u.hostname.endsWith('googleapis.com')&&u.pathname.startsWith('/css')||u.hostname==='fonts.gstatic.com';
  if(!sameOrigin&&!lib)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||(sameOrigin?caches.match('./index.html'):undefined))));
});
