// ================= DADOS =================
const D=CUL;
const TI=x=>LANG==='en'?x[1]:x[0];
D.TOP.forEach(t=>{t.tt=t.t;t.t=TI(t.t)});
const TOPD={};D.TOP.forEach(t=>{TOPD[t.id]=t});
const KIND={};D.TOP.forEach(t=>{KIND[t.id]='g'});
const _IT={};
function ITEMS(id){if(_IT[id])return _IT[id];const t=TOPD[id];if(!t)return[];
  return _IT[id]=t.it.map(r=>{const f={};for(const k in (r.f||{}))if(r.f[k])f[k]=TI(r.f[k]);
    return {id:r.i,a:TI(r.n),n:{pt:r.n[0],en:r.n[1]},u:r.u||null,us:r.us||null,h:r.h||null,au:r.au||null,v:r.v||null,x:r.x?TI(r.x):null,cap:r.cap?TI(r.cap):null,w:r.w||null,f,qq:r.q?TI(r.q):null,kk:r.k||null,acc:r.acc?r.acc.map(TI):null}})}
const yr=y=>y==null?'':String(y);
const years=()=>'';
// pessoas e coisas com imagem (perfil, memória e puzzle)
const PEOPLE=['fil','pre','mit','rel','bd'].filter(k=>TOPD[k]);
const RANK=[];const byId={};PEOPLE.forEach(k=>ITEMS(k).forEach(x=>{if(!x.u)return;const id=x.id.replace(/[a-z]+$/,'');if(byId[id])return;const r={id,n:x.n,k,u:x.u,con:{pt:TOPD[k].tt[0],en:TOPD[k].tt[1]}};byId[id]=r;RANK.push(r)}));
const ANIM=RANK.map(r=>({...r,a:r.n[LANG]||r.n.pt}));
const CN=()=>RANK.map(nm);
const byName={};RANK.forEach(r=>{byName[nm(r)]=r;byName[r.n.pt]=r});
const hasImg=(m)=>!!byId[m.id];
const photoUrl=id=>byId[id]?byId[id].u:'';
const cleanImg=(id)=>photoUrl(id)||null;
const imgUrl=cleanImg;
const cleanTag=(id)=>{const u=cleanImg(id);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
const img=(k,id)=>{const x=(ITEMS(k)||[]).find(o=>o.id===id);return x&&x.u||''};
const PHOTOS=RANK.slice(0,400).map(r=>({id:r.id,n:r.n,cat:r.k,get mn(){return TOPD[r.k].t},get d(){return ''},au:'',li:''}));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=u=>`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`;
const capV=c=>c?`<div class="cap">${esc(c)}</div>`:'';
function drawVis(v){if(!v)return'';
  if(v.t==='img')return v.c?`<figure class="capf">${imgV(v.u)}${capV(v.c)}</figure>`:imgV(v.u);
  if(v.t==='aud')return `<div class="audv"${v.img?'':' style="padding:22px 12px"'}>${v.img?imgV(v.img):''}<audio controls preload="auto" src="${v.u}" style="width:100%;margin-top:10px"></audio>${capV(v.c)}</div>`;
  if(v.t==='big')return`<div class="bigtxt${v.s?' '+v.s:''}" style="white-space:pre-line">${esc(v.x)}${v.c?`<small style="display:block;font-size:.45em;opacity:.75;margin-top:6px">${esc(v.c)}</small>`:''}</div>`;
  if(v.t==='vid')return `<div class="vidv"><video autoplay muted loop playsinline controls preload="auto">${v.s.map(u=>`<source src="${u}" type="video/${/\.og[gv]$/.test(u)?'ogg':'webm'}">`).join('')}</video>${capV(v.c)}</div>`;
  if(v.t==='photo')return imgV(photoUrl(v.id));return''}
