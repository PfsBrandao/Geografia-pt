// ================= UTILITÁRIOS DE ECRÃ =================
let toastT=null;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}
function modal(html,onclick){const m=$('#modal');$('#mBox').innerHTML=html;m.classList.add('on');m.onclick=e=>{if(e.target===m&&!m.dataset.lock)closeModal();const b=e.target.closest('[data-m]');if(b&&onclick)onclick(b.dataset.m,b)}}
function closeModal(){$('#modal').classList.remove('on');delete $('#modal').dataset.lock}
const ICO={
 hint:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#ffc83d" stroke="#b07a00" stroke-width="2"/><path d="M12 12.5a4 4 0 1 1 5.6 3.7c-1.1.5-1.6 1.3-1.6 2.6" fill="none" stroke="#5a3a00" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.9" fill="#5a3a00"/></svg>',
 chest:'<svg viewBox="0 0 32 32"><path d="M4 13a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v3H4z" fill="#b8682b" stroke="#6b3a14" stroke-width="1.6"/><rect x="4" y="15" width="24" height="12" rx="1.5" fill="#d0843d" stroke="#6b3a14" stroke-width="1.6"/><path d="M4 16h24M10 7v20M22 7v20" stroke="#f2c14e" stroke-width="2.2"/><rect x="13.5" y="13" width="5" height="6" rx="1" fill="#f2c14e" stroke="#6b3a14" stroke-width="1.2"/></svg>',
 piece:'<svg viewBox="0 0 32 32"><path d="M5 10h6.5a3.5 3.5 0 1 1 7 0H25v6.5a3.5 3.5 0 1 1 0 7V28H18.5a3.5 3.5 0 1 0-7 0H5z" fill="#3aa0ff" stroke="#0b4f9c" stroke-width="1.8" stroke-linejoin="round"/></svg>',
 star:'<svg viewBox="0 0 32 32"><path d="M16 3l3.9 8.3 9.1 1-6.8 6.2 1.9 9-8.1-4.6-8.1 4.6 1.9-9L3 12.3l9.1-1z" fill="#ffc83d" stroke="#b07a00" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 memo:'<svg viewBox="0 0 32 32"><rect x="3" y="6" width="12" height="17" rx="2" fill="#3aa0ff" stroke="#0b4f9c" stroke-width="1.6" transform="rotate(-8 9 14)"/><rect x="16" y="8" width="12" height="17" rx="2" fill="#ffc83d" stroke="#b07a00" stroke-width="1.6" transform="rotate(8 22 16)"/><path d="M19 15l3 3 4-5" fill="none" stroke="#5a3a00" stroke-width="2.4" stroke-linecap="round"/></svg>'
};
const SHIELD=(n,col)=>`<svg viewBox="0 0 46 52"><path d="M23 2l20 7v15c0 14-9 22-20 26C12 46 3 38 3 24V9z" fill="${col||'var(--hint)'}" stroke="rgba(0,0,0,.18)" stroke-width="2"/></svg><b>${n}</b>`;
let cur='hub',prevScr='hub';
@@SLOT game_c.js#0@@
  if(id==='menu')id='hub'; // já não há página inicial
  if(id!==cur&&['rank','settings','help'].includes(id))prevScr=cur;
  cur=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));
  setTimeout(()=>{if(typeof apAll==='function')apAll()},20);
  if(id==='hub')renderHub();if(id==='menu')renderMenu();if(id==='sum')setTimeout(pzNow,600);
  if(id!=='quiz'&&id!=='sheet'&&window.__reloadLater){location.reload()}
}
window.__inGame=()=>cur==='quiz'||cur==='bonus'||cur==='memo';

