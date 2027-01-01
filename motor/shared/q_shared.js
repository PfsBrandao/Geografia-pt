// ================= PARTILHADO ENTRE TODOS OS QUIZZES =================
// conta, nome e língua comuns; cada quiz tem o seu progresso e o seu ranking
const QZ=[
 {k:'gp',n:{pt:'Geografia de Portugal',en:'Portugal Geography'},u:'/Geografia-pt/',c:'#1546a0',t:'gp'},
 {k:'gw',n:{pt:'Geografia do Mundo',en:'World Geography'},u:'/Geografia-pt/mundo/',c:'#1f6b40',t:'gw'},
 {k:'ga',n:{pt:'Artes',en:'Arts'},u:'/Geografia-pt/artes/',c:'#8c2f39',t:'ga'},
 {k:'gm',n:{pt:'Música',en:'Music'},u:'/Geografia-pt/musica/',c:'#2b2f36',t:'gm'},
 {k:'gf',n:{pt:'Cinema',en:'Movies'},u:'/Geografia-pt/cinema/',c:'#c8960c',t:'gf'},
 {k:'gc',n:{pt:'Ciências',en:'Science'},u:'/Geografia-pt/ciencias/',c:'#b4531f',t:'gc'},
 {k:'gh',n:{pt:'História',en:'History'},u:'/Geografia-pt/historia/',c:'#7a4a22',t:'gh'},
 {k:'gs',n:{pt:'Desporto',en:'Sport'},u:'/Geografia-pt/desporto/',c:'#4b2c91',t:'gs'},
 {k:'gk',n:{pt:'Cultura',en:'Culture'},u:'/Geografia-pt/cultura/',c:'#a3246b',t:'gk'}];
function qGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function qSet(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function qLang(app){const v=qGet('q_lang')||qGet(app+'_lang');if(v==='pt'||v==='en')return v;return((navigator.language||'pt').slice(0,2)==='pt')?'pt':'en'}
function qSetLang(app,l){qSet('q_lang',l);qSet(app+'_lang',l)}
// sessão da conta comum (a do quiz antigo passa para a comum na primeira vez)
function qAuthGet(app){let a=null;try{a=JSON.parse(qGet('q_auth')||'null')}catch(e){}if(!a){try{a=JSON.parse(qGet(app+'_auth')||'null')}catch(e){}if(a)qSet('q_auth',JSON.stringify(a))}return a}
function qAuthSet(app,v){if(v)qSet('q_auth',JSON.stringify(v));else{qSet('q_auth',null);QZ.forEach(q=>qSet(q.k+'_auth',null))}}
// nome comum
const qNick=()=>qGet('q_nick')||'';
const qSetNick=n=>{if(n)qSet('q_nick',n)};
const qLvl=xp=>{let L=1,x=xp||0;const LN=l=>Math.round(37000*Math.pow(1.035,l-1));while(x>=LN(L)&&L<10000){x-=LN(L);L++}return L};
const qFmt=n=>(n||0).toLocaleString(qLang('gp')==='en'?'en-GB':'pt-PT');
function qLocalXp(k){try{const s=JSON.parse(qGet(k+'_save')||'null');return s&&s.xp||0}catch(e){return 0}}
// lista "Os teus quizzes" para o perfil
function qOthersHtml(cur){const en=qLang(cur)==='en';
  return `<div class="tile qz-oth" style="padding:12px 14px;flex:none"><b style="font-family:var(--fh);font-size:17px">${en?'Your quizzes':'Os teus quizzes'}</b>`+
  QZ.map(q=>{const xp=qLocalXp(q.k);return `<a href="${q.u}" class="qz-row" data-qz="${q.k}" style="display:flex;align-items:center;gap:10px;padding:8px 0;color:inherit;text-decoration:none;border-top:1px solid var(--line)"><span style="width:12px;height:12px;border-radius:3px;background:${q.c};flex:none"></span><span style="flex:1;font-weight:800">${q.n[en?'en':'pt']}${q.k===cur?(en?' (this one)':' (este)'):''}</span><span class="muted qz-xp" style="font-size:13px;font-weight:800">${xp?(en?'Level ':'Nível ')+qLvl(xp)+' · '+qFmt(xp)+' XP':(en?'Not played':'Por jogar')}</span></a>`}).join('')+`</div>`}
// com conta, junta o XP guardado na nuvem de cada quiz
async function qOthersCloud(cur,SB,SBK,tok){if(!tok)return;const en=qLang(cur)==='en';
  await Promise.all(QZ.map(async q=>{try{const r=await fetch(SB+'/rest/v1/'+q.t+'_saves?select=xp&user_id=eq.'+tok.uid,{headers:{apikey:SBK,Authorization:'Bearer '+tok.at}});const j=await r.json();const xp=Math.max(qLocalXp(q.k),j&&j[0]&&j[0].xp||0);
    const el=document.querySelector(`.qz-row[data-qz="${q.k}"] .qz-xp`);if(el&&xp)el.textContent=(en?'Level ':'Nível ')+qLvl(xp)+' · '+qFmt(xp)+' XP'}catch(e){}}))}
// aviso para criar conta: só a quem já tem progresso e não tem conta; no máximo de 3 em 3 dias (em todos os quizzes)
function qNag(app,hasProg,show){
  if(qAuthGet(app)||!hasProg)return;const t=+(qGet('q_nag')||0);if(Date.now()-t<3*864e5)return;
  let n=0;const tick=()=>{const m=document.getElementById('modal');const scr=document.querySelector('.scr.on');
    if((m&&m.classList.contains('on'))||(scr&&scr.id==='quiz')){if(++n<40)setTimeout(tick,3000);return}
    if(qAuthGet(app))return;qSet('q_nag',String(Date.now()));show()};
  setTimeout(tick,3000)}
function qNagHtml(en){return en?`<h2>Keep your progress safe</h2><p>Right now your progress is only on this phone. If you change or lose your phone, it is gone.</p><p>Create a free account (email and password): it works for all the quizzes and you can carry on on any phone.</p><button class="btn" data-m="up">Create account</button><button class="btn alt" data-m="in">I already have an account</button><button class="btn alt" data-m="x">Not now</button>`
  :`<h2>Guarda o teu progresso</h2><p>Neste momento o progresso está só neste telemóvel. Se mudares de telemóvel ou o perderes, perde-se.</p><p>Cria uma conta grátis (email e palavra-passe): serve para todos os quizzes e continuas em qualquer telemóvel.</p><button class="btn" data-m="up">Criar conta</button><button class="btn alt" data-m="in">Já tenho conta</button><button class="btn alt" data-m="x">Agora não</button>`}
// reportar uma pergunta (tabela q_reports, só inserir)
function qRepHtml(en,audio){const b=(m,t)=>`<button class="btn alt" data-m="${m}">${t}</button>`;
  return `<h2>${en?'Report this question':'Reportar esta pergunta'}</h2><p class="muted">${en?'What is wrong? (optional note)':'O que está mal? (nota opcional)'}</p><textarea id="qrNote" maxlength="500" style="min-height:60px"></textarea>`
  +b('img',en?'The image is unclear or wrong':'A imagem não se percebe ou está errada')+b('ans',en?'The answer is wrong':'A resposta está errada')
  +(audio?b('audio',en?'The audio does not play':'O áudio não toca'):'')+b('text',en?'The question is confusing':'A pergunta é confusa')+b('other',en?'Other (write above)':'Outro (escreve acima)')
  +`<button class="btn" data-m="x">${en?'Cancel':'Cancelar'}</button>`}
function qRepPayload(q,ans,extra){const v={};if(q&&q.v)for(const [k,x] of Object.entries(q.v))if(x!=null&&typeof x!=='object'&&String(x).length<200)v[k]=x;
  return Object.assign({k:q.k,tid:q.tid,L:q.L,q:String(q.q||'').slice(0,300),a:String(ans==null?'':ans).slice(0,120),o:(q.o||[]).slice(0,8).map(x=>String(x).slice(0,80)),v},extra||{})}
async function qRepSend(app,SB,SBK,reason,q,nick,lang){try{const note=((document.getElementById('qrNote')||{}).value||'').trim().slice(0,500)||null;
  const r=await fetch(SB+'/rest/v1/q_reports',{method:'POST',headers:{apikey:SBK,Authorization:'Bearer '+SBK,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({app,reason,note,nick:nick?String(nick).slice(0,20):null,lang:lang==='en'?'en':'pt',q})});return r.ok}catch(e){return false}}
// tira opções repetidas (mesmo nome escrito de outra forma) ou sem nome; mantém sempre a resposta
// imagens que não dá para reconhecer (uma só cor, céu escuro, tiras finas): a pergunta não sai
const QBADIMG=(()=>{const L={"mundo":["img/rflag/Q1844.webp","img/rflag/Q170446.webp","img/rflag/Q49657.webp","img/rflag/Q5691.webp","img/rflag/Q5712.webp","img/rflag/Q5698.webp","img/rflag/Q233917.webp","img/rflag/Q1061368.webp","img/rflag/Q49663.webp","img/rflag/Q145793.webp","img/rflag/Q49651.webp","img/rflag/Q49654.webp","img/rflag/Q4540.webp","img/rflag/Q49655.webp","img/rflag/Q49662.webp","img/rflag/Q49661.webp","img/rflag/Q49659.webp","img/rflag/Q49660.webp","img/rflag/Q2274832.webp","img/cflag/Q3826.webp","img/cflag/Q183124.webp"],"artes":["img/pa/Q706846.webp","img/pa/Q4310527.webp","img/pa/Q28092353.webp","img/pa/Q24160.webp","img/pa/Q2041139.webp","img/pa/Q4997694.webp","img/pa/Q15592269.webp","img/pa/Q3618186.webp","img/sc/Q3275776.webp","img/sc/Q2626263.webp","img/sc/Q2712095.webp","img/ed/Q617433.webp","img/ed/Q208811.webp","img/ed/Q211053.webp","img/ed/Q43280.webp","img/ed/Q941908.webp","img/ed/Q596642.webp","img/ed/Q635307.webp","img/ed/Q1351208.webp","img/ed/Q608580.webp","img/ph/Q1370491.webp","img/ph/Q4793903.webp"],"ciencias":["img/mam/Q622597.webp","img/mam/Q244300.webp","img/mar/Q491934.webp","img/mar/Q739541.webp","img/mar/Q586662.webp","img/mar/Q614252.webp","img/mar/Q1074259.webp","img/mar/Q469632.webp","img/mar/Q1297550.webp","img/roc/Q924408.webp","img/roc/Q304080.webp","img/din/Q309390.webp","img/din/Q131379.webp","img/din/Q131319.webp","img/din/Q131646.webp","img/din/Q134159.webp","img/din/Q131756.webp","img/din/Q31422.webp","img/din/Q132579.webp","img/con/Q8860.webp","img/con/Q10464.webp","img/con/Q8865.webp","img/con/Q8853.webp","img/con/Q10570.webp","img/con/Q10542.webp","img/con/Q8866.webp","img/con/Q8842.webp","img/con/Q10580.webp","img/con/Q10535.webp","img/con/Q10576.webp","img/con/Q8679.webp","img/con/Q10484.webp","img/con/Q9256.webp","img/con/Q8864.webp","img/con/Q10448.webp","img/con/Q8844.webp","img/con/Q10476.webp","img/con/Q10578.webp","img/con/Q10571.webp","img/con/Q8906.webp","img/con/Q10433.webp","img/con/Q8839.webp","img/con/Q10430.webp","img/con/Q10428.webp","img/con/Q8910.webp","img/con/Q10513.webp","img/con/Q10481.webp","img/con/Q10438.webp","img/con/Q8832.webp","img/con/Q10519.webp","img/con/Q9253.webp","img/con/Q10506.webp","img/con/Q10413.webp","img/con/Q10457.webp","img/con/Q10525.webp","img/con/Q10529.webp","img/con/Q10435.webp","img/con/Q10492.webp","img/con/Q10515.webp","img/con/Q9289.webp","img/con/Q10508.webp","img/con/Q10498.webp","img/maq/Q190667.webp","img/maq/Q131408.webp"]};const seg=location.pathname.toLowerCase().split('/');const k=Object.keys(L).find(x=>seg.includes(x));return new Set(k?L[k]:[])})();
function qFix(q,lab){if(q&&q.v&&q.v.u&&QBADIMG.has(q.v.u))return null;if(!q||!q.o||q.oi||q.typ)return q;
  const N=s=>{s=String(s==null?'':s).trim();const t=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'');return t.length<=3?t:t.toLowerCase()};
  const L=o=>{try{return lab(q,o)}catch(e){return o}};const ans=new Set(q.acc||[q.a]);const seen=new Set(),keep=[];
  let bad=false;q.o.forEach(o=>{if(ans.has(o)){const n=N(L(o));if(!n)bad=true;seen.add(n)}});if(bad)return null;
  q.o.forEach(o=>{if(ans.has(o)){keep.push(o);return}const n=N(L(o));if(!n||seen.has(n))return;seen.add(n);keep.push(o)});
  if(keep.length===q.o.length)return q;
  if(keep.length%2&&keep.length>4){const i=keep.map((o,j)=>ans.has(o)?-1:j).filter(j=>j>=0).pop();keep.splice(i,1)}
  if(keep.length<3)return null;q.o=keep;return q}
// nome automático para quem não escolheu nome: aparece no ranking como "Jogador 123456"
function qAutoNick(uid,r){const h=parseInt(String(uid||'').replace(/-/g,'').slice(0,8),16);const n=r||!h?Math.floor(Math.random()*900000)+100000:h%900000+100000;return 'Jogador '+n}

// ---- países dos temas de um só país (História): "França · Quem?" ----
const QCTRY={reis:['Portugal','Portugal'],pres:['Portugal','Portugal'],gov:['Portugal','Portugal'],uk:['Reino Unido','UK'],fr:['França','France'],es:['Espanha','Spain'],usa:['EUA','USA'],ru:['Rússia','Russia'],rom:['Roma/Bizâncio','Rome/Byzantium'],de:['Alemanha/Áustria','Germany/Austria'],it:['Itália','Italy'],ot:['Império Otomano','Ottoman Empire'],cn:['China','China'],jp:['Japão','Japan']};
// ---- barra cronológica das imagens: à direita nas imagens altas, em baixo nas largas; datas numa etiqueta ----
function tlFix(f){if(!f||f._tl)return;const sv=f.querySelector('svg.tl'),img=f.querySelector('img');if(!sv||!img)return;
  const lab=sv.getAttribute('aria-label')||'';if(!lab.trim()){sv.remove();f._tl=1;return}
  const r=sv.querySelector('rect');if(!r){f._tl=1;return}
  const P=x=>Math.min(1,Math.max(0,(x-12)/276));const ra=P(+r.getAttribute('x')),rb=P(+r.getAttribute('x')+ +r.getAttribute('width'));
  const tk=[...sv.querySelectorAll('text')].filter(t=>t.getAttribute('font-size')==='9').map(t=>[P(+t.getAttribute('x')),t.textContent]);
  const [d0,d1]=lab.split(' – ');f._tl={ra,rb,tk,d0,d1,lab};sv.remove();
  const go=()=>{tlDraw(f);setTimeout(()=>tlDraw(f),400)};if(img.complete&&img.naturalWidth)go();else{img.addEventListener('load',go,{once:true});img.addEventListener('error',()=>{},{once:true})}}
function tlDraw(f){const T=f._tl;if(!T||T===1||!f.isConnected)return;const img=f.querySelector('img');const box=f.parentElement;if(!img||!box)return;
  f.querySelectorAll('.tlx').forEach(e=>e.remove());const H=box.clientHeight-8,BW=box.clientWidth-8;if(H<60||BW<120)return;
  const wide=img.naturalWidth>img.naturalHeight;const lab=(x,y,a,s)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" font-weight="700" fill="var(--mute)">${s}</text>`;
  if(getComputedStyle(box).position==='static')box.style.position='relative';f.style.cssText='position:absolute;left:4px;right:4px;top:4px;bottom:4px;margin:0;display:flex;align-items:center;justify-content:center;max-width:none;max-height:none;height:auto;width:auto;flex-direction:'+(wide?'column':'row');
  const mk=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#e23b3b" stroke="#9e1b1b"/>`;
  let s='';
  if(!wide){const W=104,ax=W-14,top=16,bot=H-16,L=bot-top,ya=top+T.ra*L,yb=top+T.rb*L,ym=(ya+yb)/2;
    {const ar=img.naturalWidth/img.naturalHeight;let w=Math.min(BW-W-4,H*ar);img.style.cssText=`flex:none;width:${w}px;height:${w/ar}px;max-width:none;max-height:none;object-fit:contain;margin:0 auto`}
    let t='';T.tk.forEach(([p,txt])=>{const y=top+p*L;t+=`<line x1="${ax-6}" y1="${y}" x2="${ax+6}" y2="${y}" stroke="var(--mute)" stroke-width="1.5"/>`+(Math.abs(y-ym)<26?'':lab(W-28,y+5,'end',txt))});
    const pc=Math.min(H-24,Math.max(24,ym));
    s=`<svg class="tlx" width="${W}" height="${H}" style="flex:none;width:${W}px;height:${H}px;max-width:none;max-height:none"><line x1="${ax}" y1="${top}" x2="${ax}" y2="${bot}" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>${t}${mk(ax-7,ya,14,Math.max(8,yb-ya))}<rect x="2" y="${pc-(T.d1?22:13)}" width="${W-30}" height="${T.d1?44:26}" rx="8" fill="#fff" stroke="rgba(0,0,0,.25)"/>`+(T.d1?`<text x="${(W-28)/2+2}" y="${pc-3}" text-anchor="middle" font-size="16" font-weight="800" fill="#0d2a2e">${T.d0}</text><text x="${(W-28)/2+2}" y="${pc+16}" text-anchor="middle" font-size="16" font-weight="800" fill="#0d2a2e">${T.d1}</text>`:`<text x="${(W-28)/2+2}" y="${pc+6}" text-anchor="middle" font-size="16" font-weight="800" fill="#0d2a2e">${T.d0}</text>`)+`</svg>`}
  else{const Hh=70,ay=40,l=30,rr=BW-24,L=rr-l,xa=l+T.ra*L,xb=l+T.rb*L,xm=(xa+xb)/2;
    {const ar=img.naturalWidth/img.naturalHeight;let w=Math.min(BW,(H-Hh)*ar);img.style.cssText=`flex:none;width:${w}px;height:${w/ar}px;max-width:none;max-height:none;object-fit:contain;margin:auto auto 0`}
    let t='';T.tk.forEach(([p,txt])=>{const x=l+p*L;t+=`<line x1="${x}" y1="${ay-6}" x2="${x}" y2="${ay+6}" stroke="var(--mute)" stroke-width="1.5"/>`+lab(x,ay+22,'middle',txt)});
    const pw=T.d1?124:70,px=Math.min(BW-pw/2-4,Math.max(pw/2+4,xm));
    s=`<svg class="tlx" width="${BW}" height="${Hh}" style="flex:none;width:${BW}px;height:${Hh}px;max-width:none;max-height:none"><line x1="${l}" y1="${ay}" x2="${rr}" y2="${ay}" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>${t}${mk(xa,ay-7,Math.max(8,xb-xa),14)}<rect x="${px-pw/2}" y="2" width="${pw}" height="26" rx="8" fill="#fff" stroke="rgba(0,0,0,.25)"/><text x="${px}" y="21" text-anchor="middle" font-size="16" font-weight="800" fill="#0d2a2e">${T.lab}</text></svg>`}
  f.insertAdjacentHTML('beforeend',s)}
(function(){const run=()=>document.querySelectorAll('figure.tlf').forEach(f=>{if(f.closest('.vis,#qVis'))tlFix(f)});
  const st=()=>{run();new MutationObserver(run).observe(document.body,{childList:true,subtree:true})};
  if(document.body)st();else addEventListener('DOMContentLoaded',st);
  addEventListener('resize',()=>document.querySelectorAll('figure.tlf').forEach(f=>{if(f._tl&&f._tl!==1)tlDraw(f)}))})();

// ---- centro do zoom dos mapas: o sítio onde está o alvo desenhado (círculo, ponto, zona pintada), medido no ecrã ----
function zoomC(svg,box){try{const root=box||svg.parentElement;const ok=e=>{const o=e.closest('svg');return o===svg||(o&&o.classList.contains('svl'))};// fora dos mapas pequenos de localização (svg dentro do svg)
  let t=null;for(const q of ['.ring','.dot','.shh,.hs,.hl','path.h,circle.h,g.h','.rv']){t=[...root.querySelectorAll(q)].find(ok);if(t)break}if(!t)return null;
  const r=t.getBoundingClientRect();if(!r.width&&!r.height)return null;const m=svg.getScreenCTM();if(!m)return null;const p=new DOMPoint(r.left+r.width/2,r.top+r.height/2).matrixTransform(m.inverse());return isFinite(p.x)&&isFinite(p.y)?[p.x,p.y]:null}catch(e){return null}}

// ---- tocar numa imagem (não mapas) abre-a em ecrã inteiro, com zoom (dois dedos, duplo toque ou roda) e arrastar ----
(function(){let ov=null;
  function open(src,alt){if(ov)ov.remove();ov=document.createElement('div');ov.className='zimg';
    ov.innerHTML=`<img alt=""><button class="zx" aria-label="Fechar">✕</button><div class="zh">${(typeof TT==='function'?TT('Dois dedos ou duplo toque para ampliar','Pinch or double-tap to zoom'):'')}</div>`;
    const im=ov.querySelector('img');im.src=src;im.alt=alt||'';document.body.appendChild(ov);
    let z=1,x=0,y=0;const P=new Map();let d0=0,z0=1,m0=null,last=0,moved=false;
    const lim=()=>{const r=im.getBoundingClientRect(),W=innerWidth,H=innerHeight;const bw=r.width/z*z,bh=r.height/z*z;const mx=Math.max(0,(im.offsetWidth*z-W)/2),my=Math.max(0,(im.offsetHeight*z-H)/2);x=Math.min(mx,Math.max(-mx,x));y=Math.min(my,Math.max(-my,y))};
    const app=()=>{lim();im.style.transform=`translate(${x}px,${y}px) scale(${z})`};
    const zoomAt=(nz,cx,cy)=>{nz=Math.min(6,Math.max(1,nz));const ox=cx-innerWidth/2-x,oy=cy-innerHeight/2-y;x-=ox*(nz/z-1);y-=oy*(nz/z-1);z=nz;if(z===1){x=0;y=0}app()};
    const close=()=>{if(!ov)return;ov.remove();ov=null;if(history.state&&history.state.zimg)history.back()};
    ov.querySelector('.zx').onclick=e=>{e.stopPropagation();close()};
    ov.addEventListener('pointerdown',e=>{if(e.target.closest('.zx'))return;ov.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);moved=false;
      if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=z;m0=[(a[0]+b[0])/2,(a[1]+b[1])/2]}else m0=[e.clientX,e.clientY]});
    ov.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const pv=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);
      if(P.size===2){const[a,b]=[...P.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=true;zoomAt(z0*d/d0,(a[0]+b[0])/2,(a[1]+b[1])/2)}
      else if(P.size===1){const dx=e.clientX-pv[0],dy=e.clientY-pv[1];if(Math.abs(e.clientX-m0[0])+Math.abs(e.clientY-m0[1])>6)moved=true;if(z>1){x+=dx;y+=dy;app()}}});
    const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size===1){const[a]=[...P.values()];m0=a}
      if(P.size===0&&!moved){const t=Date.now();if(t-last<300){zoomAt(z>1?1:2.5,e.clientX,e.clientY);last=0}else{last=t;const tg=e.target;setTimeout(()=>{if(last===t&&z===1&&tg!==im)close()},310)}}};
    ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
    ov.addEventListener('wheel',e=>{e.preventDefault();zoomAt(z*(e.deltaY<0?1.25:0.8),e.clientX,e.clientY)},{passive:false});
    try{history.pushState({zimg:1},'')}catch(e){}
  }
  addEventListener('popstate',()=>{if(ov){ov.remove();ov=null}});
  document.addEventListener('click',e=>{const im=e.target.closest&&e.target.closest('img');if(!im)return;const box=im.closest('#qVis,.vis');if(!box||box.classList.contains('map')||/\/map\//.test(im.getAttribute('src')||''))return;
    if(!im.naturalWidth)return;e.stopPropagation();e.preventDefault();open(im.currentSrc||im.src,im.alt)},true);
  const st=document.createElement('style');st.textContent=`#qVis img,.vis img{cursor:zoom-in}#qVis.map img,.vis.map img{cursor:auto}
.zimg{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;touch-action:none;overflow:hidden}
.zimg img{width:100vw;height:100vh;max-width:none;max-height:none;object-fit:contain;transform-origin:center center;user-select:none;-webkit-user-drag:none;touch-action:none}
.zimg .zx{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font:700 22px/44px sans-serif;cursor:pointer}
.zimg .zh{position:absolute;bottom:calc(16px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;color:rgba(255,255,255,.7);font:600 13px sans-serif;pointer-events:none}`;
  (document.head||document.documentElement).appendChild(st)})();

