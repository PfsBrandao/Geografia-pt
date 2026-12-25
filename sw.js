// Guarda a app para funcionar sem internet
const V='gp-v28',IMG='gp-img2';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
// ao ativar: apagar caches de versões anteriores (as imagens ficam numa cache própria)
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gp-')&&k!==V&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{
  if(e.data&&e.data.type==='precache')caches.open(IMG).then(c=>Promise.all(e.data.urls.map(u=>c.match(u).then(r=>r||c.add(u).catch(()=>{})))));
});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const url=new URL(r.url);
  // as apps do mundo, das artes e das ciências têm o seu próprio service worker
  if(url.pathname.includes('/mundo/')||url.pathname.includes('/desporto/')||url.pathname.includes('/cultura/')||url.pathname.includes('/artes/')||url.pathname.includes('/ciencias/')||url.pathname.includes('/jogos/')||url.pathname.includes('/musica/')||url.pathname.includes('/cinema/')||url.pathname.includes('/diario/')||url.pathname.includes('/historia/'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    const isImg=url.origin===location.origin&&url.pathname.includes('/img/');
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(isImg?IMG:V).then(c=>c.put(r,cp))}return res})));
  }
});