// ================= XP, RECURSOS, MISSÕES, CONQUISTAS =================
function addXP(n){
  if(!n)return;const before=lvlInfo(S.xp).L;S.xp+=n;const after=lvlInfo(S.xp).L;if(after>before){S.unl=(S.unl||0)+(after-before);const k=after-before;let pz='';if(S.lvPz!=null){fixPuzzle();addPieces(k);S.lvPz=after;pz=k>1?TT(` +${k} peças de puzzle`,` +${k} puzzle pieces`):TT(' +1 peça de puzzle',' +1 puzzle piece')}toast('Subiste ao nível '+after+'!'+pz)}S.xpw+=n;const w=isoWeek();if(S.wk.w!==w)S.wk={w,xp:0};S.wk.xp+=n;ppAdd(n);
  ensureQuests();S.q.xp.got+=n;
}
// XP do ano, do mês e do dia (para os rankings)
function ppFix(){const d=today(),y=d.slice(0,4),m=d.slice(0,7);if(!S.pp)S.pp={};const p=S.pp;if(p.y!==y){p.y=y;p.yx=0}if(p.m!==m){p.m=m;p.mx=0}if(p.d!==d){p.d=d;p.dx=0}return p}
function ppAdd(n){const p=ppFix();p.yx+=n;p.mx+=n;p.dx+=n}
function addHints(n){S.hints+=n}
function gainChest(n){S.chests+=n;S.st.chE=(S.st.chE||0)+n;ensureQuests();S.q.ch.got+=n}
const PZN=50;
// puzzle novo: foto ao acaso que ainda não foi feita; peças reveladas por ordem aleatória
@@SLOT game_c.js#1@@
function fixPuzzle(){if(!S.pzDone)S.pzDone=[];if(!S.pz||!S.pz.id||!PH[S.pz.id]){const n=S.pz&&S.pz.n||0;S.pz=newPz();S.pz.n=Math.min(n,PZN-1)}if(!S.pz.ord)S.pz.ord=shuf([...Array(PZN).keys()]);if(!S.pzq)S.pzq=[]}
function addPieces(n){
  for(let i=0;i<n;i++){if(!S.pz||!PH[S.pz.id])S.pz=newPz();S.pz.n++;
@@SLOT game_c.js#2@@
}
const _addPz=addPieces;addPieces=function(n){const k=(S.pzq||[]).length;_addPz(n);if((S.pzq||[]).length>k)setTimeout(pzNow,700)};
// puzzle completo: mostrar o sítio e abrir as caixas com prémios a dobrar
function puzzleDone(){
  const id=S.pzq.shift();save();const p=PH[id];
  if(!p){save();return}
  modal(`<h2>${TT('Puzzle completo!','Puzzle complete!')}</h2>${pzSvg(id,new Set([...Array(PZN).keys()]))}<p style="margin-top:8px"><b>${esc(nm(p))}</b></p><p class="muted" style="font-size:13px">${esc([p.mn,p.d].filter(Boolean).join(' · '))}</p><button class="btn" data-m="ok">${TT('Receber prémio','Claim prize')}</button>`,()=>{closeModal();B_PREV=B&&B.left<=0&&B.game&&B.game.qs?B:null;startBonus(4,3,TT('Prémio do puzzle','Puzzle prize'))});
  $('#modal').dataset.lock=1;
}
// puzzle completo: mostrar logo (exceto a meio de uma pergunta, da memória ou antes de escolher a caixa do bónus)
function pzNow(){if(S.pzq&&S.pzq.length&&!$('#modal').classList.contains('on')&&cur!=='quiz'&&cur!=='memo'&&!(cur==='bonus'&&B&&B.left>0))puzzleDone()}
let B_PREV=null;
function openChest(){
  if(S.chests<1)return null;S.chests--;S.st.chests++;ensureQuests();S.q.ch.got++;
  const r=Math.random();let out=[];addXP(1800);out.push('+1 800 XP');
  if(r<.5){const h=ri(2,4);addHints(h);out.push('+'+h+' pistas')}
  else if(r<.8){const p=ri(3,6);addPieces(p);out.push('+'+p+(p>1?' peças':' peça'))}
  else{const x=ri(48,90)*100;addXP(x);out.push('+'+fmt(x)+' XP')}
  save();checkAch();return out;
}
const QDEF={
 xp:{t:'Experiência',d:q=>`Ganha ${fmt(Math.min(24000+12000*q.t,300000))} XP.`,need:q=>Math.min(24000+12000*q.t,300000),rw:'Bónus ×3',m:3},
 ch:{t:'Tesouro',d:q=>`Ganha ${Math.min(2+q.t,8)} baús.`,need:q=>Math.min(2+q.t,8),rw:'Bónus ×2',m:2},
 tr:{t:'Treinador',d:q=>`Completa ${Math.min(1+q.t,3)} ${q.t?'treinos':'treino'}.`,need:q=>Math.min(1+q.t,3),rw:'Bónus ×2',m:2}
};
function ensureQuests(){
  if(!S.q)S.q={xp:{t:0,got:0},ch:{t:0,got:0},tr:{t:0,got:0},d:null};
  const d=today();
  // missão diária: 3 temas entre os que o jogador tem abertos e escolhidos (senão seria impossível de fazer)
  let mine=[];try{mine=[...new Set(onKeys().map(k=>k.split('|')[0]))].filter(t=>TP[t])}catch(e){}
  const pick=()=>shuf(mine.length?mine:T.map(t=>t.id)).slice(0,3);
  if(!S.q.d||S.q.d.day!==d)S.q.d={day:d,tp:pick(),need:20,got:0,done:0};
  else if(!S.q.d.done&&!S.q.d.got&&mine.length&&!S.q.d.tp.some(t=>mine.includes(t)))S.q.d.tp=pick();
}
function claimable(){ensureQuests();let n=0;for(const k in QDEF){const q=S.q[k];if(q.got>=QDEF[k].need(q))n++}if(!S.q.d.done&&S.q.d.got>=S.q.d.need)n++;return n}
function renderQuests(){
  ensureQuests();const d=S.q.d;
  const card=(id,t,desc,got,need,rw,can,done)=>`<div class="qc tile"><div class="t"><b>${t}</b>${done?'<span class="pill">Feita</span>':''}</div><p>${desc}</p><div class="pbar"><i style="width:${Math.min(100,got/need*100)}%"></i></div><div class="ft"><span>${fmt(Math.min(got,need))} / ${fmt(need)} · Prémio: ${rw}</span>${can?`<button class="btn" data-claim="${id}">Receber</button>`:''}</div></div>`;
@@SLOT game_c.js#3@@
  for(const k in QDEF){const q=S.q[k],D=QDEF[k];h+=card(k,D.t+' '+(q.t+1),D.d(q),q.got,D.need(q),D.rw,q.got>=D.need(q),false)}
  h+=`<p class="muted" style="font-size:13px;padding:0 4px">Cada missão cumprida abre o bónus e aparece logo uma nova. A diária renova-se todos os dias e dá prémios maiores.</p>`;
  $('#qList').innerHTML=h;
}
$('#qList').onclick=e=>{const b=e.target.closest('[data-claim]');if(!b)return;const k=b.dataset.claim;ensureQuests();
  // cada missão cumprida abre o bónus (a diária com prémios maiores); aparece logo uma nova
  let m=0,t='';if(k==='d'){const d=S.q.d;if(d.done||d.got<d.need)return;d.done=1;m=8;t=TT('Missão diária','Daily quest')}
  else{const q=S.q[k],D=QDEF[k];if(q.got<D.need(q))return;q.got-=D.need(q);q.t++;m=D.m;t=D.t}
  S.st.quests++;save();checkAch();B_RET='quests';startBonus(m,1,t)};
// Conquistas como na Atom: cada nível dá +0,25% de XP.
// As dos temas aplicam-se só às perguntas desses temas; as gerais a todas.
// Subir do nível k para k+1 custa unidade × (k+1) (ex.: 100, 200, 300…).
const ACHP=0.25;
const ACHT=[
@@SLOT game_c.js#4@@
].map(a=>({...a,u:100,v:()=>a.tp.reduce((s,t)=>s+((S.tc&&S.tc[t])||0),0),how:'+1 por resposta certa em: '+a.d}));
const ACHG=[
 {id:'exp',t:'Explorador',u:100,v:()=>S.st.ans||0,how:'+1 por cada resposta'},
 {id:'via',t:'Viajante',u:100,v:()=>S.st.correct||0,how:'+1 por resposta certa'},
 {id:'tre',t:'Treinador',u:100,v:()=>S.st.trc||0,how:'+1 por resposta certa no treino'},
 {id:'pro',t:'Professor',u:100,v:()=>S.st.l4c||0,how:'+1 por resposta certa no nível 4'},
 {id:'des',t:'Desafiante',u:5,flat:1,v:()=>lvlInfo(S.xp).L,how:'+1 por cada nível do jogador'},
 {id:'ave',t:'Aventureiro',u:10,flat:1,v:()=>S.st.quests||0,how:'+1 por missão cumprida'},
 {id:'tes',t:'Caçador de tesouros',u:25,v:()=>S.st.chE||0,how:'+1 por cada baú ganho'},
 {id:'ass',t:'Assistente',u:25,v:()=>S.st.hints||0,how:'+1 por pista usada'}
];
function achLv(a){let t=a.v(),k=0;const need=k=>a.flat?a.u:a.u*(k+1);while(t>=need(k)){t-=need(k);k++}return{k,cur:t,need:need(k),tot:a.v()}}
const genBonus=()=>ACHG.reduce((s,a)=>s+achLv(a).k,0)*ACHP;
const tBonus=tid=>{const a=ACHT.find(x=>x.tp.includes(tid));return genBonus()+(a?achLv(a).k*ACHP:0)};
const fmtP=x=>x.toLocaleString((LANG==='en'?'en-GB':'pt-PT'),{maximumFractionDigits:2});
function checkAch(){
  if(!S.tc)S.tc={};if(!S.alv)S.alv={};
  for(const a of ACHT.concat(ACHG)){const k=achLv(a).k,old=S.alv[a.id];if(old!=null&&k>old)toast(LANG==='en'?`${window.__tr?__tr(a.t):a.t} reached level ${k}! +${fmtP(ACHP)}% XP`:`${a.t} subiu ao nível ${k}! +${fmtP(ACHP)}% de XP`);S.alv[a.id]=k}
  save();
}
function renderAch(){
  const all=ACHT.concat(ACHG);const tot=all.reduce((s,a)=>s+achLv(a).k,0);
  const card=a=>{const l=achLv(a);return `<button class="ac tile" data-ach="${a.id}"><div class="med">${SHIELD('',l.k?'#c98a00':'var(--track)').replace('<b></b>','')}<span>${l.k}</span></div><b>${a.t}</b><small>${fmt(l.cur)} / ${fmt(l.need)}</small><div class="pbar"><i style="width:${Math.min(100,l.cur/l.need*100)}%"></i></div><span class="bx">+${fmtP(l.k*ACHP)}% XP</span></button>`};
  $('#aGrid').innerHTML=`<div class="ahd">Total de níveis: ${tot}<small>Cada nível de conquista dá +${fmtP(ACHP)}% de XP. As gerais contam em todas as perguntas (agora +${fmtP(genBonus())}%); as dos temas só nas perguntas desses temas.</small></div><div class="ahd">Temas</div>`+ACHT.map(card).join('')+'<div class="ahd">Gerais</div>'+ACHG.map(card).join('');
}
$('#aGrid').onclick=e=>{const b=e.target.closest('[data-ach]');if(!b)return;const a=ACHT.concat(ACHG).find(x=>x.id===b.dataset.ach);const l=achLv(a);
  modal(`<h2>${a.t}</h2><div class="pbar" style="height:14px"><i style="width:${Math.min(100,l.cur/l.need*100)}%"></i></div><p><b>${fmt(l.cur)} / ${fmt(l.need)}</b></p><p>Nível: <b>${l.k}</b><br>Total: <b>${fmt(l.tot)}</b></p><p>${esc(a.how)}</p><p><b>+${fmtP(l.k*ACHP)}% de XP</b>${a.tp?' nestas perguntas':' em todas as perguntas'}</p><button class="btn" data-m="ok">OK</button>`,()=>closeModal())};
// loja
const SHOP=[
 {id:'h2c',t:'25 baús',c:'100 pistas',ok:()=>S.hints>=100,buy(){S.hints-=100;gainChest(25)}},
 {id:'c2h',t:'25 pistas',c:'100 baús',ok:()=>S.chests>=100,buy(){S.chests-=100;addHints(25)}},
 {id:'memo',t:'Jogo de memória',c:'100 baús',ok:()=>S.chests>=100,buy(){startMemo()}}
];
function pzGrid(big){const got=new Set(S.pz.ord.slice(0,S.pz.n));return `<div class="pz${big?' big':''}"><img src="${photoUrl(S.pz.id)}" alt=""><div class="g">${Array.from({length:PZN},(_,i)=>`<i class="${got.has(i)?'got':''}"></i>`).join('')}</div></div>`}
@@SLOT game_c.js#5@@
function renderPuz(){
  fixPuzzle();
@@SLOT game_c.js#6@@
   <h3 style="font-size:17px;flex:none">Puzzles completos (${S.pzDone.length})</h3>
@@SLOT game_c.js#7@@
}
// página do puzzle: imagem com as peças em falta em forma de peça de puzzle; páginas para o atual e os completos
function pzRand(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
function pzPaths(seed){const C=10,R=5,W=100,rnd=pzRand(seed);
  const H=[...Array(R+1)].map((_,r)=>[...Array(C)].map(()=>r&&r<R?(rnd()<.5?1:-1):0)),V=[...Array(R)].map(()=>[...Array(C+1)].map((_,c)=>c&&c<C?(rnd()<.5?1:-1):0));
  // aresta de (x0,y0) a (x1,y1); d = lado da saliência (perpendicular), 0 = reta
  const E=(x0,y0,x1,y1,d)=>{if(!d)return`L${x1} ${y1}`;const dx=x1-x0,dy=y1-y0,nx=-dy*d,ny=dx*d,P=(u,v)=>`${(x0+dx*u+nx*v).toFixed(1)} ${(y0+dy*u+ny*v).toFixed(1)}`;
    return`C${P(.35,0)} ${P(.45,.05)} ${P(.4,.15)}C${P(.35,.25)} ${P(.45,.35)} ${P(.5,.35)}C${P(.55,.35)} ${P(.65,.25)} ${P(.6,.15)}C${P(.55,.05)} ${P(.65,0)} ${x1} ${y1}`};
  const out=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++){const x=c*W,y=r*W;
    out.push(`M${x} ${y}`+E(x,y,x+W,y,-H[r][c])+E(x+W,y,x+W,y+W,-V[r][c+1])+E(x+W,y+W,x,y+W,H[r+1][c])+E(x,y+W,x,y,V[r][c])+'Z')}
  return out}
let pzPg=0;
function pzSvg(id,got){const P=pzPaths(id);
  return `<svg class="pzsv" viewBox="-2 -2 1004 504"><defs><filter id="pzp"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .82  0 0 0 0 .74  0 0 0 0 .6  0 0 0 .35 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter></defs>
   <image href="${photoUrl(id)}" width="1000" height="500" preserveAspectRatio="xMidYMid slice"/>
   <g fill="#e6d8bb" filter="url(#pzp)">${P.map((d,i)=>got.has(i)?'':`<path d="${d}"/>`).join('')}</g>
   <g fill="none" stroke="#000" stroke-opacity=".38" stroke-width="1.6">${P.map(d=>`<path d="${d}"/>`).join('')}</g>
   <rect x="0" y="0" width="1000" height="500" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="3"/></svg>`}
renderPuz=function(){
  fixPuzzle();const done=S.pzDone.slice().reverse().filter(x=>PH[x.id]);const pages=1+done.length;pzPg=Math.min(Math.max(0,pzPg),pages-1);
  let body;
  if(pzPg===0){body=`${pzSvg(S.pz.id,new Set(S.pz.ord.slice(0,S.pz.n)))}<p class="pzt"><b>${TT('Puzzle atual','Current puzzle')}</b> · ${S.pz.n} ${TT('de','of')} ${PZN} ${TT('peças','pieces')}</p><p class="muted pzi">${TT('As peças ganham-se no bónus e ao subir de nível (1 por nível). Quando completares o puzzle descobres o que é e ganhas prémios.','You win pieces in the bonus and when you level up (1 per level). Complete the puzzle to find out what it is and win prizes.')}</p>`}
  else{const x=done[pzPg-1],p=PH[x.id];body=`${pzSvg(x.id,new Set([...Array(PZN).keys()]))}<button class="b2 pzt" data-pz="${x.id}">${esc(nm(p))}</button><p class="muted pzi">${TT('Completado a','Completed on')} ${new Date(x.d+'T12:00').toLocaleDateString((LANG==='en'?'en-GB':'pt-PT'))}</p>`}
  $('#pzBody').innerHTML=`<div class="tile pzc">${body}
   <div class="tpg"><button data-pp="0"${pzPg?'':' disabled'}>«</button><button data-pp="${pzPg-1}"${pzPg?'':' disabled'}>‹</button><span>${pzPg+1} | ${pages}</span><button data-pp="${pzPg+1}"${pzPg<pages-1?'':' disabled'}>›</button><button data-pp="${pages-1}"${pzPg<pages-1?'':' disabled'}>»</button></div>
   <p class="pzm">🏅 <b>${done.length}</b> ${done.length===1?TT('puzzle completo','puzzle completed'):TT('puzzles completos','puzzles completed')}</p></div>`};
$('#pzBody').addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(!b||b.disabled)return;pzPg=+b.dataset.pp;renderPuz()});
$('#pzBody').onclick=e=>{const b=e.target.closest('[data-pz]');if(!b)return;const x=S.pzDone.find(y=>y.id===b.dataset.pz);
  modal(`<h2>Puzzle completo</h2>${placeInfo(PH[b.dataset.pz])}${x?`<p class="muted" style="font-size:12px">Completado a ${new Date(x.d+'T12:00').toLocaleDateString((LANG==='en'?'en-GB':'pt-PT'))}</p>`:''}<button class="btn" data-m="ok">Fechar</button>`,()=>closeModal())};
function renderShop(){
  fixPuzzle();const p=PH[S.pz.id];
  $('#sWallet').innerHTML=`<span class="res">${ICO.hint} ${S.hints} pistas</span><span class="res">${ICO.chest} ${S.chests} baús</span>`;
  $('#sPuz').innerHTML=`${pzGrid()}<div><b style="font-family:var(--fh);font-size:17px">Puzzle</b><p class="muted" style="font-size:13px">${S.pz.n} de ${PZN} peças. Ganham-se no bónus e ao subir de nível. Toca para ver o puzzle e os que já completaste.</p></div>`;
  $('#sItems').innerHTML=SHOP.map(s=>`<div class="si tile"><b>${s.t}</b><small>${s.c}</small><button class="btn" data-buy="${s.id}" ${s.ok()?'':'disabled'}>${s.id==='memo'?'Jogar':s.id==='open'?'Abrir':'Trocar'}</button></div>`).join('');
}
$('#sPuz').onclick=()=>{pzPg=0;renderPuz();go('puz')};
$('#sItems').onclick=e=>{const b=e.target.closest('[data-buy]');if(!b)return;const s=SHOP.find(x=>x.id===b.dataset.buy);if(!s.ok())return;s.buy();save();checkAch();renderShop();if(s.id!=='open'&&s.id!=='memo')toast('Feito: '+s.t)};

