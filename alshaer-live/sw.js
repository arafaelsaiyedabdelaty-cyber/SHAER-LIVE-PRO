/* Service Worker - الشاعر لايف */
const V='sl-v1',SHELL=['./','index.html','teacher.html','manifest-student.json','manifest-teacher.json','icon-student-192.png','icon-teacher-192.png'];
const CDN=['cdnjs.cloudflare.com','cdn.jsdelivr.net','unpkg.com','www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){ /* صفحات التطبيق: الشبكة أولاً ثم النسخة المخزنة */
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
  }else if(CDN.includes(u.hostname)){ /* مكتبات CDN: المخزن أولاً */
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
  } /* Firebase والبث المباشر لا يُخزَّنان */
});
