// ================= DADOS =================
const D=SCI;
const img=(k,id)=>`img/${k}/${id}.webp`;
const Q=t=>'«'+t+'»';
// tópicos: it = [id, resposta, extra, extra2]
const TEN={mam:'Mammals',ave:'Birds',rep:'Reptiles',anf:'Amphibians',mar:'Fish and sea animals',ins:'Insects',arv:'Trees',cog:'Mushrooms',fru:'Fruit and vegetables',mus:'Muscles',oss:'Bones',ner:'Nerves and tendons',gem:'Gemstones and minerals',roc:'Rocks',din:'Dinosaurs',els:'Elements: symbol',eln:'Elements: atomic number',elt:'Periodic table',uni:'Units',lei:'Laws of physics',teo:'Theorems and formulas',con:'Constellations',maq:'Machines and instruments',inv:'Inventions',cie:'Scientists',exp:'Famous experiments'};
if(LANG==='en')D.TOP.forEach(t=>{if(TEN[t.id])t.t=TEN[t.id]});
const TOPD={};D.TOP.forEach(t=>{TOPD[t.id]=t});
const EN=D.EN||{};
const ITEMS=id=>(TOPD[id]?TOPD[id].it:[]).map(r=>{const e=(LANG==='en'&&EN[r[0]])||[];return{id:r[0],a:e[0]||r[1],x:e[1]||r[2],y:e[2]||r[3],n:{pt:r[1],en:(EN[r[0]]||[])[0]||r[1]}}});
// elementos
const ELS=ITEMS('els');const byZ={};ELS.forEach(e=>{byZ[e.y]=e});
// posição de cada elemento na tabela periódica (período, grupo); lantanídeos e actinídeos nas linhas 9 e 10
function elPos(z){
  if(z===1)return[1,1];if(z===2)return[1,18];
  const P=[[3,10,2],[11,18,3],[19,36,4],[37,54,5],[55,86,6],[87,118,7]];
  for(const[a,b,p]of P){if(z<a||z>b)continue;
    if(p<=3){const i=z-a;return[p,i<2?i+1:i+11]}
    if(p<=5)return[p,z-a+1];
    if(z>=a+3&&z<=a+16)return[p+3,z-a];   // f-block: lantanídeos/actinídeos (colunas 3..16)
    if(z<a+3)return[p,z-a+1];
    return[p,z-a-13];}
  return[1,1];
}
function tableSvg(z){
  const W=19,H=10.6,c=1;let s='';
  for(let k=1;k<=118;k++){const[r,g]=elPos(k);const y=r>7?r+.6:r;const on=k===z;
    s+=`<rect x="${g-1+.06}" y="${y-1+.06}" width=".88" height=".88" rx=".08" fill="${on?'#e23b3b':'var(--tile)'}" stroke="${on?'#9e1b1b':'var(--mute)'}" stroke-width="${on?.08:.03}"/>`}
  return `<svg viewBox="0 0 18 ${H}" class="ptab" role="img" aria-label="Tabela periódica">${s}</svg>`;
}
// imagens: os seres vivos e objetos vêm das pastas; perfil, memória e puzzle usam os animais
const ANIM=['mam','ave','rep','anf','mar','ins'].flatMap(k=>ITEMS(k).slice(0,120).map(x=>({...x,k})));
const RANK=ANIM.map(x=>({id:x.id,n:x.n,k:x.k,con:{pt:TOPD[x.k].t,en:TOPD[x.k].t}}));
const CN=()=>RANK.map(nm);
const byId={};RANK.forEach(r=>{byId[r.id]=r});
const byName={};RANK.forEach(r=>{byName[r.n.pt]=r});
const hasImg=(m,k)=>k!=='c'&&!!byId[m.id];
const cleanImg=(id,k)=>byId[id]&&k!=='c'?img(byId[id].k,id):null;
const imgUrl=cleanImg;
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
const photoUrl=id=>byId[id]?img(byId[id].k,id):'';
const PHOTOS=['mam','ave','rep','mar','ins'].flatMap(k=>ITEMS(k).slice(0,60).map(x=>({id:x.id,n:x.n,cat:k,get mn(){return TOPD[k].t},get d(){return ''},au:'',li:''})));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=u=>`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`;
function drawVis(v){if(!v)return'';if(v.t==='img')return imgV(v.u);if(v.t==='photo')return imgV(photoUrl(v.id));if(v.t==='big')return`<div class="bigtxt${v.s?' '+v.s:''}">${esc(v.x)}</div>`;if(v.t==='tab')return tableSvg(v.z);if(v.t==='elx')return `<div class="elx"><div class="bigtxt${v.s?' '+v.s:''}">${esc(v.x)}</div>${tableSvg(v.z)}</div>`;return''}