// ================= MENU E HUB =================
// a página inicial foi retirada; renderMenu (chamado no arranque) desenha o ecrã principal
function renderMenu(){if(!window.__hub0){window.__hub0=1;renderHub()}}
function renderHub(){
  const li=lvlInfo(S.xp);
  $('#hLvl').innerHTML=SHIELD(li.L);$('#hName').textContent=S.nick||TT('Jogador','Player');
  $('#hAv').innerHTML=typeof avTag==='function'&&S.avatar?avTag(S.avatar,'hav'):'';
  $('#hXp').style.width=(li.cur/li.need*100)+'%';$('#hXpT').textContent=`${fmt(li.cur)} / ${fmt(li.need)} XP`;
  $('#hHints').textContent=S.hints;$('#hChest').textContent=S.chests;$('#hPiece').textContent=S.pz.n+'/'+PZN;$('#hStar').textContent=totalStars();
  $('#hRank').textContent=S.rkPos?fmt(S.rkPos)+'.º':'–';
  $('#hMed').textContent=typeof ACHG!=='undefined'?ACHG.reduce((s,a)=>s+achLv(a).k,0):0;
  $('#hX3').style.display=S.x3?'':'none';$('#hX3').textContent='Bónus ×3'+(S.x3>1?' ('+S.x3+')':'');
  const c=claimable();$('#hQb').style.display=c?'':'none';$('#hQb').textContent=c;
  $('#hUnlB').style.display=S.unl>0?'':'none';$('#hUnl').textContent=S.unl;
  // 1 peça de puzzle por cada nível subido; quem já jogava recebe as peças dos níveis que já subiu
  if(S.lvPz==null&&!$('#modal').classList.contains('on')){const L=lvlInfo(S.xp).L;S.lvPz=L;if(L>1){fixPuzzle();addPieces(L-1);save();
    modal(`<h2>${TT('Peças de puzzle!','Puzzle pieces!')}</h2><p style="font-size:40px">🧩</p><p>${TT('Agora ganhas 1 peça de puzzle por cada nível que sobes.','You now get 1 puzzle piece for every level you reach.')}</p><p><b>${TT(`Recebeste ${L-1} ${L-1>1?'peças':'peça'} pelos níveis que já subiste.`,`You received ${L-1} ${L-1>1?'pieces':'piece'} for the levels you already reached.`)}</b></p><button class="btn" data-m="ok">${TT('Continuar','Continue')}</button>`,()=>{closeModal();renderHub()});return}save()}
  if(S.pzq&&S.pzq.length&&!$('#modal').classList.contains('on')){puzzleDone();return}
  dailyBonus();
}
function hubMenu(){
  const it=[['prof',TT('Perfil','Profile')],['shop',TT('Loja','Shop')],['memo',TT('Jogo de memória','Memory game')],['trainSaved',(S.err.length?`${TT('Treinar erros','Practise mistakes')} (${S.err.length})`:TT('Treinar erros','Practise mistakes'))],['puz',TT('Puzzle','Puzzle')],['settings',TT('Definições','Settings')],['help',TT('Ajuda','Help')]];
  modal(`<h2>Menu</h2><div class="mlist">${it.map(([a,t])=>`<button class="btn alt" data-m="${a}">${esc(t)}</button>`).join('')}</div><button class="btn" data-m="x">${TT('Fechar','Close')}</button>`,m=>{closeModal();if(m==='x')return;if(m==='home'){go('menu');return}const f=document.createElement('button');f.dataset.act=m;f.style.display='none';document.body.appendChild(f);f.click();f.remove()});
}
function dailyBonus(){
  const d=today();if($('#modal').classList.contains('on'))return;if(S.day.last===d){if(S.unl>(S.unlShown||0))askUnlock();return}
  S.day.streak=S.day.last===yesterday()?S.day.streak+1:1;S.day.last=d;const h=Math.min(S.day.streak,5);addHints(h);let extra='';
  if(S.day.streak%7===0){gainChest(1);extra=' e 1 baú'}
  let wel='';if(S.welcome===2){wel='<p>A app foi renovada. O teu progresso foi mantido e recebeste 10 pistas e 2 baús de boas-vindas.</p>'}
  else if(S.welcome===1){wel='<p>Bem-vindo! Começas com 5 pistas e 1 baú.</p>'}
  delete S.welcome;save();
  modal(`<h2>Bónus diário</h2>${wel}<p style="font-size:40px">🎁</p><p><b>Dia ${S.day.streak}</b> seguido: +${h} ${h>1?'pistas':'pista'}${extra}.</p><p class="muted" style="font-size:13px">Volta amanhã para ganhar mais.</p><button class="btn" data-m="ok">Boa!</button>`,()=>{closeModal();renderHub()});
}
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){clearInterval(timer);go(g.dataset.go);return}
  const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
  if(act==='quick'){renderNg();go('ng')}
  else if(act==='memo'){startMemo()}
  else if(act==='prof'){pfPage=0;renderProf();go('prof')}
  else if(act==='puz'){pzPg=0;renderPuz();go('puz')}
  else if(act==='topics'){tView=null;tPage=0;go('topics');renderTopics()}
  else if(act==='enc'){renderList();go('enc')}
  else if(act==='quests'){renderQuests();go('quests')}
  else if(act==='ach'){renderAch();go('ach')}
  else if(act==='shop'){renderShop();go('shop')}
  else if(act==='rank'){go('rank');loadRank()}
  else if(act==='settings'){renderSettings();go('settings')}
  else if(act==='help')go('help');
  else if(act==='hmenu')hubMenu();
  else if(act==='chest'){modal(`<h2>Baús</h2><p style="font-size:40px">🧰</p><p>${TT('Tens','You have')} <b>${S.chests}</b> ${S.chests===1?TT('baú','chest'):TT('baús','chests')}.</p><p class="muted">Os baús não se abrem: juntam-se para jogar o jogo de memória (100 baús) ou trocar por pistas na loja. Ganham-se no bónus e nas missões.</p><button class="btn" data-m="ok">Continuar</button>`,()=>closeModal())}
  else if(act==='trainSaved'){if(!S.err.length){toast('Não tens erros guardados. Muito bem!');return}startTrain(shuf(S.err).slice(0,10),'saved')}
});

// ================= ECRÃ DE CONJUNTOS =================
function askUnlock(){
  if(!(S.unl>0))return;const opts=choiceOptions();if(!opts.length){S.unl=0;save();return}
  modal(`<h2>Subiste de nível!</h2><p>Escolhe um conjunto novo ou sobe a dificuldade de um que já tens${S.unl>1?' ('+S.unl+' escolhas por fazer)':''}.</p><div class="col" style="text-align:left">${opts.map(o=>{const[t,g]=o.k.split('|');const grp=groups(TP[t])[+g];
@@SLOT game_c.js#8@@
      return `<button class="it tile" data-m="new:${o.k}">${icon(t,26)}<div><b>${esc(setName(o.k))} <span class="pill">novo</span></b><span>${grp.length} perguntas · ${esc(grp.slice(0,3).map(itemName).join(', '))}…</span></div></button>`}).join('')}</div><button class="btn alt" data-m="x">Escolher depois</button>`,
  m=>{closeModal();if(m==='x'){S.unlShown=S.unl;save();return}const[a,k]=m.split(/:(.*)/s);
    if(a==='new'){S.sets[k]={lv:1,sel:1};toast(setName(k)+' aberto!')}else{S.sets[k].lv++;S.sets[k].sel=S.sets[k].lv;toast(setName(k)+' passou ao nível '+S.sets[k].lv+'!')}
    S.unl--;S.unlShown=Math.min(S.unlShown||0,S.unl);save();checkAch();if(cur==='topics')renderTopics();else renderHub()});
  $('#modal').dataset.lock=1;
}
// temas com nível máximo abaixo de 4 (setMax): a casa a mais fica vazia, para as colunas alinharem
const cellMax=key=>typeof setMax==='function'&&key?setMax(key):4,cellNo='<span class="cell" style="visibility:hidden" aria-hidden="true"></span>';
const cellHtml=(key,L)=>{const st=S.sets[key];if(L>cellMax(key))return cellNo;
  if(L>st.lv)return `<span class="cell lock" aria-label="Bloqueado">🔒</span>`;
  return `<button class="cell ${st.sel===L?'next':'open'}" data-c="${key}|${L}" aria-label="Nível ${L}${st.sel===L?' escolhido':''}">${st.sel===L?'':L}</button>`};
@@SLOT game_c.js#9@@
// Conjuntos: todos os temas, com os níveis abertos; os temas com vários conjuntos abrem uma página própria (▼)
let tView=null,tPage=0,tPrev=0;let TPP=7;
const tName=t=>typeof t.t==='function'?t.t():t.t;
const lvName=L=>(typeof LVN==='function'?LVN():LVN)[L-1];
const lockCells=key=>[1,2,3,4].map(L=>L>cellMax(key)?cellNo:`<span class="cell lock" aria-label="Bloqueado">🔒</span>`).join('');
// tema com vários conjuntos (na lista principal): as casas valem para todos os conjuntos abertos do tema
function topicCells(tid){const ks=groups(TP[tid]).map((_,g)=>sk(tid,g)).filter(k=>S.sets[k]);const mx=Math.max(...ks.map(k=>S.sets[k].lv)),cm=cellMax(ks[0]);
  return [1,2,3,4].map(L=>{if(L>cm)return cellNo;if(L>mx)return `<span class="cell lock" aria-label="Bloqueado">🔒</span>`;const on=ks.some(k=>S.sets[k].sel===L);
    return `<button class="cell ${on?'next':'open'}" data-c="@${tid}|${L}" aria-label="Nível ${L}${on?' escolhido':''}">${on?'':L}</button>`}).join('')}
function rowHtml(label,sub,ic,key,drop,mk){
  if(drop&&groups(TP[drop]).some((_,g)=>S.sets[sk(drop,g)])){const on=groups(TP[drop]).some((_,g)=>(S.sets[sk(drop,g)]||{}).sel);
    return `<div class="trow tile${on?'':' off'}"><button class="nm" data-drop="${drop}">${ic}<div><b>${esc(label)} <span class="dd">▼</span></b><small>${esc(sub)}</small></div></button>${topicCells(drop)}</div>`}
  const st=key&&S.sets[key];
  return `<div class="trow tile${st&&!st.sel?' off':''}${!st?' lkd':''}"><${drop?`button class="nm" data-drop="${drop}"`:'div class="nm"'}>${ic}<div><b>${esc(label)}${drop?' <span class="dd">▼</span>':''}</b><small>${esc(sub)}</small></div></${drop?'button':'div'}>${st?[1,2,3,4].map(L=>cellHtml(key,L)).join(''):lockCells(mk||key)}</div>`;
}
function stSub(key){const st=S.sets[key];return !st?'Por abrir':st.sel?'Joga no nível '+st.sel+' · '+lvName(st.sel):'Não entra no jogo'}
function renderTopics(){
  $('#tGt').style.display=S.unl>0?'':'none';
  $('#tGt').innerHTML=S.unl>0?`<span style="font-weight:800;font-size:14px;flex:1">Tens ${S.unl} ${S.unl>1?'escolhas':'escolha'} por fazer</span><button class="btn" style="flex:none;min-height:38px;padding:4px 12px;font-size:14px" id="tUnl">Escolher</button>`:'';
  let rows=[];
  if(tView&&TP[tView]){const t=TP[tView];const n=groups(t).length;
    rows=groups(t).map((_,g)=>{const k=sk(t.id,g);return rowHtml(tName(t)+(g?' '+(g+1):''),stSub(k),icon(t.id),S.sets[k]?k:null,null,k)});
    if($('#tHead'))$('#tHead').textContent=tName(t);
  }else{tView=null;if($('#tHead'))$('#tHead').textContent=TT('Temas','Topics');
    rows=T.map(t=>{const G=groups(t),n=G.length,k=sk(t.id,0),o=G.filter((_,g)=>S.sets[sk(t.id,g)]).length;
      const on=G.filter((_,g)=>(S.sets[sk(t.id,g)]||{}).sel).length;const sub=n>1?(o?`${o}/${n} abertos · `+(on?`${on} no jogo`:'fora do jogo'):`Por abrir · ${n} conjuntos`):stSub(k);
      return rowHtml(tName(t),sub,icon(t.id),S.sets[k]?k:null,n>1?t.id:null,k)});}
  const pages=Math.max(1,Math.ceil(rows.length/TPP));tPage=Math.min(Math.max(0,tPage),pages-1);
  const left=T.reduce((a,t)=>a+groups(t).length,0)-Object.keys(S.sets).length;
  $('#tList').innerHTML=
    rows.slice(tPage*TPP,tPage*TPP+TPP).join('')+
    (pages>1?`<div class="tpg"><button data-pg="first" aria-label="Primeira página"${tPage?'':' disabled'}>«</button><button data-pg="prev" aria-label="Página anterior"${tPage?'':' disabled'}>‹</button><span>${tPage+1} | ${pages}</span><button data-pg="next" aria-label="Página seguinte"${tPage<pages-1?'':' disabled'}>›</button><button data-pg="last" aria-label="Última página"${tPage<pages-1?'':' disabled'}>»</button></div>`:'')+
    (tView?`<button class="btn alt" data-pg="up" style="margin-top:8px">Voltar aos temas</button>`:'')+
    `<button class="b2" id="tBack2" style="margin:6px 40px 4px">${TT('Voltar','Back')}</button><p class="muted" style="font-size:13px;padding:4px 2px">${TT('Verde: entra no jogo nesse nível. Cinzento: nível aberto. Cadeado: ainda fechado (abre ao subir de nível; faltam '+left+').','Green: in the game at that level. Grey: open level. Lock: still closed (opens as you level up; '+left+' left).')}</p>`;
}
$('#tList').addEventListener('click',e=>{if(e.target.closest('#tBack2'))$('#tBack').click()});
// a lista de temas não desliza: se não couber, mostra menos temas por página
// nº de temas por página: fica fixo em cada lista (só desce se uma página não couber) e a página é recalculada
// a partir do primeiro tema visível, para nunca saltar conjuntos
const _rT=renderTopics,_TPPs={};renderTopics=function(){const key=(tView||'')+'|'+innerHeight;TPP=_TPPs[key]||7;const first=Math.max(0,tPage)*TPP;tPage=Math.floor(first/TPP);_rT();const L=$('#tList');let k=0;while(L.offsetParent&&L.scrollHeight>L.clientHeight+2&&TPP>3&&k++<5){TPP--;tPage=Math.floor(first/TPP);_rT()}_TPPs[key]=TPP};
$('#tGt').onclick=e=>{if(e.target.closest('#tUnl'))askUnlock()};
$('#tBack').onclick=()=>{if(tView){tView=null;tPage=tPrev||0;renderTopics()}else{renderNg();go('ng')}};
$('#tList').onclick=e=>{
  const d=e.target.closest('[data-drop]');if(d){tPrev=tPage;tView=d.dataset.drop;tPage=0;renderTopics();$('#tList').scrollTop=0;return}
  const pg=e.target.closest('[data-pg]');if(pg){const a=pg.dataset.pg;if(a==='up'){tView=null;tPage=tPrev||0}else if(a==='first')tPage=0;else if(a==='prev')tPage--;else if(a==='next')tPage++;else tPage=1e9;renderTopics();$('#tList').scrollTop=0;return}
  const c=e.target.closest('[data-c]');if(!c)return;const p=c.dataset.c.split('|');const L=+p.pop(),k=p.join('|');
  if(k[0]==='@'){// tema inteiro: se já joga neste nível, sai do jogo; senão, todos os conjuntos abertos passam a este nível (ou ao máximo de cada um)
    const ks=groups(TP[k.slice(1)]).map((_,g)=>sk(k.slice(1),g)).filter(x=>S.sets[x]);const on=ks.some(x=>S.sets[x].sel===L);
    ks.forEach(x=>{const st=S.sets[x];st.sel=on?0:Math.min(L,st.lv)});save();renderTopics();return}
  const st=S.sets[k];
  if(st.sel===L)st.sel=0;else st.sel=L;
  save();renderTopics();
};
function askLen(){
  if(!onKeys().length){toast(TT('Escolhe pelo menos um tema em Temas.','Pick at least one topic in Topics.'));return}
  modal(`<div class="lenp">${[10,25,50,100].map(n=>`<button class="b2" data-m="${n}">${n} ${TT('perguntas','questions')}</button>`).join('')}<button class="b2 sm" data-m="x" style="opacity:.85">${TT('Voltar','Back')}</button></div>`,
    k=>{closeModal();if(k==='x')return;S.len=+k;save();setTimeout(()=>startGame(onKeys(),+k),0)});
}
// ecrã Novo jogo: estatísticas, perguntas disponíveis e temas
const QPX='__P__',SCT=(QPX==='gp'?'geo':QPX)+'_scores';
const availQ=()=>onKeys().reduce((a,k)=>{const[t,gi]=k.split('|');const tp=TP[t];const G2=tp&&groups(tp)[+gi];return a+(G2?G2.length:0)},0);
function renderNg(){
  const a=S.st.ans||0,c=S.st.correct||0;
  $('#ngMa').textContent=fmt(a);$('#ngMc').textContent=fmt(c);$('#ngMs').textContent=a?(c/a*100).toLocaleString(LANG==='en'?'en-GB':'pt-PT',{maximumFractionDigits:1})+'%':'–';
  $('#ngN').textContent=TT('Perguntas disponíveis: ','Questions available: ')+fmt(availQ());
  if(S.glob){$('#ngP').textContent=fmt(S.glob.p);$('#ngA').textContent=fmt(S.glob.a)}
  fetch(SB+'/rest/v1/rpc/q_global',{method:'POST',headers:{...SBH,'Content-Type':'application/json'},body:JSON.stringify({p_tbl:SCT})}).then(r=>r.ok?r.json():null).then(x=>{if(!x||!x[0])return;S.glob={p:x[0].players,a:x[0].answered};save();$('#ngP').textContent=fmt(S.glob.p);$('#ngA').textContent=fmt(S.glob.a)}).catch(()=>{});
}
$('#ngGo').onclick=()=>askLen();
$('#ngT').onclick=()=>{tView=null;tPage=0;go('topics');renderTopics()};
$('#ngClr').onclick=()=>{Object.values(S.sets).forEach(x=>x.sel=0);save();renderNg()};
$('#ngAll').onclick=()=>{Object.values(S.sets).forEach(x=>x.sel=x.lv);save();renderNg()};

