// ================= ENCICLOPÉDIA =================
const TABS=[['mun','Municípios'],['mon','Monumentos'],['cas','Castelos'],['pon','Pontes e barragens'],['ald','Aldeias'],['gen','Gentílicos'],['par','Parques'],['dis','Distritos'],['isl','Ilhas'],['rio','Rios'],['ser','Serras'],['lag','Albufeiras e lagoas'],['cos','Costa'],['une','UNESCO']];
let eTab='mun';
$('#eTabs').innerHTML=TABS.map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('');
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const row=(e,title,sub,img)=>`<button class="it tile" data-e="${esc(e)}">${img||'<span class="ph"></span>'}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
function renderList(){
  const s=normFull($('#eSearch').value);const f=n=>!s||normFull(n).includes(s);let h='';
  if(eTab==='mun')h=MUN.slice().sort((a,b)=>a.n.localeCompare(b.n,'pt')).filter(m=>f(m.n)).map(m=>{const u=imgUrl(m.id,'f');return row('mun:'+m.id,m.n,m.i?'Ilha de '+m.i:m.d,u?`<img src="${u}" alt="" loading="lazy">`:'')}).join('');
  if(eTab==='dis')h=DR.filter(f).map(d=>row('dis:'+d,d,inDist(d).length+' municípios')).join('');
  if(eTab==='isl')h=ILHAS.filter(i=>f(i.n)).map(i=>row('isl:'+i.n,i.n,GE(i.g))).join('');
  if(eTab==='rio')h=RIOS.filter(r=>f(r.n)).map(r=>row('rio:'+r.n,'Rio '+r.n,r.foz?'Desagua: '+r.foz:r.info)).join('');
  if(eTab==='ser')h=SERRAS.filter(r=>f(r.n)).map(r=>row('ser:'+r.n,r.n,r.d.join(', ')+(r.alt?' · '+fmt(r.alt)+' m':''))).join('');
  if(eTab==='lag')h=LAGOS.slice().sort((a,b)=>a.n.localeCompare(b.n,'pt')).filter(l=>f(l.n)).map(l=>row('lag:'+l.n,l.n,l.ds.join(', ')+' · '+fmt(l.a)+' km²')).join('');
  if(eTab==='cos')h=PONTOS.filter(p=>f(p.n)).map(p=>row('cos:'+p.n,p.n,p.mn+' · '+p.d)).join('');
  const phRow=c=>phOf(c).filter(p=>f(p.n)).map(p=>row('pho:'+p.id,p.n,p.mn+' · '+p.d,`<img src="${photoUrl(p.id)}" alt="" loading="lazy" style="object-fit:cover;border-radius:6px">`)).join('');
  if(eTab==='mon')h=phRow('monu');if(eTab==='cas')h=phRow('cast');if(eTab==='pon')h=phRow('pont');if(eTab==='ald')h=phRow('aldh');
  if(eTab==='gen')h=GENT.slice().sort((a,b)=>a.m.n.localeCompare(b.m.n,'pt')).filter(x=>f(x.m.n+' '+x.g.join(' '))).map(x=>row('mun:'+x.m.id,x.m.n,x.g.join(TT(' ou ',' or ')))).join('');
  if(eTab==='par')h=PARKS.filter(p=>f(p.n)).map(p=>row('par:'+p.n,p.n,p.ds.join(', ')+' · '+fmt(p.a)+' km²')).join('');
  if(eTab==='une')h=UNESCO.filter(u=>f(u.n)).map(u=>row('une:'+u.n,u.n,u.mn+' · '+u.y)).join('');
  $('#eList').innerHTML=h||'<p class="muted" style="font-weight:700">Nada encontrado.</p>';
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]!=null&&r[1]!=='').map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const vbox=h=>`<div class="smap tile">${h}</div>`;
$('#eList').onclick=e=>{
  const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(/:(.*)/s);let title='',h='';
  if(t==='mun'){const m=byId[id];title=m.n;
    h=`<div class="pics"><figure class="tile">${imgTag(m.id,'f')}<figcaption>${TT('Bandeira','Flag')}</figcaption></figure><figure class="tile">${imgTag(m.id,'c')}<figcaption>${TT('Brasão','Coat of arms')}</figcaption></figure></div>`+vbox(drawMap(m,1))+
    dl([[m.r==='Continente'?'Distrito':'Região',esc(m.d)],['Ilha',m.i?esc(m.i):null],['Área',fmt(m.a)+' km²'],['População',pop(m.id)?fmt(pop(m.id)):'—'],['Altitude máxima',m.h!=null?fmt(m.h)+' m':null],['Freguesias',m.nf],['Gentílico',(GENT.find(x=>x.m===m)||{g:[]}).g.join(' ou ')||null]])+(AVAIL[m.id]?`<p class="tdesc" style="font-size:12px">Imagens: FOTW — ${esc([AVAIL[m.id].f,AVAIL[m.id].c].filter(Boolean).join('; '))}</p>`:'')+
    `<a class="lnk" href="https://${LANG}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(m.n.replace(/ \(.*\)/,'')+TT(' município',''))}" target="_blank" rel="noopener">${TT('Ler na Wikipédia','Read on Wikipedia')} ›</a>`}
  if(t==='dis'){title=id;const ms=inDist(id);h=vbox(drawDist(id))+dl([['Municípios',ms.length],['Área total',fmt(Math.round(ms.reduce((s,m)=>s+m.a,0)))+' km²']])+`<p>${ms.map(m=>esc(m.n)).sort((a,b)=>a.localeCompare(b,'pt')).join(' · ')}</p>`}
  if(t==='isl'){const i=ILHAS.find(x=>x.n===id);title=i.n;const ms=MUN.filter(m=>m.i===i.n);h=vbox(drawIsl(i.n))+dl([['Grupo',esc(GE(i.g))],['Municípios',ms.map(m=>esc(m.n)).join(', ')],['Área',fmt(Math.round(ms.reduce((s,m)=>s+m.a,0)))+' km²']])+`<p class="tdesc">${esc(i.info)}</p>`}
  if(t==='rio'){const r=RIOS.find(x=>x.n===id);title=TT('Rio ','')+r.n+TT('',' river');h=(RIOPATH[r.n]?vbox(drawRiver(r.n)):'')+dl([['Nasce',r.nasce?esc(r.nasce):'—'],['Desagua',r.foz?esc(r.foz):'—'],['Passa em',RIO_MUN.filter(x=>x[1]===r.n).map(x=>esc(x[0])).join(', ')||'—']])+`<p class="tdesc">${esc(r.info)}</p>`}
  if(t==='ser'){const r=SERRAS.find(x=>x.n===id);title=r.n;h=dl([['Distrito / região',esc(r.d.join(', '))],['Ponto mais alto',r.pt?esc(r.pt):null],['Altitude',r.alt?fmt(r.alt)+' m':null]])+`<p class="tdesc">${esc(r.info)}</p>`}
  if(t==='lag'){const l=LAGOS.find(x=>x.n===id);title=l.n;h=vbox(drawLake(l.n))+dl([['Distrito / região',esc(l.ds.join(', '))],['Superfície (aprox.)',fmt(l.a)+' km²']])}
  if(t==='cos'){const p=PONTOS.find(x=>x.n===id);title=p.n;h=vbox(drawPoint(p.r,p.x,p.y,1))+dl([['Tipo',KIND[p.k]],['Município',esc(p.mn)],['Distrito / região',esc(p.d)]])}
  if(t==='pho'){const p=PH[id];title=p.n;h=`<div class="tile" style="padding:6px;flex:none"><img src="${photoUrl(p.id)}" alt="" style="width:100%;max-height:260px;object-fit:contain;display:block"></div><p class="tdesc" style="font-size:12px">${TT('Foto','Photo')}: ${p.au?esc(p.au)+(p.li?' · '+esc(p.li):''):'ver autor e licença'} · <a class="lnk" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.f)}" target="_blank" rel="noopener">Wikimedia Commons ›</a></p>`+vbox(drawPoint(p.r,p.x,p.y,1))+dl([['Município',esc(p.mn)],['Distrito / região',esc(p.d)]])}
  if(t==='par'){const p=PARKS.find(x=>x.n===id);title=p.n;h=vbox(drawPark(p.n))+dl([['Distrito',esc(p.ds.join(', '))],['Área (aprox.)',fmt(p.a)+' km²']])}
  if(t==='une'){const u=UNESCO.find(x=>x.n===id);title=u.n;h=vbox(drawPoint(u.r,u.x,u.yv,1))+dl([['Município',esc(u.mn)],['Distrito / região',esc(u.d)],['Património Mundial desde',u.y]])}
  $('#sTitle').textContent=title;$('#sBody').innerHTML=h;go('sheet');
};
// verificação das imagens
let vK='f',vPage=0,vList=[];
function renderVerif(){
  vList=vList.length?vList:shuf(MUN.filter(m=>WD[m.id]));
  const items=vList.filter(m=>WD[m.id][vK]).slice(vPage*8,vPage*8+8);
  $('#vGrid').innerHTML=items.length?items.map(m=>`<figure class="tile"><div class="pair">${imgTag(m.id,vK)}${cleanTag(m.id,vK)}</div><figcaption>${esc(m.n)}</figcaption></figure>`).join(''):'<p class="tdesc">Sem imagens.</p>';
}
$('#vF').onclick=()=>{vK='f';vPage=0;$('#vF').classList.add('on');$('#vC').classList.remove('on');renderVerif()};
$('#vC').onclick=()=>{vK='c';vPage=0;$('#vC').classList.add('on');$('#vF').classList.remove('on');renderVerif()};
$('#vNext').onclick=()=>{vPage++;if(vPage*8>=vList.filter(m=>WD[m.id][vK]).length)vPage=0;renderVerif()};
$('#bVerif').onclick=()=>{go('verif');renderVerif()};

window.addEventListener('error',e=>toast('Erro: '+(e.message||'desconhecido')));
if(S.st.chE==null)S.st.chE=(S.st.chests||0)+(S.chests||0);if(S.st.ans==null)S.st.ans=S.st.correct||0;
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gp',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gp'];if(n>0){delete P['gp'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===LANG);b.onclick=()=>{if(b.dataset.lang!==LANG){qSetLang('gp',b.dataset.lang);location.reload()}}});
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo};
}
