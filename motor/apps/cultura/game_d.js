// ================= ENCICLOPÉDIA =================
const TABS=()=>[['a',TT('Jogos e livros','Games and books'),['jog','cons','lit','pre']],['b',TT('Línguas e palavras','Languages and words'),['lng','esc','pal','prov']],['c',TT('Mundo','World'),['gas','fes','dan','des','ins']],['d',TT('Mitos e ideias','Myths and ideas'),['mit','rel','fil','bd']]].map(t=>[t[0],t[1],t[2].filter(k=>TOPD[k])]);
let eTab='a';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const row=(e,title,sub,im)=>`<button class="it tile" data-e="${esc(e)}">${im||'<span class="ph"></span>'}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
const thumb=u=>`<img src="${u}" alt="" loading="lazy" style="object-fit:cover;border-radius:4px" onerror="this.remove()">`;
const MAXL=300;
const subOf=(t,x)=>[x.cap,...Object.values(x.f||{})].filter(Boolean).join(' · ')||TOPD[t].t;
const hasPic=k=>true;
function renderList(){
  const s=normFull($('#eSearch').value);const tab=TABS().find(t=>t[0]===eTab);let h='';
  for(const t of tab[2]){const its=ITEMS(t).filter(x=>!s||normFull(x.a+' '+subOf(t,x)).includes(s)).slice(0,MAXL);
    if(tab[2].length>1&&its.length)h+=`<h3 class="lkh">${esc(TOPD[t].t)}</h3>`;
    h+=its.map(x=>row(t+':'+x.id,x.a,subOf(t,x),x.u?thumb(x.u):'')).join('')}
  $('#eList').innerHTML=h||'<p class="muted" style="font-weight:700">'+TT('Nada encontrado.','Nothing found.')+'</p>';
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]!=null&&r[1]!=='').map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const bigImg=u=>`<div class="tile" style="padding:6px;flex:none;background:#fff"><img src="${u}" alt="" style="width:100%;max-height:320px;object-fit:contain;display:block"></div>`;
const wiki=t=>`<a class="lnk" href="https://${LANG}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(t)}" target="_blank" rel="noopener">${TT('Ler na Wikipédia','Read on Wikipedia')} ›</a>`;
$('#eList').onclick=e=>{
  const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(/:(.*)/s);const x=ITEMS(t).find(o=>o.id===id);if(!x)return;
  const d=TOPD[t],k=KIND[t];
  const rows=[[TT('Tema','Topic'),esc(d.t)]];
  if(x.x)rows.push([TT('Pergunta','Clue'),esc(x.x.replace(/\n/g,' '))]);if(x.cap)rows.push([TT('Detalhe','Detail'),esc(x.cap)]);
  for(const k in (d.F||{}))if(x.f[k])rows.push([esc(TI(d.F[k]).replace(/\?$/,'')),esc(x.f[k])]);
  const h=(x.u?bigImg(x.u):'')+(x.v?`<div class="vidv"><video controls muted loop playsinline preload="metadata">${x.v[0].map(u=>`<source src="${u}">`).join('')}</video></div>`:'')+(x.au?`<audio controls src="${x.au}" style="width:100%;margin:8px 0"></audio>`:'')+dl(rows)+(x.u||x.au||x.v?`<p class="tdesc" style="font-size:12px">${id.startsWith('s')?TT('Imagem: Steam','Image: Steam'):TT('Imagem/som: Wikimedia Commons','Image/sound: Wikimedia Commons')}</p>`:'');
  $('#sTitle').textContent=x.a;$('#sBody').innerHTML=h+wiki(x.a);go('sheet');
};

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gk',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gk'];if(n>0){delete P['gk'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG};
}

function setLang(l){qSetLang('gk',l);location.reload()}
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===qLang(QAPP));b.onclick=()=>{if(b.dataset.lang!==qLang(QAPP))setLang(b.dataset.lang)}});
