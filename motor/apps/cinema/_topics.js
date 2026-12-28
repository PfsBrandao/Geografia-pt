// ================= TEMAS =================
const IC={
 clap:'<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 9l1.5-5h16L19 9M8 4l-2 5M13 4l-2 5M18 4l-2 5"/>',
 boom:'<path d="M12 2l2 6 6-2-4 5 5 4-6 1 1 6-4-4-4 4 1-6-6-1 5-4-4-5 6 2z"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c2 2.5 6 2.5 8 0M9 9h.01M15 9h.01"/>',
 mask:'<path d="M4 5c5 2 11 2 16 0v6c0 5-4 9-8 9s-8-4-8-9z"/><path d="M8 10h2M14 10h2M9 15c2-1.5 4-1.5 6 0"/>',
 ghost:'<path d="M5 21V10a7 7 0 0 1 14 0v11l-2.5-2-2.5 2-2-2-2 2-2.5-2z"/><path d="M9.5 10h.01M14.5 10h.01"/>',
 rocket:'<path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2zM9 15l-3 3 1 3 3-2M15 15l3 3-1 3-3-2"/><circle cx="12" cy="9" r="1.5"/>',
 star:'<path d="M12 2l3 7 7 .5-5.5 4.5 2 7L12 17l-6.5 4 2-7L2 9.5 9 9z"/>',
 heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>',
 gun:'<path d="M3 8h16v4h-6l-1 4H8l1-4H3z"/>',
 wand:'<path d="M4 20L16 8M14 4v2M18 8h2M17 5l1.5-1.5M19 11l1.5 1.5"/>',
 helmet:'<path d="M4 16a8 8 0 0 1 16 0zM2 16h20M12 8V4"/>',
 note:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 tv:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 2l4 4 4-4"/>',
 person:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 chair:'<path d="M6 3v18M18 3v18M6 9h12M6 14h12M4 21h4M16 21h4"/>'
};
const TIC={acao:'boom',comedia:'smile',drama:'mask',terror:'ghost',fc:'rocket',anim:'star',romance:'heart',crime:'gun',fant:'wand',guerra:'helmet',musical:'note',pt:'flag',europa:'globe',asia:'globe',latam:'globe',series:'tv',sitcom:'tv',serani:'tv',atores:'person',atrizes:'person',realiz:'chair'};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[TIC[id]||id]||IC.clap}</svg>`;
const still=it=>({t:'img',u:TMI+'w780'+it.st[Math.floor(Math.random()*it.st.length)],c:'still'});
const DEC=LANG==='en'?['1920s','1930s','1940s','1950s','1960s','1970s','1980s','1990s','2000s','2010s','2020s']:['Anos 20','Anos 30','Anos 40','Anos 50','Anos 60','Anos 70','Anos 80','Anos 90','Anos 2000','Anos 2010','Anos 2020'];
const decOf=y=>LANG==='en'?(Math.floor(Math.max(y,1920)/10)*10)+'s':y<1930?'Anos 20':y>=2000?'Anos '+(Math.floor(y/10)*10):'Anos '+String(Math.floor(y/10)*10).slice(2);
function pool(g,all,f){return fill(uniq(shuf(g).map(f)).filter(Boolean),uniq(all.map(f)).filter(Boolean))}
// atores de todo o jogo, por género, para as perguntas de personagem
let ACT=null;function actors(gen){if(!ACT){ACT={1:new Set(),2:new Set(),0:new Set()};D.TOP.forEach(t=>{if(t.k!=='person')t.it.forEach(r=>(r[5]||[]).forEach(c=>{(ACT[c[2]]||ACT[0]).add(c[0])}))})}return[...(ACT[gen]||ACT[0])]}
function filmTopic(id){const d=TOPD[id];const tv=d.k==='tv';return{id,t:()=>d.t,size:20,items:()=>ITEMS(id),gen(it,L,g){const all=ITEMS(id);const r=Math.random();
  const Q=tv?TT('Série?','Series?'):TT('Filme?','Movie?');
  if(r<.52||(!it.d&&!it.cs.length&&r<.8))return mk(L,Q,still(it),it.t,pool(g,all,o=>o.t).filter(x=>x!==it.t),{U:uniq(all.flatMap(o=>[o.pt,o.en])),acc:uniq([it.t,it.pt,it.en]),k:id+'s'+it.id,info:it.y+(it.d?' · '+it.d:'')});
  if(r<.67&&it.d)return mk(L,tv?TT(`Criador de «${it.t}»?`,`Creator of «${it.t}»?`):TT(`Realizador de «${it.t}»?`,`Director of «${it.t}»?`),still(it),it.d,pool(g,all,o=>o.d).filter(x=>x!==it.d&&x!==it.d2),{U:uniq(all.map(o=>o.d)).filter(Boolean),acc:it.d2?[it.d,it.d2]:undefined,k:id+'d'+it.id,info:it.y+(it.d2?' · '+it.d+', '+it.d2:'')});
  if(r<.8){const dc=decOf(it.y);return mk(Math.min(L,3),TT(`Década de «${it.t}»?`,`Decade of «${it.t}»?`),still(it),dc,fill(shuf(DEC.filter(x=>x!==dc&&Math.abs(DEC.indexOf(x)-DEC.indexOf(dc))<=4)),DEC),{k:id+'y'+it.id,info:String(it.y)})}
  const c=it.cs.length?it.cs[Math.floor(Math.random()*Math.min(2,it.cs.length))]:null;
  if(!c)return mk(L,Q,still(it),it.t,pool(g,all,o=>o.t).filter(x=>x!==it.t),{U:uniq(all.flatMap(o=>[o.pt,o.en])),acc:uniq([it.t,it.pt,it.en]),k:id+'s'+it.id});
  const same=g.flatMap(o=>o.cs.filter(x=>x[2]===c[2]).map(x=>x[0])).filter(x=>x!==c[0]&&!it.cs.some(y=>y[0]===x));
  return mk(L,TT(`${c[1]} em «${it.t}»?`,`${c[1]} in «${it.t}»?`),null,c[0],fill(uniq(shuf(same)),actors(c[2]).filter(x=>!it.cs.some(y=>y[0]===x))),{U:actors(c[2]),k:id+'c'+it.id+c[0],info:String(it.y)})}}}
function personTopic(id){const d=TOPD[id];return{id,t:()=>d.t,size:20,items:()=>ITEMS(id),gen(it,L,g){const all=ITEMS(id);
  if(it.f.length&&Math.random()<.2){const fs=uniq(all.flatMap(o=>o.f));const f0=it.f[0];
    return mk(L,TT('Filme?','Movie?'),{t:'img',u:TMI+'w300'+it.pic,c:'por'},f0,fill(shuf(uniq(g.filter(o=>o!==it).flatMap(o=>o.f))).filter(x=>!it.f.includes(x)),fs.filter(x=>!it.f.includes(x))),{U:fs,k:id+'f'+it.id,info:it.a})}
  return mk(L,id==='realiz'?TT('Realizador?','Director?'):id==='atrizes'?TT('Atriz?','Actress?'):TT('Ator?','Actor?'),{t:'img',u:TMI+'w300'+it.pic,c:'por'},it.a,pool(g,all,o=>o.a).filter(x=>x!==it.a),{U:uniq(all.map(o=>o.a)),k:id+'p'+it.id,info:it.f.slice(0,2).join(' · ')})}}}
const T=[...['acao','comedia','drama','terror','fc','anim','romance','crime','fant','guerra','musical','pt','europa','asia','latam','series','sitcom','serani'].map(filmTopic),...['atores','atrizes','realiz'].map(personTopic)];