// ---- mapas com alto contraste (Definições / Perfil; guardado no aparelho, vale para todas as apps) ----
(function(){const get=()=>{try{return localStorage.getItem('q_hc')==='1'}catch(e){return false}};
  const apply=on=>{if(on)document.documentElement.setAttribute('data-hc','');else document.documentElement.removeAttribute('data-hc');
    document.querySelectorAll('[data-hc]').forEach(b=>{if(b===document.documentElement)return;const me=(b.dataset.hc==='1')===on;b.classList.toggle('on',me);if(b.classList.contains('b2'))b.classList.toggle('pri',me)})};
  window.hcMark=()=>apply(get());apply(get());
  document.addEventListener('click',()=>setTimeout(()=>apply(get()),0));
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-hc]');if(!b)return;try{localStorage.setItem('q_hc',b.dataset.hc)}catch(x){}apply(b.dataset.hc==='1')});
  const V='--pkbg:#3d4d5c;--pkst:#f2f2f2;--land:#3d4d5c;--sea:#071c33;--bg:#f2f2f2;--hi:#ffd400;--bad:#ffd400;--line:#f2f2f2;--river:#5ec8ff;--mute:#f2f2f2;--ink:#f2f2f2;--pri:#ffd400;--blue2:#5ec8ff';
  const st=document.createElement('style');st.textContent=`html[data-hc] #qVis,html[data-hc] .vis,html[data-hc] svg.nm{${V}}html[data-hc] .nm .lb{fill:#0b2540}html[data-hc] .nm .rc{fill:#102a44}
html[data-hc] .nm [fill="#ece6d6"]{fill:#3d4d5c}html[data-hc] .nm [fill="#fbf8ef"]{fill:#4f6275}html[data-hc] .nm [fill="#a8d1e8"]{fill:#0e3a66}html[data-hc] .nm [fill="#cfe6f2"]{fill:#071c33}html[data-hc] .nm [fill="#e3f1f8"]{fill:#0b2540}html[data-hc] .nm [fill="#e9e2cc"]{fill:#3d4d5c}html[data-hc] .nm [fill="#e23b3b"]{fill:#ffd400}html[data-hc] .nm [fill="#1f6fb2"]{fill:#ffd400}html[data-hc] .nm [fill="#e0952b"]{fill:#ff9d2e}html[data-hc] .nm [fill="#f3efe4"]{fill:#3d4d5c}html[data-hc] .nm [stroke="#b9b09c"],html[data-hc] .lvo [stroke="#b9b09c"]{stroke:#f2f2f2}html[data-hc] .nm [stroke="#6b6250"],html[data-hc] .lvo [stroke="#6b6250"]{stroke:#f2f2f2}html[data-hc] .nm [stroke="#86b6d3"],html[data-hc] .lvo [stroke="#86b6d3"]{stroke:#5ec8ff}html[data-hc] .nm [stroke="#1f6fb2"],html[data-hc] .lvo [stroke="#1f6fb2"]{stroke:#ffd400}html[data-hc] .nm [stroke="#e23b3b"],html[data-hc] .lvo [stroke="#e23b3b"]{stroke:#ffd400}html[data-hc] .nm [stroke="#222"],html[data-hc] .lvo [stroke="#222"]{stroke:#f2f2f2}html[data-hc] .nm [stroke="#e0952b"],html[data-hc] .lvo [stroke="#e0952b"]{stroke:#ff9d2e}html[data-hc] .nm [stroke="#d6cdb8"],html[data-hc] .lvo [stroke="#d6cdb8"]{stroke:#f2f2f2}html[data-hc] .lvo [fill="#ece6d6"]{fill:#3d4d5c}html[data-hc] .lvo [fill="#fbf8ef"]{fill:#4f6275}html[data-hc] .lvo [fill="#a8d1e8"]{fill:#0e3a66}html[data-hc] .lvo [fill="#cfe6f2"]{fill:#071c33}html[data-hc] .lvo [fill="#e3f1f8"]{fill:#0b2540}html[data-hc] .lvo [fill="#e9e2cc"]{fill:#3d4d5c}html[data-hc] .lvo [fill="#e23b3b"]{fill:#ffd400}html[data-hc] .lvo [fill="#1f6fb2"]{fill:#5ec8ff}html[data-hc] .lvo [fill="#e0952b"]{fill:#ff9d2e}html[data-hc] .lvo [fill="#f3efe4"]{fill:#3d4d5c}
html[data-hc] .zoom button{background:#ffd400;color:#071c33;border:2px solid #071c33;box-shadow:0 2px 8px rgba(0,0,0,.7);backdrop-filter:none}html[data-hc] .mfs .zx{background:#ffd400;color:#071c33;box-shadow:0 2px 8px rgba(0,0,0,.7)}`;
  (document.head||document.documentElement).appendChild(st)})();

