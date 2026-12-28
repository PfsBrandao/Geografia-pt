// ================= ENCICLOPÉDIA =================
const TABS=()=>[['qd',TT('Quadros','Paintings')],['pi',TT('Pintores','Painters')],['sc',TT('Esculturas','Sculptures')],['ed',TT('Edifícios','Buildings')],['ms',TT('Música','Music')],['op',TT('Óperas e bailados','Operas and ballets')],['pl',TT('Teatro','Theatre')],['ph',TT('Fotografia','Photography')],['mz',TT('Museus','Museums')]];
let eTab='qd';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const row=(e,title,sub,im)=>`<button class="it tile" data-e="${esc(e)}">${im||'<span class="ph"></span>'}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
const thumb=u=>`<img src="${u}" alt="" loading="lazy" style="object-fit:cover;border-radius:4px" onerror="this.remove()">`;
const MAXL=300;
function renderList(){
  const s=normFull($('#eSearch').value);const f=t=>!s||normFull(t).includes(s);let h='';
  const L=(arr,key,sub,im)=>arr.filter(x=>f(nm(x)+' '+sub(x))).slice(0,MAXL).map(x=>row(key+':'+x.id,nm(x),sub(x),im?im(x):'')).join('');
  if(eTab==='qd')h=L(QD,'qd',x=>PN(x.a)+(x.y?' · '+x.y:''),x=>thumb(img('pa',x.id)));
  if(eTab==='pi')h=L(RANK,'pi',x=>MOVN((D.PNT.find(p=>p[0]===x.id)||[0,-1])[1]),x=>thumb(cleanImg(x.id,'f')));
  if(eTab==='sc')h=L(SC,'sc',x=>[x.a&&D.P[x.a]?PN(x.a):'',x.c?CITYN(x.c):''].filter(Boolean).join(' · '),x=>thumb(img('sc',x.id)));
  if(eTab==='ed')h=L(ED,'ed',x=>[x.c?CITYN(x.c):'',x.st>=0?STYN(x.st):''].filter(Boolean).join(' · '),x=>thumb(img('ed',x.id)));
  if(eTab==='bk')h=L(BK,'bk',x=>PN(x.a)+(x.y?' · '+x.y:''));
  if(eTab==='lp')h=L(LPW,'lp',x=>x.au);
  if(eTab==='ms')h=L(MS,'ms',x=>PN(x.cm)+(x.y?' · '+x.y:''));
  if(eTab==='op')h=L(OP,'op',x=>PN(x.cm)+' · '+(x.k==='b'?TT('bailado','ballet'):TT('ópera','opera'))+(x.y?' · '+x.y:''));
  if(eTab==='pl')h=L(PL,'pl',x=>PN(x.a)+(x.y?' · '+x.y:''));
  if(eTab==='ph')h=L(PHO,'ph',x=>(x.a&&D.P[x.a]?PN(x.a)+' · ':'')+(x.y||''),x=>thumb(img('ph',x.id)));
  if(eTab==='mz')h=L(MZ,'mz',x=>CITYN(x.c));
  $('#eList').innerHTML=h||`<p class="muted" style="font-weight:700">${TT('Nada encontrado.','Nothing found.')}</p>`;
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]!=null&&r[1]!=='').map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const big=u=>`<div class="tile" style="padding:6px;flex:none"><img src="${u}" alt="" style="width:100%;max-height:300px;object-fit:contain;display:block"></div><p class="tdesc" style="font-size:12px">${TT('Imagem','Image')}: Wikimedia Commons</p>`;
const wiki=t=>`<a class="lnk" href="https://${LANG}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(t)}" target="_blank" rel="noopener">${TT('Ler na Wikipédia ›','Read on Wikipedia ›')}</a>`;
const yrs=p=>p&&(p.b||p.d)?(p.b||'?')+'–'+(p.d||''):'';
$('#eList').onclick=e=>{
  const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(/:(.*)/s);let title='',h='';
  const F=(arr)=>arr.find(x=>x.id===id);
  if(t==='qd'){const x=byQ[id];title=nm(x);h=big(img('pa',id))+dl([[TT('Pintor','Painter'),esc(PN(x.a))],[TT('Ano','Year'),x.y],[TT('Movimento','Movement'),esc(MOVN(x.mv))],[TT('Museu','Museum'),x.mu?esc(MUSN(x.mu)):null],[TT('Cidade','City'),x.mu&&D.MUS[x.mu]&&D.MUS[x.mu].c?esc(CITYN(D.MUS[x.mu].c)):null]])+wiki(nm(x))}
  if(t==='pi'){const x=byId[id];title=nm(x);const ps=paintsOf[id]||[];h=(ps[0]?big(img('pa',ps[0].id)):'')+dl([[TT('Vida','Life'),yrs(D.P[id])],[TT('Movimento','Movement'),esc(MOVN((D.PNT.find(p=>p[0]===id)||[0,-1])[1]))],[TT('Quadros no jogo','Paintings in the game'),esc(ps.slice(0,8).map(nm).join(', '))]])+wiki(nm(x))}
  if(t==='sc'){const x=F(SC);title=nm(x);h=big(img('sc',id))+dl([[TT('Artista','Artist'),x.a&&D.P[x.a]?esc(PN(x.a)):null],[TT('Cidade','City'),x.c?esc(CITYN(x.c)):null],[TT('Ano','Year'),x.y]])+wiki(nm(x))}
  if(t==='ed'){const x=F(ED);title=nm(x);h=big(img('ed',id))+dl([[TT('Arquiteto','Architect'),esc(x.ar.filter(a=>D.P[a]).map(PN).join(', '))],[TT('Estilo','Style'),x.st>=0?esc(STYN(x.st)):null],[TT('Cidade','City'),x.c?esc(CITYN(x.c)):null],[TT('Ano','Year'),x.y]])+wiki(nm(x))}
  if(t==='bk'){const x=F(BK);title=nm(x);h=dl([[TT('Autor','Author'),esc(PN(x.a))],[TT('Ano','Year'),x.y],[TT('País','Country'),D.AUC[x.a]?esc(CTN(D.AUC[x.a])):null],[TT('Personagens','Characters'),esc(CH.filter(c=>c.b===id).map(nm).join(', '))]])+wiki(nm(x))}
  if(t==='lp'){const x=F(LPW);title=x.n.pt;h=dl([[TT('Autor','Author'),esc(x.au)],[TT('Personagens','Characters'),esc(LPC.filter(c=>c.w===x.n.pt).map(c=>c.n.pt).join(', '))]])+wiki(x.n.pt)}
  if(t==='ms'||t==='op'){const x=F(t==='ms'?MS:OP);title=nm(x);h=dl([[TT('Compositor','Composer'),esc(PN(x.cm))],[TT('Época','Era'),CPE[x.cm]!=null?esc(LANG==='en'?D.EPO[CPE[x.cm]][1]:D.EPO[CPE[x.cm]][0]):null],[TT('Ano','Year'),x.y]])+wiki(nm(x))}
  if(t==='pl'){const x=F(PL);title=nm(x);h=dl([[TT('Autor','Author'),esc(PN(x.a))],[TT('Ano','Year'),x.y]])+wiki(nm(x))}
  if(t==='ph'){const x=F(PHO);title=nm(x);h=big(img('ph',id))+dl([[TT('Fotógrafo','Photographer'),x.a&&D.P[x.a]?esc(PN(x.a)):null],[TT('Ano','Year'),x.y]])+wiki(nm(x))}
  if(t==='mz'){const x=F(MZ);title=nm(x);h=dl([[TT('Cidade','City'),esc(CITYN(x.c))],[TT('Obras no jogo','Works in the game'),esc(QD.filter(q=>q.mu===id).slice(0,8).map(nm).join(', '))]])+wiki(nm(x))}
  $('#sTitle').textContent=title;$('#sBody').innerHTML=h;go('sheet');
};

// ================= LÍNGUA (botões nas definições) =================
function setLang(l){qSetLang('ga',l);location.reload()}
$$('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===LANG);b.onclick=()=>{if(b.dataset.lang!==LANG)setLang(b.dataset.lang)}});

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('ga',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['ga'];if(n>0){delete P['ga'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG};
}
