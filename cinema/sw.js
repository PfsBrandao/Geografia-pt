// Cinema: guarda a app para funcionar sem internet (caches próprias, gf-*)
const V='gf-v10',IMG='gf-img',GEO='gf-geo';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gf-')&&![V,IMG,GEO].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{
  if(e.data&&e.data.type==='precache')caches.open(IMG).then(c=>Promise.all(e.data.urls.map(u=>c.match(u).then(r=>r||c.add(u).catch(()=>{})))));
});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  if(url.origin===location.origin&&!url.pathname.includes('/cinema/'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)||url.hostname==='image.tmdb.org'){
    const own=url.origin===location.origin;const k=(own&&url.pathname.includes('/img/'))||url.hostname==='image.tmdb.org'?IMG:own&&url.pathname.includes('/rgeo/')?GEO:V;
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(k).then(c=>c.put(r,cp))}return res})));
  }
});
