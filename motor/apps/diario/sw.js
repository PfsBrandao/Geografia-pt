// Quiz do dia: app e perguntas guardadas (caches gd-*)
const V='gd-v17',DATA='gd-data',IMG='gd-img2';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('gd-')&&![V,DATA,IMG].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);
  if(url.hostname.endsWith('supabase.co')||url.hostname.endsWith('deezer.com'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  const own=url.origin===location.origin;
  if(own&&url.pathname.includes('/aud/'))return;
  if(own&&(url.pathname.includes('/diario/d/')||url.pathname.includes('/diario/c/'))){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(DATA).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r)));return}
  if(own||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)||url.hostname==='image.tmdb.org'){
    const k=own&&url.pathname.includes('/diario/c/')?DATA:(own&&!url.pathname.includes('/diario/'))||url.hostname==='image.tmdb.org'?IMG:V;
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(k).then(c=>c.put(r,cp))}return res})));
  }
});
