// کار بی‌اینترنت: خانه‌ی لوح از حافظه‌ی گوشی می‌آید و هم‌زمان نسخه‌ی تازه برای بار بعد گرفته می‌شود
const C='lowh-3',F=['./','manifest.webmanifest','icon7-180.png','icon7-192.png','icon7-512.png','icon7-mask.png'],ROOT=new URL('./',location).pathname,when=r=>Date.parse(r.headers.get('last-modified'))||0; // تاریخ فایل: اگر تازه‌تر بود، صفحه‌ی باز خبردار می‌شود
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),home=u.pathname==ROOT||u.pathname==ROOT+'index.html';
 if(q.method!='GET'||u.origin!=location.origin||q.mode=='navigate'&&!home)return; // نشانی‌های دیگر کار شبکه است؛ نباید جای خانه ذخیره شوند
 const key=home?'./':q;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key),net=fetch(home?new Request('./',{cache:'no-cache'}):q).then(async r=>{if(r.ok&&!r.redirected&&(!home||/html/.test(r.headers.get('content-type')))){const p=c.put(key,r.clone());if(old){await p;if(home&&when(r)>when(old))(await self.clients.matchAll({includeUncontrolled:true})).forEach(x=>x.postMessage('new'))}}return r});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
