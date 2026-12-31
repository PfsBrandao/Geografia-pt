// ================= TEMAS =================
const IC={
 reis:'<path d="M4 17l2-9 4 4 2-6 2 6 4-4 2 9z"/><path d="M4 20h16"/>',
 pres:'<path d="M12 3l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z"/><path d="M8 21h8M12 15v6"/>',
 gov:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M2 9l10-6 10 6M8 13v4M12 13v4M16 13v4"/>',
 mom:'<path d="M5 21V4h10l-2 4 2 4H5"/>',
 fig:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 ant:'<path d="M3 21h18M5 21V9M9 21V9M15 21V9M19 21V9M3 9h18L12 3z"/>',
 s20:'<rect x="4" y="5" width="16" height="13" rx="2"/><circle cx="12" cy="11.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/>',
 s20e:'<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 4v5M15 4v5"/>',
 imp:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 band:'<path d="M5 21V3M5 4h12l-2 4 2 4H5"/>',
 uk:'<path d="M4 17l2-9 4 4 2-6 2 6 4-4 2 9z"/><circle cx="12" cy="14" r="1"/>',
 fr:'<path d="M12 3c2 3 2 5 0 8-2-3-2-5 0-8zM12 11c3-1 6 0 7 3-3 1-5 0-7-3zM12 11c-3-1-6 0-7 3 3 1 5 0 7-3zM12 11v10"/>',
 es:'<path d="M5 17l2-8 3 3 2-5 2 5 3-3 2 8z"/><path d="M5 20h14"/>',
 usa:'<path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z"/>',
 papa:'<path d="M12 2v6M9 5h6M7 21c0-6 2-10 5-12 3 2 5 6 5 12z"/>',
 ru:'<path d="M12 3c-3 2-4 5-4 7h8c0-2-1-5-4-7zM6 10h12v3H6zM7 13l1 8h8l1-8"/>',
 bat:'<path d="M5 3l14 14M19 3L5 17M3 19l3 2M21 19l-3 2M5 17l-2 2M19 17l2 2"/>',
 expl:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 nav:'<path d="M3 17h18l-3 4H6zM12 3v14M12 4l6 9H12M12 6l-5 7h5"/>',
 rom:'<path d="M12 3c-4 0-7 3-7 7 0 2 1 3 2 4M12 3c4 0 7 3 7 7 0 2-1 3-2 4"/><path d="M9 21l3-7 3 7"/>',
 de:'<path d="M12 4l2 3h3l-2 3 1 4-4-2-4 2 1-4-2-3h3z"/><path d="M8 20h8"/>',
 it:'<path d="M10 3l4 1-1 5 4 5-2 2-3-3-2 6-2-1 2-7-2-3z"/>',
 ot:'<path d="M15 4a8 8 0 1 0 5 13 6 6 0 1 1-5-13z"/><path d="M17 9l1 2 2 .3-1.5 1.4.4 2.3-1.9-1-1.9 1 .4-2.3L14 11.3l2-.3z"/>',
 cn:'<path d="M4 9l8-5 8 5M6 9v10M18 9v10M3 19h18M9 13h6M9 16h6"/>',
 jp:'<circle cx="12" cy="12" r="4"/><rect x="3" y="5" width="18" height="14" rx="1"/>',
 geu:'<path d="M12 3v18M5 7h14M7 7l-3 6h6zM17 7l-3 6h6z"/>',
 gas:'<path d="M12 3l3 5h-6zM8 8h8l1 4H7zM6 12h12l1 4H5zM4 16h16v3H4z"/>',
 gmo:'<path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18M12 4V2"/><path d="M9 21v-5a3 3 0 0 1 6 0v5"/>',
 gaf:'<path d="M9 3l5 1 3 4-1 4 3 3-3 6-4 0-1-5-4-3-1-5z"/>',
 gam:'<path d="M4 20h16M6 20l2-6h8l2 6M8 14l1.5-4h5L16 14M9.5 10l1-4h3l1 4"/>',
 lus:'<circle cx="12" cy="12" r="9"/><path d="M12 3c3 3 3 15 0 18M3 12h18"/><circle cx="12" cy="12" r="2.5"/>',
 pen:'<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
 rev:'<path d="M6 21V4M6 4c4-2 8 2 12 0v9c-4 2-8-2-12 0"/>',
 mil:'<path d="M4 20l10-10M14 4l6 6-4 4-6-6zM6 14l4 4M3 21l2-2"/>'
};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[id]||''}</svg>`;
const QS={reis:['Rei?','King?'],pres:['Presidente?','President?'],gov:['Chefe de governo?','Head of government?'],mom:['Acontecimento?','Event?'],fig:['Quem?','Who?'],ant:['Quem?','Who?'],s20:['Quem?','Who?'],s20e:['Acontecimento?','Event?'],imp:['Império?','Empire?'],band:['País?','Country?'],uk:['Rei ou rainha?','Monarch?'],fr:['Quem?','Who?'],es:['Rei ou rainha?','Monarch?'],usa:['Presidente?','President?'],papa:['Papa?','Pope?'],ru:['Quem?','Who?'],bat:['Batalha?','Battle?'],expl:['Explorador?','Explorer?'],nav:['Navio?','Ship?'],rom:['Imperador?','Emperor?'],de:['Quem?','Who?'],it:['Quem?','Who?'],ot:['Sultão?','Sultan?'],cn:['Imperador?','Emperor?'],jp:['Quem?','Who?'],geu:['Quem?','Who?'],gas:['Quem?','Who?'],gmo:['Quem?','Who?'],gaf:['Quem?','Who?'],gam:['Quem?','Who?'],lus:['Quem?','Who?'],pen:['Quem?','Who?'],rev:['Quem?','Who?'],mil:['Quem?','Who?']};
const QQ=id=>TT(QS[id][0],QS[id][1]);
// temas de um só país: o país antes da pergunta ("França · Quem?")
const CQ=(id,q)=>{const c=QCTRY[id];return c?TT(c[0],c[1])+' · '+q:q};
const KIND={rom:'p',de:'p',it:'p',ot:'p',cn:'p',jp:'p',geu:'p',gas:'p',gmo:'p',gaf:'p',gam:'p',lus:'p',pen:'p',rev:'p',mil:'p',reis:'p',pres:'p',gov:'p',fig:'p',ant:'p',s20:'p',uk:'p',fr:'p',es:'p',usa:'p',papa:'p',ru:'p',expl:'p',imp:'imp',mom:'e',s20e:'e',bat:'e',band:'e',nav:'n'};
// tópicos com datas onde faz sentido perguntar "Qual veio primeiro?"
const FIRST={rom:1,de:1,it:1,ot:1,cn:1,jp:1,reis:1,pres:1,gov:1,mom:1,s20e:1,imp:1,bat:1,uk:1,fr:1,es:1,usa:1,papa:1,ru:1,band:1,ant:1};
function cands(it,g,all){return fill(shuf(g.filter(o=>o!==it)).map(o=>o.a),all.map(o=>o.a))}
function firstQ(id,it,L,g){
  const all=ITEMS(id).filter(o=>o.s!=null&&o.b!=null);const n=NOPT[Math.min(L,3)-1];
  const pool=shuf(g.filter(o=>o.b!=null).concat(shuf(all)));const pick=[];const seen=new Set();
  for(const o of [it].concat(pool)){if(o.b==null||seen.has(o.s)||pick.some(p=>p.a===o.a))continue;seen.add(o.s);pick.push(o);if(pick.length>=n)break}
  if(pick.length<4)return null;
  const best=pick.reduce((m,o)=>o.s<m.s?o:m);
  const q=TT('Qual veio primeiro?','Which came first?');
  return {q,v:null,a:best.a,o:shuf(pick.map(o=>o.a)),k:'1st'+id+pick.map(o=>o.id).sort().join(','),info:pick.slice().sort((a,b)=>a.s-b.s).map(o=>o.a+' ('+(KIND[id]==='p'?yr(o.b):years(o,KIND[id]))+')').join(' · ')};
}
function hTopic(id){const d=TOPD[id];const kind=KIND[id];return{id,t:()=>d.t,size:40,items:()=>ITEMS(id),gen(it,L,g){
  if(FIRST[id]&&L<4&&Math.random()<.18){const f=firstQ(id,it,L,g);if(f)return f}
  const all=ITEMS(id);const cap=years(it,kind);
  // barra cronológica: o período deste item (vermelho) no meio de todos os do tema
  const ys=all.flatMap(o=>[o.b,o.d,o.s]).filter(y=>typeof y==='number');const y0=typeof it.b==='number'?it.b:it.s,y1=typeof it.d==='number'?it.d:null;
  const tl=cap&&kind!=='imp'&&typeof y0==='number'&&ys.length>3?[y0,y1,Math.min(...ys),Math.max(...ys)]:null;
  // nos reis de Portugal, às vezes pergunta a dinastia
  // governantes por região: às vezes pergunta onde governou (ou a dinastia, na China)
  const RQ={cn:['Dinastia?','Dynasty?'],geu:['Onde governou?','Where did they rule?'],gas:['Onde governou?','Where did they rule?'],gmo:['Onde governou?','Where did they rule?'],gaf:['Onde governou?','Where did they rule?'],gam:['Onde governou?','Where did they rule?'],lus:['País?','Country?']};
  if(RQ[id]&&it.x&&Math.random()<.3){const xs=uniq(all.map(o=>o.x).filter(x=>x&&x!==it.x));if(xs.length>=3)return mk(Math.min(L,3),TT(RQ[id][0],RQ[id][1]),{t:'img',u:img(d.f,it.id),c:cap,tl},it.x,shuf(xs),{k:'rg'+it.id,info:it.a})}
  if(id==='reis'&&it.x&&Math.random()<.25){const dn=uniq(all.map(o=>o.x).filter(Boolean));return mk(Math.min(L,2),TT('Dinastia?','Dynasty?'),{t:'img',u:img(d.f,it.id),c:cap,tl},it.x,shuf(dn.filter(x=>x!==it.x)),{k:'dn'+it.id,info:it.a})}
  return mk(L,CQ(id,QQ(id)),{t:'img',u:img(d.f,it.id),c:cap,m:kind==='imp'||id==='bat',tl},it.a,cands(it,g,all),{U:all.map(o=>o.a),k:id+it.id})}}}
const T=['reis','pres','gov','mom','ant','rom','s20','s20e','imp','band','uk','fr','es','de','it','usa','papa','ru','ot','cn','jp','geu','gas','gmo','gaf','gam','lus','pen','rev','mil','bat','expl','nav'].filter(id=>TOPD[id]&&TOPD[id].it.length>=6).map(hTopic);
