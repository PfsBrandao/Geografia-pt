// ================= TEMAS =================
const IC={
 wc:'<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10z"/><path d="M12 3v4M21 10l-5 0M3 10h5M7 20l2-5M17 20l-2-5"/>',
 euro:'<path d="M12 3l1.8 3.6 4 .6-2.9 2.8.7 4L12 12.1 8.4 14l.7-4-2.9-2.8 4-.6z"/><path d="M8 21h8M12 15v6"/>',
 ucl:'<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
 bola:'<circle cx="12" cy="12" r="8"/><path d="M12 4c3 3 3 13 0 16M4.5 9h15M4.5 15h15"/>',
 fut:'<circle cx="12" cy="7" r="3"/><path d="M8 21l2-7h4l2 7M7 11l5 2 5-2"/><circle cx="18" cy="20" r="2"/>',
 liga:'<path d="M5 3h14v5a7 7 0 0 1-14 0z"/><path d="M12 15v3M8 21h8"/>',
 taca:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0z"/><path d="M8 5H5a3 3 0 0 0 4 4M16 5h3a3 3 0 0 1-4 4M12 13v5M8 21h8"/>',
 ptj:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/><circle cx="16" cy="18" r="3"/>',
 est:'<ellipse cx="12" cy="12" rx="9" ry="5"/><ellipse cx="12" cy="12" rx="5" ry="2.5"/><path d="M3 12v4c0 2.8 4 5 9 5s9-2.2 9-5v-4"/>',
 olv:'<circle cx="6" cy="10" r="3"/><circle cx="12" cy="10" r="3"/><circle cx="18" cy="10" r="3"/><circle cx="9" cy="14" r="3"/><circle cx="15" cy="14" r="3"/>',
 oli:'<path d="M12 2v20M4 6l16 12M20 6L4 18"/><path d="M9 3l3 3 3-3M9 21l3-3 3 3"/>',
 olpt:'<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6M12 12v6"/>',
 ola:'<circle cx="14" cy="4" r="2"/><path d="M9 21l3-6-3-3 4-4 3 3 3 1M6 12l3-3"/>',
 f1:'<path d="M4 21V4h12l-2 4 2 4H4"/><path d="M8 4v8M12 4v8"/>',
 f1p:'<path d="M3 14h18l-2-5H8z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
 circ:'<path d="M5 18c-2-2 0-5 2-6s1-5 4-6 5 2 4 4 3 2 4 4-1 5-4 5H8c-1 0-2 0-3-1z"/>',
 ten:'<circle cx="9" cy="9" r="6"/><path d="M13.5 13.5L21 21M5 6c3 0 5 3 8 3"/>',
 wim:'<path d="M12 3c-4 3-4 15 0 18M12 3c4 3 4 15 0 18"/><circle cx="12" cy="12" r="9"/>',
 nba:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>',
 nbap:'<path d="M5 6h14M7 6l2 12h6l2-12"/><circle cx="12" cy="3" r="1"/>',
 tliga:'<path d="M6 3h12v4a6 6 0 0 1-12 0z"/><path d="M12 13v4M8 21h8M9 17h6"/>',
 super:'<path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.3L12 14l-4.8 2.6.9-5.3L4.3 7.6l5.3-.8z"/><path d="M8 21h8"/>',
 hoq:'<path d="M4 4l9 12h7"/><circle cx="8" cy="19" r="2"/><path d="M3 21h7"/>',
 volta:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h5l3 8M12 3v3"/>',
 tour:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h5l3 8M10 8l2 8"/>',
 cic:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><circle cx="13" cy="4" r="1.5"/><path d="M6 17l5-7 4 3 3 4M11 10l-1-3"/>'
};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[id]||''}</svg>`;
function others(all,it,f){return shuf(uniq(all.filter(o=>o!==it).map(f).filter(Boolean)))}
// quantas vezes cada um ganhou
function countQ(id,it){const all=ITEMS(id);const n=all.filter(o=>o.a===it.a).length;
  const near=uniq([n-2,n-1,n+1,n+2,n+3,n-3,n+4].filter(x=>x>=1)).map(String);
  const last=all.reduce((m,o)=>o.y>m?o.y:m,'');
  return {q:TT('Quantas vezes ganhou?','How many titles?'),v:{t:'big',x:it.a,c:TOPD[id].t},a:String(n),c:shuf(near),k:'n'+id+it.a,info:TT('Até ','Up to ')+last}}
function winTopic(id){const d=TOPD[id];return{id,t:()=>d.t,size:40,items:()=>ITEMS(id),gen(it,L,g){
  const all=ITEMS(id);const ws=uniq(all.map(o=>o.a));
  if(L<4&&Math.random()<.12){const c=countQ(id,it);return mk(Math.min(L,3),c.q,c.v,c.a,c.c,{k:c.k,info:c.info})}
  if(d.h&&Math.random()<.22){const H=d.h.find(h=>h[0]===it.y);if(H){const a=L1(H[1],H[2]);const hs=uniq(d.h.map(h=>L1(h[1],h[2])));return mk(L,TT('País anfitrião?','Host country?'),{t:'big',x:it.y,c:d.t},a,shuf(hs.filter(x=>x!==a)),{U:hs,k:'h'+id+it.y})}}
  const cap=it.sub?L1(SUBN[it.sub][0],SUBN[it.sub][1]):d.t;
  const pool=it.sub?uniq(all.filter(o=>o.sub===it.sub).map(o=>o.a)):ws;
  return mk(L,L1(d.q[0],d.q[1]),{t:'big',x:it.y,c:cap},it.a,shuf(pool.filter(x=>x!==it.a)),{U:pool,k:id+it.id})}}}
function personTopic(id){const d=TOPD[id];return{id,t:()=>d.t,size:40,items:()=>ITEMS(id),gen(it,L,g){
  const all=ITEMS(id);const u=img('p',it.id);
  if(d.x==='clubs'&&it.cl&&it.cl.length&&L>=2&&L<4&&Math.random()<.25){
    const mine=it.cl.map(CLN).filter(Boolean);const pool=uniq(all.flatMap(o=>(o.cl||[]).map(CLN))).filter(c=>c&&!mine.includes(c));
    const a=rnd(mine);return mk(L,TT('Em que clube jogou?','Which club did they play for?'),{t:'img',u,c:it.a},a,shuf(pool),{acc:mine,k:'cl'+it.id,info:mine.join(', ')})}
  if(d.x==='sport'&&it.sp&&L<4&&Math.random()<.2){const sp=uniq(all.map(o=>o.sp).filter(Boolean));if(sp.length>=4)return mk(Math.min(L,2),TT('Modalidade?','Sport?'),{t:'img',u,c:it.a},it.sp,shuf(sp.filter(x=>x!==it.sp)),{k:'sp'+it.id})}
  if(it.c&&L>=2&&L<4&&Math.random()<.15){const cs=uniq(all.map(o=>o.c).filter(Boolean));if(cs.length>=5)return mk(L,TT('País?','Country?'),{t:'img',u,c:it.a},it.c,shuf(cs.filter(x=>x!==it.c)),{k:'pa'+it.id})}
  return mk(L,TT('Quem é?','Who is it?'),{t:'img',u,c:it.c||''},it.a,shuf(g.filter(o=>o!==it).map(o=>o.a)).concat(others(all,it,o=>o.a)),{U:all.map(o=>o.a),k:id+it.id})}}}
function placeTopic(id){const d=TOPD[id];const isC=d.k==='c';return{id,t:()=>d.t,size:40,items:()=>ITEMS(id),gen(it,L,g){
  const all=ITEMS(id);const u=img(d.k,it.id);
  if(!isC&&it.city&&L<4&&Math.random()<.3){const cs=uniq(all.map(o=>o.city).filter(Boolean));if(cs.length>=5)return mk(L,TT('Cidade?','City?'),{t:'img',u,c:it.a},it.city,shuf(cs.filter(x=>x!==it.city)),{k:'ci'+it.id})}
  if(isC&&it.c&&L<4&&Math.random()<.3){const cs=uniq(all.map(o=>o.c).filter(Boolean));if(cs.length>=5)return mk(L,TT('País?','Country?'),{t:'img',u,c:'',m:1},it.c,shuf(cs.filter(x=>x!==it.c)),{k:'pc'+it.id,info:it.a})}
  return mk(L,isC?TT('Circuito?','Circuit?'):TT('Estádio?','Stadium?'),{t:'img',u,c:isC?'':it.c,m:isC?1:0,cm:isC?'img/cm/'+it.id+'.svg':null},it.a,others(all,it,o=>o.a),{U:all.map(o=>o.a),k:id+it.id})}}}
function medalTopic(id){const d=TOPD[id];return{id,t:()=>d.t,size:40,items:()=>ITEMS(id),gen(it,L,g){
  const all=ITEMS(id);const ns=uniq(all.map(o=>o.a));
  return mk(L,TT('Medalha de quem?','Whose medal?'),{t:'big',x:it.city+' '+it.y,c:it.sp+' · '+metal(it.metal)},it.a,shuf(ns.filter(x=>x!==it.a)),{U:ns,k:id+it.id})}}}
const ORDER=['wc','euro','ucl','bola','fut','liga','taca','tliga','super','ptj','est','olv','oli','olpt','ola','f1','f1p','circ','ten','wim','nba','nbap','hoq','volta','tour','cic'];
const T=ORDER.filter(id=>TOPD[id]&&TOPD[id].it.length>=6).map(id=>{const k=TOPD[id].k;return k==='w'?winTopic(id):k==='p'?personTopic(id):k==='m'?medalTopic(id):placeTopic(id)});