// ---- mapas em ecrã inteiro: botão ⛶ junto ao + e −; lá dentro arrasta-se e faz-se zoom (dois dedos, duplo toque, roda) ----
(function(){
  function openFs(box){const svg=box.querySelector(':scope>svg')||box.querySelector('.lvw svg.lv'),im=svg?null:box.querySelector(':scope>img');if(!svg&&!im)return;const live=!!svg&&svg.classList.contains('lv');
    const ov=document.createElement('div');ov.className='mfs';ov.innerHTML='<div class="mfc"></div><button class="zx" aria-label="Fechar">✕</button>';const c=ov.firstChild;
    const P=new Map();let d0=0,last=0,moved=false,m0=null;
    if(svg){const cs=getComputedStyle(box);['--land','--sea','--hi','--bg','--bad','--line','--river','--mute','--ink','--blue2','--pri'].forEach(v=>{const x=cs.getPropertyValue(v);if(x)ov.style.setProperty(v,x)});
      const parts=[svg,...box.querySelectorAll(':scope>svg.svl,.lvw svg.lvo')].map(s=>{const k=s.cloneNode(true);k.removeAttribute('style');k.classList.remove('zd');k.style.cssText='position:absolute;inset:0;width:100%;height:100%';c.appendChild(k);return k});
      const b0=svg.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number);let vb=b0.slice();const W0=b0[2]*(live?4:1);
      const set=()=>{parts.forEach(k=>k.setAttribute('viewBox',vb.join(' ')))};set();
      const unit=()=>Math.max(vb[2]/c.clientWidth,vb[3]/c.clientHeight);
      const toU=(px,py)=>{const r=c.getBoundingClientRect(),u=unit();return [vb[0]+vb[2]/2+(px-r.left-r.width/2)*u,vb[1]+vb[3]/2+(py-r.top-r.height/2)*u]};
      const zoomAt=(f,px,py)=>{const nw=Math.min(W0,Math.max(W0/16,vb[2]/f));const k=nw/vb[2];const [ux,uy]=toU(px,py);vb=[ux-(ux-vb[0])*k,uy-(uy-vb[1])*k,vb[2]*k,vb[3]*k];set()};
      const pan=(dx,dy)=>{const u=unit();vb[0]-=dx*u;vb[1]-=dy*u;set()};
      ov.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.25:0.8,e.clientX,e.clientY)},{passive:false});
      ov._z=zoomAt;ov._p=pan;ov._dz=(x,y)=>zoomAt(vb[2]<W0*.9?W0/vb[2]*0.999:2.5,x,y)}
    else{const k=im.cloneNode(true);k.removeAttribute('style');k.style.cssText='width:100%;height:100%;object-fit:contain;transform-origin:center';c.appendChild(k);let z=1,x=0,y=0;
      const app=()=>{const mx=Math.max(0,(c.clientWidth*z-c.clientWidth)/2),my=Math.max(0,(c.clientHeight*z-c.clientHeight)/2);x=Math.min(mx,Math.max(-mx,x));y=Math.min(my,Math.max(-my,y));k.style.transform=`translate(${x}px,${y}px) scale(${z})`};
      ov._z=(f,px,py)=>{const nz=Math.min(8,Math.max(1,z*f));const ox=px-innerWidth/2-x,oy=py-innerHeight/2-y;x-=ox*(nz/z-1);y-=oy*(nz/z-1);z=nz;if(z===1){x=0;y=0}app()};
      ov._p=(dx,dy)=>{x+=dx;y+=dy;app()};ov._dz=(px,py)=>ov._z(z>1?1/z:2.5,px,py);
      ov.addEventListener('wheel',e=>{e.preventDefault();ov._z(e.deltaY<0?1.25:0.8,e.clientX,e.clientY)},{passive:false})}
    ov.addEventListener('pointerdown',e=>{if(e.target.closest('.zx'))return;ov.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);moved=false;m0=[e.clientX,e.clientY];
      if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])}});
    ov.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const pv=P.get(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);
      if(P.size===2){const[a,b]=[...P.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)ov._z(d/d0,(a[0]+b[0])/2,(a[1]+b[1])/2);d0=d;moved=true}
      else if(P.size===1){if(Math.abs(e.clientX-m0[0])+Math.abs(e.clientY-m0[1])>6)moved=true;ov._p(e.clientX-pv[0],e.clientY-pv[1])}});
    const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);d0=0;if(P.size===0&&!moved){const t=Date.now();if(t-last<300){ov._dz(e.clientX,e.clientY);last=0}else last=t}};
    ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
    const close=()=>{ov.remove();if(history.state&&history.state.mfs)history.back()};ov.querySelector('.zx').onclick=e=>{e.stopPropagation();close()};
    ov._pop=()=>ov.remove();addEventListener('popstate',ov._pop,{once:true});try{history.pushState({mfs:1},'')}catch(e){}
    document.body.appendChild(ov)}
  const add=()=>{document.querySelectorAll('#qVis,.vis').forEach(bx=>{if(!bx.querySelector('.zoom')&&bx.querySelector(':scope>svg')&&!bx.querySelector('.mfs')){const z=document.createElement('div');z.className='zoom';bx.appendChild(z)}});
    document.querySelectorAll('#qVis .zoom,.vis .zoom').forEach(z=>{if(z.querySelector('.zfs'))return;const b=document.createElement('button');b.className='zfs';b.setAttribute('aria-label','Ecrã inteiro');b.textContent='⛶';
    b.onclick=e=>{e.stopPropagation();const box=z.closest('#qVis,.vis');if(box)openFs(box)};z.appendChild(b)})};
  const st=()=>{add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true})};if(document.body)st();else addEventListener('DOMContentLoaded',st);
  const css=document.createElement('style');css.textContent=`.mfs{position:fixed;inset:0;z-index:9999;background:var(--sea,#0b2540);touch-action:none;overflow:hidden}
.mfs .mfc{position:absolute;inset:0}.mfs .mfc svg{display:block}
.mfs .zx{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;width:46px;height:46px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font:700 22px/46px sans-serif;cursor:pointer;z-index:2}
.zoom .zfs{font-size:18px}`;(document.head||document.documentElement).appendChild(css)})();
