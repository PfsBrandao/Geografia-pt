// ================= ENCICLOPÉDIA =================
const TABS=()=>[['fil',TT('Filmes','Movies'),['acao','comedia','drama','terror','fc','anim','romance','crime','fant','guerra','musical']],['mun',TT('Do mundo','World'),['pt','europa','asia','latam']],['ser',TT('Séries','Series'),['series','sitcom','serani']],['pes',TT('Pessoas','People'),['atores','atrizes','realiz']]];
let eTab='fil';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const thumb=(u,round)=>u?`<img src="${u}" alt="" loading="lazy" style="object-fit:cover;border-radius:${round?'50%':'4px'}" onerror="this.remove()">`:'<span class="ph"></span>';
const MAXL=150;
function renderList(){
  const s=normFull($('#eSearch').value);const tab=TABS().find(t=>t[0]===eTab);let h='';
  for(const t of tab[2]){const P=TOPD[t].k==='person';const its=ITEMS(t).filter(x=>!s||normFull(P?x.a+' '+x.f.join(' '):x.t+' '+x.d+' '+x.cs.map(c=>c[0]).join(' ')).includes(s)).slice(0,MAXL);if(!its.length)continue;
    h+=`<h3 class="lkh">${esc(TOPD[t].t)}</h3>`+its.map(x=>P?`<button class="it tile" data-e="${t}:${x.id}">${thumb(x.pic?TMI+'w185'+x.pic:'',1)}<div><b>${esc(x.a)}</b><span>${esc(x.f.slice(0,2).join(' · '))}</span></div></button>`
      :`<button class="it tile" data-e="${t}:${x.id}">${thumb(TMI+'w300'+x.st[0])}<div><b>${esc(x.t)}</b><span>${x.y}${x.d?' · '+esc(x.d):''}</span></div></button>`).join('')}
  $('#eList').innerHTML=h||'<p class="muted" style="font-weight:700">'+TT('Nada encontrado.','Nothing found.')+'</p>';
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
$('#eList').onclick=e=>{const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(':');const x=ITEMS(t).find(o=>o.id===id);if(!x)return;const d=TOPD[t];let h='',title;
  if(d.k==='person'){title=x.a;h=(x.pic?`<div class="tile" style="padding:6px;flex:none;align-self:center"><img src="${TMI}w300${x.pic}" alt="" style="width:180px;display:block;border-radius:4px"></div>`:'')+dl([[TT('Tema','Topic'),esc(d.t)],[t==='realiz'?TT('Realizou','Directed'):TT('Entrou em','Appeared in'),esc(x.f.join(', '))]])+`<a class="lnk" href="https://www.themoviedb.org/person/${x.id}?language=${LANG==='en'?'en-GB':'pt-PT'}" target="_blank" rel="noopener">${TT('Ver no TMDB','View on TMDB')} ›</a>`}
  else{title=x.t;h=`<div class="tile" style="padding:6px;flex:none"><img src="${TMI}w780${x.st[0]}" alt="" style="width:100%;display:block;border-radius:4px"></div>`+dl([[TT('Ano','Year'),x.y],[d.k==='tv'?TT('Criação','Created by'):TT('Realização','Director'),esc(x.d)],[TT('Elenco','Cast'),esc(x.cs.map(c=>c[0]+(c[1]?' ('+c[1]+')':'')).join(', '))]])+`<a class="lnk" href="https://www.themoviedb.org/${d.k==='tv'?'tv':'movie'}/${x.id}?language=${LANG==='en'?'en-GB':'pt-PT'}" target="_blank" rel="noopener">${TT('Ver no TMDB','View on TMDB')} ›</a>`}
  $('#sTitle').textContent=title;$('#sBody').innerHTML=h+'<p class="tdesc" style="font-size:12px">'+TT('Dados e imagens','Data and images')+': TMDB</p>';go('sheet')};

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gf',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gf'];if(n>0){delete P['gf'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG};
}

function setLang(l){qSetLang('gf',l);location.reload()}
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===qLang(QAPP));b.onclick=()=>{if(b.dataset.lang!==qLang(QAPP))setLang(b.dataset.lang)}});
