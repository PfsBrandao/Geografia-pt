let LANG=qLang('gp');const TT=(pt,en)=>LANG==='en'?en:pt;
{
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const normFull=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const fmt=n=>Number(n).toLocaleString((LANG==='en'?'en-GB':'pt-PT'));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

// ================= DADOS =================
const byId={},byName={},nameIdx={};
MUN.forEach(m=>{byId[m.id]=m;byName[m.n]=m;const k=norm(m.n);(nameIdx[k]=nameIdx[k]||[]).push(m)});
const ALLN=MUN.map(m=>m.n).sort((a,b)=>a.localeCompare(b,'pt'));
const DISTN=DIST.map(d=>d.n).sort((a,b)=>a.localeCompare(b,'pt'));
const REGN=['Região Autónoma dos Açores','Região Autónoma da Madeira'];
const DR=DISTN.concat(REGN);
const CONT=MUN.filter(m=>m.r==='Continente');
const inDist=d=>MUN.filter(m=>m.d===d);
const ISLN=ILHAS.map(i=>i.n);
const FQ={'Qual é o rio mais longo da Península Ibérica?':['Rio mais longo da Península Ibérica?','Longest river in Iberia?'],
'Qual é o maior rio com nascente e foz em Portugal?':['Maior rio só português?','Longest river entirely in Portugal?'],
'Que rio faz fronteira com Espanha no extremo norte?':['Rio da fronteira norte?','Northern border river?'],
'Que rio faz fronteira com Espanha no Alentejo e Algarve?':['Rio da fronteira sul?','Southern border river?'],
'Que rio corre de sul para norte e desagua em Setúbal?':['Rio que corre para norte até Setúbal?','River flowing north to Setúbal?'],
'Que rio forma a Ria de Aveiro?':['Rio da Ria de Aveiro?','River of the Ria de Aveiro?'],
'Em que rio ficam os Passadiços do Paiva?':['Rio dos Passadiços?','River of the Paiva Walkways?'],
'Que rio passa pela região vinhateira do Alto Douro?':['Rio do Alto Douro Vinhateiro?','River of the Douro wine region?'],
'Qual é o ponto mais alto de Portugal?':['Ponto mais alto de Portugal?','Highest point in Portugal?'],
'Qual é o ponto mais alto de Portugal continental?':['Ponto mais alto do continente?','Highest point on the mainland?'],
'Qual é o ponto mais alto da Madeira?':['Ponto mais alto da Madeira?','Highest point in Madeira?'],
'Qual é o ponto mais alto do Algarve?':['Ponto mais alto do Algarve?','Highest point in the Algarve?'],
'Onde fica o único parque nacional de Portugal?':['Único parque nacional?','The only national park?'],
'Em que serra fica a aldeia do Piódão?':['Serra do Piódão?','Mountains of Piódão?'],
'Que serra foi protegida por causa do lince-ibérico?':['Serra do lince-ibérico?','Iberian lynx mountains?'],
'Qual é a maior ilha dos Açores?':['Maior ilha dos Açores?','Largest Azores island?'],
'Qual é a ilha mais pequena dos Açores?':['Ilha mais pequena dos Açores?','Smallest Azores island?'],
'Em que ilha fica o ponto mais alto de Portugal?':['Ilha do ponto mais alto?','Island of the highest point?'],
'Em que ilha fica a cidade da Horta?':['Horta: ilha?','Horta: island?'],
'Em que ilha fica Angra do Heroísmo?':['Angra do Heroísmo: ilha?','Angra do Heroísmo: island?'],
'Em que ilha fica o vulcão dos Capelinhos?':['Capelinhos: ilha?','Capelinhos: island?']};
const FQT=q=>FQ[q]?TT(FQ[q][0],FQ[q][1]):q;
const GE=g=>LANG==='en'?({'Grupo Oriental':'Eastern Group','Grupo Central':'Central Group','Grupo Ocidental':'Western Group','Arquipélago da Madeira':'Madeira archipelago'}[g]||g):g;
const GRUPOS=LANG==='en'?['Eastern Group','Central Group','Western Group','Madeira archipelago']:['Grupo Oriental','Grupo Central','Grupo Ocidental','Arquipélago da Madeira'];
const RION=RIOS.map(r=>r.n);
const FOZ=uniq(RIOS.map(r=>r.foz).filter(Boolean));
const NASC=uniq(RIOS.map(r=>r.nasce).filter(Boolean));
const SERN=SERRAS.map(s=>s.n);
const LAGOS=EXTRA.lagos,PONTOS=EXTRA.pontos,UNESCO=EXTRA.unesco;
const LAGN=LAGOS.map(l=>l.n),UNEN=UNESCO.map(u=>u.n);
const KIND={cabo:'cabo ou ponta',pen:'península',praia:'praia'};
const PHOTOS=EXTRA2.photos,PH={};PHOTOS.forEach(p=>{PH[p.id]=p});const phOf=c=>PHOTOS.filter(p=>p.cat===c);
const GENT=EXTRA2.gent.map(([m,...g])=>({m:byName[m],g})).filter(x=>x.m),GENTN=GENT.map(x=>x.g[0]);
const PARKS=EXTRA2.parks,PARKN=PARKS.map(p=>p.n);
const artO=n=>/^(Pico|Monte|Morro|Cabeço|Penedo|Cântaro|Castelo|Mosteiro|Palácio|Convento|Santuário|Templo|Arco|Aqueduto|Elevador|Padrão|Oceanário|Paço|Cromeleque|Museu|Sé|Parque)/.test(n)?'o':'a';
const deN=n=>(artO(n)==='o'?'o ':'a ')+n;
const rioDe=n=>n.startsWith('Ribeira')?'a '+n:'o rio '+n;
const WD={};
MUN.forEach(m=>{const a=AVAIL[m.id]||{};WD[m.id]={f:('f' in a)&&!BADF.includes(m.id)?1:null,c:('c' in a)&&!BADC.includes(m.id)?1:null,p:POP[m.id]||null}});
const imgUrl=(id,k)=>AVAIL[id]&&(k in AVAIL[id])?`img/${k}o/${id}.webp`:null;
const cleanImg=(id,k)=>AVAIL[id]&&(k in AVAIL[id])?`img/${k}/${id}.webp`:null;
const pop=id=>WD[id]&&WD[id].p;
const hasImg=(m,k)=>WD[m.id]&&WD[m.id][k];
let RANK=MUN.slice().sort((a,b)=>(pop(b.id)||0)-(pop(a.id)||0));
if(MUN.filter(m=>pop(m.id)).length<250){const k=CONHECIDOS.map(n=>byName[n]).filter(Boolean);RANK=k.concat(MUN.filter(m=>!k.includes(m)).sort((a,b)=>b.a-a.a))}
const regTxt=d=>d.startsWith('Região')?'a '+d:'o distrito de '+d;
const regEn=d=>/Açores/.test(d)?'the Azores':/Madeira/.test(d)?'Madeira':d+' district';
const regDe=d=>d.startsWith('Região')?'da '+d:'do distrito de '+d;

// ================= PROGRESSO (com migração da versão anterior) =================
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
const rhex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const yesterday=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function isoWeek(d=new Date()){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);const y=t.getUTCFullYear();const w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7);return y+'-W'+String(w).padStart(2,'0')}
function fresh(){return{since:today(),v:2,xps:60,lc:2,lv:{},err:[],pts:0,g:{},xp:0,xpw:0,hints:5,chests:1,pz:{id:null,n:0},st:{games:0,correct:0,trains:0,perfect:0,quests:0,chests:0,hints:0,groups:0,l4:0,puzzles:0,bonus:0},ach:{},q:null,day:{last:'',streak:0},x3:0,wk:{w:'',xp:0},nick:'',uid:uuid(),sec:rhex(16),welcome:1}}
let S=store.get('gp_save',null);
function migrate(){
  if(!S){S=fresh();return}
  if(S.v===2)return;
  // cópia de segurança do progresso antigo, nunca apagada
  try{if(!localStorage.getItem('gp_save_v1'))localStorage.setItem('gp_save_v1',JSON.stringify(S))}catch(e){}
  const old=S,N=fresh();
  N.lv=old.lv||{};N.err=Array.isArray(old.err)?old.err:[];N.pts=old.pts||0;
  for(const k in N.lv){const[t,l]=k.split('_');const v=N.lv[k]||{};if(v.s>=1){N.g[t+'|0|'+l]={s:v.s,b:v.b||0};N.st.groups++;if(l==='4')N.st.l4++}}
  N.xp=Math.round(N.pts/10);N.xpw=N.xp;N.xps=1;
  if(N.pts>0){N.hints=10;N.chests=2;N.welcome=2}
  S=N;
}
migrate();
// curva de níveis como na Atom: o nível 1→2 custa 37 000 XP e cada nível custa mais 3,5% que o anterior
const LN=L=>Math.round(37000*Math.pow(1.035,L-1));
function lvlInfo(xp){let L=1,x=xp;while(x>=LN(L)){x-=LN(L);L++}return{L,cur:x,need:LN(L)}}
const xpAt=(L,fr)=>{let t=0;for(let i=1;i<L;i++)t+=LN(i);return Math.round(t+fr*LN(L))};
// converter o XP de versões anteriores mantendo o nível e a parte já feita do nível
if(S.lc!==3){
  const old=(x,a,b)=>{let L=1,n=a;while(x>=n){x-=n;L++;n=a+b*(L-1)}return[L,x/n]};
  const v60=S.xps===60;const[L,fr]=v60?old(S.xp,6000,1500):old(S.xp,100,50);
  const nx=S.xp>0?xpAt(L,fr):0;S.xpw=v60?Math.max(0,(S.xpw||0)+nx-S.xp):Math.round((S.xpw||0)*60);S.xp=nx;
  if(!v60&&S.wk)S.wk.xp=0;if(!v60&&S.q&&S.q.xp)S.q.xp.got=Math.round(S.q.xp.got*60);S.xps=60;S.lc=3;
}
const save=()=>{store.set('gp_save',S);if(window.__cloud)window.__cloud()};
save();