// ================= JOGO =================
let G=null,timer=null;
function buildQs(keys,N){
  const qs=[],seen=new Set(),bags={};let guard=0;
  // primeiro sorteia-se o tema (todos contam o mesmo, tenham 1 ou 30 conjuntos abertos) e depois o conjunto dentro dele
  const byT={};keys.forEach(k=>{const t=k.split('|')[0];(byT[t]=byT[t]||[]).push(k)});const tks=Object.values(byT);
  while(qs.length<N&&guard<N*40){guard++;const key=rnd(rnd(tks));const[t,g]=key.split('|');const tp=TP[t];const grp=tp&&groups(tp)[+g];if(!grp)continue;const L=setLv(S.sets[key]||{lv:1});
    // baralho guardado por conjunto e nível: nenhum item se repete até o baralho acabar (mesmo entre jogos)
    if(!S.deck)S.deck={};const dk=key+'|'+L;let d=S.deck[dk];if(!d||d.n!==grp.length||!d.r||!d.r.length)d=S.deck[dk]={n:grp.length,r:shuf([...grp.keys()])};
    const ix=d.r.pop();const it=grp[ix];let q;try{q=tp.gen(it,L,grp)}catch(e){q=null}q=qFix(q,label);
    if(!q||q.a==null||(q.o&&q.o.some(x=>x==null)))continue;if((seen.has(q.k)&&guard<N*15)||(qs.length&&qs[qs.length-1].k===q.k)){d.r.unshift(ix);continue}
    seen.add(q.k);q.L=L;q.tid=t;q.sk=key;qs.push(q)}
  return qs;
}
@@SLOT game_c.js#10@@
    G={mode:'play',keys,N:qs.length,qs,i:0,ok:0,xp:0,miss:[],adv:[]};preload(qs);go('quiz');showQ()}
  catch(e){toast('Erro ao começar: '+e.message);console.error(e)}
}
function startTrain(qs,mode){
  // treino: repete as erradas até acertar todas; pistas grátis
  const prev=G;G={mode:mode||'train',qs:qs.map(q=>({...q})),i:0,ok:0,xp:0,miss:[],from:prev};
  preload(G.qs);go('quiz');showQ();
}
@@SLOT game_c.js#11@@
const training=()=>G&&G.mode!=='play';
// ainda dá para usar pista nesta pergunta?
function hintLeft(q){if(q.typ){const a=label(q,q.a);return (G.typed||'').length<Math.max(1,Math.floor(a.length/2))}return $$('.opt').filter(b=>!(q.acc||[q.a]).includes(b.dataset.v)&&!b.classList.contains('gone')).length>1}
function showQ(){
  const q=G.qs[G.i];const L=q.L||1;G.qh=0;
  $('#quiz').classList.remove('ans');$('#qProgL').textContent=training()?TT('Treino','Practice'):TT('Pergunta','Question');$('#qProg').textContent=training()?`${G.qs.length-G.i}`:`${G.i+1}/${G.N}`;
  $('#qHintN').textContent=training()?'∞':S.hints;$('#qHint').disabled=!training()&&!S.hints;
  $('#qText').textContent=q.q;
@@SLOT game_c.js#12@@
  if(q.v&&(!['img','photo'].includes(q.v.t)||(q.v.t==='img'&&/img\/map\//.test(q.v.u||''))))setupZoom(vis);
  $('#qFb').className='sheetfb';
  const A=$('#qAns');A.classList.toggle('grow',!!q.oi);A.classList.toggle('kbd',!!q.typ);$('#quiz').classList.toggle('novis',!h&&!q.oi);
  G.typed='';
  if(q.typ)renderKb(q);
  else A.innerHTML=`<div class="opts${q.o.length>6?' n8':''}">${q.o.map(o=>q.oi?`<button class="opt tile img" data-v="${esc(o)}" aria-label="Opção">${cleanTag(o,q.oi)}</button>`:`<button class="opt tile" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  fitQuiz();setTimeout(fitQuiz,300);
  G.lock=false;startTimer(60);
}
// garante que a pergunta e as opções cabem no ecrã

// opções fixas: a letra encolhe dentro da caixa, a caixa nunca muda
function fitText(el,max,min){if(!el||!el.clientHeight)return;let s=max;el.style.setProperty('font-size',s+'px','important');let k=0;while((el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)&&s>min&&k++<20){s-=1;el.style.setProperty('font-size',s+'px','important')}}
function fitOpts(){const tz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tz'))||1;const qz=$('#quiz');
  const os=$$('#qAns .opts .opt');const g=$('#qAns .opts');if(g)g.style.setProperty('--rows',Math.max(2,Math.ceil(os.length/2)));
  if(!$('#qAns').classList.contains('grow'))os.forEach(o=>fitText(o,Math.round(21*tz),11));
  fitText($('#qText'),Math.round((qz.classList.contains('novis')?28:24)*tz),13)}
function fitQuiz(){
  const qz=$('#quiz');if(!qz.classList.contains('on'))return;qz.classList.remove('t1','t2','t3');qz.scrollTop=0;fitOpts();
  const vis=$('#qVis'),A=$('#qAns');
  const over=()=>{const zb=qz.getBoundingClientRect().bottom,ab=A.getBoundingClientRect().bottom;const vh=vis.classList.contains('empty')?999:vis.getBoundingClientRect().height;const ov=[...A.querySelectorAll('.opt,.k')].some(o=>o.getBoundingClientRect().bottom>zb+1);return ab>zb+1||ov||vh<90};
  for(const c of ['t1','t2','t3']){if(!over())return;qz.classList.add(c)}
}
const setVH=()=>{const h=window.visualViewport?visualViewport.height:innerHeight;document.documentElement.style.setProperty('--vvh',h+'px')};setVH();
addEventListener('resize',()=>{setVH();if(cur==='quiz')fitQuiz()});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{setVH();if(cur==='quiz')fitQuiz()});
addEventListener('resize',()=>{setVH();if(cur==='quiz')fitQuiz()});
// teclado próprio com previsões (nível 4)
const KB=['QWERTYUIOP','ASDFGHJKLÇ','ZXCVBNM'];
function renderKb(q,keep){
  if(!keep)G.k123=false;
  const rows=q.num?[['1','2','3','4','5','6','7','8','9','0']]:KB.map((r,i)=>[...(i===0&&G.k123?'1234567890':r)]);
  $('#qAns').innerHTML=`<div class="typed" id="qTyped"><span id="qTv"></span><i class="car"></i></div><div class="prev" id="qPrev"><span>Previsão:</span></div><div class="kb">${rows.map((r,i)=>`<div class="kr">${r.map(k=>`<button class="k" data-k="${k}">${k}</button>`).join('')}${i===rows.length-1&&!q.num?'<button class="k" data-k="-">-</button>':''}</div>`).join('')}<div class="kr">${q.num?'':`<button class="k w" data-k="123">${G.k123?'ABC':'123'}</button>`+'<button class="k sp" data-k=" ">espaço</button>'}<button class="k w" data-k="⌫" aria-label="Apagar">⌫</button><button class="k go" data-k="OK">OK</button></div></div>`;
  updTyped(q);
}
function predictions(q){
  const v=normFull(G.typed);if(!v||q.num)return[];
@@SLOT game_c.js#13@@
  const st=list.filter(s=>normFull(s).startsWith(v)),wd=list.filter(s=>!normFull(s).startsWith(v)&&normFull(s).split(' ').some(w=>w.startsWith(v))),inc=list.filter(s=>!st.includes(s)&&!wd.includes(s)&&normFull(s).includes(v));
  return st.concat(wd,inc).slice(0,2);
}
function updTyped(q){
  $('#qTv').textContent=G.typed;
  const p=predictions(q);$('#qPrev').innerHTML='<span>Previsão:</span>'+p.map(s=>`<button class="sug" data-v="${esc(s)}">${esc(s)}</button>`).join('');
}
$('#qAns').onclick=e=>{
  if(!G||G.lock)return;const q=G.qs[G.i];
  const k=e.target.closest('[data-k]');
  if(k){const c=k.dataset.k;if(c==='123'){G.k123=!G.k123;renderKb(q,1);return}if(c==='⌫')G.typed=G.typed.slice(0,-1);else if(c==='OK'){if(G.typed.trim())answer(G.typed.trim());return}else if(G.typed.length<40)G.typed+=G.typed.length&&!/[ -]$/.test(G.typed)?c.toLowerCase():c;updTyped(q);return}
  const b=e.target.closest('[data-v]');if(b)answer(b.dataset.v,b);
};
document.addEventListener('keydown',e=>{if(cur!=='quiz'||!G||G.lock)return;const q=G.qs[G.i];if(!q.typ)return;
  if(e.key==='Backspace'){G.typed=G.typed.slice(0,-1);updTyped(q)}else if(e.key==='Enter'){if(G.typed.trim())answer(G.typed.trim())}else if(e.key.length===1&&G.typed.length<40){G.typed+=e.key;updTyped(q)}});
function startTimer(sec){
  clearInterval(timer);const bar=$('#qTimer'),cl=$('#qClock');const t0=Date.now();G.t0=t0;G.left=sec;
  bar.style.transform='scaleX(1)';bar.style.background='var(--ok)';cl.textContent=sec;cl.classList.remove('low');
  timer=setInterval(()=>{const left=sec-(Date.now()-t0)/1000;G.left=left;const f=Math.max(0,left/sec);bar.style.transform=`scaleX(${f})`;bar.style.background=f<.2?'var(--bad)':f<.5?'var(--gold,#e0a000)':'var(--ok)';cl.textContent=Math.max(0,Math.ceil(left));cl.classList.toggle('low',left<10);if(left<=0){clearInterval(timer);answer(null)}},200);
}
function flyXp(x,hp){const e=document.createElement('div');e.className='flyxp';e.textContent='+'+fmt(x)+' XP'+(hp?` (−${Math.round(hp*100)}% ${TT('pista','hint')})`:'');$('#quiz').appendChild(e);setTimeout(()=>e.remove(),1200)}
@@SLOT game_c.js#14@@
// XP por resposta certa = base do nível × (50% + 50% × tempo que sobra / 60 s) × (1 + medalha do tema)
// nível 1: entre 600 e 1 200 XP; cada décimo de segundo vale 1 XP
const XPB=[1200,1800,2400,3600];
const xpFor=(L,left,tid)=>Math.round(XPB[L-1]*(.5+.5*Math.max(0,Math.min(60,left))/60)*(1+tBonus(tid)/100));
// respostas que também contavam como certas (mostradas na correção)
@@SLOT game_c.js#15@@
  if(G.lock)return;G.lock=true;G.ansAt=performance.now();clearInterval(timer);G.lastXp=0;
  const q=G.qs[G.i];
  const okSet=(q.acc||[q.a]).map(x=>normFull(label(q,x)));
  const good=v!=null&&okSet.includes(normFull(label(q,v)));
  if(q.typ){$('#qTyped').classList.add(good?'ok':'bad');$('#qPrev').innerHTML=''}
  else $$('.opt').forEach(b=>{b.disabled=true;if((q.acc||[q.a]).includes(b.dataset.v))b.classList.add('ok');else if(b===btn)b.classList.add('bad')});
  const fb=$('#qFb');
  if(good){
    G.ok++;
    if(G.mode==='play'){if(!S.tc)S.tc={};S.tc[q.tid]=(S.tc[q.tid]||0)+1;S.st.ans=(S.st.ans||0)+1;if((q.L||1)===4)S.st.l4c=(S.st.l4c||0)+1;const left=60-(Date.now()-G.t0)/1000;const hp=Math.min(3,G.qh||0)*.25;const x=Math.round(xpFor(q.L||1,left,q.tid)*(1-hp));G.xb=(G.xb||0)+Math.round(x/(1+tBonus(q.tid)/100));G.lastXp=x;flyXp(x,hp);G.xp+=x;S.st.correct++;ensureQuests();if(S.q.d.tp.includes(q.tid))S.q.d.got++;}
    if(G.mode!=='play')S.st.trc=(S.st.trc||0)+1;
    if(G.mode!=='play'||G.mode==='saved')S.err=S.err.filter(x=>x.k!==q.k);
    save();
    {fb.className='sheetfb on ok';$('#qFbT').textContent='Certo!';$('#qFbI').textContent=alsoOk(q,v,q.info);$('#qNext').style.display='';$('#qNext').focus({preventScroll:true})}
  }else{
@@SLOT game_c.js#16@@
    if(G.mode==='play'){S.st.ans=(S.st.ans||0)+1;G.miss.push({q,given:v==null?'(sem resposta)':label(q,v)});if(!S.err.some(x=>x.k===q.k)){S.err.unshift(q);S.err=S.err.slice(0,120)}}
    else G.qs.push(q); // treino: volta ao fim da fila
    save();$('#qNext').focus({preventScroll:true});
  }
  ansView(q,v,good);
}
// vista da resposta: as opções saem, faixa verde/vermelha, escolha errada a vermelho e a certa em grande
function ansView(q,v,good){
  const lab=x=>label(q,x);const acc=uniq((q.acc||[q.a]).map(lab));
  $('#quiz').classList.add('ans');const tp=document.querySelector('#qFb .tap');if(tp)tp.textContent=TT('(toca para continuar)','(tap to continue)');
  $('#qRib').textContent=good?TT('Certo!','Correct!'):v==null?TT('Tempo esgotado','Time is up'):TT('Errado','Wrong');
  $('#qRp').textContent=good?(G.mode==='play'&&G.lastXp?`+${fmt(G.lastXp)} ${TT('pontos','points')}`:''):(v==null?'':lab(v));
  $('#qRa').textContent=good?lab(v):acc.join(TT(' ou ',' or '));
}
function next(){if(G.i>=G.qs.length-1)finish();else{G.i++;showQ()}}
$('#qNext').onclick=next;
// Info: abre a ficha da enciclopédia do item (a mesma em todo o lado); se não houver ficha, mostra um resumo com a Wikipédia
function infoSheet(name){
  try{if(typeof renderList!=='function'||typeof eTab==='undefined')return false;
    const tabs=(typeof TABS==='function'?TABS():TABS).map(t=>t[0]);const s0=$('#eSearch').value,t0=eTab;const n=normFull(name);
    for(const t of [t0].concat(tabs.filter(x=>x!==t0))){eTab=t;$('#eSearch').value=name;renderList();
      const it=[...$$('#eList .it')].find(x=>{const bb=x.querySelector('b');return bb&&normFull(bb.textContent)===n});
      if(it){window.__infoQ=1;it.click();setTimeout(()=>{eTab=t0;$('#eSearch').value=s0;try{if(typeof drawTabs==='function')drawTabs()}catch(e){}renderList()},50);return true}}
    eTab=t0;$('#eSearch').value=s0;renderList();}catch(e){}
  return false}
$('#qInfo').onclick=e=>{e.stopPropagation();if(!G)return;const q=G.qs[G.i];const a=uniq((q.acc||[q.a]).map(x=>label(q,x)));const w=(LANG==='en'?'en':'pt');
  if(infoSheet(a[0]))return;
  modal(`<h2>${esc(a.join(TT(' ou ',' or ')))}</h2>${q.info?`<p>${esc(q.info)}</p>`:''}<p><a class="lnk" target="_blank" rel="noopener" href="https://${w}.wikipedia.org/w/index.php?search=${encodeURIComponent(a[0])}">Wikipédia ›</a></p><button class="btn" data-m="x">OK</button>`,()=>closeModal())};
$('#sBack').addEventListener('click',e=>{if(window.__infoQ){e.stopPropagation();window.__infoQ=0;go('quiz')}});

@@SLOT game_c.js#17@@
$('#qFbRep').textContent=TT('⚑ Pergunta errada? Reportar','⚑ Wrong question? Report it');$('#qFbRep').onclick=()=>$('#qRep').click();
@@SLOT game_c.js#18@@
$('#qHint').onclick=()=>{
  if(G.lock)return;const q=G.qs[G.i];const free=training();if(!free&&!S.hints)return;
  let used=false;
  // as pistas nunca dão a resposta: nas de escolha ficam no mínimo a certa e uma errada; nas de escrever, no máximo metade das letras
  if(q.typ){const a=label(q,q.a);const mx=Math.max(1,Math.floor(a.length/2));const n=Math.min(mx,Math.max(G.typed.length+1,Math.ceil(a.length/3)));if(n>G.typed.length&&normFull(G.typed)!==normFull(a.slice(0,n))){G.typed=a.slice(0,n);updTyped(q);used=true}}
  else{const wrong=shuf($$('.opt').filter(b=>!(q.acc||[q.a]).includes(b.dataset.v)&&!b.classList.contains('gone')));if(wrong.length>1){wrong.slice(0,Math.min(wrong.length-1,Math.max(1,Math.floor(wrong.length/2)))).forEach(b=>b.classList.add('gone'));used=true}}
  if(used){G.qh=(G.qh||0)+1}
  if(used&&!free){S.hints--;S.st.hints++;G.hu=(G.hu||0)+1;save();checkAch()}
  $('#qHintN').textContent=free?'∞':S.hints;$('#qHint').disabled=(!free&&!S.hints)||!hintLeft(q);
};
$('#qQuit').onclick=()=>{clearInterval(timer);
  if(G.mode==='play'){save();go('hub')}
  else if(G.mode==='train'){const p=G.from;G=p;startBonus(bonusPicks(false))}
  else go('hub')};
const starsOf=(ok,n)=>ok>=n?3:ok>=n*.8?2:ok>=n*.6?1:0;
// bónus: escolhe-se 1 caixa; os prémios são multiplicados conforme o tamanho do jogo e as certas (10 perguntas ≈ ×1, 25 ≈ ×2,5, 100 ≈ ×10)
function bonusPicks(trained){const p=G&&G.mode==='play'?G:G&&G.from;const N=p&&p.qs?p.qs.length:10;const ok=p?p.ok:N;let m=N/10*(.4+.6*ok/N);if(p&&p.stars===3)m*=1.2;if(trained)m*=1.1;return Math.max(.5,Math.round(m*10)/10)}
const multTxt=m=>String(m).replace('.',LANG==='en'?'.':',');
function finish(){
  clearInterval(timer);
  if(G.mode==='train'||G.mode==='saved'){
    S.st.trains++;ensureQuests();S.q.tr.got++;save();checkAch();
    const was=G.mode;const p=G.from;if(was==='train'){G=p;toast(TT('Treino concluído! Bónus +10%','Practice done! Bonus +10%'));startBonus(bonusPicks(true))}else{toast('Treino concluído!');G=null;startBonus(1)}
    return}
  const n=G.qs.length;const stars=starsOf(G.ok,n);G.stars=stars;
  S.st.games++;if(G.ok===n)S.st.perfect++;
  addXP(G.xp);save();checkAch();submitScore();
  $('#rTitle').textContent='Jogo terminado';
  $('#rScore').textContent=G.ok+' / '+n;
  $('#rStars').innerHTML='★'.repeat(stars)+'<span style="opacity:.35">'+'★'.repeat(3-stars)+'</span>';
  $('#rMsg').innerHTML=`+${fmt(G.xp)} XP · 🎁 ${TT('bónus','bonus')} ×${multTxt(bonusPicks(false))}`+(G.adv.length?'<br>'+G.adv.map(esc).join('<br>'):'');
@@SLOT game_c.js#19@@
  $('#rRow1').style.display=G.miss.length?'':'none';$('#rRow2').style.display=G.miss.length?'none':'';
  go('result');
}
$('#rTrain').onclick=()=>startTrain(uniq(G.miss.map(m=>m.q)),'train');
$('#rSkip').onclick=()=>startBonus(bonusPicks(false));
$('#rBonus').onclick=()=>startBonus(bonusPicks(false));

// ================= BÓNUS =================
let B=null;
const GIFT='<svg class="gift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/></svg>';
// prémios do bónus: valores sorteados (não fixos), com prémios altos e raros; escalam com o multiplicador
// (nº de perguntas e acerto; ×3; memória; missões). m=1 ≈ jogo de 10 perguntas.
const sig2=v=>{if(v<100)return Math.round(v/10)*10||10;const e=Math.pow(10,Math.floor(Math.log10(v))-1);return Math.round(v/e)*e};
const lu=(a,b)=>a*Math.pow(b/a,Math.random()); // uniforme em escala log
function rollReward(m){m=m||1;const r=Math.random(),q=Math.random();
  // prémio enorme e raro (até 100 pistas ou 100 baús): mais provável quanto maior o multiplicador
  const jack=Math.min(.6,.012+.014*m);
  if(r<.54){const v=q<.75?lu(700,5000):q<.95?lu(5000,12000):lu(15000,40000);return{t:'xp',n:sig2(v*m)}}
  if(r<.70){if(q<jack)return{t:'h',n:Math.round(lu(20,100))};let n=Math.max(1,Math.round(lu(.8,1.6)*m));if(q<.08+jack)n*=ri(2,3);return{t:'h',n:Math.min(n,100)}}
  if(r<.95){if(q<jack)return{t:'c',n:Math.round(lu(20,100))};let n=Math.max(1,Math.round(lu(.4,1.2)*m));if(q<.06+jack)n*=4;return{t:'c',n:Math.min(n,100)}}
  // peças: normalmente 1; 2 ou 3 é raro (mais provável com mais perguntas)
  const p2=Math.min(.6,.08+.035*m);return{t:'p',n:q<p2*.35?3:q<p2?2:1}}
const rwTxt=r=>r.t==='xp'?`+${fmt(r.n)} XP`:r.t==='h'?`+${r.n} ${r.n>1?'pistas':'pista'}`:r.t==='c'?`+${r.n} ${r.n>1?'baús':'baú'}`:`+${r.n} ${r.n>1?'peças':'peça'}`;
function startBonus(picks,extra,title){
  clearInterval(timer);
  let x3=S.x3>0?3:1;if(x3>1)S.x3--;const mult=Math.round((picks||1)*x3*(extra||1)*10)/10;save();$('#bTitle').textContent=title||TT('Bónus','Bonus');
  const flags=shuf(RANK.filter(m=>hasImg(m,'f'))).slice(0,25);
  
  const pg=G&&G.mode==='play'?G:G&&G.from;
  B={left:1,mult:1,show:mult,game:title||B_RET?null:pg,boxes:flags.map(m=>({m,r:rollReward(mult),open:false}))};
  $('#bX3').style.display='none';
  $('#bSub').innerHTML=B.game&&B.game.qs?`${B.game.qs.length} ${TT('perguntas','questions')} · ${B.game.ok} ${TT('certas','right')} → ${TT('prémios','prizes')} <b>×${multTxt(mult)}</b>`:(mult!==1?`${TT('prémios','prizes')} <b>×${multTxt(mult)}</b>`:'');
  $('#bGrid').innerHTML=B.boxes.map((b,i)=>`<button class="box" data-b="${i}" aria-label="Caixa ${i+1}"><span class="bow"></span>${cleanTag(b.m.id,'f')}</button>`).join('');
  $('#bPick').innerHTML='';$('#bDone').disabled=true;$('#bDone').textContent=TT('Terminar','Finish');updBonus();S.st.bonus++;go('bonus');
}
// caixa aberta: só o prémio (ícone + quantidade), sem bandeira nem nome
const ICO_XP='<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#e9eef7" stroke="#8a97ad" stroke-width="2.4"/><text x="16" y="20.5" text-anchor="middle" font-size="11" font-weight="800" fill="#56637a" font-family="sans-serif">XP</text></svg>';
boxHtml=function(b){const r=b.r,ic=r.t==='xp'?ICO_XP:r.t==='h'?ICO.hint:r.t==='c'?ICO.chest:ICO.piece;
  return `<div class="in bx2">${ic}<b>${r.t==='xp'?fmt(r.n):'+'+r.n}</b></div>`};
function updBonus(){$('#bMsg').textContent=B.left>0?TT('Escolhe um','Pick one'):''}
@@SLOT game_c.js#20@@
$('#bGrid').onclick=e=>{const el=e.target.closest('[data-b]');if(!el||!B||B.left<=0)return;const b=B.boxes[+el.dataset.b];if(b.open)return;
  b.open=true;B.left--;B.got=b;const n=b.r.n;$('#bDone').disabled=false;
  if(b.r.t==='xp')addXP(n);else if(b.r.t==='h')addHints(n);else if(b.r.t==='c')gainChest(n);else addPieces(n);
  el.className='box open pop pk';el.innerHTML=boxHtml(b);save();updBonus();
  $('#bPick').innerHTML=`<div class="bpk">${cleanTag(b.m.id,'f')}<b>${esc(typeof b.m.n==='string'?b.m.n:typeof itemName==='function'?itemName(b.m):nm(b.m))}</b>${cleanTag(b.m.id,'f')}</div><p class="bpr">${rwTxt(b.r)}</p>`;
  setTimeout(()=>{B.boxes.forEach((x,i)=>{if(!x.open){const e2=$('#bGrid').children[i];e2.className='box open dim';e2.innerHTML=boxHtml(x)}})},500);checkAch();submitScore()};
let B_RET=null;
$('#bDone').onclick=()=>{if(B_PREV){const pb=B_PREV;B_PREV=null;B=null;renderSum(pb);go('sum');return}const bb=B;B=null;const r=B_RET;B_RET=null;if(bb&&bb.game&&bb.game.qs){renderSum(bb);go('sum')}else if(r==='quests'){renderQuests();go('quests')}else go('hub')};
// resumo do jogo
function renderSum(bb){
  const p=bb.game,li=lvlInfo(S.xp),xb=p.xb||p.xp||0,pc=xb?Math.round((p.xp/xb-1)*100):0,bx=bb.got&&bb.got.r.t==='xp'?bb.got.r.n:0;
  $('#sumBody').innerHTML=`<h2>${TT('Jogo concluído!','Game over!')}</h2>
   ${bb.got?`<p class="sl">${TT('Bónus:','Bonus:')}</p><p class="sb">${rwTxt(bb.got.r)}</p>`:''}
   <p class="sm">${TT('Perguntas','Questions')}: ${p.qs.length}<br>${TT('Certas','Right')}: ${p.ok}<br>${TT('Pistas usadas','Hints used')}: ${p.hu||0}</p>
   <p class="sp">${fmt(xb)} XP</p>${pc>0?`<p class="sm">+${pc}% 🏅 (${TT('medalhas','medals')})</p>`:''}
   <p class="sl">${TT('Total:','Total:')}</p><p class="st">${fmt(p.xp+bx)} XP</p>
   <div class="xp2" style="margin:14px 0 0"><i style="width:${li.cur/li.need*100}%"></i><span>${fmt(li.cur)} / ${fmt(li.need)} XP</span></div>
   <p class="sm" style="margin-top:12px">${TT('Guardado','Saved')}</p>`;
}
$('#sumOk').onclick=()=>go('hub');

// ================= JOGO DE MEMÓRIA (100 baús) =================
let MG=null;
function startMemo(){
  if(S.chests<100){toast('Precisas de 100 baús para jogar. Tens '+S.chests+'.');return}
@@SLOT game_c.js#21@@
    closeModal();if(k==='x')return;if(S.chests<100)return;S.chests-=100;save();
    const ms=shuf(RANK.filter(m=>hasImg(m,k))).slice(0,50);const cards=shuf(ms.concat(ms));
    MG={k,cards,up:[],ok:0,t0:Date.now(),lock:false};
    $('#mgGrid').innerHTML=cards.map((m,i)=>`<button class="mc" data-i="${i}" aria-label="Carta"><img src="${cleanImg(m.id,k)}" alt=""></button>`).join('');
    updMemo();go('memo');MG.tm=setInterval(updMemo,500);
  });
}
function updMemo(){if(!MG)return;const s=Math.floor((Date.now()-MG.t0)/1000);$('#mgTime').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('#mgPairs').textContent=MG.ok+' / 50 pares'}
$('#mgGrid').onclick=e=>{const c=e.target.closest('.mc');if(!c||!MG||MG.lock)return;const i=+c.dataset.i;if(c.classList.contains('ok')||c.classList.contains('up'))return;
  c.classList.add('up');MG.up.push(i);if(MG.up.length<2)return;
  const[a,b]=MG.up;MG.up=[];const ea=$('#mgGrid').children[a],eb=$('#mgGrid').children[b];
  if(MG.cards[a]===MG.cards[b]){ea.className='mc ok';eb.className='mc ok';MG.ok++;updMemo();if(MG.ok===50)endMemo()}
  else{MG.lock=true;setTimeout(()=>{ea.classList.remove('up');eb.classList.remove('up');MG.lock=false},750)}};
