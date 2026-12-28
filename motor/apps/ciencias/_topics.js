// ================= TEMAS =================
const IC={
 mam:'<path d="M5 9l-1-5 4 3M19 9l1-5-4 3"/><path d="M4 12a8 7 0 0 0 16 0c0-3-3-5-8-5s-8 2-8 5z"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M11 15h2"/>',
 ave:'<path d="M16 7h.01M3 20c4 0 8-2 10-6l3-5 4-1-3-3c-2-1-5 0-6 2L7 13c-2 2-3 4-4 7z"/>',
 rep:'<path d="M4 18c3 0 4-3 7-3s3 3 6 3 3-2 3-4-2-3-4-3H9C6 11 4 13 4 15M16 8l3-2"/><circle cx="17" cy="11" r=".5"/>',
 anf:'<circle cx="8" cy="7" r="2"/><circle cx="16" cy="7" r="2"/><path d="M5 11c0 5 3 8 7 8s7-3 7-8c-2-1-5-2-7-2s-5 1-7 2zM4 20l3-3M20 20l-3-3"/>',
 mar:'<path d="M3 12c3-4 7-5 11-4 3 1 5 3 7 4-2 1-4 3-7 4-4 1-8 0-11-4zM3 12l-1-3v6z"/><circle cx="16" cy="11" r=".8"/>',
 ins:'<circle cx="12" cy="7" r="2"/><path d="M12 9v12M8 12c-3-2-5 0-5 2s2 3 5 2M16 12c3-2 5 0 5 2s-2 3-5 2M8 17c-2 0-4 1-4 3M16 17c2 0 4 1 4 3M11 5L9 2M13 5l2-3"/>',
 arv:'<path d="M12 22v-6M12 16c-5 0-8-3-8-6s3-5 4-5c1-3 7-3 8 0 1 0 4 2 4 5s-3 6-8 6z"/>',
 cog:'<path d="M3 11a9 7 0 0 1 18 0zM9 11v8a3 3 0 0 0 6 0v-8"/>',
 fru:'<path d="M12 7c-4-3-9 0-8 6s5 9 8 7c3 2 7-1 8-7s-4-9-8-6zM12 7c0-2 1-4 3-4"/>',
 mus:'<path d="M6 4c4 2 4 6 6 8s6 3 6 8M6 4c-1 4 1 7 4 9M18 20c1-4-1-7-4-9"/>',
 oss:'<path d="M7 4a2 2 0 0 0-3 3 2 2 0 0 0 3 3l7 7a2 2 0 0 0 3 3 2 2 0 0 0 3-3 2 2 0 0 0-3-3l-7-7a2 2 0 0 0-3-3z"/>',
 ner:'<path d="M12 3v18M12 8l-5-3M12 8l5-3M12 13l-6 1M12 13l6 1M12 18l-4 3M12 18l4 3"/>',
 gem:'<path d="M6 3h12l4 6-10 12L2 9zM2 9h20M9 3l3 6 3-6M12 9v12"/>',
 roc:'<path d="M3 18l3-8 5-4 6 2 4 6-2 5H5z"/><path d="M8 11l4 2 5-3"/>',
 din:'<path d="M3 20l2-6c1-3 3-4 6-4h3l2-4h3l2 2-2 2h-2l-1 4 2 6M8 20l1-4M5 13c-2 0-2-2-2-3"/>',
 els:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 15V9l3 6 3-6v6"/>',
 eln:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h2v6M14 9h2l-2 6"/>',
 elt:'<path d="M3 4h3v16H3zM18 4h3v16h-3zM6 10h12v10H6zM6 14h12M10 10v10M14 10v10"/>',
 uni:'<path d="M3 17l14-14 4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',
 lei:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
 teo:'<path d="M4 20L20 20 4 4z"/><path d="M4 16h4v4"/>',
 con:'<circle cx="5" cy="6" r="1"/><circle cx="11" cy="9" r="1"/><circle cx="18" cy="5" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="8" cy="18" r="1"/><path d="M5 6l6 3 7-4M11 9l4 6-7 3"/>',
 maq:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
 inv:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 0 0-4-10z"/>',
 cie:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 exp:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10"/>'
};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[id]||''}</svg>`;
const imgQ=(k,id)=>({t:'img',u:img(k,id)});
const big=(x,s)=>({t:'big',x,s});
// distratores: primeiro os do mesmo grupo (por exemplo o mesmo género), depois os do conjunto, depois todos
function cands(it,g,all,key){const same=it.x?shuf(all.filter(o=>o.x===it.x&&o.a!==it.a).map(o=>o.a)):[];return fill(same.slice(0,2).concat(shuf(g.filter(o=>o!==it)).map(o=>o.a)),all.map(o=>o.a))}
const QS={mam:['Animal?','Animal?'],ave:['Ave?','Bird?'],rep:['Réptil?','Reptile?'],anf:['Anfíbio?','Amphibian?'],mar:['Animal?','Animal?'],ins:['Inseto?','Insect?'],arv:['Árvore?','Tree?'],cog:['Cogumelo?','Mushroom?'],fru:['O que é?','What is it?'],mus:['Músculo?','Muscle?'],oss:['Osso?','Bone?'],ner:['O que é?','What is it?'],gem:['Mineral?','Mineral?'],roc:['Rocha?','Rock?'],din:['Dinossauro?','Dinosaur?'],con:['Constelação?','Constellation?'],maq:['O que é?','What is it?'],cie:['Cientista?','Scientist?']};
const QQ=id=>TT(QS[id][0],QS[id][1]);
function imgTopic(id,size){const d=TOPD[id];return{id,t:()=>d.t,size:d.size||size,items:()=>ITEMS(id),gen(it,L,g){const all=ITEMS(id);
  return mk(L,QQ(id),imgQ(d.f,it.id),it.a,cands(it,g,all),{U:all.map(o=>o.a),k:id+it.id})}}}
const T=[
 imgTopic('mam'),imgTopic('ave'),imgTopic('rep'),imgTopic('anf'),imgTopic('mar'),imgTopic('ins'),
 imgTopic('arv'),imgTopic('cog'),imgTopic('fru'),
 imgTopic('mus'),imgTopic('oss'),imgTopic('ner'),
 imgTopic('gem'),imgTopic('roc'),imgTopic('din'),
 {id:'els',t:()=>TOPD['els'].t,size:20,items:()=>ELS,gen(e,L,g){
   if(Math.random()<.5){const all=ELS.map(x=>x.a);return mk(L,TT('Elemento?','Element?'),{t:'elx',x:e.x,z:e.y},e.a,fill(shuf(g.filter(x=>x!==e)).map(x=>x.a),all),{U:all,k:'es'+e.y})}
   const all=ELS.map(x=>x.x);const near=ELS.filter(x=>x!==e&&(x.x[0]===e.x[0]||x.a[0]===e.a[0])).map(x=>x.x);
   return mk(L,TT('Símbolo?','Symbol?'),{t:'elx',x:e.a,s:'nm',z:e.y},e.x,fill(shuf(near).slice(0,4),all),{U:all,k:'eS'+e.y})}},
 {id:'eln',t:()=>TOPD['eln'].t,size:20,items:()=>ELS,gen(e,L,g){
   if(Math.random()<.5){const ns=[e.y];for(const d of shuf([-3,-2,-1,1,2,3,4,-4,5,-5,8,-8]))if(e.y+d>=1&&e.y+d<=118&&ns.length<9)ns.push(e.y+d);const all=ELS.map(x=>String(x.y));
     return mk(L,TT('Número atómico?','Atomic number?'),big(e.a+' ('+e.x+')','nm'),String(e.y),ns.slice(1).map(String),{U:all,k:'nz'+e.y})}
   const all=ELS.map(x=>x.a);const near=[-2,-1,1,2,3,-3].map(d=>byZ[e.y+d]).filter(Boolean).map(x=>x.a);
   return mk(L,TT('Elemento?','Element?'),{t:'elx',x:String(e.y),z:e.y},e.a,fill(shuf(near),all),{U:all,k:'zn'+e.y})}},
 {id:'elt',t:()=>TOPD['elt'].t,size:20,items:()=>ELS,gen(e,L,g){const all=ELS.map(x=>x.a);
   const near=[-1,1,-2,2].map(d=>byZ[e.y+d]).filter(Boolean).map(x=>x.a).concat(ELS.filter(x=>x!==e&&elPos(x.y)[1]===elPos(e.y)[1]).map(x=>x.a));
   return mk(L,TT('Elemento?','Element?'),{t:'tab',z:e.y},e.a,fill(shuf(near).slice(0,5),all),{U:all,k:'pt'+e.y,info:e.x+TT(' · número atómico ',' · atomic number ')+e.y})}},
 {id:'uni',t:()=>TOPD['uni'].t,size:15,items:()=>ITEMS('uni'),gen(u,L,g){const it=ITEMS('uni');const gs=uniq(it.map(x=>x.y));const r=Math.random();
   if(r<.45)return mk(Math.min(L,3),TT('Grandeza?','Quantity?'),big(u.x),u.y,fill(shuf(gs.filter(x=>x!==u.y)),gs),{k:'ug'+u.id});
   if(r<.75){const all=it.map(x=>x.a);return mk(L,TT('Unidade?','Unit?'),big(u.x),u.a,fill(shuf(g.filter(x=>x!==u)).map(x=>x.a),all),{U:all,k:'us'+u.id})}
   const all=uniq(it.map(x=>x.x));return mk(L,TT('Símbolo?','Symbol?'),big(u.a,'nm'),u.x,fill(shuf(g.filter(x=>x!==u)).map(x=>x.x),all),{U:all,k:'uS'+u.id})}},
 {id:'lei',t:()=>TOPD['lei'].t,size:15,items:()=>ITEMS('lei'),gen(l,L,g){const all=ITEMS('lei').map(x=>x.a);
   return mk(L,TT('Lei?','Law?'),big(l.x,l.x.length>28?'nm':''),l.a,fill(shuf(g.filter(x=>x!==l)).map(x=>x.a),all),{U:all,k:'le'+l.id})}},
 {id:'teo',t:()=>TOPD['teo'].t,size:15,items:()=>ITEMS('teo'),gen(l,L,g){const all=ITEMS('teo').map(x=>x.a);
   return mk(L,TT('Teorema?','Theorem?'),big(l.x,l.x.length>28?'nm':''),l.a,fill(shuf(g.filter(x=>x!==l)).map(x=>x.a),all),{U:all,k:'te'+l.id})}},
 imgTopic('con'),
 imgTopic('maq'),
 {id:'inv',t:()=>TOPD['inv'].t,size:15,items:()=>ITEMS('inv'),gen(v,L,g){const all=uniq(ITEMS('inv').map(x=>x.a));
   return mk(L,TT('Inventor?','Inventor?'),imgQ('inv',v.id),v.a,fill(uniq(shuf(g).map(x=>x.a)).filter(x=>x!==v.a),all),{U:all,k:'iv'+v.id,info:v.x})}},
 imgTopic('cie'),
 {id:'exp',t:()=>TOPD['exp'].t,size:10,items:()=>ITEMS('exp'),gen(x,L,g){const it=ITEMS('exp');
   if(Math.random()<.6){const all=it.map(o=>o.a);return mk(L,TT('Experiência?','Experiment?'),big(x.x,'nm'),x.a,fill(shuf(g.filter(o=>o!==x)).map(o=>o.a),all),{U:all,k:'xe'+x.id})}
   const all=uniq(it.map(o=>o.y));return mk(L,TT('Cientista?','Scientist?'),big(x.x,'nm'),x.y,fill(uniq(shuf(g).map(o=>o.y)).filter(o=>o!==x.y),all),{U:all,k:'xw'+x.id})}}
];
