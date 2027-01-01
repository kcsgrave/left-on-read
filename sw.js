// saves the game for offline play. The name changes with every version, which is what makes phones update
const V='left-on-read-79fe5f67';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-180.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('left-on-read-')&&n!=V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// game page: newest when online, saved copy when not. Everything else: saved copy first
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!='GET')return;const u=new URL(q.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(u.origin!=location.origin&&!font)return;
 const keep=r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q.mode=='navigate'?'./':q,c))}return r};
 e.respondWith(q.mode=='navigate'?fetch(q).then(keep).catch(()=>caches.match('./')):caches.match(q).then(r=>r||fetch(q).then(keep)));
});