function endMemo(){
  clearInterval(MG.tm);const s=(Date.now()-MG.t0)/1000;MG=null;S.st.memo=(S.st.memo||0)+1;save();
  const picks=s<240?6:s<360?5:s<540?4:s<780?3:2;
  modal(`<h2>Muito bem!</h2><p>Acabaste em <b>${Math.floor(s/60)} min ${Math.round(s%60)} s</b>.</p><p>${TT('Prémios do bónus','Bonus prizes')} <b>×${picks*5}</b>.</p><button class="btn" data-m="ok">Abrir caixas</button>`,()=>{closeModal();startBonus(picks,5,'Prémio da memória')});$('#modal').dataset.lock=1;
}
$('#mgQuit').onclick=()=>{modal(`<h2>Sair?</h2><p>Se saíres perdes os 100 baús gastos.</p><button class="btn" data-m="x">Continuar a jogar</button><button class="btn alt" data-m="out">Sair</button>`,m=>{closeModal();if(m==='out'){clearInterval(MG&&MG.tm);MG=null;go('hub')}})};
window.__inGame2=()=>cur==='memo';

// ================= RANKINGS (Supabase) =================
const SB='https://kdyyulklbzzkkervguju.supabase.co',SBK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtkeXl1bGtsYnp6a2tlcnZndWp1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM4MDQ3NDAsImV4cCI6MjEwOTM4MDc0MH0.w3uIli0x1DfnrgVABVivlSRPOJBmjvi61y571JQPoAQ';
const SBH={apikey:SBK,Authorization:'Bearer '+SBK};
async function sbRpc(fn,body){const tk=/_submit2$/.test(fn)&&AUTH.get()?await token():null;const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{...SBH,...(tk?{Authorization:'Bearer '+tk.at}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw new Error(r.status);return r.json()}
function submitScore(){
  if(!S.nick){if(!S.uid)return Promise.resolve('nonick');S.nick=qAutoNick(S.uid);S.autoNick=1;save()}const w=isoWeek();if(S.wk.w!==w)S.wk={w,xp:0};
  const pp=ppFix();const st={y:pp.y,yx:Math.min(pp.yx,S.xp),m:pp.m,mx:Math.min(pp.mx,S.xp),d:pp.d,dx:Math.min(pp.dx,S.xp),g:S.st.games||0,a:S.st.ans||0,c:S.st.correct||0,ach:ACHT.concat(ACHG).reduce((s,a)=>s+achLv(a).k,0),sets:Object.keys(S.sets||{}).length,pz:S.st.puzzles||0};
@@SLOT game_c.js#22@@
}
let rkMode='xp';
const avTag=(av,cls)=>{if(!av)return `<span class="${cls} ph"></span>`;const[k,id]=av.split(':');const u=cleanImg(id,k);return u?`<img class="${cls}" src="${u}" alt="">`:`<span class="${cls} ph"></span>`};
const MESES=()=>LANG==='en'?['January','February','March','April','May','June','July','August','September','October','November','December']:['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
function rkKinds(){const p=ppFix(),w=isoWeek();return[
  {k:'all',key:'',t:TT('Total','Total'),v:S.xp,w:1},
  {k:'y',key:p.y,t:p.y,v:p.yx},
  {k:'m',key:p.m,t:MESES()[+p.m.slice(5)-1],v:p.mx},
  {k:'w',key:w,t:TT('Semana ','Week ')+(+w.slice(6)),v:S.wk.w===w?S.wk.xp:0},
  {k:'d',key:p.d,t:TT('Hoje','Today'),v:p.dx}]}
const rpc=(fn,body)=>fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{...SBH,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(r=>{if(!r.ok)throw 0;return r.json()});
async function loadRank(){
  $('#rkTopW').style.display='none';$('#rkCards').style.display='';
  const K=rkKinds();if(!S.rkPrev)S.rkPrev={};
  $('#rkCards').innerHTML=K.map(x=>`<div class="rkc${x.w?' w':''}" data-k="${x.k}"><h3>${esc(x.t)}</h3><p>${fmt(x.v)} XP</p><div><span class="ps" id="rkp_${x.k}">–</span><span class="mv" id="rkm_${x.k}"></span></div><button class="tb" data-top="${x.k}">Top</button></div>`).join('');
  if(!S.nick){$('#rkMeNote').innerHTML=`<button class="b2" id="rkNick">${TT('Criar perfil e entrar no ranking','Create a profile and join the ranking')}</button>`;$('#rkNick').onclick=()=>editProfile(()=>loadRank());}else $('#rkMeNote').innerHTML='';
  if(S.nick)await submitScore();
  for(const x of K){
    if(!S.nick)continue;
    rpc('q_pos',{p_tbl:SCT,p_kind:x.k,p_key:x.key,p_val:x.v}).then(pos=>{
      const el=$('#rkp_'+x.k);if(!el)return;el.textContent=x.v>0?fmt(pos)+'.º':'–';
      const pk=x.k+':'+x.key,pr=S.rkPrev[pk];const mv=$('#rkm_'+x.k);
      if(x.v>0&&pr&&pr!==pos)mv.innerHTML=pr>pos?`<i class="up">▲${pr-pos}</i>`:`<i class="dn">▼${pos-pr}</i>`;
      if(x.v>0)S.rkPrev[pk]=pos;if(x.k==='all'){S.rkPos=pos}save();
    }).catch(()=>{});
  }
}
let RT={k:'all',key:'',page:0,pl:null,n:0};const RTP=10;
async function loadTop(k,page,pl){
  const x=rkKinds().find(y=>y.k===k);RT={k,key:x.key,page:page||0,pl:pl||null,t:x.t,n:RT.n};
  $('#rkCards').style.display='none';$('#rkTopW').style.display='';$('#rkTopH').textContent='Top · '+x.t+(RT.pl?' · '+(placeName(RT.pl)||''):'');
  const L=$('#rkList');L.innerHTML='<p class="muted pad">'+TT('A carregar…','Loading…')+'</p>';
  try{const rows=await rpc('q_board',{p_tbl:SCT,p_kind:k,p_key:x.key,p_off:RT.page*RTP,p_lim:RTP,p_place:RT.pl});
    RT.n=rows.length?rows[0].total:0;const pages=Math.max(1,Math.ceil(RT.n/RTP));
    L.innerHTML=rows.length?rows.map((r,i)=>`<button class="rr2${S.nick&&r.nick.toLowerCase()===S.nick.toLowerCase()?' me':''}" data-nick="${esc(r.nick)}"><b class="p">${RT.page*RTP+i+1}</b>${avTag(r.avatar,'av')}<span class="n">${esc(r.nick)}${r.lvl?`<small class="lv">${TT('Nível','Level')} ${r.lvl}</small>`:''}</span><span class="x">${fmt(r.val)}</span></button>`).join(''):`<p class="muted pad">${TT('Ainda ninguém. Sê o primeiro!','Nobody yet. Be the first!')}</p>`;
    $('#rkPg').innerHTML=`<button data-rp="0"${RT.page?'':' disabled'}>«</button><button data-rp="${RT.page-1}"${RT.page?'':' disabled'}>‹</button><span>${RT.page+1} | ${pages}</span><button data-rp="${RT.page+1}"${RT.page<pages-1?'':' disabled'}>›</button><button data-rp="${pages-1}"${RT.page<pages-1?'':' disabled'}>»</button>`;
  }catch(e){L.innerHTML='<p class="muted pad">'+TT('Sem ligação à internet. Os rankings precisam de rede; o jogo funciona sem ela.','No internet connection.')+'</p>';$('#rkPg').innerHTML=''}
}
const placeName=id=>{try{const p=byId[id];return p?(typeof p.n==='string'?p.n:nm(p)):''}catch(e){return''}};
function renderRkMe(){}
$('#rkCards').onclick=e=>{const t=e.target.closest('[data-top]');if(t)loadTop(t.dataset.top,0)};
$('#rkPg').onclick=e=>{const b=e.target.closest('[data-rp]');if(b&&!b.disabled)loadTop(RT.k,+b.dataset.rp,RT.pl)};
$('#rkMine').onclick=async()=>{if(!S.nick)return;const x=rkKinds().find(y=>y.k===RT.k);try{const pos=await rpc('q_pos',{p_tbl:SCT,p_kind:RT.k,p_key:x.key,p_val:x.v,p_place:RT.pl});loadTop(RT.k,Math.floor((pos-1)/RTP),RT.pl)}catch(e){}};
$('#rkPlace').onclick=()=>{if(!S.place){toast(TT('Escolhe um favorito no teu perfil para filtrar.','Pick a favourite in your profile to filter.'));return}loadTop(RT.k,0,RT.pl?null:S.place)};
$('#rkTopBack').onclick=()=>loadRank();
$('#rkList').onclick=async e=>{const b=e.target.closest('[data-nick]');if(!b)return;
@@SLOT game_c.js#25@@
    modal(`<div style="text-align:left">${profHtml({nick:x.nick,xp:x.xp,lvl:x.lvl,avatar:x.avatar,place:x.place,since:x.since,st:x.stats||{}})}</div><button class="btn" data-m="ok">Fechar</button>`,()=>closeModal())}
  catch(err){toast('Sem ligação.')}};
$('#rkBack').onclick=()=>go(prevScr==='rank'?'hub':prevScr);
// ---------- perfil ----------
function profHtml(p){
  const pl=p.place&&byId[p.place];const st=p.st||{};const acc=st.a?Math.round(st.c/st.a*100)+'%':'—';
  const sinceTxt=p.since?new Date(p.since+'T12:00').toLocaleDateString((LANG==='en'?'en-GB':'pt-PT'),{day:'numeric',month:'long',year:'numeric'}):'—';
@@SLOT game_c.js#26@@
   <div class="pst"><div class="tile"><b>${p.lvl}</b><span>nível</span></div><div class="tile"><b>${fmt(p.xp)}</b><span>XP</span></div><div class="tile"><b>${fmt(st.g||0)}</b><span>jogos</span></div>
   <div class="tile"><b>${acc}</b><span>respostas certas</span></div><div class="tile"><b>${fmt(st.ach||0)}</b><span>níveis de conquistas</span></div><div class="tile"><b>${fmt(st.sets||0)}</b><span>conjuntos abertos</span></div></div>`;
}
let pfPage=0;
// tamanho do texto: guardado no aparelho e partilhado por todos os quizzes
const TXS=[['p',TT('Pequeno','Small'),.88],['n',TT('Normal','Normal'),1],['g',TT('Grande','Large'),1.14],['mg',TT('Muito grande','Extra large'),1.3]];
const txGet=()=>{try{return localStorage.getItem('q_txt')||'n'}catch(e){return'n'}};
function txApply(k){const t=TXS.find(x=>x[0]===k)||TXS[1];document.documentElement.style.setProperty('--tz',t[2])}
txApply(txGet());
function renderProf(){
  const me={nick:S.nick,xp:S.xp,lvl:lvlInfo(S.xp).L,avatar:S.avatar,place:S.place,since:S.since,st:{g:S.st.games,a:S.st.ans,c:S.st.correct,ach:ACHT.concat(ACHG).reduce((s,a)=>s+achLv(a).k,0),sets:Object.keys(S.sets).length}};
  const au=AUTH.get(),st=S.st,a=st.ans||0,c=st.correct||0;
  const P=[
   [TT('Perfil','Profile'),profHtml(me)+`<button class="b2 pri" id="pfEdit" style="flex:none">${TT('Editar perfil','Edit profile')}</button>`],
   [TT('Estatísticas','Statistics'),`<div class="panel2"><table class="stt">${[
     [TT('Perguntas respondidas','Questions answered'),fmt(a)],[TT('Certas','Right'),fmt(c)],[TT('Sucesso','Success'),a?Math.round(c/a*1000)/10+'%':'–'],
     [TT('Jogos','Games'),fmt(st.games||0)],[TT('Jogos perfeitos','Perfect games'),fmt(st.perfect||0)],[TT('Pistas usadas','Hints used'),fmt(st.hints||0)],
     [TT('Treinos','Practice rounds'),fmt(st.trains||0)],[TT('Bónus abertos','Bonuses opened'),fmt(st.bonus||0)],[TT('Baús ganhos','Chests earned'),fmt(st.chE||0)],
     [TT('Missões cumpridas','Quests done'),fmt(st.quests||0)],[TT('Puzzles completos','Puzzles done'),fmt(st.puzzles||0)],[TT('Estrelas','Stars'),fmt(totalStars())]
    ].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table></div>`],
   [TT('Texto','Text'),`<div class="panel2" style="padding:12px"><p style="font-weight:800;margin-bottom:8px">${TT('Tamanho do texto das perguntas','Question text size')}</p><div class="txs">${TXS.map(t=>`<button class="b2 sm${t[0]===txGet()?' pri':''}" data-tx="${t[0]}">${t[1]}</button>`).join('')}</div>
     <p class="muted" style="font-size:13px;margin:10px 0 6px">${TT('Pré-visualização','Preview')}</p><div class="txpv"><p class="qtext">${TT('Qual é a capital?','What is the capital?')}</p><div class="opts"><button class="opt tile">Lisboa</button><button class="opt tile">Madrid</button><button class="opt tile">Roma</button><button class="opt tile">Paris</button></div><div class="rp" style="border-top:3px solid var(--pri);border-radius:16px;margin:10px 0 0"><b class="rpa">Lisboa</b></div></div>
     <p class="muted" style="font-size:12.5px;margin-top:8px">${TT('Vale para todos os quizzes neste aparelho.','Applies to all quizzes on this device.')}</p></div>`],
   [TT('Conta','Account'),`<div class="acct tile"><b style="font-family:var(--fh);font-size:17px">Conta</b>${au?`<span>Entraste como <b>${esc(au.email)}</b>. O progresso fica guardado na conta e podes continuar noutro telemóvel.</span><span class="muted" id="pfSync"></span><div class="row"><button class="btn alt" id="pfSyncB">Guardar agora</button><button class="btn alt" id="pfOut">Sair</button></div>`:`<span class="muted">Opcional: cria uma conta com email e palavra-passe para continuares o jogo noutro telemóvel.</span><div class="row"><button class="btn" id="pfReg">Criar conta</button><button class="btn alt" id="pfIn">Entrar</button></div>`}</div>`],
   [TT('Outros quizzes','Other quizzes'),qOthersHtml('__P__')]
  ];
  pfPage=Math.min(Math.max(0,pfPage),P.length-1);
  $('#pfBody').innerHTML=`<h2 class="pfpt">${P[pfPage][0]}</h2>`+P[pfPage][1]+`<div class="rkpg" style="margin-top:auto"><button data-pp="0"${pfPage?'':' disabled'}>«</button><button data-pp="${pfPage-1}"${pfPage?'':' disabled'}>‹</button><span>${pfPage+1} | ${P.length}</span><button data-pp="${pfPage+1}"${pfPage<P.length-1?'':' disabled'}>›</button><button data-pp="${P.length-1}"${pfPage<P.length-1?'':' disabled'}>»</button></div><button class="b2" data-go="hub" style="flex:none">${TT('Voltar','Back')}</button>`;
  if(pfPage===4&&au)token().then(t=>qOthersCloud('__P__',SB,SBK,t));
  const e1=$('#pfEdit');if(e1)e1.onclick=()=>editProfile(renderProf);
  if(pfPage===3){if(au){$('#pfOut').onclick=()=>{AUTH.set(null);toast('Saíste da conta. O progresso continua neste telemóvel.');renderProf()};$('#pfSyncB').onclick=()=>cloudSave(true).then(()=>renderProf())}
  else{$('#pfReg').onclick=()=>authForm('up');$('#pfIn').onclick=()=>authForm('in')}}
}
$('#pfBody').addEventListener('click',e=>{const p=e.target.closest('[data-pp]');if(p&&!p.disabled){pfPage=+p.dataset.pp;renderProf();return}
  const t=e.target.closest('[data-tx]');if(t){try{localStorage.setItem('q_txt',t.dataset.tx)}catch(x){}txApply(t.dataset.tx);renderProf()}});
function editProfile(done){
@@SLOT game_c.js#27@@
    <p id="peErr" style="color:var(--bad);min-height:1.2em"></p><button class="btn" data-m="ok">Guardar</button><button class="btn alt" data-m="x">Cancelar</button>`,async m=>{
    if(m==='x'){closeModal();return}
    const nk=$('#peNick').value.trim().replace(/\s+/g,' ');if(nk.length<2||nk.length>16){$('#peErr').textContent='O nome tem de ter entre 2 e 16 letras.';return}
    const pm=byName[$('#pePlace').value.trim()];const kk=$('#peK .on').dataset.k;
    const old={nick:S.nick,place:S.place,avatar:S.avatar};S.nick=nk;S.place=pm?pm.id:null;S.avatar=pm&&hasImg(pm,kk)?kk+':'+pm.id:(pm&&hasImg(pm,'f')?'f:'+pm.id:null);
    $('#peErr').textContent='A guardar…';const r=await submitScore();
    if(r==='nick_taken'){Object.assign(S,old);$('#peErr').textContent='Esse nome já existe. Escolhe outro.';return}
    if(r!=='ok'){Object.assign(S,old);$('#peErr').textContent=r==='offline'?'Sem ligação. Tenta mais tarde.':'Não foi possível guardar ('+r+').';return}
    S.autoNick=0;qSetNick(S.nick);save();cloudSave();closeModal();toast('Perfil guardado');if(done)done();
  });
  const prev=()=>{const pm=byName[$('#pePlace').value.trim()];const kk=$('#peK .on').dataset.k;$('#pePrev').innerHTML=pm?`<img src="${cleanImg(pm.id,kk)||cleanImg(pm.id,'f')||''}" style="max-height:66px" alt="">`:''};
  $('#pePlace').oninput=prev;$('#peK').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;$$('#peK button').forEach(x=>x.classList.toggle('on',x===b));prev()};prev();
}
// ---------- conta (opcional) com email e palavra-passe ----------
const AUTH={get(){return qAuthGet('__P__')},set(v){qAuthSet('__P__',v)}};
async function authReq(path,body){const r=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||('erro '+r.status));return j}
const keepAuth=j=>{AUTH.set({at:j.access_token,rt:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,email:j.user&&j.user.email,uid:j.user&&j.user.id})};
async function token(){let a=AUTH.get();if(!a)return null;if(Date.now()>a.exp){try{keepAuth(await authReq('token?grant_type=refresh_token',{refresh_token:a.rt}));a=AUTH.get()}catch(e){return null}}return a}
let cloudT=null;
async function cloudSave(now){
  if(!now){clearTimeout(cloudT);cloudT=setTimeout(()=>cloudSave(true),4000);return}
  const a=await token();if(!a)return;if(!SYNCED)return;
@@SLOT game_c.js#28@@
    const el=$('#pfSync');if(el)el.textContent=r.ok?'Guardado na conta.':'Não foi possível guardar.'}catch(e){}
}
// a conta é comum a todos os quizzes: antes de guardar na nuvem, vê sempre o que lá está; fica o progresso maior
let SYNCED=false;
async function afterLogin(silent){
  const a=await token();if(!a){SYNCED=true;return}
@@SLOT game_c.js#29@@
  if(!ok)return;
  SYNCED=true;
  const cx=cloud&&cloud.save?(cloud.save.xp||0):-1;
  if(cx>(S.xp||0)){try{localStorage.setItem('__P___save_local_bak',JSON.stringify(S))}catch(e){}S=cloud.save;save();if(!silent)toast(TT('Progresso da conta carregado.','Account progress loaded.'));setTimeout(()=>location.reload(),silent?50:800);return}
@@SLOT game_c.js#30@@
  await cloudSave(true);
  if(ch){if(!silent)toast(TT('Nome e pontos da conta recuperados.','Account name and points restored.'));setTimeout(()=>location.reload(),silent?50:800);return}
  if(!silent){toast(cx<0?TT('Conta ligada. O progresso fica guardado nela.','Account linked. Your progress is saved to it.'):TT('Progresso guardado na conta.','Progress saved to your account.'));try{renderProf()}catch(e){}}
}
function authForm(mode){
  modal(`<h2>${mode==='up'?'Criar conta':'Entrar'}</h2><input id="auE" type="email" placeholder="Email" autocomplete="email"><input id="auP" type="password" placeholder="Palavra-passe (mín. 6)" autocomplete="${mode==='up'?'new-password':'current-password'}"><p id="auErr" style="min-height:1.2em"></p><button class="btn" data-m="ok">${mode==='up'?'Criar conta':'Entrar'}</button><button class="btn alt" data-m="x">Cancelar</button>`,async m=>{
    if(m==='x'){closeModal();return}const em=$('#auE').value.trim(),pw=$('#auP').value;
    if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6){$('#auErr').textContent='Email válido e palavra-passe com pelo menos 6 caracteres.';return}
    $('#auErr').textContent='A ligar…';
    try{
      if(mode==='up'){const j=await authReq('signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email:em,password:pw});
        if(!j.access_token){$('#auErr').textContent='Enviámos um email de confirmação. Confirma e depois carrega em Entrar.';return}keepAuth(j)}
      else keepAuth(await authReq('token?grant_type=password',{email:em,password:pw}));
      closeModal();await afterLogin();renderProf();
    }catch(e){$('#auErr').textContent=/invalid/i.test(e.message)?'Email ou palavra-passe errados.':/confirm/i.test(e.message)?'Ainda não confirmaste o email.':/registered|exists/i.test(e.message)?'Esse email já tem conta. Carrega em Entrar.':'Erro: '+e.message}
  });
}
function askNick(done){
  modal(`<h2>Nome no ranking</h2><p class="muted">Entre 2 e 16 letras. Todos o podem ver.</p><input id="nkIn" maxlength="16" autocomplete="off" value="${esc(S.nick||'')}"><p id="nkErr" style="color:var(--bad);min-height:1.2em"></p><button class="btn" data-m="ok">Guardar</button><button class="btn alt" data-m="x">Cancelar</button>`,async k=>{
    if(k==='x'){closeModal();return}
    const v=$('#nkIn').value.trim().replace(/\s+/g,' ');if(v.length<2||v.length>16){$('#nkErr').textContent='O nome tem de ter entre 2 e 16 letras.';return}
    const old=S.nick;S.nick=v;$('#nkErr').textContent='A guardar…';
    const r=await submitScore();
    if(r==='nick_taken'){S.nick=old;$('#nkErr').textContent='Esse nome já existe. Escolhe outro.';return}
    if(r==='offline'){S.nick=old;$('#nkErr').textContent='Sem ligação. Tenta mais tarde.';return}
    if(r!=='ok'){S.nick=old;$('#nkErr').textContent='Não foi possível guardar ('+r+').';return}
    save();closeModal();toast('Nome guardado');if(done)done();
  });setTimeout(()=>$('#nkIn').focus(),50);
}

