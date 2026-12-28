{
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const normFull=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const norm=normFull;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// ================= LÍNGUA =================
let LANG=qLang('__P__');
@@SLOT _head.js#0@@
document.documentElement.lang=LANG==='pt'?'pt-PT':'en';
const TT=(pt,en)=>LANG==='en'?en:pt;
const nm=o=>!o?'':o.n?(o.n[LANG]||o.n.pt||o.n.en):(o[LANG]||o.pt||o.en||'');
const L2=o=>!o?null:(o[LANG]||o.pt||o.en);
const fmt=n=>Number(n).toLocaleString(LANG==='en'?'en-GB':'pt-PT');

