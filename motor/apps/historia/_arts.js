// ================= DADOS =================
const D=HIS;
const IMGV={urss:2};const img=(k,id)=>(k==='imp'||k==='bat')?`img/${k}/${id}.svg${IMGV[id]?'?v='+IMGV[id]:''}`:(D.U&&D.U[id])||`img/${k}/${id}.webp`;
const Q=t=>'«'+t+'»';
const TEN={reis:'Kings of Portugal',pres:'Presidents of Portugal',gov:'Portuguese heads of government',mom:'Moments in Portuguese history',fig:'Historical figures',rom:'Roman and Byzantine emperors',de:'Holy Roman Empire, Germany and Austria',it:'Kings and leaders of Italy',ot:'Ottoman sultans',cn:'Emperors of China',jp:'Emperors and shōguns of Japan',geu:'Rulers of Europe',gas:'Rulers of Asia',gmo:'Rulers of the Middle East',gaf:'Rulers of Africa',gam:'Rulers of the Americas',lus:'Portuguese-speaking world',pen:'Thinkers and religious figures',rev:'Revolutionaries and activists',mil:'Conquerors and commanders',ant:'Antiquity',s20:'20th century: people',s20e:'20th century: events',imp:'Empires on the map',band:'Historical flags',uk:'Monarchs of England and the UK',fr:'Kings and presidents of France',es:'Monarchs of Spain',usa:'US presidents',papa:'Popes',ru:'Tsars and leaders of Russia',bat:'Battles on the map',expl:'Explorers',nav:'Famous ships'};
if(LANG==='en')D.TOP.forEach(t=>{if(TEN[t.id])t.t=TEN[t.id]});
const TOPD={};D.TOP.forEach(t=>{TOPD[t.id]=t});
const EN=D.EN||{};
// it = [id, nome, extra, ano1, ano2, ordem]
const ITEMS=id=>(TOPD[id]?TOPD[id].it:[]).map(r=>{const E0=EN[r[0]+'@'+id]||EN[r[0]]||[];const e=LANG==='en'?E0:[];return{id:r[0],a:e[0]||r[1],x:e[1]||r[2],b:r[3],d:r[4],s:r[5],n:{pt:r[1],en:E0[0]||r[1]}}});
// anos: negativos são antes de Cristo
const yr=y=>y==null?'':y<0?(-y)+TT(' a.C.',' BC'):String(y);
const years=(x,kind)=>{if(kind==='imp')return LANG==='en'?String(x.x).replace('a.C.','BC'):x.x;
  if(kind==='p'){if(x.b==null&&x.d==null)return'';if(x.d==null)return TT('n. ','b. ')+yr(x.b);if(x.b==null)return TT('m. ','d. ')+yr(x.d);return yr(x.b)+' – '+yr(x.d)}
  if(x.d!=null&&x.b!=null)return yr(x.b)+' – '+yr(x.d);return yr(x.b)};
// retratos para o perfil, a memória e o puzzle
const PEOPLE=['reis','ant','rom','s20','uk','fr','es','de','it','usa','papa','ru','ot','cn','jp','geu','gas','gmo','gaf','gam','lus','pen','rev','mil','expl','pres','gov'];
const RANK=[];const byId={};PEOPLE.forEach(k=>ITEMS(k).forEach(x=>{if(byId[x.id])return;const r={id:x.id,n:x.n,k,con:{pt:TOPD[k].t,en:TOPD[k].t}};byId[x.id]=r;RANK.push(r)}));
const ANIM=RANK.map(r=>({...r,a:r.n[LANG]||r.n.pt}));
const CN=()=>RANK.map(nm);
const byName={};RANK.forEach(r=>{byName[r.n.pt]=r});
const hasImg=(m,k)=>k!=='c'&&!!byId[m.id];
const cleanImg=(id,k)=>byId[id]&&k!=='c'?img(TOPD[byId[id].k].f,id):null;
const imgUrl=cleanImg;
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
const photoUrl=id=>byId[id]?img(TOPD[byId[id].k].f,id):'';
const PHOTOS=RANK.slice(0,400).map(r=>({id:r.id,n:r.n,cat:r.k,get mn(){return TOPD[r.k].t},get d(){return ''},au:'',li:''}));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=u=>`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`;
const capV=c=>c?`<div class="cap">${esc(c)}</div>`:'';
function tlSvg(tl,c){const[a,b,lo0,hi0]=tl;const span=hi0-lo0||1;const st=span>1500?500:span>600?100:span>250?50:span>100?25:10;
  const lo=Math.floor(lo0/st)*st,hi=Math.ceil(hi0/st)*st;const X=y=>12+(y-lo)/(hi-lo)*276;let tk='';
  for(let y=lo;y<=hi;y+=st)tk+=`<line x1="${X(y)}" y1="30" x2="${X(y)}" y2="36" stroke="var(--mute)" stroke-width="1"/>`+((y-lo)/st%(Math.ceil((hi-lo)/st/6))===0?`<text x="${X(y)}" y="47" text-anchor="middle" font-size="9" fill="var(--mute)" font-weight="700">${y<0?(-y)+TT(' a.C.',' BC'):y}</text>`:'');
  const xa=X(a),xb=b!=null?X(b):xa;const w=Math.max(4,xb-xa);const mid=Math.min(Math.max(xa+w/2,40),260);
  return `<svg class="tl" viewBox="0 0 300 50" role="img" aria-label="${esc(c||'')}"><line x1="12" y1="33" x2="288" y2="33" stroke="var(--line)" stroke-width="4" stroke-linecap="round"/>${tk}<rect x="${xa}" y="28" width="${w}" height="10" rx="3" fill="#e23b3b" stroke="#9e1b1b" stroke-width="1"/><text x="${mid}" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">${esc(c||'')}</text></svg>`}
function drawVis(v){if(!v)return'';if(v.t==='img')return v.c!=null?`<figure class="capf${v.m?' mapf':''}${v.tl?' tlf':''}">${imgV(v.u)}${v.tl?tlSvg(v.tl,v.c):capV(v.c)}</figure>`:imgV(v.u);if(v.t==='cap')return `<div class="bigtxt nm">${esc(v.c)}</div>`;if(v.t==='photo')return imgV(photoUrl(v.id));if(v.t==='big')return`<div class="bigtxt${v.s?' '+v.s:''}">${esc(v.x)}</div>`;return''}
