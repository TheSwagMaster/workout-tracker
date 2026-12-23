const C='wt-v16',SDK='https://www.gstatic.com/firebasejs/10.12.2/',SHELL=['./','index.html','exercise-artwork.js?v=13','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png',
 // Doit suivre la version importée dans index.html : sans ces modules, l'app ne démarre pas hors ligne.
 ...['app','auth','firestore'].map(n=>`${SDK}firebase-${n}.js`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("wt-v")&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||!(u.origin==location.origin||u.hostname=='www.gstatic.com'))return;
 e.respondWith(caches.open(C).then(async c=>{
  if(r.mode=='navigate')return fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put('index.html',x.clone());return x}).catch(()=>c.match('index.html'));
  const m=await c.match(r),n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m);return m||n}))});