// ================= DEFINIÇÕES / AJUDA =================
function applyTheme(t){if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
  const dk=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);$$('meta[name=theme-color]').forEach(m=>m.setAttribute('content',dk?'#0a1226':'#1546a0'))}
const theme=()=>{try{return localStorage.getItem('__P___theme')||'auto'}catch(e){return'auto'}};
applyTheme(theme());
function renderSettings(){if(window.hcMark)hcMark();$$('#stTheme button').forEach(b=>b.classList.toggle('on',b.dataset.th===theme()));
  // tamanho da letra: o mesmo que no perfil (guardado no aparelho, vale para todos os quizzes)
  const tk=txGet();$('#stTx').innerHTML=TXS.map((t,i)=>`<button data-tx="${t[0]}" class="${t[0]===tk?'on':''}" aria-label="${t[1]}" title="${t[1]}" style="font-size:${[13,16,19,23][i]}px;font-weight:800">A</button>`).join('');$('#stNick').textContent=S.nick||'Ainda sem nome'}
$('#stTx').onclick=e=>{const b=e.target.closest('[data-tx]');if(!b)return;try{localStorage.setItem('q_txt',b.dataset.tx)}catch(x){}txApply(b.dataset.tx);renderSettings()};
$('#stTheme').onclick=e=>{const b=e.target.closest('[data-th]');if(!b)return;try{localStorage.setItem('__P___theme',b.dataset.th)}catch(x){}applyTheme(b.dataset.th);renderSettings()};
$('#stNickB').onclick=()=>askNick(renderSettings);
$('#stBack').onclick=()=>go(prevScr==='settings'?'menu':prevScr);
$('#hpBack').onclick=()=>go(prevScr==='help'?'menu':prevScr);
$('#bReset').onclick=e=>{const b=e.currentTarget;if(b.dataset.c){const keep={uid:S.uid,sec:S.sec,nick:S.nick};S=fresh();Object.assign(S,keep);delete S.welcome;ensureSets();save();b.textContent='Progresso apagado';delete b.dataset.c}else{b.dataset.c=1;b.textContent='Toca outra vez para apagar'}};
$('#hpFb').onclick=()=>{
@@SLOT game_c.js#31@@
    if(k==='x'){closeModal();return}const v=$('#fbIn').value.trim();if(!v)return;$('#fbErr').textContent='A enviar…';
@@SLOT game_c.js#32@@
    catch(e){$('#fbErr').textContent='Sem ligação. Tenta mais tarde.'}});
};

