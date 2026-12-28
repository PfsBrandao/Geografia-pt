// ================= DADOS =================
const D=CIN;
const TMI='https://image.tmdb.org/t/p/';
const TEN={acao:'Action and adventure',comedia:'Comedy',drama:'Drama',terror:'Horror',fc:'Science fiction',anim:'Animation',romance:'Romance',crime:'Crime and thriller',fant:'Fantasy',guerra:'War and westerns',musical:'Musicals',pt:'Portuguese cinema',europa:'European cinema',asia:'Asian cinema',latam:'Latin American cinema',series:'TV series',sitcom:'Comedy series',serani:'Animated series',atores:'Actors',atrizes:'Actresses',realiz:'Directors'};
if(LANG==='en')D.TOP.forEach(t=>{if(TEN[t.id])t.t=TEN[t.id]});
const TOPD={};D.TOP.forEach(t=>{TOPD[t.id]=t});
// filmes/séries: [id, título, ano, realizador/criador, [cenas], [[ator, personagem, género]]]
// pessoas: [id, nome, foto, [filmes]]
const ITEMS=id=>{const t=TOPD[id];if(!t)return[];return t.k==='person'?t.it.map(r=>({id:String(r[0]),a:r[1],pic:r[2],f:(LANG==='en'&&r[4])||r[3]||[],n:{pt:r[1],en:r[1]}})):t.it.map(r=>({id:String(r[0]),t:LANG==='en'?(r[7]||r[6]||r[1]):r[6]?r[1]+' ('+r[6]+')':r[1],pt:r[1],en:r[7]||r[6]||r[1],y:r[2],d:r[3],d2:r[8]||null,st:r[4]||[],cs:r[5]||[],n:{pt:r[1],en:r[1]}}))};
// perfil, memória e puzzle usam as fotos de atores e atrizes
const PEOPLE=['atores','atrizes','realiz'].flatMap(k=>ITEMS(k).map(p=>({...p,k})));
const RANK=PEOPLE.filter(p=>p.k!=='realiz'&&p.pic).map(p=>({id:p.id,n:p.n,pic:TMI+'w185'+p.pic,con:{pt:TOPD[p.k].t,en:TOPD[p.k].t},f:p.f}));
const CN=()=>RANK.map(nm);
const byId={};RANK.forEach(r=>{byId[r.id]=r});
const byName={};PEOPLE.forEach(r=>{if(!byName[r.a])byName[r.a]={...r,pic:r.pic?TMI+'w185'+r.pic:''}});
const hasImg=(m,k)=>k!=='c'&&!!(byId[m.id]&&byId[m.id].pic);
const cleanImg=(id,k)=>byId[id]&&k!=='c'?byId[id].pic:null;
const imgUrl=cleanImg;
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
const photoUrl=id=>byId[id]?byId[id].pic:'';
const PHOTOS=RANK.slice(0,400).map(a=>({id:a.id,n:a.n,cat:'p',get mn(){return a.con.pt},get d(){return a.f&&a.f.length?'Entrou em '+a.f.join(', '):''},au:'',li:'https://www.themoviedb.org/person/'+a.id}));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=(u,cls)=>`<img src="${u}" alt="" class="${cls||''}" onerror="this.outerHTML='<div class=imgmiss>${TT('Imagem indisponível','Image unavailable')}</div>'">`;
function drawVis(v){if(!v)return'';if(v.t==='img')return imgV(v.u,v.c);if(v.t==='photo')return imgV(photoUrl(v.id));if(v.t==='big')return`<div class="bigtxt${v.s?' '+v.s:''}">${esc(v.x)}</div>`;return''}
