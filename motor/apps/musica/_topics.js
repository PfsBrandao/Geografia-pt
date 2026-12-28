// ================= TEMAS =================
const IC={
 note:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 guitar:'<path d="M19 3l2 2-5 5M14 8l2 2M11 9a4 4 0 0 0-5 1c-1 1-1 2-2 3s-2 2-1 4 3 3 5 2 2-1 3-2 2-1 2-2a4 4 0 0 0 1-5z"/><circle cx="9" cy="15" r="1.5"/>',
 mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 punk:'<path d="M3 20l3-9 3 5 3-11 3 11 3-5 3 9z"/>',
 wave:'<path d="M2 12h2l2-6 3 12 3-15 3 18 3-12 2 3h2"/>',
 disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3a9 9 0 0 1 9 9"/>',
 sax:'<path d="M14 3h4M16 3v4l-6 9a3 3 0 0 0 5 3l4-7M12 10l2 1M11 12l2 1"/>',
 leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15zM5 19l9-9"/>',
 hat:'<path d="M3 15c3 2 15 2 18 0M6 15l1-6c1-3 9-3 10 0l1 6"/>',
 ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 star:'<path d="M12 2l3 7 7 .5-5.5 4.5 2 7L12 17l-6.5 4 2-7L2 9.5 9 9z"/>',
 film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
 violin:'<path d="M12 2v20M9 6c-3 1-3 4 0 5-3 1-3 5 0 6M15 6c3 1 3 4 0 5 3 1 3 5 0 6"/>',
 flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',
 guit2:'<path d="M12 3c-4 0-6 3-6 6 0 2 1 3 0 5s-2 4 1 6 6 1 7-1 1-3 3-4 3-3 2-6-3-6-7-6z"/><path d="M12 8v13"/>'
};
const TIC={rock:'guitar',pop:'star',metal:'bolt',punk:'punk',indie:'guit2',hiphop:'mic',electro:'wave',soul:'disc',jazz:'sax',reggae:'leaf',country:'hat',disco:'ball',asia:'star',franca:'note',italia:'note',latina:'note',brasil:'note',africa:'globe',fado:'guit2',ptrock:'guitar',pthiphop:'mic',ptatual:'star',ptintervencao:'flag',ptpopular:'note',classica:'violin',trilhas:'film',mundo:'globe',ev:'trophy',fc:'trophy',hinos:'flag'};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[TIC[id]||id]||IC.note}</svg>`;
const aud=it=>({t:'aud',id:it.id,a:it.a,n:it.t});
const ALLC0=['Portugal','Espanha','França','Itália','Alemanha','Reino Unido','Irlanda','Países Baixos','Bélgica','Suíça','Áustria','Suécia','Noruega','Dinamarca','Finlândia','Islândia','Grécia','Turquia','Israel','Rússia','Ucrânia','Polónia','Sérvia','Croácia','Roménia','Bulgária','Estónia','Letónia','Luxemburgo','Mónaco','Jugoslávia','Azerbaijão','Egito','Marrocos','Argélia','Tunísia','Líbano','Síria','Irão','Índia','Paquistão','China','Japão','Taiwan','Mongólia','Cuba','México','Argentina','Chile','Peru','Bolívia','Colômbia','Guatemala','Brasil','Estados Unidos','Canadá','Austrália','Nova Zelândia','Jamaica','Mali','Senegal','Nigéria','Cabo Verde','Angola','África do Sul','Escócia','Eslováquia','Ilhas Faroé'];const ALLC=ALLC0.map(CE);
// distratores: mesmo conjunto primeiro, depois o tema
// artistas que também contam como certos (participações) e opções que se confundem com eles
const ARTOK=it=>uniq([it.a].concat(it.co||[]));
const clashA=(x,ok)=>ok.some(a=>{const A=' '+normFull(a)+' ',X=' '+normFull(x)+' ';return A===X||X.includes(A)||A.includes(X)});
const artC=(c,it)=>{const ok=ARTOK(it);return c.filter(x=>!clashA(x,ok))};
function pool(g,all,f){return fill(uniq(shuf(g).map(f)),uniq(all.map(f)))}
function songTopic(id){const d=TOPD[id];return{id,t:()=>d.t,size:20,items:()=>ITEMS(id),gen(it,L,g){const all=ITEMS(id);const r=Math.random();
  // capa sem texto → artista
  if(it.cov&&r<.22){const c=artC(pool(g,all,o=>o.a).filter(x=>x!==it.a),it);return mk(L,TT('Artista?','Artist?'),{t:'img',u:it.cov},it.a,c,{U:uniq(all.map(o=>o.a)),acc:ARTOK(it),k:id+'c'+it.id,info:it.t})}
  // título (só quando o título não se ouve na letra)
  if(it.ct&&r<.55){const same=shuf(all.filter(o=>o.a===it.a&&o.t!==it.t).map(o=>o.t));const c=fill(same.slice(0,3).concat(shuf(g.filter(o=>o!==it)).map(o=>o.t)),all.map(o=>o.t));
    return mk(L,TT('Canção?','Song?'),aud(it),it.t,c,{U:uniq(all.map(o=>o.t)),k:id+'t'+it.id,info:it.a})}
  const c=artC(pool(g,all,o=>o.a).filter(x=>x!==it.a),it);return mk(L,TT('Artista?','Artist?'),aud(it),it.a,c,{U:uniq(all.map(o=>o.a)),acc:ARTOK(it),k:id+'a'+it.id,info:it.t})}}}
const T=[
 ...['rock','pop','metal','punk','indie','hiphop','electro','soul','jazz','reggae','country','disco','asia','franca','italia','latina','brasil','africa','fado','ptrock','pthiphop','ptatual','ptintervencao','ptpopular'].map(songTopic),
 {id:'classica',t:()=>TOPD['classica'].t,size:20,items:()=>ITEMS('classica'),gen(it,L,g){const all=ITEMS('classica');
   return mk(L,TT('Compositor?','Composer?'),aud(it),it.a,pool(g,all,o=>o.a).filter(x=>x!==it.a),{U:uniq(all.map(o=>o.a)),k:'cl'+it.id,info:it.t})}},
 {id:'trilhas',t:()=>TOPD['trilhas'].t,size:20,items:()=>ITEMS('trilhas'),gen(it,L,g){const all=ITEMS('trilhas');
   if(it.x&&Math.random()<.6){const fs=all.filter(o=>o.x);return mk(L,TT('Filme ou série?','Movie or series?'),aud(it),it.x,pool(g.filter(o=>o.x),fs,o=>o.x).filter(x=>x!==it.x),{U:uniq(fs.map(o=>o.x)),k:'tf'+it.id,info:it.a})}
   return mk(L,TT('Compositor?','Composer?'),aud(it),it.a,pool(g,all,o=>o.a).filter(x=>x!==it.a),{U:uniq(all.map(o=>o.a)),k:'tc'+it.id,info:it.x||it.t})}},
 {id:'mundo',t:()=>TOPD['mundo'].t,size:20,items:()=>ITEMS('mundo'),gen(it,L,g){const all=ITEMS('mundo');const cs=uniq(all.map(o=>o.x).concat(ALLC));
   return mk(L,TT('País?','Country?'),aud(it),it.x,fill(uniq(shuf(g).map(o=>o.x)).filter(x=>x!==it.x),cs),{U:cs,k:'mu'+it.id,info:it.a})}},
 {id:'ev',t:()=>TOPD['ev'].t,size:15,items:()=>ITEMS('ev'),gen(it,L,g){const all=ITEMS('ev');
   if(Math.random()<.55){const cs=uniq(all.map(o=>o.x));return mk(L,TT('País?','Country?'),aud(it),it.x,fill(uniq(shuf(g).map(o=>o.x)).filter(x=>x!==it.x),cs),{U:cs,k:'ec'+it.id,info:it.a+' · '+it.y})}
   return mk(L,TT('Artista?','Artist?'),aud(it),it.a,artC(pool(g,all,o=>o.a).filter(x=>x!==it.a),it),{U:uniq(all.map(o=>o.a)),acc:ARTOK(it),k:'ea'+it.id,info:it.x+' · '+it.y})}},
 {id:'fc',t:()=>TOPD['fc'].t,size:15,items:()=>ITEMS('fc'),gen(it,L,g){const all=ITEMS('fc');
   if(it.ct&&Math.random()<.4)return mk(L,TT('Canção?','Song?'),aud(it),it.t,pool(g,all,o=>o.t).filter(x=>x!==it.t),{U:uniq(all.map(o=>o.t)),k:'ft'+it.id,info:it.a+' · '+it.y});
   return mk(L,TT('Artista?','Artist?'),aud(it),it.a,artC(pool(g,all,o=>o.a).filter(x=>x!==it.a),it),{U:uniq(all.map(o=>o.a)),acc:ARTOK(it),k:'fa'+it.id,info:TT('Venceu em ','Won in ')+it.y})}},
 {id:'hinos',t:()=>TOPD['hinos'].t,size:20,items:()=>ITEMS('hinos'),gen(it,L,g){const all=ITEMS('hinos');const cs=uniq(all.map(o=>o.x));
   return mk(L,TT('País?','Country?'),aud(it),it.x,fill(uniq(shuf(g).map(o=>o.x)).filter(x=>x!==it.x),cs),{U:cs,k:'hn'+it.id})}}
];