@@SLOT game_c.js#33@@

// ===== ecrãs sem deslizar: o conteúdo que não cabe passa para páginas (« ‹ n | N › ») =====
const AP_SEL=['#eList','#sBody','#qList','#aGrid','#rMist','#help .set','#settings .set','#shop .shop','#pzBody'];
const apSt=new Map();
function apRun(el){
  if(!el||!el.offsetParent)return;const st=apSt.get(el)||{p:0};apSt.set(el,st);st.busy=1;
  const old=el.querySelector(':scope>.appg');if(old)old.remove();
  let kids=[...el.querySelectorAll('*')];kids.forEach(k=>{if(k.style.display==='none'&&k.dataset.aph)k.style.display='';delete k.dataset.aph});
  el.style.overflow='hidden';el.style.position='relative';
  const H=el.clientHeight-56;
  // divide tabelas compridas em várias
  for(const k of kids){if(k.offsetHeight>H&&k.querySelector('table')){const t=k.querySelector('table');const rows=[...t.rows];if(rows.length<2)continue;const rh=k.offsetHeight/rows.length;const per=Math.max(1,Math.floor(H/rh)-1);if(rows.length<=per)continue;
    const parts=[];for(let i=0;i<rows.length;i+=per){const c=k.cloneNode(true);const ct=c.querySelector('table');[...ct.rows].forEach((r,j)=>{if(j<i||j>=i+per)r.remove()});parts.push(c)}k.replaceWith(...parts)}}
  // itens: filhos diretos; um filho mais alto do que o ecrã (lista, bloco de texto) é dividido nos seus próprios filhos
  const flat=(arr,d)=>arr.flatMap(k=>d<3&&(k.offsetHeight>H||k.scrollHeight>k.clientHeight+2)&&k.children.length>1&&!k.matches('table,tr,svg')?flat([...k.children],d+1):[k]);
  kids=flat([...el.children].filter(k=>!k.classList.contains('appg')),0);
  const top0=el.getBoundingClientRect().top+parseFloat(getComputedStyle(el).paddingTop||0);
  const pages=[];let cur=[],start=null;
  for(const k of kids){const r=k.getBoundingClientRect();const t=r.top-top0,bt=r.bottom-top0;if(start==null)start=t;
    if(cur.length&&bt-start>H&&t>start+1){pages.push(cur);cur=[];start=t}cur.push(k)}
  if(cur.length)pages.push(cur);
  if(pages.length<=1){el.style.overflow='';st.busy=0;return}
  st.n=pages.length;st.p=Math.min(st.p,pages.length-1);
  kids.forEach(k=>{k.style.display='none';k.dataset.aph=1});pages[st.p].forEach(k=>{k.style.display='';delete k.dataset.aph});
  const pg=document.createElement('div');pg.className='appg';
  pg.innerHTML=`<button data-ap="0"${st.p?'':' disabled'}>«</button><button data-ap="${st.p-1}"${st.p?'':' disabled'}>‹</button><span>${st.p+1} | ${pages.length}</span><button data-ap="${st.p+1}"${st.p<pages.length-1?'':' disabled'}>›</button><button data-ap="${pages.length-1}"${st.p<pages.length-1?'':' disabled'}>»</button>`;
  pg.onclick=e=>{const x=e.target.closest('[data-ap]');if(!x||x.disabled)return;e.stopPropagation();st.p=+x.dataset.ap;apRun(el)};
  el.appendChild(pg);setTimeout(()=>{st.busy=0},0);
}
function apAll(){AP_SEL.forEach(s=>{const el=$(s);if(el&&el.offsetParent&&el.dataset.apd){delete el.dataset.apd;apRun(el)}})}
function apWatch(){AP_SEL.forEach(s=>{const el=$(s);if(!el)return;el.dataset.apd=1;new MutationObserver(()=>{const st=apSt.get(el);if(st&&st.busy)return;if(st)st.p=0;el.dataset.apd=1;clearTimeout(el._apT);el._apT=setTimeout(()=>{if(el.offsetParent){delete el.dataset.apd;apRun(el)}},30)}).observe(el,{childList:true})})}
apWatch();addEventListener('resize',()=>AP_SEL.forEach(s=>{const el=$(s);if(el){el.dataset.apd=1}})||setTimeout(apAll,100));
