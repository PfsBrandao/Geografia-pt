// ================= ENCICLOPÉDIA =================
const TABS=()=>[['fut',TT('Futebol','Football'),['wc','euro','ucl','bola','fut']],['pt','Portugal',['liga','taca','tliga','super','ptj','olpt','volta']],['est',TT('Estádios e circuitos','Venues'),['est','circ']],['oli',TT('Olímpicos','Olympics'),['olv','oli','ola']],['out',TT('Outros','Others'),['f1','f1p','ten','wim','nba','nbap','hoq','tour','cic']]].map(t=>[t[0],t[1],t[2].filter(k=>TOPD[k])]);
let eTab='fut';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const row=(e,title,sub,im)=>`<button class="it tile" data-e="${esc(e)}">${im||'<span class="ph"></span>'}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
const thumb=u=>`<img src="${u}" alt="" loading="lazy" style="object-fit:cover;border-radius:4px" onerror="this.remove()">`;
const MAXL=300;
const subOf=(t,x)=>{const k=KIND[t];if(k==='w')return x.y+(x.sub?' · '+L1(SUBN[x.sub][0],SUBN[x.sub][1]):'');if(k==='m')return x.city+' '+x.y+' · '+x.sp+' · '+metal(x.metal);return [x.c,years(x,k),x.sp].filter(Boolean).join(' · ')||TOPD[t].t};
const hasPic=k=>k==='p'||k==='e'||k==='c';
function renderList(){
  const s=normFull($('#eSearch').value);const tab=TABS().find(t=>t[0]===eTab);let h='';
  for(const t of tab[2]){const its=ITEMS(t).filter(x=>!s||normFull(x.a+' '+subOf(t,x)).includes(s)).slice(0,MAXL);
    if(tab[2].length>1&&its.length)h+=`<h3 class="lkh">${esc(TOPD[t].t)}</h3>`;
    h+=its.map(x=>row(t+':'+x.id,x.a,subOf(t,x),hasPic(KIND[t])?thumb(img(KIND[t],x.id)):'')).join('')}
  $('#eList').innerHTML=h||'<p class="muted" style="font-weight:700">'+TT('Nada encontrado.','Nothing found.')+'</p>';
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]!=null&&r[1]!=='').map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const bigImg=u=>`<div class="tile" style="padding:6px;flex:none;background:#fff"><img src="${u}" alt="" style="width:100%;max-height:320px;object-fit:contain;display:block"></div>`;
const wiki=t=>`<a class="lnk" href="https://${LANG}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(t)}" target="_blank" rel="noopener">${TT('Ler na Wikipédia','Read on Wikipedia')} ›</a>`;
$('#eList').onclick=e=>{
  const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(/:(.*)/s);const x=ITEMS(t).find(o=>o.id===id);if(!x)return;
  const d=TOPD[t],k=KIND[t];
  const rows=[[TT('Tema','Topic'),esc(d.t)]];
  if(k==='p'){rows.push([TT('País','Country'),esc(x.c)]);rows.push([TT('Nascimento','Born'),x.b!=null?yr(x.b):null]);rows.push([TT('Morte','Died'),x.d!=null?yr(x.d):null]);if(x.sp)rows.push([TT('Modalidade','Sport'),esc(x.sp)]);if(x.cl&&x.cl.length)rows.push([TT('Clubes','Clubs'),esc(x.cl.map(CLN).filter(Boolean).join(', '))])}
  else if(k==='e'){rows.push([TT('Cidade','City'),esc(x.city)]);rows.push([TT('País','Country'),esc(x.c)])}
  else if(k==='c')rows.push([TT('País','Country'),esc(x.c)]);
  else if(k==='w'){rows.push([TT('Ano','Year'),esc(subOf(t,x))]);const n=ITEMS(t).filter(o=>o.a===x.a&&o.sub===x.sub).length;rows.push([TT('Títulos neste tema','Titles in this topic'),n])}
  else if(k==='m'){rows.push([TT('Jogos','Games'),esc(x.city+' '+x.y)]);rows.push([TT('Prova','Event'),esc(x.sp)]);rows.push([TT('Medalha','Medal'),esc(metal(x.metal))])}
  const h=(hasPic(k)?bigImg(img(k,id)):'')+dl(rows)+(hasPic(k)?`<p class="tdesc" style="font-size:12px">${TT('Imagem','Image')}: Wikimedia Commons</p>`:'');
  $('#sTitle').textContent=x.a;$('#sBody').innerHTML=h+wiki(x.a);go('sheet');
};

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gs',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gs'];if(n>0){delete P['gs'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG};
}

function setLang(l){qSetLang('gs',l);location.reload()}
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===qLang(QAPP));b.onclick=()=>{if(b.dataset.lang!==qLang(QAPP))setLang(b.dataset.lang)}});
