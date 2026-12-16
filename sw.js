// الشبكة أولاً: أي تحديث يصل فوراً، والنسخة المحفوظة تُستخدم فقط بدون إنترنت
const CACHE="hikaya-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const key=u.origin+u.pathname;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())));
});