// ================= TEMAS E GRUPOS =================
const IC={
 band:'<path d="M5 3v18M5 4h12l-2.5 4L17 12H5"/>',
 bras:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M12 8v8M8 11h8"/>',
 mapa:'<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 cont:'<path d="M8 3l5 2 4-1-1 6 3 5-6 3-3 3-3-5-3-4 2-4z"/>',
 dist:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
 mdis:'<path d="M4 12h13M12 6l6 6-6 6"/>',
 ilha:'<path d="M3 18c3-2 6-2 9 0s6 2 9 0M6 15c1-4 3-7 6-7s5 3 6 7"/>',
 rios:'<path d="M5 3c6 3-3 6 3 9s-3 6 3 9M14 3c6 3-3 6 3 9"/>',
 serr:'<path d="M2 20l7-12 4 6 3-4 6 10z"/>',
 lago:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
 cabo:'<path d="M10 21l1-12h2l1 12zM9 9h6l-1-3h-4zM12 3v3M4 6l4 2M20 6l-4 2M3 21h18"/>',
 unes:'<path d="M3 9l9-5 9 5zM5 9v9M9 9v9M15 9v9M19 9v9M3 20h18"/>',
 area:'<path d="M4 4h16v16H4zM4 12h16M12 4v16"/>',
 monu:'<path d="M12 2l3 6H9zM8 8h8v13H8zM4 21h16M11 12h2v4h-2z"/>',
 cast:'<path d="M4 21V8h3v3h3V8h4v3h3V8h3v13zM10 21v-5h4v5"/>',
 pont:'<path d="M2 16h20M4 16c2-6 6-8 8-8s6 2 8 8M8 16v-4M12 16v-6M16 16v-4"/>',
 aldh:'<path d="M3 21V11l5-4 5 4v10zM13 21v-7l4-3 4 3v7M7 21v-4h2v4"/>',
 gent:'<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>',
 parq:'<path d="M12 2l5 8h-3l4 6h-5v5h-2v-5H6l4-6H7z"/>',
 popu:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M14 20c0-3 2-5 4-5s3 2 3 5"/>',
 alti:'<path d="M3 20l6-10 4 5 2-3 6 8zM16 3v6M13 6l3-3 3 3"/>'
};
const icon=(id,sz)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${sz?`width="${sz}" height="${sz}"`:''}>${IC[id]}</svg>`;
const NOPT=[4,6,8];
const LVN=LANG==='en'?['4 options','6 options','8 options','Type the answer']:['4 opções','6 opções','8 opções','Escrever a resposta'];
// pergunta: cands já vêm por ordem de preferência; U = lista para as previsões do nível 4
function mk(L,q,v,a,cands,extra){
  const o={q,v,a,...extra};
  if(L===4){o.typ=1;o.sug=o.sug||uniq((o.U||cands).concat([a]));delete o.U;return o}
  delete o.U;const n=NOPT[L-1];const ex=new Set([a].concat(o.x||[]).concat(o.acc||[]));
  const pick=uniq(cands).filter(c=>!ex.has(c)).slice(0,n-1);
  o.o=shuf([a].concat(pick));return o;
}
const fill=(first,rest)=>uniq(first.concat(shuf(rest)));
// distratores de municípios: primeiro o grupo; no nível 3 também o mesmo distrito/ilha
function munC(m,L,grp){
  const g=shuf(grp.filter(x=>x!==m&&x.n));
  let c;
  if(L>=3){const same=shuf(MUN.filter(x=>x!==m&&x.d===m.d));c=same.slice(0,4).concat(g)}
  else c=g;
  return fill(c.map(x=>x.n),RANK.slice(0,200).filter(x=>x!==m).map(x=>x.n));
}
function chunk(a,n){const out=[];for(let i=0;i<a.length;i+=n)out.push(a.slice(i,i+n));if(out.length>1&&out[out.length-1].length<n/2){const l=out.pop();out[out.length-1]=out[out.length-1].concat(l)}return out}
function photoQ(p,L,g,qq,f){
  const same=PHOTOS.filter(x=>x.cat===p.cat&&(!f||f(x)));const names=fill(shuf(g.filter(x=>x!==p&&(!f||f(x))).map(x=>x.n)),same.map(x=>x.n));
  const U=same.map(x=>x.n);
  if(Math.random()<.7||p.cat==='aldh'&&p.n===p.mn)return mk(L,qq,{t:'photo',id:p.id},p.n,names,{U,k:'ph'+p.id,info:p.mn+' · '+p.d});
  const m=byId[p.m];return mk(L,TT(`${p.n}: município?`,`${p.n}: municipality?`),{t:'photo',id:p.id},m.n,munC(m,3,[]),{U:ALLN,k:'phm'+p.id,info:m.d});
}
function cmpQ(L,grp,it,val,label,unit,big,key){
  const P=grp.filter(m=>val(m)!=null);const n=Math.min(NOPT[L-1],P.length);
  for(let t=0;t<40;t++){
    const s=uniq([it].concat(shuf(P))).filter(m=>val(m)!=null).slice(0,n);
    if(s.length<n||new Set(s.map(val)).size<n)continue;
    const best=s.reduce((a,b)=>(big?val(b)>val(a):val(b)<val(a))?b:a);
    return{q:label+'?',v:null,a:best.n,o:shuf(s.map(x=>x.n)),k:key+s.map(x=>x.id).sort().join(''),
      info:s.slice().sort((a,b)=>val(b)-val(a)).map(x=>x.n+': '+fmt(val(x))+' '+unit).join(' · ')};
  }
}
function cmpIn(d,val,label,unit,big,key){
  const ms=inDist(d).filter(m=>val(m)!=null);if(ms.length<2)return null;
  const best=ms.reduce((a,b)=>(big?val(b)>val(a):val(b)<val(a))?b:a);
  return{q:label+' '+TT(`(${d})?`,`(${d})?`),v:null,a:best.n,typ:1,sug:ms.map(m=>m.n),k:key+d,info:best.n+': '+fmt(val(best))+' '+unit};
}
function imgQ(L,m,grp,k){
  const word=k==='f'?'bandeira':'brasão';
  // perguntas com imagens nas opções foram retiradas (28/12): fica só a imagem com opções em texto
  if(false){
    const n=NOPT[L-1];const c=uniq(shuf(grp.filter(x=>x!==m&&hasImg(x,k))).concat(shuf(RANK.filter(x=>x!==m&&hasImg(x,k)))).map(x=>x.id)).slice(0,n-1);
    return{q:k==='f'?TT(`Bandeira: ${m.n}?`,`Flag: ${m.n}?`):TT(`Brasão: ${m.n}?`,`Coat of arms: ${m.n}?`),v:null,a:m.id,o:shuf([m.id].concat(c)),oi:k,k:'r'+k+m.id,info:m.n+' · '+m.d};
  }
  return mk(L,TT('Município?','Municipality?'),{t:'img',id:m.id,k},m.n,munC(m,L,grp),{U:ALLN,k:k+m.id,info:m.d});
}
const T=[
 {id:'band',t:'Bandeiras',size:20,items:()=>RANK.filter(m=>hasImg(m,'f')),gen:(m,L,g)=>imgQ(L,m,g,'f')},
 {id:'bras',t:'Brasões',size:20,items:()=>RANK.filter(m=>hasImg(m,'c')),gen:(m,L,g)=>imgQ(L,m,g,'c')},
 {id:'mapa',t:'Municípios no mapa',size:20,items:()=>RANK,gen:(m,L,g)=>mk(L,TT('Município?','Municipality?'),{t:'map',id:m.id},m.n,munC(m,L,g),{U:ALLN,k:'mapa'+m.id})},
 {id:'cont',t:'Contornos',size:20,items:()=>RANK,gen:(m,L,g)=>mk(L,TT('Município?','Municipality?'),{t:'shape',id:m.id},m.n,munC(m,L,g),{U:ALLN,k:'cont'+m.id})},
 {id:'dist',t:'Distritos',size:20,items:()=>DR,gen(d,L,g){
   if(L>=2&&Math.random()<.3){const c=inDist(d).length;const qq=TT(`Quantos municípios tem ${regTxt(d)}?`,`How many municipalities are in ${regEn(d)}?`);
    if(L===4)return{q:qq,v:{t:'dist',n:d},a:String(c),typ:1,sug:[],k:'dcnt'+d,num:1};
    const opts=shuf(uniq([-6,-4,-3,-2,-1,1,2,3,4,5,7].map(x=>c+x).filter(x=>x>0))).slice(0,NOPT[L-1]-1).map(String);
    return{q:qq,v:{t:'dist',n:d},a:String(c),o:shuf(opts.concat(String(c))),k:'dcnt'+d}}
   return mk(L,TT('Distrito ou região?','District or region?'),{t:'dist',n:d},d,fill(shuf(g),DR),{U:DR,k:'dist'+d})}},
 {id:'mdis',t:'Município e distrito',size:25,items:()=>RANK.filter(m=>m.r==='Continente'),gen(m,L,g){
   if(L<4&&Math.random()<.25){const others=shuf(g.filter(x=>x.d!==m.d)).map(x=>x.n).concat(shuf(CONT.filter(x=>x.d!==m.d)).map(x=>x.n));return mk(L,TT(`Distrito de ${m.d}?`,`In ${m.d} district?`),null,m.n,others,{k:'mdi2'+m.id})}
   return mk(L,TT(`${m.n}: distrito?`,`${m.n}: district?`),null,m.d,shuf(DISTN),{U:DISTN,k:'mdis'+m.id})}},
 {id:'ilha',t:'Ilhas',groupsFn:()=>[ILHAS.map(i=>({isl:i})),MUN.filter(m=>m.r==='Açores').map(m=>({mun:m})),MUN.filter(m=>m.r==='Madeira').map(m=>({mun:m}))],gen(it,L,g){
   if(it.isl){const i=it.isl;const r=Math.random();const fs=ILHA_FACTOS.filter(f=>f.a===i.n);const names=fill(shuf(g.map(x=>x.isl.n)),ISLN);
    if(r<.55)return mk(L,TT('Ilha?','Island?'),{t:'isl',n:i.n},i.n,names,{U:ISLN,k:'isl'+i.n});
    if((r<.8||!fs.length)&&(L===1||L===4))return mk(L,TT(`${i.n}: grupo?`,`${i.n}: island group?`),null,GE(i.g),shuf(GRUPOS),{U:GRUPOS,k:'igrp'+i.n});
    if(!fs.length)return mk(L,TT('Ilha?','Island?'),{t:'isl',n:i.n},i.n,names,{U:ISLN,k:'isl'+i.n});
    const f=rnd(fs);return mk(L,FQT(f.q),null,f.a,names,{U:ISLN,k:'ifac'+f.q,x:f.q.includes('Açores')?['Madeira','Porto Santo']:[]})}
   const m=it.mun;const same=MUN.filter(x=>x.r===m.r&&x!==m);
   if(Math.random()<.5){const isl=uniq(MUN.filter(x=>x.r===m.r).map(x=>x.i));return mk(L,TT(`${m.n}: ilha?`,`${m.n}: island?`),null,m.i,fill(shuf(isl),ISLN),{U:ISLN,k:'imun'+m.id})}
   return mk(L,TT('Município?','Municipality?'),{t:'map',id:m.id},m.n,fill(shuf(same).map(x=>x.n),ALLN),{U:ALLN,k:'imap'+m.id})}},
 {id:'rios',t:'Rios',size:9,items:()=>RIOS,gen(rv,L,g){
   const ms=RIO_MUN.filter(x=>x[1]===rv.n),fs=RIO_FACTOS.filter(f=>f.a===rv.n);
   const kinds=[];if(RIOPATH[rv.n])kinds.push('path','path');if(ms.length)kinds.push('mun');if(rv.foz&&L>=2&&(L===4||FOZ.length>=NOPT[L-1]))kinds.push('foz');if(rv.nasce&&L>=3&&(L===4||NASC.length>=NOPT[L-1]))kinds.push('nasce');if(fs.length)kinds.push('fact');
   const names=fill(shuf(g.map(x=>x.n)),RION);const k=rnd(kinds.length?kinds:['fact']);
   if(k==='path')return mk(L,TT('Rio?','River?'),{t:'river',n:rv.n},rv.n,names,{U:RION,k:'rpath'+rv.n,info:rv.info});
   if(k==='mun'){const[mn,rio,x]=rnd(ms);return mk(L,TT(`Rio em ${mn}?`,`River in ${mn}?`),{t:'map',id:byName[mn].id,z:1},rio,names,{U:RION,x:x||[],k:'rmun'+mn})}
   if(k==='foz')return mk(L,TT(`${rv.n}: foz?`,`${rv.n}: mouth?`),null,rv.foz,shuf(FOZ),{U:FOZ,k:'rfoz'+rv.n,info:rv.info});
   if(k==='nasce')return mk(L,TT(`${rv.n}: nascente?`,`${rv.n}: source?`),null,rv.nasce,shuf(NASC),{U:NASC,k:'rnas'+rv.n,info:rv.info});
   if(!fs.length)return mk(L,TT('Rio?','River?'),{t:'river',n:rv.n},rv.n,names,{U:RION,k:'rpath'+rv.n});
   const f=rnd(fs);return mk(L,FQT(f.q),null,f.a,names,{U:RION,k:'rfac'+f.q,info:rv.info})}},
 {id:'serr',t:'Serras',size:8,items:()=>SERRAS,gen(s,L,g){
   const r=Math.random();const fs=SERRA_FACTOS.filter(f=>f.a===s.n);
   if(L>=2&&L<4&&r<.3&&s.alt){const S2=uniq([s].concat(shuf(g.filter(x=>x.alt))).concat(shuf(SERRAS.filter(x=>x.alt))));const n=NOPT[L-1];const ss=[];for(const x of S2){if(ss.length>=n)break;if(!ss.some(y=>y.alt===x.alt))ss.push(x)}const b=ss.reduce((a,c)=>c.alt>a.alt?c:a);
    return{q:TT('A mais alta?','Highest?'),v:null,a:b.n,o:shuf(ss.map(x=>x.n)),k:'salt'+ss.map(x=>x.n).sort().join(''),info:ss.slice().sort((a,c)=>c.alt-a.alt).map(x=>x.n+': '+fmt(x.alt)+' m').join(' · ')}}
   if(s.x!=null&&r>=.3&&r<.65)return mk(L,TT('Serra ou pico?','Mountain or peak?'),{t:'pt',r:s.r,x:s.x,y:s.y},s.n,fill(shuf(g.map(x=>x.n)),SERN),{U:SERN,k:'smap'+s.n,info:s.info});
   if(r<.7||!fs.length)return mk(L,TT(`${s.n}: distrito?`,`${s.n}: district?`),null,s.d[0],shuf(DR),{U:DR,x:s.d,acc:s.d,k:'sdis'+s.n,info:s.info});
   const f=rnd(fs);return mk(L,FQT(f.q),null,f.a,fill(shuf(g.map(x=>x.n)),SERN),{U:SERN,k:'sfac'+f.q,info:s.info})}},
 {id:'lago',t:'Albufeiras e lagoas',size:10,items:()=>LAGOS,gen(l,L,g){
   const r=Math.random();const names=fill(shuf(g.map(x=>x.n)),LAGN);
   if(r<.55)return mk(L,TT('Albufeira ou lagoa?','Reservoir or lagoon?'),{t:'lake',n:l.n},l.n,names,{U:LAGN,k:'lmap'+l.n,info:l.ds.join(', ')+' · '+fmt(l.a)+' km²'});
   if(r<.85||L===4)return mk(L,TT(`${l.n}: distrito?`,`${l.n}: district?`),null,l.ds[0],shuf(DR),{U:DR,acc:l.ds,x:l.ds,k:'ldis'+l.n,info:l.ds.join(', ')});
   const n=NOPT[L-1];const s=uniq([l].concat(shuf(g)).concat(shuf(LAGOS))).slice(0,n);const b=s.reduce((a,c)=>c.a>a.a?c:a);
   return{q:TT('A maior?','Largest?'),v:null,a:b.n,o:shuf(s.map(x=>x.n)),k:'lare'+s.map(x=>x.n).sort().join(''),info:s.slice().sort((a,c)=>c.a-a.a).slice(0,4).map(x=>x.n+': '+fmt(x.a)+' km²').join(' · ')}}},
 {id:'cabo',t:'Cabos, praias e penínsulas',size:10,items:()=>{const by={cabo:[],pen:[],praia:[]};PONTOS.forEach(p=>by[p.k].push(p));const out=[];while(by.cabo.length||by.pen.length||by.praia.length){for(const k of ['cabo','praia','praia','pen'])if(by[k].length)out.push(by[k].shift())}return out},gen(p,L,g){
   const same=PONTOS.filter(x=>x.k===p.k).map(x=>x.n);let names=fill(shuf(g.filter(x=>x.k===p.k).map(x=>x.n)),same);if(p.k==='pen')names=names.concat(shuf(PONTOS.filter(x=>x.k==='cabo').map(x=>x.n)));
   const mq=!p.nm&&p.k!=='pen';
   if(Math.random()<.65||!mq)return mk(L,p.k==='praia'?TT('Praia?','Beach?'):p.k==='pen'?TT('Península?','Peninsula?'):TT('Cabo ou ponta?','Cape or point?'),{t:'pt',r:p.r,x:p.x,y:p.y},p.n,names,{U:same,k:'pmap'+p.n,info:p.mn+' · '+p.d});
   const m=byId[p.m];return mk(L,TT(`${p.n}: município?`,`${p.n}: municipality?`),null,m.n,munC(m,3,[]),{U:ALLN,k:'pmun'+p.n,info:m.d})}},
 {id:'unes',t:'Património UNESCO',size:6,items:()=>UNESCO,gen(u,L,g){
   const r=Math.random();const names=fill(shuf(g.map(x=>x.n)),UNEN);
   if(r<.45)return mk(L,TT('Património Mundial?','World Heritage Site?'),{t:'pt',r:u.r,x:u.x,y:u.yv},u.n,names,{U:UNEN,k:'umap'+u.n,info:u.mn+' · classificado em '+u.y});
   if((r<.75||L<2)&&!u.nm){const m=byId[u.m];return mk(L,TT(`${u.n}: município?`,`${u.n}: municipality?`),null,m.n,munC(m,3,[]),{U:ALLN,k:'umun'+u.n,info:m.d})}
   const Y=uniq(UNESCO.map(x=>String(x.y)).concat(['1990','2007','2016','1979','2023']));return mk(L,TT(`${u.n}: ano UNESCO?`,`${u.n}: UNESCO year?`),null,String(u.y),shuf(Y),{U:Y,k:'uano'+u.n,num:L===4?1:0})}},
 {id:'monu',t:'Monumentos',size:20,items:()=>phOf('monu'),gen:(p,L,g)=>photoQ(p,L,g,TT('Monumento?','Monument?'))},
 {id:'cast',t:'Castelos',size:20,items:()=>phOf('cast'),gen:(p,L,g)=>photoQ(p,L,g,TT('Castelo?','Castle?'))},
 {id:'pont',t:'Pontes e barragens',size:17,items:()=>phOf('pont'),gen:(p,L,g)=>photoQ(p,L,g,p.k==='barragem'?TT('Barragem?','Dam?'):TT('Ponte?','Bridge?'),x=>x.k===p.k)},
 {id:'aldh',t:'Aldeias históricas',size:12,items:()=>phOf('aldh'),gen:(p,L,g)=>photoQ(p,L,g,TT('Aldeia?','Village?'))},
 {id:'gent',t:'Gentílicos',size:20,items:()=>GENT,gen(it,L,g){
   const others=fill(shuf(g.filter(x=>x!==it).map(x=>x.g[0])),GENTN.filter(x=>!it.g.includes(x)));
   if(Math.random()<.55)return mk(L,TT(`Natural de ${it.m.n}?`,`Demonym of ${it.m.n}?`),null,it.g[0],others,{U:GENTN,acc:it.g,x:it.g,k:'gent'+it.m.id,info:it.g.join(TT(' ou ',' or '))});
   return mk(L,TT(`${it.g[0]}: município?`,`${it.g[0]}: municipality?`),null,it.m.n,fill(shuf(g.filter(x=>x!==it).map(x=>x.m.n)),GENT.map(x=>x.m.n).filter(x=>x!==it.m.n)),{U:ALLN,k:'gmun'+it.m.id,info:it.g.join(TT(' ou ',' or '))+' · '+it.m.d})}},
 {id:'parq',t:'Parques naturais',size:15,items:()=>PARKS,gen(p,L,g){
   if(Math.random()<.6)return mk(L,TT('Parque natural?','Nature park?'),{t:'park',n:p.n},p.n,shuf(PARKN),{U:PARKN,k:'pkmap'+p.n,info:p.ds.join(', ')+' · '+fmt(p.a)+' km²'});
   return mk(L,TT(`${p.n}: distrito?`,`${p.n}: district?`),null,p.ds[0],shuf(DR),{U:DR,acc:p.ds,x:p.ds,k:'pkdis'+p.n,info:p.ds.join(', ')})}},
 {id:'area',t:'Área',size:30,items:()=>RANK,gen(m,L,g){
   if(L===4)return Math.random()<.5?cmpIn(m.d,x=>x.a,TT('Maior área','Largest area'),'km²',1,'adb'):cmpIn(m.d,x=>x.a,TT('Menor área','Smallest area'),'km²',0,'ads');
   const big=Math.random()<.6;return cmpQ(L,g,m,x=>x.a,big?TT('Maior área','Largest area'):TT('Menor área','Smallest area'),'km²',big,big?'ab':'as')}},
 {id:'popu',t:'População',size:30,items:()=>RANK.filter(m=>pop(m.id)),gen(m,L,g){
   const f=x=>pop(x.id);if(L===4)return cmpIn(m.d,f,TT('Mais populoso','Most populous'),'habitantes',1,'pdb');
   const big=Math.random()<.7;return cmpQ(L,g,m,f,big?TT('Mais habitantes','Most people'):TT('Menos habitantes','Fewest people'),'habitantes',big,big?'pb':'ps')}},
 {id:'alti',t:'Altitude',size:30,items:()=>RANK.filter(m=>m.h!=null),gen(m,L,g){
   if(L===4)return cmpIn(m.d,x=>x.h,TT('Ponto mais alto','Highest point'),'m',1,'hdb');
   return cmpQ(L,g,m,x=>x.h,TT('Ponto mais alto','Highest point'),'m',1,'hb')}}
];
// conjuntos maiores (40 perguntas); o progresso dos conjuntos antigos passa para os novos
T.forEach(t=>{if(t.size&&!t.groupsFn){t.size0=t.size;t.size=Math.max(t.size,40)}});
function regroupSets(){if(!S.sets||S.gv>=2){S.gv=2;return}
  const ns={};let refund=0;
  const put=(k,st)=>{const a=ns[k];if(!a){ns[k]=Object.assign({},st);return}refund+=Math.min(a.lv||1,st.lv||1);const sel=(a.sel||st.sel)?Math.max(a.sel||0,st.sel||0):0;a.lv=Math.max(a.lv||1,st.lv||1);a.sel=sel};
  for(const k in S.sets){const p=k.split('|');const t=p[0],g=+p[1];const tp=TP[t];
    if(!tp||!tp.size0||tp.size0===tp.size||isNaN(g)){put(k,S.sets[k]);continue}
    let old;try{old=chunk(tp.items(),tp.size0)}catch(e){put(k,S.sets[k]);continue}
    if(!old[g]){put(k,S.sets[k]);continue}
    let idx=0;for(let i=0;i<g;i++)idx+=old[i].length;
    const G=groups(tp);let ng=0,acc=0;for(let i=0;i<G.length;i++){if(idx<acc+G[i].length){ng=i;break}acc+=G[i].length;ng=i}
    put(t+'|'+ng,S.sets[k])}
  S.sets=ns;S.unl=(S.unl||0)+refund;S.gv=2}
const TP={};T.forEach(t=>{TP[t.id]=t});
// conjuntos: sem itens sem nome nem repetidos dentro do mesmo conjunto (os outros itens não mudam de conjunto)
const cleanG=g=>{const s={};return g.filter(x=>{if(!x||typeof x!=='object')return true;const n=x.n&&typeof x.n==='object'?(x.n.pt||x.n.en):x.n;if('n' in x&&!n)return false;if(x.id!=null){const j=JSON.stringify(x);if(s[x.id]===j)return false;s[x.id]=j}return true})};
const groups=t=>t.G||(t.G=(t.groupsFn?t.groupsFn().map(g=>g.length?g:null).filter(Boolean):chunk(t.items(),t.size)).map(cleanG));
const unwrap=g=>g.map(x=>x.isl||x.mun?x:x);
const gk=(t,g,L)=>t+'|'+g+'|'+L;
const sk=(t,g)=>t+'|'+g;
const START=[['dist',0],['mapa',0]];
function ensureSets(){
  if(S.sets&&S.sv===3)return;
  // conjuntos recomeçam do início; o nível do jogador dá as escolhas a que tem direito
  S.sets={};START.forEach(([t,g])=>{S.sets[sk(t,g)]={lv:1,sel:1}});S.sv=3;
  S.unl=lvlInfo(S.xp).L-1;
}
// versão anterior: on/off passa a ser o nível escolhido (sel); 0 = não entra no jogo
function fixSets(){regroupSets();for(const k in S.sets){const st=S.sets[k];if(st.sel==null){st.sel=st.on===0?0:st.lv;delete st.on}if(st.sel>st.lv)st.sel=st.lv}}
const setLv=st=>Math.min(st.sel||st.lv,4);
const setName=key=>{const[t,g]=key.split('|');const tp=TP[t];return tp.t+(groups(tp).length>1?' '+(+g+1):'')};
const onKeys=()=>Object.keys(S.sets).filter(k=>S.sets[k].sel>0);
// 5 opções ao acaso: conjuntos novos (o seguinte de cada tema) ou subir de nível um conjunto aberto
function choiceOptions(){
  const nw=[];for(const t of T){const G=groups(t);let g=0;while(g<G.length&&S.sets[sk(t.id,g)])g++;if(g<G.length)nw.push({k:sk(t.id,g),up:0})}
  const up=Object.keys(S.sets).filter(k=>S.sets[k].lv<4).map(k=>({k,up:1}));
  return shuf(nw.concat(up)).slice(0,5);
}
const totalStars=()=>Object.values(S.sets||{}).reduce((a,v)=>a+v.lv,0);

// ================= DESENHO =================
const munPath=(m,cls)=>`<path d="${m.p}" class="${cls||''}"/>`;
const STY=`<style>.l{fill:var(--land);stroke:var(--bg);stroke-width:.35}.h{fill:var(--hi);stroke:#fff;stroke-width:.6}.s{fill:var(--blue2,var(--pri))}.o{fill:var(--land);stroke:var(--mute);stroke-width:.8}.sea{fill:var(--sea)}.lb{fill:var(--bg);stroke:var(--line)}.dot{fill:var(--bad);stroke:#fff}.ring{fill:none;stroke:var(--bad)}.wt{fill:var(--river);opacity:.55}</style>`;
function locatorXY(r,cx,cy,x,y,h,extra){
  const F=FRAMES[r];const w=h*F[2]/F[3];
  const shapes=r==='Continente'?DIST.map(d=>`<path d="${d.p}" class="o"/>`).join(''):MUN.filter(z=>z.r===r).map(z=>`<path d="${z.p}" class="o"/>`).join('');
  return `<rect x="${x-2}" y="${y-2}" width="${w+4}" height="${h+4}" rx="3" class="lb"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${F[2]} ${F[3]}">${shapes}${extra||`<circle cx="${cx}" cy="${cy}" r="${F[3]/22}" class="dot" stroke-width="${F[3]/120}"/>`}</svg>`;
}
const svgOpen=(vb,c,lbl)=>`<svg viewBox="${vb.join(' ')}" data-c="${c[0]} ${c[1]}" role="img" aria-label="${lbl||'Mapa'}">${STY}`;
const ring=(cx,cy,rr,w)=>`<circle cx="${cx}" cy="${cy}" r="${rr}" class="ring" stroke-width="${w}"/>`;
function contView(cx,cy,w,h){return[cx-w/2,cy-h/2,w,h]}
function drawMap(m,L,z){
  const cx=m.b[0]+m.b[2]/2,cy=m.b[1]+m.b[3]/2;
  if(m.r!=='Continente'){const F=FRAMES[m.r];const small=Math.max(m.b[2],m.b[3])<F[2]*.05;return svgOpen(F,[cx,cy])+MUN.filter(x=>x.r===m.r).map(x=>munPath(x,x===m?'h':'l')).join('')+(small?ring(cx,cy,F[2]*.045,F[2]/220):'')+'</svg>'}
  const span=z?150:[300,190,130,120][L-1];
  const w=Math.max(span,m.b[2]*1.8),h=Math.max(span*.85,m.b[3]*1.8);const vb=contView(cx,cy,w,h);
  const small=Math.max(m.b[2],m.b[3])<w*.06;
  const inset=w*.32;const loc=locatorXY('Continente',cx,cy,vb[0]+w-inset*FRAMES.Continente[2]/FRAMES.Continente[3]-4,vb[1]+4,inset);
  return svgOpen(vb,[cx,cy])+`<rect x="${vb[0]}" y="${vb[1]}" width="${w}" height="${h}" class="sea"/>${CONT.map(x=>munPath(x,x===m?'h':'l')).join('')}${small?ring(cx,cy,w*.06,w/160):''}${loc}</svg>`;
}
// contorno: o distrito (Açores: o grupo de ilhas; Madeira: só a ilha) com os municípios, e o pedido pintado
const SHG={Flores:'O',Corvo:'O','São Miguel':'R','Santa Maria':'R'},SHR=new Set(['Corvo','Lajes das Flores','Santa Cruz das Flores','Santa Cruz da Graciosa','Vila do Porto']);
const SHB={};
function shMain(m){if(SHB[m.id])return SHB[m.id];const subs=m.p.split(/(?=M)/).map(sp=>{const n=sp.match(/-?[\d.]+/g)||[];let a=0,X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;const P=[];for(let i=0;i+1<n.length;i+=2){const x=+n[i],y=+n[i+1];P.push([x,y]);X0=Math.min(X0,x);Y0=Math.min(Y0,y);X1=Math.max(X1,x);Y1=Math.max(Y1,y)}
  for(let i=0;i<P.length;i++){const[p,q]=[P[i],P[(i+1)%P.length]];a+=p[0]*q[1]-q[0]*p[1]}return{a:Math.abs(a/2),b:[X0,Y0,X1,Y1]}});
  const mx=Math.max(...subs.map(x=>x.a));let b=[1e9,1e9,-1e9,-1e9];subs.filter(x=>x.a>=mx*.25).forEach(x=>{b=[Math.min(b[0],x.b[0]),Math.min(b[1],x.b[1]),Math.max(b[2],x.b[2]),Math.max(b[3],x.b[3])]});return SHB[m.id]=b}
function drawShape(t){const g=m=>m.r==='Açores'?(SHG[m.i]||'C'):null;
  let set=MUN.filter(m=>m.d===t.d);if(t.r==='Açores')set=set.filter(m=>g(m)===g(t));if(t.r==='Madeira'&&t.i==='Madeira')set=set.filter(m=>m.i==='Madeira');
  // enquadra só as massas principais (ilhéus como as Berlengas, as Desertas ou as Selvagens não puxam o mapa para o lado)
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;set.forEach(m=>{const b=shMain(m);x0=Math.min(x0,b[0]);y0=Math.min(y0,b[1]);x1=Math.max(x1,b[2]);y1=Math.max(y1,b[3])});
  const w=x1-x0,h=y1-y0,S=Math.max(w,h),p=S*.05,mb=shMain(t),b=[mb[0],mb[1],mb[2]-mb[0],mb[3]-mb[1]];
  const st=`<style>.shl{fill:var(--land);stroke:var(--bg);stroke-width:${(S*.0025).toFixed(3)}}.shh{fill:var(--hi);stroke:#fff;stroke-width:${(S*.004).toFixed(3)}}.shr{fill:none;stroke:var(--bad);stroke-width:${(S*.008).toFixed(3)}}</style>`;
  const ring=SHR.has(t.n)?`<circle class="shr" cx="${(b[0]+b[2]/2).toFixed(2)}" cy="${(b[1]+b[3]/2).toFixed(2)}" r="${(Math.max(b[2],b[3])/2+S*.03).toFixed(2)}"/>`:'';
  return `<svg viewBox="${(x0-p).toFixed(2)} ${(y0-p).toFixed(2)} ${(w+2*p).toFixed(2)} ${(h+2*p).toFixed(2)}" data-c="${(b[0]+b[2]/2).toFixed(2)} ${(b[1]+b[3]/2).toFixed(2)}" role="img" aria-label="Contorno">${st}${set.filter(m=>m!==t).map(m=>`<path class="shl" d="${m.p}"/>`).join('')}<path class="shh" d="${t.p}"/>${ring}</svg>`}
function drawDist(n){
  if(n.startsWith('Região')){const r=n.includes('Açores')?'Açores':'Madeira';const F=FRAMES[r];return svgOpen(F,[F[2]/2,F[3]/2])+MUN.filter(x=>x.r===r).map(x=>munPath(x,'h')).join('')+'</svg>'}
  const F=FRAMES.Continente;return svgOpen(F,[F[2]/2,F[3]/2])+DIST.map(d=>`<path d="${d.p}" class="${d.n===n?'h':'l'}"/>`).join('')+'</svg>';
}
function drawRiver(n,mun){
  const F=FRAMES.Continente,r=RIOPATH[n];if(!r)return'';
  const all=Object.entries(RIOPATH).filter(([k])=>k!==n).map(([k,v])=>`<path d="${v.p}" class="rv"/>`).join('');
  const hm=mun?`<path d="${byId[mun].p}" class="h"/>`:'';
  const b=r.b,cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,sp=Math.max(b[2],b[3])*1.35+30;
  let w=Math.max(sp,190),h=Math.max(sp,190);if(w<h*.9)w=h*.9;
  const vb=[cx-w/2,cy-h/2,w,h],sw=w/150;
  const inset=w*.3,iw=inset*F[2]/F[3];
  const loc=locatorXY('Continente',0,0,vb[0]+w-iw-4,vb[1]+6,inset,`<path d="${r.p}" fill="none" stroke="var(--bad)" stroke-width="7"/>`);
  return svgOpen(vb,[cx,cy],'Mapa do rio')+`<style>.rv{fill:none;stroke:var(--sea2);stroke-width:${sw*1.1};stroke-linejoin:round}.rt{fill:none;stroke:var(--river);stroke-width:${sw*3.2};stroke-linecap:round;stroke-linejoin:round}</style><rect x="${vb[0]}" y="${vb[1]}" width="${w}" height="${h}" class="sea"/>${DIST.map(d=>`<path d="${d.p}" class="l"/>`).join('')}${hm}${all}<path d="${r.p}" class="rt"/>${loc}</svg>`;
}
function drawIsl(n){const any=MUN.find(m=>m.i===n);const r=any.r;const F=FRAMES[r];const ms=MUN.filter(m=>m.i===n);const b=ms.reduce((a,m)=>[Math.min(a[0],m.b[0]),Math.min(a[1],m.b[1]),Math.max(a[2],m.b[0]+m.b[2]),Math.max(a[3],m.b[1]+m.b[3])],[1e9,1e9,-1e9,-1e9]);
  const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,small=(b[2]-b[0])<F[2]*.06;
  return svgOpen(F,[cx,cy])+MUN.filter(x=>x.r===r).map(x=>munPath(x,x.i===n?'h':'l')).join('')+(small?ring(cx,cy,F[2]*.05,F[2]/220):'')+'</svg>'}
function drawPoint(r,x,y,L){
  if(r!=='Continente'){const F=FRAMES[r];const rr=F[2]*.03;return svgOpen(F,[x,y])+`<rect x="0" y="0" width="${F[2]}" height="${F[3]}" class="sea"/>`+MUN.filter(m=>m.r===r).map(m=>munPath(m,'l')).join('')+ring(x,y,rr*1.6,F[2]/200)+`<circle cx="${x}" cy="${y}" r="${rr*.45}" class="dot" stroke-width="${rr*.15}"/></svg>`}
  const span=[260,190,140,140][L-1]||200;const w=span,h=span*.95;const vb=contView(x,y,w,h);
  const inset=w*.32;const loc=locatorXY('Continente',x,y,vb[0]+w-inset*FRAMES.Continente[2]/FRAMES.Continente[3]-4,vb[1]+4,inset);
  const lk=LAGOS.filter(l=>l.r==='Continente').map(l=>`<path d="${l.p}" class="wt"/>`).join('');
  return svgOpen(vb,[x,y])+`<rect x="${vb[0]}" y="${vb[1]}" width="${w}" height="${h}" class="sea"/>${CONT.map(m=>munPath(m,'l')).join('')}${lk}${ring(x,y,w*.045,w/150)}<circle cx="${x}" cy="${y}" r="${w*.014}" class="dot" stroke-width="${w/400}"/>${loc}</svg>`;
}
const photoUrl=id=>`img/p/${id}.webp`;
function drawPark(n){
  const l=PARKS.find(x=>x.n===n);const F=FRAMES.Continente,b=l.b,cx=b[0]+b[2]/2,cy=b[1]+b[3]/2;
  const w=Math.max(150,Math.max(b[2],b[3])*2.2),h=w*.95;const vb=contView(cx,cy,w,h);
  const loc=locatorXY('Continente',cx,cy,vb[0]+w-w*.3*F[2]/F[3]-4,vb[1]+4,w*.3);
  return svgOpen(vb,[cx,cy])+`<rect x="${vb[0]}" y="${vb[1]}" width="${w}" height="${h}" class="sea"/>${DIST.map(d=>`<path d="${d.p}" class="l"/>`).join('')}<path d="${l.p}" class="h" style="opacity:.85;stroke-width:${w/400}"/>${loc}</svg>`;
}
function drawLake(n){
  const l=LAGOS.find(x=>x.n===n);const r=l.r,F=FRAMES[r],b=l.b,cx=b[0]+b[2]/2,cy=b[1]+b[3]/2;
  const minS=r==='Continente'?45:F[2]*.22;const sp=Math.max(minS,Math.max(b[2],b[3])*2.4);
  const w=sp,h=sp*.95;const vb=contView(cx,cy,w,h);
  const small=Math.max(b[2],b[3])<w*.12;
  const others=LAGOS.filter(x=>x.r===r&&x!==l).map(x=>`<path d="${x.p}" class="wt"/>`).join('');
  const loc=r==='Continente'?locatorXY('Continente',cx,cy,vb[0]+w-w*.3*F[2]/F[3]-4,vb[1]+4,w*.3):'';
  return svgOpen(vb,[cx,cy])+`<rect x="${vb[0]}" y="${vb[1]}" width="${w}" height="${h}" class="sea"/>${MUN.filter(m=>m.r===r).map(m=>munPath(m,'l')).join('')}${others}<path d="${l.p}" class="h" style="stroke-width:${w/500}"/>${small?ring(cx,cy,Math.max(b[2],b[3])*.9+w*.03,w/170):''}${loc}</svg>`;
}
const imgTag=(id,k)=>{const u=imgUrl(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`:'<div class="imgmiss">Imagem indisponível</div>'};
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`:'<div class="imgmiss">Imagem indisponível</div>'};
function drawVis(v,L){
  if(!v)return'';
  if(v.t==='img')return cleanTag(v.id,v.k);
  if(v.t==='map')return drawMap(byId[v.id],L,v.z);
  if(v.t==='shape')return drawShape(byId[v.id]);
  if(v.t==='dist')return drawDist(v.n);
  if(v.t==='isl')return drawIsl(v.n);
  if(v.t==='river')return drawRiver(v.n);
  if(v.t==='lake')return drawLake(v.n);
  if(v.t==='pt')return drawPoint(v.r,v.x,v.y,L);
  if(v.t==='photo')return `<img src="${photoUrl(v.id)}" alt="" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`;
  if(v.t==='park')return drawPark(v.n);
  return'';
}
// lupa: + e − aproximam o mapa à volta do ponto assinalado
function setupZoom(box){
  const svg=box.querySelector(':scope>svg');if(!svg||!svg.dataset.c)return;
  const b=svg.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number);const[cx,cy]=svg.dataset.c.trim().split(/[\s,]+/).map(Number);let z=1;
  let ZC=null;const set=()=>{if(!ZC)ZC=zoomC(svg,box)||[cx,cy];const w=b[2]/z,h=b[3]/z;const zz=z>1;let x=zz?ZC[0]-w/2:b[0],y=zz?ZC[1]-h/2:b[1];svg.setAttribute('viewBox',`${x} ${y} ${w} ${h}`)};
  const d=document.createElement('div');d.className='zoom';d.innerHTML='<button aria-label="Aproximar">+</button><button aria-label="Afastar">−</button>';
  const[p,m]=d.children;p.onclick=e=>{e.stopPropagation();z=Math.min(z*1.7,8);set()};m.onclick=e=>{e.stopPropagation();z=Math.max(z/1.7,1);set()};
  box.appendChild(d);
}
