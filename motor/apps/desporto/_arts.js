// ================= DADOS =================
const D=DES;
const FOLD={p:'p',e:'e',c:'c'};
const img=(k,id)=>(D.U&&D.U[id])||`img/${FOLD[k]||k}/${id}.webp`;
const Q=t=>'«'+t+'»';
if(LANG==='en')D.TOP.forEach(t=>{if(t.ten)t.t=t.ten});
const TOPD={};D.TOP.forEach(t=>{TOPD[t.id]=t});
const KIND={};D.TOP.forEach(t=>{KIND[t.id]=t.k});
const CLN=id=>{const c=D.CL[id];return c?(LANG==='en'?c[1]:c[0]):null};
const L1=(pt,en)=>LANG==='en'?(en||pt):(pt||en);
const _IT={};
// formatos: p=[id,nome pt,nome en,país pt,país en,nasc,morte,extra] w=[ano,vencedor pt,vencedor en,sub] e=[id,nome pt,nome en,cidade pt,cidade en,país pt,país en] c=[id,nome pt,nome en,país pt,país en] m=[ano,cidade pt,cidade en,modalidade pt,modalidade en,metal,atleta]
function ITEMS(id){if(_IT[id])return _IT[id];const t=TOPD[id];if(!t)return[];const k=t.k;let out;
  if(k==='p')out=t.it.map(r=>({id:r[0],a:L1(r[1],r[2]),n:{pt:r[1]||r[2],en:r[2]||r[1]},c:L1(r[3],r[4]),b:r[5],d:r[6],cl:t.x==='clubs'?(r[7]||[]):null,sp:t.x==='sport'&&r[7]?L1(r[7][0],r[7][1]):null}));
  else if(k==='w')out=t.it.map(r=>({id:r[0]+(r[3]||''),y:r[0],a:L1(r[1],r[2]),n:{pt:r[1],en:r[2]||r[1]},sub:r[3]||null}));
  else if(k==='e')out=t.it.map(r=>({id:r[0],a:L1(r[1],r[2]),n:{pt:r[1]||r[2],en:r[2]||r[1]},city:L1(r[3],r[4]),c:L1(r[5],r[6])}));
  else if(k==='c')out=t.it.map(r=>({id:r[0],a:L1(r[1],r[2]),n:{pt:r[1]||r[2],en:r[2]||r[1]},c:L1(r[3],r[4])}));
  else if(k==='m')out=t.it.map((r,i)=>({id:r[0]+'-'+i,y:r[0],city:L1(r[1],r[2]),sp:L1(r[3],r[4]),metal:r[5],a:r[6],n:{pt:r[6],en:r[6]}}));
  return _IT[id]=out||[]}
const MET={ouro:['ouro','gold'],prata:['prata','silver'],bronze:['bronze','bronze']};
const metal=m=>L1(MET[m][0],MET[m][1]);
const SUBN={M:['masculino','men'],F:['feminino','women']};
const yr=y=>y==null?'':String(y);
const years=(x,kind)=>{if(kind==='p'){if(x.b==null)return'';return x.d==null?TT('n. ','b. ')+x.b:x.b+' – '+x.d}return x.y||''};
// pessoas com fotografia: perfil, memória e puzzle
const PEOPLE=D.TOP.filter(t=>t.k==='p').map(t=>t.id);
const RANK=[];const byId={};PEOPLE.forEach(k=>ITEMS(k).forEach(x=>{if(byId[x.id])return;const r={id:x.id,n:x.n,k,con:{pt:TOPD[k].t,en:TOPD[k].t}};byId[x.id]=r;RANK.push(r)}));
const ANIM=RANK.map(r=>({...r,a:r.n[LANG]||r.n.pt}));
const CN=()=>RANK.map(nm);
const byName={};RANK.forEach(r=>{byName[nm(r)]=r;byName[r.n.pt]=r});
const hasImg=(m,k)=>k!=='c'&&!!byId[m.id];
const cleanImg=(id,k)=>byId[id]&&k!=='c'?img('p',id):null;
const imgUrl=cleanImg;
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
const photoUrl=id=>byId[id]?img('p',id):'';
const PHOTOS=RANK.slice(0,400).map(r=>({id:r.id,n:r.n,cat:r.k,get mn(){return TOPD[r.k].t},get d(){return ''},au:'',li:''}));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=u=>`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`;
const capV=c=>c?`<div class="cap">${esc(c)}</div>`:'';
function drawVis(v){if(!v)return'';if(v.t==='img'&&v.cm)return `<figure class="capf mapf cmf">${imgV(v.u)}<img class="cmi" src="${v.cm}" alt="" loading="lazy"></figure>`;if(v.t==='img')return v.c!=null?`<figure class="capf${v.m?' mapf':''}">${imgV(v.u)}${capV(v.c)}</figure>`:imgV(v.u);if(v.t==='cap')return `<div class="bigtxt nm">${esc(v.c)}</div>`;if(v.t==='photo')return imgV(photoUrl(v.id));if(v.t==='big')return`<div class="bigtxt${v.s?' '+v.s:''}">${esc(v.x)}${v.c?`<small style="display:block;font-size:.45em;opacity:.75;margin-top:6px">${esc(v.c)}</small>`:''}</div>`;return''}
