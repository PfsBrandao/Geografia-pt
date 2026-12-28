// ================= TEMAS =================
const IC={
 jog:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13h.01"/>',
 cons:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 10v4M6 12h4M15 11h.01M17 13h.01"/>',
 lit:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
 lng:'<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 4-3 7-7 8"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
 esc:'<path d="M5 19l5-14h4l5 14M7.5 12h9"/>',
 gas:'<path d="M3 11h18a9 9 0 0 1-18 0zM12 3v4M8 5l1 3M16 5l-1 3"/>',
 pal:'<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="17" r="3"/>',
 prov:'<path d="M7 7H4v6h3l-2 4M17 7h-3v6h3l-2 4"/>',
 fil:'<circle cx="12" cy="8" r="4"/><path d="M6 21v-2a6 6 0 0 1 12 0v2M9 6h6"/>',
 des:'<path d="M6 21V11a6 6 0 0 1 12 0v10M4 21h16M9 11h6"/>',
 ins:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 fes:'<path d="M4 21l4-12 8 8zM14 3l1 2M19 5l-2 1M20 10h-2M12 8l2-2"/>',
 mit:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 rel:'<path d="M12 3v18M7 8h10"/><circle cx="12" cy="8" r="0.5"/>',
 pre:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
 dan:'<circle cx="13" cy="4" r="2"/><path d="M10 22l2-7-3-3 3-5 4 3 3 1M9 12l-4 1"/>',
 bd:'<path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 dnd:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 2v20M3 7l9 5 9-5M3 17l9-5 9 5"/>'
};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[id]||''}</svg>`;
const CAPMODE={pre:1,gas:1,fil:1,mit:1};
function genTopic(id){const d=TOPD[id];return{id,t:()=>d.t,size:40,items:()=>ITEMS(id),gen(it,L,g){
  const all=ITEMS(id);const names=uniq(all.map(o=>o.a));
  // perguntas sobre uma característica (país, ano, designer…)
  const fk=Object.keys(d.F||{}).filter(k=>it.f[k]);
  // D&D: cada item é uma pergunta (escola, nível, classe…); opções do mesmo tipo, sem outras respostas também certas; ao escrever valem todas
  if(id==='dnd'){const pool=uniq(all.filter(o=>o.kk===it.kk).map(o=>o.a));
    return mk(L,it.qq,{t:'big',x:it.x,s:'nm'},it.a,shuf(pool.filter(x=>x!==it.a)),{U:pool,k:id+it.id,...(it.acc?{acc:[it.a].concat(it.acc)}:{})})}
  if(id==='dan'){const src=rnd(it.v);const pool=uniq(all.map(o=>o.f.pais));
    if(Math.random()<.5)return mk(L,TI(d.F.pais),{t:'vid',s:src},it.f.pais,shuf(pool.filter(x=>x!==it.f.pais)),{U:pool,k:id+'p'+it.id,info:it.a});
    return mk(L,TI(d.q),{t:'vid',s:src,c:it.f.pais},it.a,shuf(g.filter(o=>o!==it).map(o=>o.a)).concat(shuf(names)),{U:names,k:id+it.id})}
  if(fk.length&&L<4&&Math.random()<.35){const k=rnd(fk);const pool=uniq(all.map(o=>o.f[k]).filter(Boolean));
    if(pool.length>=4){const isYear=k==='ano';let c=shuf(pool.filter(x=>x!==it.f[k]));
      if(isYear){const y=+it.f[k];const st=[[15,30,45,60],[10,20,30,40],[6,12,18,25]][Math.min(L,3)-1];c=shuf(uniq(st.flatMap(d=>[y-d,y+d]).filter(x=>x<=2026&&(y<0||x>0)).map(String)))}
      const vis=it.u?{t:'img',u:k==='ano'&&it.h?it.h:it.u,c:it.a}:it.au?{t:'aud',u:it.au,c:it.a}:{t:'big',x:it.x||it.a,c:it.a};
      return mk(Math.min(L,3),TI(d.F[k]),vis,it.f[k],c,{U:isYear?undefined:pool,k:id+k+it.id,info:it.a})}}
  let vis;
  if(it.us)vis={t:'img',u:rnd(it.us)};
  else if(it.au&&(!it.u||Math.random()<.5))vis={t:'aud',u:it.au,c:id==='lng'?'':null};
  else if(it.u)vis={t:'img',u:it.u,c:it.cap||''};
  else vis={t:'big',x:it.x,s:id==='esc'?'':id==='pal'?'md':'nm'};
  const info=id==='lng'&&it.w?'«'+it.w+'»':(it.x&&id!=='esc'?it.x.replace(/\n/g,' '):'');
  return mk(L,TI(d.q),vis,it.a,shuf(g.filter(o=>o!==it).map(o=>o.a)).concat(shuf(names)),{U:names,k:id+it.id,info})}}}
const ORDER=['jog','cons','lit','lng','esc','gas','pal','prov','fil','des','ins','fes','dan','mit','rel','pre','bd'];// 'dnd' pronto mas por publicar (à espera do OK)
const T=ORDER.filter(id=>TOPD[id]&&TOPD[id].it.length>=6).map(genTopic);
