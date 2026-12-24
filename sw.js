// کار بی‌اینترنت: خانه‌ی لوح از حافظه‌ی گوشی می‌آید و هم‌زمان نسخه‌ی تازه برای بار بعد گرفته می‌شود
const C='lowh-2',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'],ROOT=new URL('./',location).pathname;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),home=u.pathname==ROOT||u.pathname==ROOT+'index.html';
 if(q.method!='GET'||u.origin!=location.origin||q.mode=='navigate'&&!home)return; // نشانی‌های دیگر کار شبکه است؛ نباید جای خانه ذخیره شوند
 const key=home?'./':q;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key),net=fetch(q).then(r=>{if(r.ok&&!r.redirected&&(!home||/html/.test(r.headers.get('content-type'))))c.put(key,r.clone());return r});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
