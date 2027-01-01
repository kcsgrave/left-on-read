// saves the game for offline play. The name changes with every version, which is what makes phones update
const V='left-on-read-db6a4a1e';
// iPhone Home Screen apps can hang on a black screen behind one of these, so there it removes itself
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent);
self.addEventListener('install',e=>e.waitUntil(IOS?skipWaiting():caches.open(V).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-180.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(IOS?caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('left-on-read-')).map(n=>caches.delete(n)))).then(()=>registration.unregister()):caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('left-on-read-')&&n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// game page: newest when online, saved copy when not. Everything else: saved copy first
// weak internet: after 2.5 seconds open the saved copy and keep getting the new one in the background
const page=(q,keep,e)=>{const net=fetch(q).then(keep),old=()=>caches.match('./');e.waitUntil(net.catch(()=>{}));
 return Promise.race([net.catch(()=>old()),new Promise(r=>setTimeout(r,2500)).then(old).then(r=>r||net)])};
self.addEventListener('fetch',e=>{
 const q=e.request;if(IOS||q.method!='GET')return;const u=new URL(q.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(u.origin!=location.origin&&!font)return;
 const keep=r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q.mode=='navigate'?'./':q,c))}return r};
 e.respondWith(q.mode=='navigate'?page(q,keep,e):caches.match(q).then(r=>r||fetch(q).then(keep)));
});
