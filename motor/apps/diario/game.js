{
// ================= QUIZ DO DIA =================
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let LANG=qLang('gd');const TT=(p,e)=>LANG==='en'?e:p;
if(LANG==='en')document.documentElement.lang='en';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normFull=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\(.*?\)/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const fmt=n=>Number(n||0).toLocaleString(LANG==='en'?'en-GB':'pt-PT');
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const APPS=[['gp',TT('Portugal','Portugal'),'#1546a0','🇵🇹'],['gw',TT('Mundo','World'),'#1f6b40','🌍'],['ga',TT('Artes','Arts'),'#8c2f39','🎨'],['gm',TT('Música','Music'),'#5b6470','🎵'],['gf',TT('Cinema','Movies'),'#c8960c','🎬'],['gc',TT('Ciências','Science'),'#b4531f','🔬'],['gh',TT('História','History'),'#7a4a22','👑'],['gs',TT('Desporto','Sport'),'#4b2c91','⚽'],['gk',TT('Cultura','Culture'),'#a3246b','📚']];
const AP={};APPS.forEach(a=>{AP[a[0]]={n:a[1],c:a[2],e:a[3]}});
const SB='https://kdyyulklbzzkkervguju.supabase.co',SBK='/*SBK*/',SBH={apikey:SBK,Authorization:'Bearer '+SBK};
// ---------- datas (hora de Lisboa) ----------
const lis=()=>{const p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value);return p};
const today=()=>{const p=lis();return `${p.year}-${p.month}-${p.day}`};
const toMid=()=>{const p=lis();return 86400-((+p.hour%24)*3600+(+p.minute)*60+(+p.second))};
const addDays=(d,n)=>{const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+n);return t.toISOString().slice(0,10)};
const longDate=d=>new Date(d+'T12:00:00Z').toLocaleDateString(LANG==='en'?'en-GB':'pt-PT',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
const monthName=m=>new Date(m+'-15T12:00:00Z').toLocaleDateString(LANG==='en'?'en-GB':'pt-PT',{month:'long',year:'numeric',timeZone:'UTC'});
const hms=s=>[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,'0')).join(':');
// ---------- estado ----------
const rid=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')};
const uuid=()=>{const h=rid(16);return `${h.slice(0,8)}-${h.slice(8,12)}-4${h.slice(13,16)}-a${h.slice(17,20)}-${h.slice(20,32)}`};
let S=store.get('gd_save',null)||{};
if(!S.uid)S.uid=uuid();if(!S.sec)S.sec=rid(20);if(!S.days)S.days={};if(!S.err)S.err=[];if(!S.since)S.since=today();
if(!S.nick&&qNick())S.nick=qNick();
let cloudT=null;
const save=()=>{store.set('gd_save',S);clearTimeout(cloudT);cloudT=setTimeout(()=>cloudSave(true),3000)};
// ---------- interface comum ----------
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
function modal(html,onclick){const m=$('#modal');$('#mBox').innerHTML=html;m.classList.add('on');$('#mBox').onclick=e=>{const b=e.target.closest('[data-m]');if(b&&onclick)onclick(b.dataset.m,b)}}
function closeModal(){$('#modal').classList.remove('on');delete $('#modal').dataset.lock}
$('#modal').onclick=e=>{if(e.target.id==='modal'&&!$('#modal').dataset.lock)closeModal()};
let cur='menu';
function go(id){cur=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));if(id!=='quiz')audStop();
  if(id==='menu')renderMenu();if(id==='liga')renderLiga();if(id==='hist')renderHist();if(id==='stats')renderStats();if(id==='prof')renderProf();if(id==='settings')renderSettings();if(id==='help')renderHelp()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
