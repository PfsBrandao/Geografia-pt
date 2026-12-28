// ================= TEMAS =================
const IC={
 qpin:'<path d="M4 4h16v16H4z"/><path d="M4 16l5-5 4 4 3-3 4 4"/><circle cx="15" cy="8.5" r="1.5"/>',
 qtit:'<path d="M4 4h16v12H4z"/><path d="M7 20h10M9 8h6M9 11h4"/>',
 qmov:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
 qmus:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3l9 5H3z"/>',
 pmov:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 escart:'<path d="M9 3h6v5l-2 2v4h3l1 7H7l1-7h3v-4L9 8z"/>',escnom:'<path d="M9 3h6v5l-2 2v4h3l1 7H7l1-7h3v-4L9 8z"/>',esccid:'<path d="M9 3h6v5l-2 2v4h3l1 7H7l1-7h3v-4L9 8z"/>',
 edarq:'<path d="M3 21h18M5 21V9l7-6 7 6v12M9 21v-6h6v6"/>',edest:'<path d="M3 21h18M6 21V8M10 21V8M14 21V8M18 21V8M4 8l8-5 8 5z"/>',edcid:'<path d="M3 21V9l5-3v15M8 21V4l7 3v14M15 21v-9l6 2v7M3 21h18"/>',
 livaut:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',frase:'<path d="M7 7h4v4H8l-1 4M14 7h4v4h-3l-1 4"/>',perso:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M16 4h5v6h-5z"/>',
 autpai:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',nobel:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
 litpt:'<path d="M5 3v18M5 4h12l-2.5 4L17 12H5"/>',musobr:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 musepo:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',opera:'<path d="M4 4c4 2 12 2 16 0v6c0 5-4 9-8 10-4-1-8-5-8-10z"/><path d="M9 10h.01M15 10h.01M9 15c2 1.5 4 1.5 6 0"/>',
 foto:'<path d="M4 7h3l2-3h6l2 3h3v13H4z"/><circle cx="12" cy="13" r="4"/>',teatro:'<path d="M3 4h8v7a4 4 0 0 1-8 0zM13 8h8v7a4 4 0 0 1-8 0z"/>',
 mito:'<path d="M12 2l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z"/>',datas:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 artpt:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/><path d="M7.5 4v7M4 7.5h7M16.5 13v7M13 16.5h7"/>',museu:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3l9 5H3z"/>',muspt:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M12 3l9 5H3z"/>'
};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[id]||''}</svg>`;
const ttl=o=>nm(o);
const imgQ=(k,id)=>({t:'img',u:img(k,id)});
// distratores de pintores: do grupo, do mesmo movimento, depois famosos
function painterC(a,g,mv){const same=mv>=0?shuf(QD.filter(q=>q.mv===mv&&q.a!==a).map(q=>q.a)):[];return fill(uniq(shuf(g.map(x=>x.a)).concat(same)).filter(x=>x!==a).map(PN),PAINTERS.slice(0,150).filter(x=>x!==a).map(PN))}
const centuryTxt=y=>{const c=Math.floor((y-1)/100)+1;const R=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];return y<1?TT('Antes de Cristo','BC'):TT('Século '+(R[c]||c),(c)+(c===1?'st':c===2?'nd':c===3?'rd':'th')+' century')};
function oldestQ(L,g,it,label){
  const P=g.filter(x=>x.y!=null);const n=Math.min(NOPT[Math.min(L,3)-1],P.length);
  for(let t=0;t<40;t++){const s=uniq([it].concat(shuf(P))).filter(x=>x.y!=null).slice(0,n);if(s.length<n||new Set(s.map(x=>x.y)).size<n)continue;
    const old=Math.random()<.6;const b=s.reduce((a,c)=>(old?c.y<a.y:c.y>a.y)?c:a);
    return{q:old?TT('A mais antiga?','Oldest?'):TT('A mais recente?','Newest?'),v:null,a:label(b),o:shuf(s.map(label)),k:'dt'+s.map(x=>x.id).sort().join(''),info:s.slice().sort((a,c)=>a.y-c.y).map(x=>label(x)+': '+x.y).join(' · ')}}
}
const T=[
 // ---- Pintura ----
 {id:'qpin',t:()=>TT('Quadros: pintor','Paintings: painter'),size:20,items:()=>QD,gen:(q,L,g)=>mk(L,TT('Pintor?','Painter?'),imgQ('pa',q.id),PN(q.a),painterC(q.a,g,q.mv),{U:PAINTERS.map(PN),k:'qp'+q.id,info:Q(ttl(q))+(q.y?' · '+q.y:'')})},
 {id:'qtit',t:()=>TT('Quadros: título','Paintings: title'),size:20,items:()=>QD.filter(q=>LANG==='en'||q.tpt),gen(q,L,g){const same=shuf(QD.filter(x=>x!==q&&(x.a===q.a||x.mv===q.mv)&&(LANG==='en'||x.tpt)));
   return mk(L,TT('Título?','Title?'),imgQ('pa',q.id),ttl(q),fill(same.slice(0,4).map(ttl).concat(shuf(g.filter(x=>x!==q)).map(ttl)),QD.slice(0,300).filter(x=>LANG==='en'||x.tpt).map(ttl)),{U:QD.filter(x=>LANG==='en'||x.tpt).map(ttl),k:'qt'+q.id,info:PN(q.a)})}},
 {id:'qmov',t:()=>TT('Quadros: movimento','Paintings: movement'),size:20,items:()=>QD.filter(q=>q.mv>=0),gen(q,L,g){const all=D.MOV.map((_,i)=>MOVN(i));
   const near=[q.mv-2,q.mv-1,q.mv+1,q.mv+2].filter(i=>i>=0&&i<D.MOV.length).map(MOVN);
   return mk(L,TT('Movimento?','Movement?'),imgQ('pa',q.id),MOVN(q.mv),fill(shuf(near),all),{U:all,k:'qm'+q.id,info:Q(ttl(q))+' · '+PN(q.a)})}},
 {id:'qmus',t:()=>TT('Quadros: museu','Paintings: museum'),size:20,items:()=>QD.filter(q=>q.mu&&D.MUS[q.mu]),gen(q,L,g){const all=uniq(QD.filter(x=>x.mu&&D.MUS[x.mu]).map(x=>MUSN(x.mu)));
   return mk(L,TT('Museu?','Museum?'),imgQ('pa',q.id),MUSN(q.mu),fill(uniq(shuf(g).filter(x=>x.mu&&x.mu!==q.mu).map(x=>MUSN(x.mu))),all.slice(0,60)),{U:all,k:'qu'+q.id,info:Q(ttl(q))+(D.MUS[q.mu].c?' · '+CITYN(D.MUS[q.mu].c):'')})}},
 {id:'pmov',t:()=>TT('Pintores: movimento','Painters: movement'),size:20,items:()=>D.PNT.map(([a,m])=>({id:a,a,mv:m,n:{pt:D.P[a].n[0],en:D.P[a].n[1]}})),gen(p,L,g){const all=D.MOV.map((_,i)=>MOVN(i));const near=[p.mv-2,p.mv-1,p.mv+1,p.mv+2].filter(i=>i>=0&&i<D.MOV.length).map(MOVN);
   const pq=paintsOf[p.a]&&paintsOf[p.a][0];
   return mk(L,TT(`${PN(p.a)}: movimento?`,`${PN(p.a)}: movement?`),pq?imgQ('pa',pq.id):null,MOVN(p.mv),fill(shuf(near),all),{U:all,k:'pm'+p.a})}},
 {id:'mito',t:()=>TT('Mitologia na arte','Mythology in art'),size:15,items:()=>MY,gen(m,L,g){const a=D.FIG[m.f[0]];const all=FIGL.map(f=>LANG==='en'?D.FIG[f][1]:D.FIG[f][0]);
   return mk(L,TT('Figura?','Figure?'),imgQ('pa',m.p),LANG==='en'?a[1]:a[0],shuf(all),{U:all,acc:m.f.map(f=>LANG==='en'?D.FIG[f][1]:D.FIG[f][0]),x:m.f.map(f=>LANG==='en'?D.FIG[f][1]:D.FIG[f][0]),k:'my'+m.p,info:Q(ttl(byQ[m.p]))+' · '+PN(byQ[m.p].a)})}},
 // ---- Escultura ----
 {id:'escart',t:()=>TT('Esculturas: artista','Sculptures: artist'),size:15,items:()=>SC.filter(s=>s.a&&D.P[s.a]),gen(s,L,g){const all=uniq(SC.filter(x=>x.a&&D.P[x.a]).map(x=>PN(x.a)));
   return mk(L,TT('Escultor?','Sculptor?'),imgQ('sc',s.id),PN(s.a),fill(uniq(shuf(g).filter(x=>x.a!==s.a).map(x=>PN(x.a))),all),{U:all,k:'sa'+s.id,info:Q(ttl(s))})}},
 {id:'escnom',t:()=>TT('Esculturas: nome','Sculptures: name'),size:15,items:()=>SC,gen:(s,L,g)=>mk(L,TT('Escultura?','Sculpture?'),imgQ('sc',s.id),ttl(s),fill(shuf(g.filter(x=>x!==s)).map(ttl),SC.slice(0,200).map(ttl)),{U:SC.map(ttl),k:'sn'+s.id,info:s.a&&D.P[s.a]?PN(s.a):''})},
 {id:'esccid',t:()=>TT('Esculturas: cidade','Sculptures: city'),size:15,items:()=>SC.filter(s=>s.c),gen(s,L,g){const all=uniq(SC.concat(ED).filter(x=>x.c).map(x=>CITYN(x.c)));
   return mk(L,TT('Cidade?','City?'),imgQ('sc',s.id),CITYN(s.c),fill(uniq(shuf(g).filter(x=>x.c!==s.c).map(x=>CITYN(x.c))),all),{U:all,k:'sc'+s.id,info:Q(ttl(s))})}},
 // ---- Arquitetura ----
 {id:'edarq',t:()=>TT('Edifícios: arquiteto','Buildings: architect'),size:15,items:()=>ED.filter(e=>e.ar.length&&D.P[e.ar[0]]),gen(e,L,g){const all=uniq(ED.filter(x=>x.ar.length&&D.P[x.ar[0]]).map(x=>PN(x.ar[0])));
   return mk(L,TT('Arquiteto?','Architect?'),imgQ('ed',e.id),PN(e.ar[0]),fill(uniq(shuf(g).filter(x=>x.ar[0]!==e.ar[0]).map(x=>PN(x.ar[0]))),all),{U:all,acc:e.ar.map(PN),x:e.ar.map(PN),k:'ea'+e.id,info:Q(ttl(e))+(e.c?' · '+CITYN(e.c):'')})}},
 {id:'edest',t:()=>TT('Edifícios: estilo','Buildings: style'),size:15,items:()=>ED.filter(e=>e.st>=0),gen(e,L,g){const all=uniq(D.STY.map((_,i)=>STYN(i)));
   return mk(L,TT('Estilo?','Style?'),imgQ('ed',e.id),STYN(e.st),fill(uniq(shuf(g).filter(x=>x.st>=0&&x.st!==e.st).map(x=>STYN(x.st))),all),{U:all,k:'es'+e.id,info:Q(ttl(e))})}},
 {id:'edcid',t:()=>TT('Edifícios: cidade','Buildings: city'),size:15,items:()=>ED.filter(e=>e.c),gen(e,L,g){const all=uniq(ED.filter(x=>x.c).map(x=>CITYN(x.c)));
   return mk(L,TT('Cidade?','City?'),imgQ('ed',e.id),CITYN(e.c),fill(uniq(shuf(g).filter(x=>x.c!==e.c).map(x=>CITYN(x.c))),all),{U:all,k:'ec'+e.id,info:Q(ttl(e))})}},
 {id:'musobr',t:()=>TT('Música: compositor','Music: composer'),size:20,items:()=>MS,gen(m,L,g){const all=uniq(MS.map(x=>PN(x.cm)));const same=shuf(MS.filter(x=>CPE[x.cm]===CPE[m.cm]&&x.cm!==m.cm).map(x=>PN(x.cm)));
   // título genérico: ano na pergunta; nas opções não entra quem tem outra obra com o mesmo título; ao escrever valem todos os autores de uma obra igual (título, tonalidade e ano)
   const tt=Q(ttl(m))+(m.g&&m.y?` (${m.y})`:'');const x=uniq(MS.filter(o=>o.b===m.b&&o.cm!==m.cm).map(o=>PN(o.cm)));const acc=uniq(MS.filter(o=>o.b===m.b&&o.cm!==m.cm&&ttl(o)===ttl(m)&&(o.y||0)===(m.y||0)).map(o=>PN(o.cm)));
   return mk(L,TT(`${tt}: compositor?`,`${tt}: composer?`),null,PN(m.cm),fill(uniq(same.slice(0,4).concat(shuf(g).map(x=>PN(x.cm)))).filter(y=>y!==PN(m.cm)&&!x.includes(y)),all.filter(y=>!x.includes(y))),{U:all,k:'mo'+m.id,info:m.y?String(m.y):'',x,...(acc.length?{acc:[PN(m.cm)].concat(acc)}:{})})}},
 {id:'musepo',t:()=>TT('Compositores: época','Composers: era'),size:20,items:()=>COMPOSERS,gen(c,L,g){const all=D.EPO.map(e=>LANG==='en'?e[1]:e[0]);const e=CPE[c.id];
   return mk(Math.min(L,2),TT(`A que época pertence o compositor ${nm(c)}?`,`Which era does the composer ${nm(c)} belong to?`),null,all[e],shuf(all),{k:'me'+c.id,info:D.P[c.id].b?TT('Nasceu em ','Born in ')+D.P[c.id].b:''})}},
 {id:'opera',t:()=>TT('Óperas e bailados','Operas and ballets'),size:20,items:()=>OP,gen(o,L,g){const all=uniq(OP.map(x=>PN(x.cm)));
   return mk(L,o.k==='b'?TT(`${Q(ttl(o))}: compositor?`,`${Q(ttl(o))}: composer?`):TT(`${Q(ttl(o))}: compositor?`,`${Q(ttl(o))}: composer?`),null,PN(o.cm),fill(uniq(shuf(g).map(x=>PN(x.cm))).filter(x=>x!==PN(o.cm)),all),{U:all,k:'op'+o.id,info:o.y?String(o.y):''})}},
 // ---- Outras artes ----
 {id:'foto',t:()=>TT('Fotografia','Photography'),size:10,items:()=>PHO,gen(p,L,g){if(p.y&&Math.random()<.3&&L<4){const ys=[p.y];while(ys.length<NOPT[L-1]){const d=ri(-40,40);if(d&&!ys.includes(p.y+d)&&p.y+d<=2026)ys.push(p.y+d)}return mk(L,TT('Ano?','Year?'),imgQ('ph',p.id),String(p.y),shuf(ys.slice(1).map(String)),{k:'fy'+p.id,info:Q(ttl(p))})}
   return mk(L,TT('Fotografia?','Photo?'),imgQ('ph',p.id),ttl(p),fill(shuf(g.filter(x=>x!==p)).map(ttl),PHO.map(ttl)),{U:PHO.map(ttl),k:'fn'+p.id,info:p.y?String(p.y):''})}},
 {id:'teatro',t:()=>TT('Teatro','Theatre'),size:15,items:()=>PL,gen(p,L,g){const all=uniq(PL.map(x=>PN(x.a)));
   return mk(L,TT(`${Q(ttl(p))}: autor?`,`${Q(ttl(p))}: author?`),null,PN(p.a),fill(uniq(shuf(g).map(x=>PN(x.a))).filter(x=>x!==PN(p.a)),all),{U:all,k:'tp'+p.id})}},
 {id:'datas',t:()=>TT('Datas','Dates'),size:20,items:()=>{const a=QD.filter(x=>x.y&&x.y>1000).slice(0,400).map(x=>({...x,kd:'q'})),b=[],c=MS.filter(x=>x.y&&x.y>=500).slice(0,200).map(x=>({...x,kd:'m'}));return shuf(a.concat(b,c))},gen(it,L,g){
   const lab=x=>ttl(x)+' ('+(x.kd==='q'?PN(x.a):x.kd==='b'?PN(x.a):PN(x.cm))+')';
   if(L===4){const c=centuryTxt(it.y);const cs=uniq([c].concat([-3,-2,-1,1,2,3].map(d=>centuryTxt(it.y+d*100)))).filter(x=>x!==c);return{q:it.kd==='q'?TT('Século?','Century?'):TT(`${Q(ttl(it))}: século?`,`${Q(ttl(it))}: century?`),v:it.kd==='q'?imgQ('pa',it.id):null,a:c,o:shuf([c].concat(cs.slice(0,5))),k:'dc'+it.id,info:String(it.y)}}
   return oldestQ(L,g,it,lab)}},
 // ---- Portugal e museus ----
 {id:'artpt',t:()=>TT('Arte portuguesa','Portuguese art'),size:15,items:()=>{const a=QD.filter(q=>q.pt),b=ED.filter(e=>e.pt),o=[];let i=0,j=0;while(i<a.length||j<b.length){if(i<a.length)o.push(a[i++]);if(j<b.length)o.push(b[j++])}return o},gen(it,L,g){
   if(it.a){const pts=uniq(QD.filter(q=>q.pt).map(q=>PN(q.a)));return mk(L,TT('Pintor?','Painter?'),imgQ('pa',it.id),PN(it.a),fill(shuf(pts.filter(x=>x!==PN(it.a))),PAINTERS.slice(0,80).map(PN)),{U:pts,k:'ap'+it.id,info:Q(ttl(it))})}
   const r=Math.random();
   if(it.st>=0&&r<.5){const all=uniq(D.STY.map((_,i)=>STYN(i)));const pref=uniq(ED.filter(x=>x.pt&&x.st>=0&&x.st!==it.st).map(x=>STYN(x.st)));return mk(L,TT('Estilo?','Style?'),imgQ('ed',it.id),STYN(it.st),fill(shuf(pref),all),{U:all,k:'aps'+it.id,info:Q(ttl(it))})}
   if(it.ar.length&&D.P[it.ar[0]]&&r<.75){const pts=uniq(ED.filter(x=>x.pt&&x.ar.length).map(x=>PN(x.ar[0])));return mk(L,TT('Arquiteto?','Architect?'),imgQ('ed',it.id),PN(it.ar[0]),fill(shuf(pts.filter(x=>x!==PN(it.ar[0]))),ED.filter(x=>x.ar.length).slice(0,80).map(x=>PN(x.ar[0]))),{U:pts,k:'apa'+it.id,info:Q(ttl(it))})}
   const pts=uniq(ED.filter(x=>x.pt).map(ttl));return mk(L,TT('Edifício?','Building?'),imgQ('ed',it.id),ttl(it),fill(shuf(pts.filter(x=>x!==ttl(it))),pts),{U:pts,k:'apn'+it.id,info:it.c?CITYN(it.c):''})}},
 {id:'museu',t:()=>TT('Museus: cidade','Museums: city'),size:20,items:()=>MZ.filter(m=>!m.pt),gen(m,L,g){const all=uniq(MZ.map(x=>CITYN(x.c)));
   return mk(L,TT(`${Q(nm(m))}: cidade?`,`${Q(nm(m))}: city?`),null,CITYN(m.c),fill(uniq(shuf(g).map(x=>CITYN(x.c))).filter(x=>x!==CITYN(m.c)),all),{U:all,k:'mz'+m.id})}},
 {id:'muspt',t:()=>TT('Museus portugueses','Portuguese museums'),size:15,items:()=>MZ.filter(m=>m.pt),gen(m,L,g){const all=uniq(MZ.filter(x=>x.pt).map(x=>CITYN(x.c)));
   return mk(L,TT(`${Q(nm(m))}: cidade?`,`${Q(nm(m))}: city?`),null,CITYN(m.c),fill(uniq(shuf(g).map(x=>CITYN(x.c))).filter(x=>x!==CITYN(m.c)),all),{U:all,k:'mp'+m.id})}}
];
