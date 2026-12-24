// کار بی‌اینترنت: اول از حافظه‌ی گوشی، هم‌زمان نسخه‌ی تازه را برای بار بعد می‌گیرد
const C='lowh',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 const key=q.mode=='navigate'?'./':q;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key,{ignoreSearch:true}),net=fetch(q).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});