const IC={liga:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',hist:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',stats:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',train:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',prof:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',other:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;

// ---------- perguntas do dia ----------
const DICT={};
async function dict(app){if(DICT[app])return DICT[app];const r=await fetch('c/'+app+'.json',{cache:'no-cache'});DICT[app]=await r.json();return DICT[app]}
async function expand(app,q){if(q.vh&&/\{\{\d+\}\}/.test(q.vh)){const D=await dict(app);return {...q,vh:q.vh.replace(/\{\{(\d+)\}\}/g,(m,i)=>D[+i]||'')}}return q}
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
// a partir de 28/12/2026: 50 perguntas — 5 de cada quiz e mais 1 em 5 quizzes, em rotação (em cada 9 dias cada quiz recebe 5 extra)
const EXA=day=>{if(day<'2026-12-28')return [];const d=Math.round((Date.parse(day+'T12:00:00Z')-Date.parse('2026-12-28T12:00:00Z'))/864e5);const o=(d*5)%9;return [0,1,2,3,4].map(k=>APPS[(o+k)%9][0])};
const KSA=(day,app)=>day>='2026-12-28'&&EXA(day).includes(app)?[0,2,4,5,7,9]:day>='2026-12-27'?[0,2,4,7,9]:[0,1,2,3,4,5,6,7,8,9];
const NQ=day=>day>='2026-12-28'?50:day>='2026-12-27'?45:day>='2026-12-26'?90:day>='2026-12-25'?80:60;
async function loadDay(day){
  const r=await fetch(`d/${LANG}/${day}.json`,{cache:'no-cache'});if(!r.ok)throw new Error('sem perguntas');const pk=await r.json();
  const rnd=seeded(day);const qs=[];
  // 27/12/2026: 45 perguntas (5 de cada quiz: 2 fáceis, 1 média, 2 difíceis); a partir de 28/12: 50 (mais 1 média em 5 quizzes, ver EXA)
  const KS=day>='2026-12-27'?[0,2,4,5,7,9]:[0,1,2,3,4,5,6,7,8,9];
  for(const k of KS){const ord=APPS.map(a=>a[0]).filter(a=>pk[a]&&KSA(day,a).includes(k)).map(a=>[a,rnd()]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
    for(const app of ord){const q=(pk[app]||[])[k];if(q)qs.push({...q,app,n:qs.length})}}
  return qs;
}

// ---------- leitor de áudio (Música) ----------
const AU=new Audio();AU.preload='auto';let AUq=null,AUraf=0,AUn=0;
const WV=[30,55,80,45,90,60,35,70,95,50,40,75,85,45,60,30,65,90,55,35,70,45,80,40,62,48,72,38];
const audHtml=()=>`<div class="mp" id="mp"><button class="pl" id="mpB" aria-label="${TT('Ouvir','Listen')}"><svg viewBox="0 0 24 24" width="34" height="34"><path id="mpI" d="M8 5v14l11-7z" fill="currentColor"/></svg></button><div class="wv" id="mpW">${WV.map(h=>`<i style="height:${h}%"></i>`).join('')}</div><small id="mpT">${TT('A carregar…','Loading…')}</small></div>`;
function jsonp(url){return new Promise((ok,ko)=>{const cb='dzcb'+(++AUn);const s=document.createElement('script');const tm=setTimeout(()=>{cl();ko(new Error('tempo'))},9000);
  function cl(){clearTimeout(tm);delete window[cb];s.remove()}window[cb]=d=>{cl();ok(d)};s.src=url+(url.includes('?')?'&':'?')+'output=jsonp&callback='+cb;s.onerror=()=>{cl();ko(new Error('rede'))};document.head.appendChild(s)})}
const fmtT=s=>'0:'+String(Math.floor(s)).padStart(2,'0');
function audUI(){const b=$('#mpI'),t=$('#mpT'),w=$('#mpW');if(!b)return;
  const p=AU.duration?AU.currentTime/AU.duration:0;b.setAttribute('d',AU.paused?'M8 5v14l11-7z':'M7 5h4v14H7zM13 5h4v14h-4z');
  if(t&&AU.src&&AUq&&!AUq.err)t.textContent=fmtT(AU.currentTime)+' / '+fmtT(AU.duration||30);
  if(w){const n=w.children.length,k=Math.round(p*n);[...w.children].forEach((e,i)=>e.classList.toggle('on',i<k))}
  if(!AU.paused)AUraf=requestAnimationFrame(audUI)}
async function audInit(v){audStop();if(!v)return;const q={id:v.id,err:0};AUq=q;
  $('#mpB').onclick=()=>{if(q.err){audInit(v);return}if(!AU.src)return;if(AU.paused)AU.play().catch(()=>{});else AU.pause()};
  const alt=async()=>{if(!v.a||!v.n)return null;const r=await jsonp('https://api.deezer.com/search?q='+encodeURIComponent('artist:"'+v.a+'" track:"'+v.n.replace(/\s*[\(\[].*$/,'')+'"'));
    const L=(r&&r.data||[]).filter(x=>x.preview&&x.readable!==false&&x.id!=v.id);const na=normFull(v.a);return(L.find(x=>normFull(x.artist&&x.artist.name||'')===na)||L[0]||{}).preview||null};
  const fail=()=>{q.err=1;const t=$('#mpT');if(t)t.textContent=TT('Não deu para tocar. Toca para tentar outra vez.','Could not play. Tap to try again.')};
  try{const d=await jsonp('https://api.deezer.com/track/'+v.id);if(AUq!==q)return;
    let src=d&&d.readable!==false&&d.preview;if(!src)src=await alt();if(AUq!==q)return;if(!src)throw new Error('sem');
    AU.onerror=async()=>{if(AUq!==q||q.alt)return;q.alt=1;try{const s2=await alt();if(AUq!==q)return;if(s2){AU.src=s2;AU.play().catch(()=>{})}else fail()}catch(e){}};
    AU.src=src;AU.currentTime=0;AU.play().catch(()=>{const t=$('#mpT');if(t)t.textContent=TT('Toca em ▶ para ouvir','Tap ▶ to listen')});audUI();
  }catch(e){if(AUq!==q)return;fail()}}
AU.addEventListener('play',audUI);AU.addEventListener('pause',audUI);AU.addEventListener('ended',audUI);AU.addEventListener('loadedmetadata',audUI);
function audUrl(src){audStop();const q={u:src};AUq=q;
  $('#mpB').onclick=()=>{if(AU.paused){if(AU.ended)AU.currentTime=0;AU.play().catch(()=>{})}else AU.pause()};
  AU.onerror=()=>{if(AUq!==q)return;const t=$('#mpT');if(t)t.textContent=TT('Não deu para tocar. Toca para tentar outra vez.','Could not play. Tap to try again.');relHold(0)};
  AU.src=src;AU.currentTime=0;AU.play().catch(()=>{const t=$('#mpT');if(t)t.textContent=TT('Toca em ▶ para ouvir','Tap ▶ to listen')});audUI()}
// nas perguntas com som o relógio só arranca quando o som começa (música, com 3 s de folga) ou acaba (línguas)
function relHold(grace){if(!G||!G.hold||G.lock)return;G.hold=null;G.t0=Date.now()+(grace+(G.lg||0))*1000}
// A partir de 1/1/2027: tempo de leitura extra por nível (nível 2: +1 s; nível 3: +2 s). O relógio fica parado nesse tempo.
const LVG=(q,day)=>day&&day>='2027-01-01'?([0,0,1,2,2][q.L]||0):0;
AU.addEventListener('playing',()=>{if(G&&G.hold==='m')relHold(3)});
AU.addEventListener('ended',()=>{if(G&&G.hold==='l')relHold(0)});
function audStop(){AUq=null;cancelAnimationFrame(AUraf);try{AU.pause();AU.removeAttribute('src');AU.load()}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)try{AU.pause()}catch(e){}});

// ---------- jogo (igual aos outros quizzes, sem pistas) ----------
let G=null,timer=null;
// a partir de 25/12/2026 a rapidez pesa muito: 1000 pontos na hora, cai depressa (5 s ≈ 650, 10 s ≈ 430, 20 s ≈ 220, 60 s = 100)
const PTS=(left,day)=>{const l=Math.max(0,Math.min(60,left));if(day&&day<'2026-12-25')return Math.round(500+500*l/60);return Math.round(100+900*Math.exp(-(60-l)/10))};
const XPB=[1200,1800,2400,3600];
const XPF=(L,left)=>Math.round(XPB[(L||1)-1]*(.5+.5*Math.max(0,Math.min(60,left))/60));
async function startDay(){
  const day=today();if(S.days[day]){showResult(day);return}
  toast(TT('A preparar as perguntas…','Getting the questions ready…'));
  let qs;try{qs=await loadDay(day)}catch(e){toast(TT('Sem ligação. Tenta outra vez.','No connection. Try again.'));return}
  const c=S.cur&&S.cur.day===day?S.cur:{day,i:0,pts:0,ok:0,res:[],xp:{}};
  // pergunta que estava no ecrã quando saíste conta como errada (não se pode espreitar e voltar)
  if(c.open!=null&&c.open===c.i&&c.res.length===c.i){c.res.push({a:qs[c.i].app,ok:0,g:null});c.i++}
  delete c.open;S.cur=c;save();
  G={mode:'play',day,qs,i:c.i,pts:c.pts,ok:c.ok,res:c.res,xp:c.xp||{}};
  if(G.i>=qs.length){finish();return}
  go('quiz');showQ();
}
function startTrain(){
  const list=shuf(S.err).slice(0,20);if(!list.length){toast(TT('Não tens erros guardados. Muito bem!','No saved mistakes. Well done!'));return}
  G={mode:'train',qs:list.map(q=>({...q})),i:0,pts:0,ok:0,res:[],xp:{}};go('quiz');showQ();
}
const lbl=(q,v)=>q.ol?q.ol[q.o.indexOf(v)]:v;
function setupZoom(box){
  const svg=box.querySelector(':scope>svg');if(!svg||!svg.dataset.c)return;
  const b=svg.getAttribute('viewBox').trim().split(/\s+/).map(Number);const[cx,cy]=svg.dataset.c.split(' ').map(Number);let z=1;
  const set=()=>{const w=b[2]/z,h=b[3]/z;let x=Math.min(Math.max(cx-w/2,b[0]),b[0]+b[2]-w),y=Math.min(Math.max(cy-h/2,b[1]),b[1]+b[3]-h);svg.setAttribute('viewBox',`${x} ${y} ${w} ${h}`)};
  const d=document.createElement('div');d.className='zoom';d.innerHTML=`<button aria-label="${TT('Aproximar','Zoom in')}">+</button><button aria-label="${TT('Afastar','Zoom out')}">−</button>`;
  const[p,m]=d.children;p.onclick=e=>{e.stopPropagation();z=Math.min(z*1.7,8);set()};m.onclick=e=>{e.stopPropagation();z=Math.max(z/1.7,1);set()};
  box.appendChild(d);
}
async function showQ(){
  let q=G.qs[G.i];q=await expand(q.app,q);G.qs[G.i]=q;
  if(G.mode==='play'){S.cur.open=G.i;save()}
  const N=G.qs.length,ap=AP[q.app];
  $('#quiz').classList.remove('ans');
  $('#qProg').innerHTML=(G.mode==='train'?`${N-G.i} ${TT('restantes','left')}`:`${G.i+1} | ${N}`)+`<span class="qtag" style="background:${ap.c}">${esc(ap.n)}</span>`;
  $('#qPts').textContent=G.mode==='train'?TT('Treino','Training'):fmt(G.pts);
  $('#qText').textContent=q.q;
  const vis=$('#qVis');const lsrc=!q.aud&&q.vt==='aud'&&q.vh?((q.vh.match(/<audio[^>]*src="([^"]+)"/)||[])[1]||null):null;const h=q.aud||lsrc?audHtml():(q.vh||'');vis.innerHTML=h;vis.classList.toggle('empty',!h);vis.classList.toggle('map',!!q.vt&&!['img','photo','aud','big','tab'].includes(q.vt));
  if(q.aud)audInit(q.aud);else if(lsrc)audUrl(lsrc);else audStop();
  G.hold=G.mode==='play'&&G.day>='2026-12-27'?(q.aud?'m':lsrc?'l':null):null;
  if(vis.classList.contains('map'))setupZoom(vis);
  $('#qFb').className='sheetfb';
  const A=$('#qAns');A.classList.toggle('grow',!!q.oh);A.classList.remove('kbd');$('#quiz').classList.toggle('novis',!h&&!q.oh);
  A.innerHTML=`<div class="opts${q.o.length>6?' n8':''}">${q.o.map((o,i)=>q.oh?`<button class="opt tile img" data-v="${esc(o)}" aria-label="${esc(q.ol[i])}">${q.oh[i]}</button>`:`<button class="opt tile" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  fitQuiz();setTimeout(fitQuiz,300);
  G.lock=false;startTimer(60,1);
  const nx=G.qs[G.i+1];if(nx)expand(nx.app,nx).then(x=>{if(G&&G.qs[G.i+1]===nx)G.qs[G.i+1]=x;const m=(x.vh||'').match(/src="([^"]+)"/);if(m){const im=new Image();im.src=m[1]}});
}
function fitQuiz(){
  const qz=$('#quiz');if(!qz.classList.contains('on'))return;qz.classList.remove('t1','t2','t3');qz.scrollTop=0;
  const vis=$('#qVis'),A=$('#qAns');
  const over=()=>{const zb=qz.getBoundingClientRect().bottom,ab=A.getBoundingClientRect().bottom;const vh=vis.classList.contains('empty')?999:vis.getBoundingClientRect().height;const ov=[...A.querySelectorAll('.opt')].some(o=>o.getBoundingClientRect().bottom>zb+1);return ab>zb+1||ov||vh<90};
  for(const c of ['t1','t2','t3']){if(!over())return;qz.classList.add(c)}
}
const setVH=()=>{const h=window.visualViewport?visualViewport.height:innerHeight;document.documentElement.style.setProperty('--vvh',h+'px')};setVH();
addEventListener('resize',()=>{setVH();if(cur==='quiz')fitQuiz()});
function startTimer(sec,fresh){
  clearInterval(timer);const bar=$('#qTimer'),cl=$('#qClock');G.lg=fresh&&G.mode==='play'?LVG(G.qs[G.i],G.day):0;if(fresh)G.ts=Date.now();G.t0=G.hold?Date.now()+1e12:Date.now()-(60-sec)*1000+G.lg*1000;const hi=G.i;if(G.hold)setTimeout(()=>{if(G&&G.i===hi)relHold(0)},10000);
  bar.style.transform='scaleX(1)';bar.style.background='var(--ok)';cl.textContent=Math.min(60,sec);cl.classList.remove('low');
  timer=setInterval(()=>{const left=Math.min(sec,60-(Date.now()-G.t0)/1000);const f=G.day&&G.day>='2026-12-25'&&sec===60?Math.max(0,(PTS(left,G.day)-100)/900):Math.max(0,left/sec);bar.style.transform=`scaleX(${f})`;bar.style.background=f<.25?'var(--bad)':f<.55?'var(--hi)':'var(--ok)';cl.textContent=Math.max(0,Math.min(60,Math.ceil(left)));cl.classList.toggle('low',left<10);if(left<=0){clearInterval(timer);answer(null)}},200);
}
function flyPts(x){const e=document.createElement('div');e.className='flyxp';e.textContent='+'+fmt(x);$('#quiz').appendChild(e);setTimeout(()=>e.remove(),1200)}
$('#qAns').onclick=e=>{if(!G||G.lock)return;const b=e.target.closest('[data-v]');if(b)answer(b.dataset.v,b)};
function answer(v,btn){
  if(!G||G.lock)return;G.lock=true;G.ansAt=performance.now();clearInterval(timer);
  const q=G.qs[G.i];const left=Math.min(60,60-(Date.now()-G.t0)/1000);
  const okSet=(q.ol?(q.accl||[q.al]):(q.acc||[q.a])).map(normFull);
  const good=v!=null&&okSet.includes(normFull(lbl(q,v)));
  $$('.opt').forEach(b=>{b.disabled=true;if((q.acc||[q.a]).includes(b.dataset.v))b.classList.add('ok');else if(b===btn)b.classList.add('bad')});
  const fb=$('#qFb');
  if(G.mode==='play'){
    const p=good?PTS(left,G.day):0;G.pts+=p;if(good){G.ok++;G.xp[q.app]=(G.xp[q.app]||0)+XPF(q.L,left);flyPts(p)}
    G.res.push({a:q.app,ok:good?1:0,g:v==null?null:lbl(q,v),p,t:G.ts?Math.round((Date.now()-G.ts)/100)/10:null,c:v==null?-1:q.o.indexOf(v),L:q.L||0});
    if(!good){const raw={...q};delete raw.n;S.err=[raw].concat(S.err.filter(x=>!(x.q===q.q&&x.a===q.a))).slice(0,80)}
    S.cur={day:G.day,i:G.i+1,pts:G.pts,ok:G.ok,res:G.res,xp:G.xp};save();
    $('#qPts').textContent=fmt(G.pts);
  }else if(good){S.err=S.err.filter(x=>!(x.q===q.q&&x.a===q.a));save()}
  const ans=q.ol?(q.accl||[q.al]).join(TT(' ou ',' or ')):(q.acc&&q.acc.length>1?q.acc.join(TT(' ou ',' or ')):q.a);
  if(good){
    {fb.className='sheetfb on ok';$('#qFbT').textContent=TT('Certo!','Correct!');{const acc=[...new Set(q.ol?(q.accl||[q.al]):(q.acc||[q.a]))],g=normFull(lbl(q,v)),rest=acc.filter(x=>normFull(x)!==g),inf=q.i||'',dup=inf&&inf.split(/,\s*/).every(p=>acc.some(a=>normFull(a)===normFull(p)));$('#qFbI').textContent=acc.length>1&&rest.length?TT('Também se aceitava: ','Also accepted: ')+rest.join(', ')+(inf&&!dup?' · '+inf:''):inf}$('#qNext').style.display='';$('#qNext').focus({preventScroll:true})}
  }else{
    fb.className='sheetfb on bad';$('#qFbT').textContent=(v==null?TT('Tempo esgotado','Time is up'):TT('Errado','Wrong'))+' · '+ans;$('#qFbI').textContent=q.i||'';$('#qNext').style.display='';
    if(G.mode==='train')G.qs.push(q);
  }
  ansView(q,v,good,G.mode==='play'&&G.res.length?G.res[G.res.length-1].p:0);
}
function ansView(q,v,good,p){
  const lab=x=>lbl(q,x);const acc=[...new Set(q.ol?(q.accl||[q.al]):(q.acc||[q.a]).map(lab))];
  $('#quiz').classList.add('ans');const tp=document.querySelector('#qFb .tap');if(tp)tp.textContent=TT('(toca para continuar)','(tap to continue)');
  $('#qRib').textContent=good?TT('Certo!','Correct!'):v==null?TT('Tempo esgotado','Time is up'):TT('Errado','Wrong');
  $('#qRp').textContent=good?(G.mode==='play'?`+${fmt(p||0)} ${TT('pontos','points')}`:''):(v==null?'':lab(v));
  $('#qRa').textContent=good?lab(v):acc.join(TT(' ou ',' or '));
}
function next(){if(G.i>=G.qs.length-1)finish();else{G.i++;showQ()}}
$('#qNext').onclick=next;

$('#qRep').onclick=()=>{if(!G||!G.qs)return;const q=G.qs[G.i];const en=LANG==='en';modal(qRepHtml(en,true),async m=>{if(m==='x'){closeModal();return}const ok=await qRepSend('gd',SB,SBK,m,qRepPayload(q,lbl(q,q.a),{app:q.app,day:G.day||null,k:G.qs.slice(0,G.i).filter(x=>x.app===q.app).length}),S&&S.nick,LANG);closeModal();toast(ok?(en?'Thanks! We will check this question.':'Obrigado! Vamos rever esta pergunta.'):(en?'No connection. Try again later.':'Sem ligação. Tenta mais tarde.'))})};
$('#qFbRep').textContent=TT('⚑ Pergunta errada? Reportar','⚑ Wrong question? Report it');$('#qFbRep').onclick=()=>$('#qRep').click();
$('#quiz').addEventListener('click',e=>{const fb=$('#qFb');if(!fb||!fb.classList.contains('on')||!G||!G.lock)return;if(performance.now()-(G.ansAt||0)<400)return;if(e.target.closest('#qFbRep,#qRep,#qQuit,#qNext,.ib,.mp,audio,video'))return;next()});
$('#qQuit').onclick=()=>{clearInterval(timer);audStop();
  if(G&&G.mode==='play'&&!G.lock){modal(`<h2>${TT('Sair?','Quit?')}</h2><p>${TT('Podes continuar mais tarde, mas esta pergunta conta como errada.','You can carry on later, but this question will count as wrong.')}</p><button class="btn" data-m="x">${TT('Sair','Quit')}</button><button class="btn alt" data-m="s">${TT('Continuar a jogar','Keep playing')}</button>`,m=>{closeModal();if(m==='x'){G=null;go('menu')}else startTimer(Math.max(5,Math.ceil(60-(Date.now()-G.t0)/1000)))})}
  else{G=null;go('menu')}};
function finish(){
  clearInterval(timer);audStop();
  if(G.mode==='train'){toast(TT('Treino concluído!','Training complete!'));G=null;go('menu');return}
  const per={};APPS.forEach(a=>per[a[0]]=[]);G.res.forEach(r=>per[r.a].push(r.ok));
  const pq={};APPS.forEach(a=>pq[a[0]]=[]);G.res.forEach(r=>pq[r.a].push(r.p||0));
  const qd={t:G.res.map(r=>r.t??null),c:G.res.map(r=>r.c??null)};
  S.days[G.day]={pts:G.pts,ok:G.ok,n:G.qs.length,per,pq,qd,res:G.res.map(r=>r.g),xp:G.xp};delete S.cur;
  // XP para os outros quizzes: cada quiz soma-o quando for aberto
  const P=store.get('q_pend',{});for(const k in G.xp)P[k]=(P[k]||0)+G.xp[k];store.set('q_pend',P);
  const best=streak();if(best>(S[BK()]||0))S[BK()]=best;
  save();submit(G.day);showResult(G.day,true);
}
// ---------- resultado ----------
const sqHtml=arr=>`<div class="sqs">${arr.map(x=>`<i class="${x?'y':'n'}"></i>`).join('')}</div>`;
function perHtml(d){return APPS.filter(([k])=>(d.per[k]||[]).length).map(([k,n,c])=>{const a=d.per[k]||[];return `<div class="trow2"><span class="tg" style="background:${c}">${esc(n)}</span>${sqHtml(a)}<b style="width:42px;text-align:right">${a.filter(Boolean).length}/${a.length}</b></div>`}).join('')}
let RDAY=null;
function showResult(day,fresh){
  const d=S.days[day];if(!d){go('menu');return}RDAY=day;
  $('#rTitle').textContent=day===today()?TT('Quiz de hoje','Today\'s quiz'):longDate(day);
  $('#rScore').textContent=fmt(d.pts)+' '+TT('pontos','points');
  $('#rMsg').textContent=`${d.ok} ${TT('certas em','correct out of')} ${d.n}`;
  $('#rPer').innerHTML=perHtml(d);
  go('result');
  if(S.nick)setTimeout(()=>rpc('gd_me',{p_id:S.uid,p_month:day.slice(0,7),p_day:day}).then(m=>{if(m&&m.dpos)RPOS={day,p:m.dpos,n:m.dn};if(m&&m.dpos&&RDAY===day)$('#rMsg').textContent=`${d.ok} ${TT('certas em','correct out of')} ${d.n} · ${m.dpos}.º ${TT('de','of')} ${m.dn} ${TT('hoje','today')}`}).catch(()=>{}),1500);
  if(fresh&&(!S.nick||S.autoNick)&&!S.askedNick){S.askedNick=1;save();setTimeout(()=>askNick(()=>{d.sent=0;submit(day)}),700)}
}
$('#rMenu').onclick=()=>go('menu');
var RPOS=null;
$('#rShare').onclick=async()=>{const d=S.days[RDAY];if(!d)return;const dd=RDAY.split('-');
  const txt=`${TT('Quiz do dia','Daily quiz')} ${dd[2]}/${dd[1]} · ${fmt(d.pts)} ${TT('pontos','points')} (${d.ok}/${d.n})\n`+APPS.filter(([k])=>(d.per[k]||[]).length).map(([k,,,e])=>e+' '+(d.per[k]||[]).map(x=>x?'🟩':'🟥').join('')).join('\n')+(RPOS&&RPOS.day===RDAY?`\n🏆 ${RPOS.p}.º ${TT('de','of')} ${RPOS.n}`:'')+(RDAY===today()&&streak()>1?`\n🔥 ${streak()} ${TT('dias seguidos','days in a row')}`:'')+'\n'+location.origin+location.pathname;
  try{if(navigator.share){await navigator.share({text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt);toast(TT('Copiado. Cola onde quiseres.','Copied. Paste it anywhere.'))}catch(e){modal(`<h2>${TT('Partilhar','Share')}</h2><textarea readonly>${esc(txt)}</textarea><button class="btn" data-m="x">OK</button>`,()=>closeModal())}};
$('#rRev').onclick=async()=>{const day=RDAY,d=S.days[day];let qs;try{qs=await loadDay(day)}catch(e){toast(TT('Sem ligação.','No connection.'));return}
  $('#rvList').innerHTML=qs.map((q,i)=>{const g=d.res?d.res[i]:undefined;const ok=(d.per[q.app]||[])[qs.slice(0,i).filter(x=>x.app===q.app).length];const ans=q.ol?(q.accl||[q.al]).join(TT(' ou ',' or ')):(q.acc||[q.a]).join(TT(' ou ',' or '));
    return `<li><span class="qtag" style="background:${AP[q.app].c};margin:0 6px 0 0">${esc(AP[q.app].n)}</span>${esc(q.q)}<br><span class="c">${esc(ans)}</span>${!ok?` <span class="w">${esc(g==null?TT('(sem resposta)','(no answer)'):g)}</span>`:''}</li>`}).join('');
  go('rev')};
$('#rvBack').onclick=()=>showResult(RDAY);
// ---------- liga (Supabase) ----------
async function rpc(fn,body){const tk=(fn==='gd_submit'||fn==='gd_submit3'||fn==='gd_submit4'||fn==='gd_nick')&&AUTH.get()?await token():null;const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{...SBH,...(tk?{Authorization:'Bearer '+tk.at}:{}),'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw new Error(r.status);return r.json()}
async function submit(day){const d=S.days[day];if(!d||d.sent)return;if(!S.nick){if(!S.uid)return;S.nick=qAutoNick(S.uid);S.autoNick=1;save()}
  try{const r=await rpc('gd_submit4',{p_id:S.uid,p_secret:S.sec,p_nick:S.nick,p_day:day,p_pts:d.pts,p_ok:d.ok,p_per:d.per,p_pq:d.pq&&d.res&&d.res.length===d.n?d.pq:null,p_qd:d.qd&&d.qd.t&&d.qd.t.length===d.n?d.qd:null});
    if(r==='ok'||r==='bad_day'){d.sent=1;save()}else if(r==='nick_taken'&&S.autoNick&&(S._an=(S._an||0)+1)<4){S.nick=qAutoNick(S.uid,1);save();return submit(day)}else if(r==='nick_taken'){toast(TT('Esse nome já existe na liga. Escolhe outro.','That name is taken in the league. Pick another.'));askNick(()=>submit(day))}}catch(e){}}
function askNick(done){
  modal(`<h2>${TT('Nome na liga','League name')}</h2><p class="muted">${TT('Entre 2 e 16 letras. Todos o podem ver.','Between 2 and 16 letters. Everyone can see it.')}</p><input id="nkIn" maxlength="16" autocomplete="off" value="${esc(S.nick||qNick()||'')}"><p id="nkErr" style="color:var(--bad);min-height:1.2em"></p><button class="btn" data-m="ok">${TT('Guardar','Save')}</button><button class="btn alt" data-m="x">${TT('Agora não','Not now')}</button>`,async k=>{
    if(k==='x'){closeModal();return}
    const v=$('#nkIn').value.trim().replace(/\s+/g,' ');if(v.length<2||v.length>16){$('#nkErr').textContent=TT('O nome tem de ter entre 2 e 16 letras.','The name must be 2 to 16 letters.');return}
    $('#nkErr').textContent=TT('A guardar…','Saving…');
    let r;try{r=await rpc('gd_nick',{p_id:S.uid,p_secret:S.sec,p_nick:v})}catch(e){r='offline'}
    if(r==='nick_taken'){$('#nkErr').textContent=TT('Esse nome já existe. Escolhe outro.','That name is taken. Pick another.');return}
    if(r!=='ok'){$('#nkErr').textContent=TT('Sem ligação. Tenta mais tarde.','No connection. Try again later.');return}
    S.nick=v;S.autoNick=0;qSetNick(v);save();closeModal();toast(TT('Nome guardado','Name saved'));if(done)done();
  });setTimeout(()=>$('#nkIn')&&$('#nkIn').focus(),50);
}
let lgTab='m',lgApp='all';
function renderLiga(){
  $('#lgT').textContent=TT('Liga','League');
  const d=today();
  $('#lgTabs').innerHTML=[['d',TT('Hoje','Today')],['w',TT('Semana','Week')],['m',monthName(d.slice(0,7)).replace(/ de \d{4}$/,'')],['y',d.slice(0,4)],['v',TT('Vencedores','Winners')]].map(([k,n])=>`<button class="etab${k===lgTab?' on':''}" data-lg="${k}">${esc(n)}</button>`).join('');
  $('#lgApps').innerHTML=[['all',TT('Geral','Overall'),'🏁'],...APPS.map(a=>[a[0],a[1],a[3]])].map(([k,n,e])=>`<button class="etab${k===lgApp?' on':''}" data-ap="${k}" aria-label="${esc(n)}">${e}${k==='all'?' '+esc(n):''}</button>`).join('');
  $('#lgNote').textContent=d<BSTART?TT('Em dezembro as ligas não dão vitórias nem badges. Começam a contar a 1 de janeiro.','In December the leagues give no wins or badges. They start counting on 1 January.'):'';
  $('#lgNote').style.display=d<BSTART?'block':'none';
  loadLiga();
}
$('#lgTabs').onclick=e=>{const b=e.target.closest('[data-lg]');if(!b)return;lgTab=b.dataset.lg;renderLiga()};
$('#lgApps').onclick=e=>{const b=e.target.closest('[data-ap]');if(!b)return;lgApp=b.dataset.ap;renderLiga()};
async function loadLiga(){
  const L=$('#lgList'),me=$('#lgMe');L.innerHTML=`<p class="muted" style="padding:10px">${TT('A carregar…','Loading…')}</p>`;me.style.display='none';
  const mine=n=>S.nick&&n&&n.toLowerCase()===S.nick.toLowerCase();const tab=lgTab,ap=lgApp;
  try{
    if(tab==='v'){const rows=await rpc('gd_winners2',{p_app:ap});if(tab!==lgTab||ap!==lgApp)return;
      const lab=r=>r.kind==='y'?TT('Ano ','Year ')+r.key.slice(0,4):r.kind==='m'?monthName(r.key.slice(0,7)):TT('Semana de ','Week of ')+r.key.slice(8,10)+'/'+r.key.slice(5,7);
      L.innerHTML=rows.length?rows.map(r=>`<button class="rr tile" data-nick="${esc(r.nick)}" style="width:100%;text-align:left"><span class="p g1">${r.kind==='y'?'👑':r.kind==='m'?'🏆':'🥇'}</span><div><b>${esc(r.nick)}</b><small>${esc(lab(r))}</small></div><span class="x">${fmt(r.pts)}</span></button>`).join(''):`<p class="muted" style="padding:10px">${TT('As vitórias começam a contar a 1 de janeiro de 2027. A primeira semana acaba a 10 de janeiro.','Wins start counting on 1 January 2027. The first week ends on 10 January.')}</p>`;return}
    const [f,t]=lgRange(tab);
    const rows=await rpc('gd_board2',{p_app:ap,p_from:f,p_to:t});if(tab!==lgTab||ap!==lgApp)return;
    L.innerHTML=rows.length?rows.map((r,i)=>`<button class="rr tile${mine(r.nick)?' me':''}" data-nick="${esc(r.nick)}" style="width:100%;text-align:left"><span class="p${i<3?' g'+(i+1):''}">${i+1}</span><div><b>${esc(r.nick)}</b><small>${tab==='d'?'':`${r.days} ${r.days==1?TT('dia','day'):TT('dias','days')} · `}${r.ok} ${TT('certas','correct')}${r.secs!=null?` · ⏱️ ${String(r.secs).replace('.',',')} s`:''}</small></div><span class="x">${fmt(r.pts)}</span></button>`).join(''):`<p class="muted" style="padding:10px">${TT('Ainda ninguém. Sê o primeiro!','Nobody yet. Be the first!')}</p>`;
    if(S.uid){const x=(await rpc('gd_board_me',{p_app:ap,p_from:f,p_to:t,p_id:S.uid}))[0];
      if(x&&tab===lgTab&&ap===lgApp){me.innerHTML=`<span>${TT('A tua posição','Your position')}: <b>${x.rk}.º</b> ${TT('de','of')} ${x.n}</span><b>${fmt(x.pts)}</b>`;me.style.display='flex'}}
  }catch(e){L.innerHTML=`<p class="muted" style="padding:10px">${TT('Sem ligação à internet.','No internet connection.')}</p>`}
}
// ---------- dias seguidos ----------
// estatísticas, série e recorde só contam a partir de 1 de janeiro de 2027 (dezembro foi de testes)
const SINCE=()=>today()>='2027-01-01'?'2027-01-01':'0000';const BK=()=>today()>='2027-01-01'?'best27':'best';
function streak(){let d=today();if(!S.days[d])d=addDays(d,-1);let n=0;while(S.days[d]&&d>=SINCE()){n++;d=addDays(d,-1)}return n}
// ---------- menu ----------
let cdT=null;
function renderMenu(){
  clearInterval(cdT);const day=today();const d=S.days[day];const st=streak();
  $('#mT').textContent=TT('Quiz do dia','Daily quiz');$('#mDate').textContent=longDate(day)+' · '+(NQ(day))+' '+TT('perguntas','questions');
  let top;
  if(d)top=`<button class="today tile" id="mRes" style="text-align:left;width:100%"><div class="trow2"><span class="muted">${TT('Hoje','Today')}</span><span class="pts">${fmt(d.pts)}</span></div><div class="trow2">${sqHtml(APPS.flatMap(a=>d.per[a[0]]||[]).slice(0,80))}</div><div class="trow2"><span class="muted" id="mPos">${d.ok}/${d.n} ${TT('certas','correct')}</span><span class="muted">${TT('Próximo em','Next in')} <b class="cd" id="mCd">${hms(toMid())}</b></span></div></button>`;
  else if(S.cur&&S.cur.day===day)top=`<button class="play" id="mPlay">${TT('Continuar','Continue')}<small>${S.cur.i}/${NQ(day)} · ${fmt(S.cur.pts)} ${TT('pontos','points')}</small></button>`;
  else top=`<button class="play" id="mPlay">${TT('Jogar o de hoje','Play today\'s quiz')}<small>${NQ(day)} ${TT('perguntas','questions')} · ${NQ(day)%APPS.length?`${Math.floor(NQ(day)/APPS.length)} ${TT('ou','or')} ${Math.ceil(NQ(day)/APPS.length)}`:NQ(day)/APPS.length} ${TT('de cada quiz','from each quiz')}</small></button>`;
  if(!d)top+=`<p class="muted" style="font-size:13px;text-align:center;margin:8px 6px 0;line-height:1.35">${TT('⚡ A rapidez conta muito: 1000 pontos se respondes logo, 430 aos 10 segundos, 220 aos 20. Querem fazer batota e ir pesquisar? À vontade, que o relógio não perdoa 😉','⚡ Speed counts a lot: 1000 points if you answer at once, 430 after 10 seconds, 220 after 20. Want to cheat and look it up? Go ahead, the clock won\'t forgive you 😉')}</p>`;
  const y=S.days[addDays(day,-1)];
  $('#mBody').innerHTML=top+
   `<div class="stats2"><div class="stat tile"><b>🔥 ${st}</b><span>${TT('Dias seguidos','Day streak')} · ${TT('recorde','best')} ${Math.max(S[BK()]||0,st)}</span></div><button class="stat tile" data-go="liga" id="mLg"><b>—</b><span>${TT('Liga de','League of')} ${esc(monthName(day.slice(0,7)).split(' ')[0])}</span></button></div>`+
   (y&&!d?`<button class="today tile" id="mY" style="text-align:left;width:100%"><div class="trow2"><span class="muted">${TT('Ontem','Yesterday')}</span><b>${fmt(y.pts)}</b></div>${sqHtml(APPS.flatMap(a=>y.per[a[0]]||[]))}</button>`:'')+
   `<div class="mgrid"><button class="mb tile" data-go="liga">${ico('liga')}${TT('Liga','League')}</button><button class="mb tile" data-go="hist">${ico('hist')}${TT('Histórico','History')}</button><button class="mb tile" data-go="stats">${ico('stats')}${TT('Estatísticas','Statistics')}</button><button class="mb tile" data-go="prof">${ico('prof')}${TT('Perfil','Profile')}</button><button class="mb tile" id="mArena">⚔️ Arena</button><a class="mb tile" href="../jogos/" style="color:inherit;text-decoration:none;grid-column:1/-1">${ico('other')}${TT('Outros quizzes','Other quizzes')}</a></div>`+
   `<div class="mfoot"><button class="btn alt" data-go="settings">${TT('Definições','Settings')}</button><button class="btn alt" data-go="help">${TT('Ajuda','Help')}</button></div>`;
  const ar=$('#mArena');if(ar)ar.onclick=()=>modal(`<h2>⚔️ Arena</h2><p>${TT('Em breve: duelos por convite contra outros jogadores, com as perguntas do dia.','Coming soon: invite-only duels against other players, with the daily questions.')}</p><button class="btn" data-m="x">OK</button>`,()=>closeModal());
  const p=$('#mPlay');if(p)p.onclick=()=>(S.cur&&S.cur.day===day)||S.noInfo?startDay():playInfo();const r=$('#mRes');if(r)r.onclick=()=>showResult(day);const yy=$('#mY');if(yy)yy.onclick=()=>showResult(addDays(day,-1));
  if(d)cdT=setInterval(()=>{const e=$('#mCd');if(!e||cur!=='menu'){clearInterval(cdT);return}const s=toMid();e.textContent=hms(s);if(s<=1){clearInterval(cdT);setTimeout(renderMenu,1500)}},1000);
  if(S.nick)rpc('gd_me',{p_id:S.uid,p_month:day.slice(0,7),p_day:day}).then(x=>{const b=$('#mLg b');if(b&&x)b.textContent=x.mpts?`${x.mpos}.º`:'—';const sp=$('#mLg span');if(sp&&x&&x.mpts)sp.textContent=`${TT('Liga','League')} · ${fmt(x.mpts)} · ${x.mn} ${TT('jogadores','players')}`;const mp=$('#mPos');if(mp&&x&&x.dpos&&d)mp.textContent=`${d.ok}/${d.n} · ${x.dpos}.º ${TT('hoje','today')}`}).catch(()=>{});
}
// ---------- histórico ----------
let hsM=null;
function renderHist(){
  $('#hsT').textContent=TT('Histórico','History');
  const day=today();if(!hsM)hsM=day.slice(0,7);
  $('#hsM').textContent=monthName(hsM);
  const [Y,M]=hsM.split('-').map(Number);const first=new Date(Date.UTC(Y,M-1,1));const nd=new Date(Date.UTC(Y,M,0)).getUTCDate();const off=(first.getUTCDay()+6)%7;
  const dws=LANG==='en'?['M','T','W','T','F','S','S']:['S','T','Q','Q','S','S','D'];
  let h=dws.map(x=>`<span class="dw">${x}</span>`).join('')+'<span></span>'.repeat(off);
  let tot=0,n=0,best=0;
  for(let i=1;i<=nd;i++){const k=`${hsM}-${String(i).padStart(2,'0')}`;const d=S.days[k];if(d){tot+=d.pts;n++;best=Math.max(best,d.pts)}
    h+=`<button class="${d?'pl':''}${k===day?' td':''}" data-d="${k}"${!d?' disabled':''}>${i}${d?`<small>${d.pts>=10000?Math.round(d.pts/1000)+'k':fmt(d.pts)}</small>`:''}</button>`}
  $('#hsCal').innerHTML=h;
  $('#hsSum').innerHTML=`<div class="stats2"><div class="stat tile"><b>${n}</b><span>${TT('dias jogados','days played')}</span></div><div class="stat tile"><b>${fmt(tot)}</b><span>${TT('pontos no mês','points this month')}</span></div><div class="stat tile"><b>${n?fmt(Math.round(tot/n)):'—'}</b><span>${TT('média por dia','average per day')}</span></div><div class="stat tile"><b>${best?fmt(best):'—'}</b><span>${TT('melhor dia','best day')}</span></div></div>`;
  $('#hsNext').disabled=hsM>=day.slice(0,7);$('#hsNext').style.opacity=hsM>=day.slice(0,7)?.3:1;
}
$('#hsCal').onclick=e=>{const b=e.target.closest('[data-d]');if(b&&S.days[b.dataset.d])showResult(b.dataset.d)};
const mAdd=(m,n)=>{const [y,mm]=m.split('-').map(Number);const d=new Date(Date.UTC(y,mm-1+n,1));return d.toISOString().slice(0,7)};
$('#hsPrev').onclick=()=>{hsM=mAdd(hsM,-1);renderHist()};$('#hsNext').onclick=()=>{if(hsM<today().slice(0,7)){hsM=mAdd(hsM,1);renderHist()}};
// ---------- estatísticas ----------
function renderStats(){
  $('#stT').textContent=TT('Estatísticas','Statistics');
  const ds=Object.entries(S.days).filter(([k])=>k>=SINCE());const tot=ds.reduce((s,[,d])=>s+d.pts,0);const best=ds.reduce((b,[k,d])=>d.pts>b[1]?[k,d.pts]:b,[null,0]);
  const acc={};APPS.forEach(a=>acc[a[0]]=[0,0]);ds.forEach(([,d])=>APPS.forEach(([k])=>{const a=d.per[k]||[];acc[k][0]+=a.filter(Boolean).length;acc[k][1]+=a.length}));
  const okAll=ds.reduce((s,[,d])=>s+d.ok,0),nAll=ds.reduce((s,[,d])=>s+d.n,0);
  $('#stBody').innerHTML=`<div class="stats2"><div class="stat tile"><b>${ds.length}</b><span>${TT('dias jogados','days played')}</span></div><div class="stat tile"><b>${nAll?Math.round(okAll/nAll*100):0}%</b><span>${TT('certas','correct')}</span></div><div class="stat tile"><b>🔥 ${Math.max(S[BK()]||0,streak())}</b><span>${TT('maior sequência','longest streak')}</span></div><div class="stat tile"><b>${ds.length?fmt(Math.round(tot/ds.length)):'—'}</b><span>${TT('média por dia','average per day')}</span></div></div>`+
   `<div class="tile acct"><b style="font-family:var(--fh);font-size:17px">${TT('Por quiz','By quiz')}</b>${APPS.map(([k,n,c])=>{const p=acc[k][1]?Math.round(acc[k][0]/acc[k][1]*100):0;return `<div class="qbar"><span>${esc(n)}</span><div class="b"><i style="width:${p}%;background:${c}"></i></div><b>${acc[k][1]?p+'%':'—'}</b></div>`}).join('')}</div>`+
   (best[0]?`<button class="tile acct" id="stBest" style="text-align:left"><span class="muted">${TT('Melhor dia','Best day')}</span><b style="font-size:20px">${fmt(best[1])} · ${esc(longDate(best[0]))}</b></button>`:'')+
   `<div class="tile acct"><span class="muted">${TT('Pontos desde sempre','All-time points')}</span><b style="font-size:20px">${fmt(tot)}</b></div>`;
  const b=$('#stBest');if(b)b.onclick=()=>showResult(best[0]);
  if(today()<'2027-01-01'){const n=document.createElement('p');n.className='muted';n.style.cssText='font-size:13px;margin:0 0 4px;text-align:center';n.textContent=TT('Dezembro é de testes: a 1 de janeiro as estatísticas, a série de dias e o recorde recomeçam do zero.','December is a test month: on 1 January stats, streak and record start again from zero.');$('#stBody').prepend(n)}
  if(S.nick){const x=document.createElement('button');x.className='btn';x.textContent=TT('Ver o meu perfil completo','See my full profile');x.style.marginTop='4px';x.onclick=()=>showProfile(S.nick);$('#stBody').prepend(x)}
}
// ---------- perfil e conta (a mesma de todos os quizzes) ----------
const AUTH={get(){return qAuthGet('gd')},set(v){qAuthSet('gd',v)}};
async function authReq(path,body){const r=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||('erro '+r.status));return j}
const keepAuth=j=>{AUTH.set({at:j.access_token,rt:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,email:j.user&&j.user.email,uid:j.user&&j.user.id})};
async function token(){let a=AUTH.get();if(!a)return null;if(Date.now()>a.exp){try{keepAuth(await authReq('token?grant_type=refresh_token',{refresh_token:a.rt}));a=AUTH.get()}catch(e){return null}}return a}
async function cloudSave(now){const a=await token();if(!a||!SYNCED)return;
  try{await fetch(SB+'/rest/v1/gd_saves',{method:'POST',headers:{apikey:SBK,Authorization:'Bearer '+a.at,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:a.uid,save:S,updated_at:new Date().toISOString()})})}catch(e){}}
let SYNCED=false;
async function afterLogin(silent){const a=await token();if(!a){SYNCED=true;return}let okk=false;
  try{const r=await fetch(SB+'/rest/v1/gd_saves?select=save&user_id=eq.'+a.uid,{headers:{apikey:SBK,Authorization:'Bearer '+a.at}});if(!r.ok)return;okk=true;const c=(await r.json())[0];
    if(c&&c.save){const cs=c.save;S.days={...(cs.days||{}),...S.days};S.err=(S.err||[]).concat(cs.err||[]).slice(0,80);S.best=Math.max(S.best||0,cs.best||0);S.best27=Math.max(S.best27||0,cs.best27||0);if(cs.uid&&cs.sec){S.uid=cs.uid;S.sec=cs.sec;if(cs.nick)S.nick=cs.nick}
      if(cs.since&&cs.since<S.since)S.since=cs.since;for(const k in S.days)delete S.days[k].sent}}catch(e){}
  if(!okk)return;SYNCED=true;save();await cloudSave(true);for(const k of Object.keys(S.days).slice(-2))submit(k);if(!silent)toast(TT('Conta ligada.','Account linked.'));if(cur==='menu')renderMenu()}
function authForm(mode){
  modal(`<h2>${mode==='up'?TT('Criar conta','Create account'):TT('Entrar','Sign in')}</h2><p class="muted" style="font-size:13px">${TT('É a mesma conta de todos os quizzes.','It is the same account for all the quizzes.')}</p><input id="auE" type="email" placeholder="Email" autocomplete="email"><input id="auP" type="password" placeholder="${TT('Palavra-passe (mín. 6)','Password (min. 6)')}"><p id="auErr" style="min-height:1.2em"></p><button class="btn" data-m="ok">${mode==='up'?TT('Criar conta','Create account'):TT('Entrar','Sign in')}</button><button class="btn alt" data-m="x">${TT('Cancelar','Cancel')}</button>`,async m=>{
    if(m==='x'){closeModal();return}const em=$('#auE').value.trim(),pw=$('#auP').value;
    if(!/^\S+@\S+\.\S+$/.test(em)||pw.length<6){$('#auErr').textContent=TT('Email válido e palavra-passe com pelo menos 6 caracteres.','A valid email and a password with at least 6 characters.');return}
    $('#auErr').textContent=TT('A ligar…','Connecting…');
    try{if(mode==='up'){const j=await authReq('signup?redirect_to='+encodeURIComponent(location.origin+location.pathname),{email:em,password:pw});if(!j.access_token){$('#auErr').textContent=TT('Enviámos um email de confirmação. Confirma e depois carrega em Entrar.','We sent you a confirmation email. Confirm it and then tap Sign in.');return}keepAuth(j)}
      else keepAuth(await authReq('token?grant_type=password',{email:em,password:pw}));closeModal();await afterLogin();renderProf()}
    catch(e){$('#auErr').textContent=/invalid/i.test(e.message)?TT('Email ou palavra-passe errados.','Wrong email or password.'):/confirm/i.test(e.message)?TT('Ainda não confirmaste o email.','You haven\'t confirmed your email yet.'):/registered|exists/i.test(e.message)?TT('Esse email já tem conta. Carrega em Entrar.','That email already has an account. Tap Sign in.'):TT('Erro: ','Error: ')+e.message}});
}
function renderProf(){
  $('#pfT').textContent=TT('Perfil','Profile');const au=AUTH.get();
  $('#pfBody').innerHTML=`<div class="tile acct"><span class="muted">${TT('Nome na liga','League name')}</span><b style="font-size:22px;font-family:var(--fh)">${esc(S.nick||TT('Ainda sem nome','No name yet'))}</b><div class="row"><button class="btn alt" id="pfNick">${TT('Mudar','Change')}</button></div></div>
   <div class="tile acct"><b style="font-family:var(--fh);font-size:17px">${TT('Conta','Account')}</b>${au?`<span>${TT('Entraste como','Signed in as')} <b>${esc(au.email)}</b>. ${TT('Os resultados ficam guardados na conta.','Your results are saved to the account.')}</span><div class="row"><button class="btn alt" id="pfOut">${TT('Sair da conta','Sign out')}</button></div>`:`<span class="muted">${TT('Opcional: a mesma conta de todos os quizzes, para continuares noutro telemóvel.','Optional: the same account for all the quizzes, to carry on on another phone.')}</span><div class="row"><button class="btn" id="pfUp">${TT('Criar conta','Create account')}</button><button class="btn alt" id="pfIn">${TT('Entrar','Sign in')}</button></div>`}</div>`+qOthersHtml('gd');
  $('#pfNick').onclick=()=>askNick(renderProf);
  if(au){$('#pfOut').onclick=()=>{qAuthSet('gd',null);renderProf();toast(TT('Saíste da conta.','Signed out.'))};token().then(t=>qOthersCloud('gd',SB,SBK,t))}
  else{$('#pfUp').onclick=()=>authForm('up');$('#pfIn').onclick=()=>authForm('in')}
}
// ---------- definições e ajuda ----------
const theme=()=>{try{return localStorage.getItem('gd_theme')||'dark'}catch(e){return'dark'}};
function applyTheme(t){if(t==='light')document.documentElement.dataset.theme='light';else delete document.documentElement.dataset.theme}
applyTheme(theme());
function renderSettings(){
  $('#sgT').textContent=TT('Definições','Settings');
  $('#sgBody').innerHTML=`<div class="tile acct"><span>${TT('Aspeto','Appearance')}</span><div class="row"><button class="btn${theme()==='dark'?'':' alt'}" data-th="dark">${TT('Escuro','Dark')}</button><button class="btn${theme()==='light'?'':' alt'}" data-th="light">${TT('Claro','Light')}</button></div></div>
  <div class="tile acct"><span>${TT('Língua','Language')}</span><div class="row"><button class="btn${LANG==='pt'?'':' alt'}" data-lang="pt">Português</button><button class="btn${LANG==='en'?'':' alt'}" data-lang="en">English</button></div><small class="muted">${TT('Vale para todos os quizzes.','Applies to all the quizzes.')}</small></div>
  <div class="tile acct"><span>${TT('Nome na liga','League name')}: <b>${esc(S.nick||'—')}</b></span><div class="row"><button class="btn alt" id="sgNick">${TT('Mudar','Change')}</button></div></div>`;
  $('#sgBody').onclick=e=>{const t=e.target.closest('[data-th]');if(t){try{localStorage.setItem('gd_theme',t.dataset.th)}catch(x){}applyTheme(t.dataset.th);renderSettings();return}
    const l=e.target.closest('[data-lang]');if(l&&l.dataset.lang!==LANG){qSetLang('gd',l.dataset.lang);location.reload()}};
  $('#sgNick').onclick=()=>askNick(renderSettings);
}
function renderHelp(){
  $('#hpT').textContent=TT('Ajuda','Help');
  $('#hpBody').innerHTML=LANG==='en'?`<h3>How it works</h3><p>Every day there is a new quiz with 50 questions: 5 or 6 from each quiz (Portugal, World, Arts, Music, Movies, Science, History, Sport and Culture). Everyone gets the same questions. A new quiz starts at midnight (Lisbon time).</p><p>You only get one go per day. If you leave halfway, you carry on where you were, but the question that was on screen counts as wrong.</p><h3>Points</h3><p>Only correct answers score, and speed matters a lot: up to 1 000 points if you answer at once, about 650 after 5 seconds, 430 after 10 and 220 after 20 (60 seconds per question). There are no hints. Questions get harder as you go: 4, then 6, then 8 options.</p><h3>League</h3><p>The points of every day add up in the monthly league. On the 1st, a new league starts. Pick a name to enter.</p><h3>Extras</h3><p>Each correct answer also gives XP in the quiz the question comes from.</p>`
   :`<h3>Como funciona</h3><p>Todos os dias há um quiz novo com 50 perguntas: 5 ou 6 de cada quiz (Portugal, Mundo, Artes, Música, Cinema, Ciências, História, Desporto e Cultura). As perguntas são iguais para todos. Muda à meia-noite (hora de Lisboa).</p><p>Só há uma tentativa por dia. Se saíres a meio, continuas onde ias, mas a pergunta que estava no ecrã conta como errada.</p><h3>Pontos</h3><p>Só as certas contam, e a rapidez pesa muito: até 1 000 pontos se respondes logo, cerca de 650 aos 5 segundos, 430 aos 10 e 220 aos 20 (60 segundos por pergunta). Não há pistas. As perguntas ficam mais difíceis ao longo do jogo: 4, depois 6 e depois 8 opções.</p><h3>Liga</h3><p>Os pontos de todos os dias somam-se na liga do mês. No dia 1 começa uma liga nova. Para entrar, escolhe um nome.</p><h3>Extras</h3><p>Cada resposta certa dá também XP no quiz de onde vem a pergunta.</p>`;
}
// ---------- arranque ----------
window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
$('#qNextT').textContent=TT('Continuar','Continue');$('#rShare').textContent=TT('Partilhar resultado','Share result');$('#rRev').textContent=TT('Ver respostas','See answers');$('#rMenu').textContent='Menu';$('#rvT').textContent=TT('Respostas','Answers');
save();renderMenu();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gd',Object.keys(S.days).length>0,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
for(const k of Object.keys(S.days).sort().slice(-2))submit(k);
try{document.documentElement.style.setProperty('--tz',{p:.88,n:1,g:1.14,mg:1.3}[localStorage.getItem('q_txt')||'n']||1)}catch(e){}
window.__D={S:()=>S,G:()=>G,startDay,answer:v=>answer(v),next,loadDay,today,go};
}
