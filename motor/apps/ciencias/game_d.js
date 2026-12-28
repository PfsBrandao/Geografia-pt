// ================= ENCICLOPÉDIA =================
const TABS=()=>[['ani',TT('Animais','Animals'),['mam','ave','rep','anf','mar','ins']],['pla',TT('Plantas','Plants'),['arv','cog','fru']],['cor',TT('Corpo humano','Human body'),['mus','oss','ner']],['ter',TT('Terra','Earth'),['gem','roc','din']],['ele',TT('Elementos','Elements'),['els']],['fis',TT('Física e matemática','Physics and maths'),['uni','lei','teo']],['esp',TT('Constelações','Constellations'),['con']],['tec',TT('Técnica','Technology'),['maq','inv']],['cie',TT('Cientistas','Scientists'),['cie','exp']]];
let eTab='ani';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const row=(e,title,sub,im)=>`<button class="it tile" data-e="${esc(e)}">${im||'<span class="ph"></span>'}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
const thumb=u=>`<img src="${u}" alt="" loading="lazy" style="object-fit:cover;border-radius:4px" onerror="this.remove()">`;
const MAXL=300;
const subOf=(t,x)=>t==='els'?x.x+' · '+x.y:t==='uni'?x.x+' · '+x.y:t==='lei'||t==='teo'?x.x:t==='inv'?x.a:t==='exp'?x.y:x.y&&x.y!==x.a?x.y:TOPD[t].t;
const titleOf=(t,x)=>t==='inv'?x.x:x.a;
function renderList(){
  const s=normFull($('#eSearch').value);const tab=TABS().find(t=>t[0]===eTab);let h='';
  for(const t of tab[2]){const its=ITEMS(t).filter(x=>!s||normFull(titleOf(t,x)+' '+subOf(t,x)).includes(s)).slice(0,MAXL);
    if(tab[2].length>1&&its.length)h+=`<h3 class="lkh">${esc(TOPD[t].t)}</h3>`;
    h+=its.map(x=>row(t+':'+x.id,titleOf(t,x),subOf(t,x),TOPD[t].f?thumb(img(TOPD[t].f,x.id)):'')).join('')}
  $('#eList').innerHTML=h||'<p class="muted" style="font-weight:700">'+TT('Nada encontrado.','Nothing found.')+'</p>';
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]!=null&&r[1]!=='').map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const bigImg=u=>`<div class="tile" style="padding:6px;flex:none;background:#fff"><img src="${u}" alt="" style="width:100%;max-height:320px;object-fit:contain;display:block"></div><p class="tdesc" style="font-size:12px">${TT('Imagem','Image')}: Wikimedia Commons</p>`;
const wiki=t=>`<a class="lnk" href="https://${LANG}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(t)}" target="_blank" rel="noopener">${TT('Ler na Wikipédia','Read on Wikipedia')} ›</a>`;
$('#eList').onclick=e=>{
  const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(/:(.*)/s);const x=ITEMS(t).find(o=>o.id===id);if(!x)return;
  let h='';const d=TOPD[t];
  if(t==='els')h=`<div class="tile" style="padding:8px;flex:none">${tableSvg(x.y)}</div>`+dl([[TT('Símbolo','Symbol'),esc(x.x)],[TT('Número atómico','Atomic number'),x.y],[TT('Período','Period'),(()=>{const p=elPos(x.y)[0];return p>7?(p===9?TT('6 (lantanídeo)','6 (lanthanide)'):TT('7 (actinídeo)','7 (actinide)')):p})()],[TT('Grupo','Group'),elPos(x.y)[0]>7?null:elPos(x.y)[1]]]);
  else if(t==='uni')h=dl([[TT('Símbolo','Symbol'),esc(x.x)],[TT('Grandeza','Quantity'),esc(x.y)]]);
  else if(t==='lei'||t==='teo')h=dl([[t==='lei'?TT('Enunciado','Statement'):TT('Fórmula','Formula'),esc(x.x)]]);
  else if(t==='exp')h=dl([[TT('O que se fez','What was done'),esc(x.x)],[TT('Quem','Who'),esc(x.y)]]);
  else if(t==='inv')h=bigImg(img('inv',id))+dl([[TT('Inventor','Inventor'),esc(x.a)]]);
  else h=bigImg(img(d.f,id))+dl([[TT('Tema','Topic'),esc(d.t)],[TT('Nome científico','Scientific name'),x.y&&x.y!==x.a?'<i>'+esc(x.y)+'</i>':null]]);
  const title=titleOf(t,x);
  $('#sTitle').textContent=title;$('#sBody').innerHTML=h+wiki(t==='inv'?x.x:t==='els'?x.a:(x.y&&['mam','ave','rep','anf','mar','ins','cog','din','arv'].includes(t)?x.y:title));go('sheet');
};

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gc',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gc'];if(n>0){delete P['gc'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG};
}

function setLang(l){qSetLang('gc',l);location.reload()}
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===qLang(QAPP));b.onclick=()=>{if(b.dataset.lang!==qLang(QAPP))setLang(b.dataset.lang)}});
