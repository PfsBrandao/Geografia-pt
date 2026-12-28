// ================= ENCICLOPÉDIA =================
const TABS=()=>[['int',TT('Internacional','International'),['rock','pop','metal','punk','indie','hiphop','electro','soul','jazz','reggae','country','disco','asia','franca','italia','latina','brasil','africa']],['pt','Portugal',['fado','ptrock','pthiphop','ptatual','ptintervencao','ptpopular','fc']],['cl',TT('Clássica e cinema','Classical and film'),['classica','trilhas']],['mu',TT('Mundo','World'),['mundo','ev','hinos']]];
let eTab='int';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const thumb=u=>u?`<img src="${u}" alt="" loading="lazy" referrerpolicy="no-referrer" style="object-fit:cover;border-radius:50%" onerror="this.remove()">`:'<span class="ph"></span>';
function artistsOf(t){const m=new Map();ITEMS(t).forEach(x=>{const k=x.a||x.x;if(!k)return;if(!m.has(k))m.set(k,[]);m.get(k).push(x)});return[...m.entries()]}
function renderList(){
  const s=normFull($('#eSearch').value);const tab=TABS().find(t=>t[0]===eTab);let h='';
  for(const t of tab[2]){const ar=artistsOf(t).filter(([n,xs])=>!s||normFull(n+' '+xs.map(x=>x.t).join(' ')).includes(s));if(!ar.length)continue;
    h+=`<h3 class="lkh">${esc(TOPD[t].t)}</h3>`+ar.map(([n,xs])=>{const a=byName[n];return`<button class="it tile" data-e="${esc(t+'|'+n)}">${thumb(a&&a.pic)}<div><b>${esc(n)}</b><span>${xs.length} ${xs.length>1?TT('músicas','songs'):TT('música','song')}</span></div></button>`}).join('')}
  $('#eList').innerHTML=h||'<p class="muted" style="font-weight:700">'+TT('Nada encontrado.','Nothing found.')+'</p>';
}
$('#eList').onclick=e=>{const b=e.target.closest('.it');if(!b)return;const[t,n]=b.dataset.e.split(/\|(.*)/s);const xs=artistsOf(t).find(x=>x[0]===n);if(!xs)return;const a=byName[n];
  let h=(a&&a.pic?`<div class="tile" style="padding:6px;flex:none;align-self:center"><img src="${a.pic}" alt="" referrerpolicy="no-referrer" style="width:180px;height:180px;object-fit:cover;border-radius:50%;display:block"></div>`:'')+
    `<dl class="facts tile"><div><dt>${TT('Tema','Topic')}</dt><dd>${esc(TOPD[t].t)}</dd></div></dl><div class="tile" style="padding:10px 12px;flex:none"><b style="font-family:var(--fh)">${TT('Músicas no quiz','Songs in the quiz')}</b><ul style="margin:6px 0 0;padding-left:18px">${xs[1].map(x=>`<li style="margin:4px 0">${esc(t==='hinos'?TT('Hino de ','Anthem of ')+x.t:x.t)}${x.y?' ('+x.y+')':''} · <a class="lnk" href="https://www.deezer.com/track/${x.id}" target="_blank" rel="noopener">${TT('Ouvir na Deezer','Listen on Deezer')}</a></li>`).join('')}</ul></div>`+
    (a?`<a class="lnk" href="https://www.deezer.com/artist/${a.id}" target="_blank" rel="noopener">${TT('Ver o artista na Deezer','See the artist on Deezer')} ›</a>`:'');
  $('#sTitle').textContent=n;$('#sBody').innerHTML=h;go('sheet')};

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();if(S.uid==='28a5f659-4407-4610-a715-82434aecf464'&&!S.fx1&&S.sets){delete S.sets['pop|0'];S.sets['metal|0']=S.sets['metal|0']||{lv:1,sel:1};S.fx1=1}fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gm',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gm'];if(n>0){delete P['gm'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG};
}

function setLang(l){qSetLang('gm',l);location.reload()}
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===qLang(QAPP));b.onclick=()=>{if(b.dataset.lang!==qLang(QAPP))setLang(b.dataset.lang)}});
