// ================= ENCICLOPÉDIA =================
const TABS=()=>[['pai',TT('Países','Countries')],['ter',TT('Territórios','Territories')],['reg',TT('Regiões','Regions')],['cid',TT('Cidades','Cities')],['mon',TT('Monumentos','Landmarks')],['une','UNESCO'],['par',TT('Parques','Parks')],['cat',TT('Cataratas','Waterfalls')],['vul',TT('Vulcões','Volcanoes')],['pic',TT('Montanhas','Mountains')],['cor',TT('Cordilheiras','Ranges')],['rio',TT('Rios','Rivers')],['lag',TT('Lagos','Lakes')],['mar',TT('Mares e golfos','Seas and gulfs')],['est',TT('Estreitos','Straits')],['ilh',TT('Ilhas','Islands')],['des',TT('Desertos','Deserts')]];
let eTab='pai';
function drawTabs(){$('#eTabs').innerHTML=TABS().map(t=>`<button class="etab${t[0]===eTab?' on':''}" data-et="${t[0]}">${t[1]}</button>`).join('')}
drawTabs();
$('#eTabs').onclick=e=>{const b=e.target.closest('.etab');if(!b)return;eTab=b.dataset.et;$$('#eTabs .etab').forEach(x=>x.classList.toggle('on',x===b));$('#eSearch').value='';renderList()};
$('#eSearch').oninput=renderList;
const row=(e,title,sub,img)=>`<button class="it tile" data-e="${esc(e)}">${img||'<span class="ph"></span>'}<div><b>${esc(title)}</b><span>${esc(sub)}</span></div></button>`;
const srt=a=>a.slice().sort((x,y)=>nm(x).localeCompare(nm(y),LANG));
const ENC={ilh:()=>NA('isl').concat(NA('arc'),NA('pen')),mar:()=>NA('sea').concat(NA('gul')),est:()=>NA('str').concat(PHS.can||[]),pic:()=>NA('pk'),cor:()=>NA('rng'),rio:()=>NA('riv'),lag:()=>NA('lak'),des:()=>NA('des')};
function renderList(){
  const s=normFull($('#eSearch').value);const f=n=>!s||normFull(n).includes(s);let h='';const MAX=300;
  const fl=(u)=>`<img src="${u}" alt="" loading="lazy" onerror="this.remove()">`;
  if(eTab==='pai')h=srt(C).filter(c=>f(nm(c))).map(c=>row('pai:'+c.id,nm(c),L2(c.con),fl(cleanImg(c.id,'f')))).join('');
  if(eTab==='ter')h=srt(TER).filter(c=>f(nm(c))).map(c=>row('pai:'+c.id,nm(c),cn(c.sov),c.fl?fl(cleanImg(c.id,'f')):'')).join('');
  if(eTab==='reg')h=REG.filter(r=>f(nm(r)+' '+cn(r.c))).sort((a,b)=>b.sl-a.sl).slice(0,MAX).map(r=>row('reg:'+r.id,nm(r),cn(r.c),r.fl?fl(rflagUrl(r.id)):'')).join('');
  if(eTab==='cid')h=CIT.filter(x=>f(nm(x)+' '+cn(x.c))).slice(0,MAX).map(x=>row('cid:'+x.id,nm(x),cn(x.c)+' · '+fmt(x.pop),x.fl?fl(cflagUrl(x.id)):'')).join('');
  const phRow=k=>srt((PHS[k]||[]).filter(p=>p.ph&&p.k!=='glac')).filter(p=>f(nm(p))).map(p=>row('pho:'+p.id,nm(p),csTxt(p.cs),`<img src="${photoUrl(p.id)}" alt="" loading="lazy" style="object-fit:cover;border-radius:6px">`)).join('');
  if(eTab==='mon')h=phRow('monu');if(eTab==='une')h=phRow('unes');if(eTab==='par')h=phRow('parq');if(eTab==='cat')h=phRow('cata');
  if(eTab==='vul')h=srt(PHS.vulc||[]).filter(p=>f(nm(p))).map(p=>row('pho:'+p.id,nm(p),csTxt(p.cs),p.ph?`<img src="${photoUrl(p.id)}" alt="" loading="lazy" style="object-fit:cover;border-radius:6px">`:'')).join('');
  if(ENC[eTab])h=srt(ENC[eTab]()).filter(p=>f(nm(p))).map(p=>row('nat:'+p.id,nm(p),csTxt(p.cs)+(p.alt?' · '+fmt(p.alt)+' m':''))).join('');
  $('#eList').innerHTML=h||`<p class="muted" style="font-weight:700">${TT('Nada encontrado.','Nothing found.')}</p>`;
}
const dl=rows=>`<dl class="facts tile">${rows.filter(r=>r[1]!=null&&r[1]!=='').map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const vbox=h=>`<div class="smap tile">${h}</div>`;
const wiki=t=>`<a class="lnk" href="https://${LANG}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(t)}" target="_blank" rel="noopener">${TT('Ler na Wikipédia ›','Read on Wikipedia ›')}</a>`;
$('#eList').onclick=async e=>{
  const b=e.target.closest('.it');if(!b)return;const[t,id]=b.dataset.e.split(/:(.*)/s);let title='',h='';
  if(t==='pai'){const c=byC[id];title=nm(c);
    h=`<div class="pics"><figure class="tile">${cleanTag(c.id,'f')}<figcaption>${TT('Bandeira','Flag')}</figcaption></figure>${c.coa?`<figure class="tile">${cleanTag(c.id,'c')}<figcaption>${TT('Brasão','Coat of arms')}</figcaption></figure>`:''}</div>`+vbox(drawCMap(c.id,2))+
    dl([[TT('Pertence a','Belongs to'),c.sov?esc(cn(c.sov)):null],[TT('Capital','Capital'),esc(((c.cap&&(c.cap[LANG]||c.cap.pt))||[]).join(' / '))],[TT('Continente','Continent'),c.con?esc(L2(c.con)):null],[TT('População','Population'),c.pop?fmt(c.pop):null],[TT('Área','Area'),c.area?fmt(c.area)+' km²':null],[TT('Moeda','Currency'),c.cur?esc(((c.cur[LANG]||c.cur.pt)||[]).join(', ')):null],[TT('Línguas','Languages'),c.lan?esc(((c.lan[LANG]||c.lan.pt)||[]).join(', ')):null],[TT('Vizinhos','Neighbours'),c.nb&&c.nb.length?esc(c.nb.map(cn).join(', ')):null],[TT('Ponto mais alto','Highest point'),c.hp?esc(nm(c.hp))+' · '+fmt(c.hp.alt)+' m':null]])+wiki(nm(c))}
  if(t==='reg'){const r=REG.find(x=>x.id===id);title=nm(r);await loadRG([r.c]);
    h=(r.fl?`<div class="pics"><figure class="tile"><img src="${rflagUrl(r.id)}" alt=""><figcaption>${TT('Bandeira','Flag')}</figcaption></figure></div>`:'')+vbox(drawRMap(r.id,r.c))+dl([[TT('País','Country'),esc(cn(r.c))],[TT('Capital','Capital'),r.cap?esc(L2(r.cap)):null],[TT('Tipo','Type'),r.ty?esc(L2(r.ty)):null]])+wiki(nm(r))}
  if(t==='cid'){const x=CIT.find(y=>y.id===id);title=nm(x);
    h=(x.fl?`<div class="pics"><figure class="tile"><img src="${cflagUrl(x.id)}" alt=""><figcaption>${TT('Bandeira','Flag')}</figcaption></figure></div>`:'')+vbox(drawPoint(x.lon,x.lat,2))+dl([[TT('País','Country'),esc(cn(x.c))],[TT('População','Population'),fmt(x.pop)]])+wiki(nm(x))}
  if(t==='pho'){const p=PH[id]||(PHS.vulc||[]).find(x=>x.id===id);title=nm(p);
    h=(p.ph?`<div class="tile" style="padding:6px;flex:none"><img src="${photoUrl(p.id)}" alt="" style="width:100%;max-height:260px;object-fit:contain;display:block"></div><p class="tdesc" style="font-size:12px">${TT('Foto','Photo')}: Wikimedia Commons${p.ph?` · <a class="lnk" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.ph)}" target="_blank" rel="noopener">${TT('autor e licença','author and licence')}</a>`:''}</p>`:'')+
    (p.lon!=null?vbox(drawPoint(p.lon,p.lat,2)):'')+dl([[TT('País','Country'),esc(csTxt(p.cs))],[TT('Altitude','Elevation'),p.alt?fmt(p.alt)+' m':null],[TT('Desde','Since'),p.y||null]])+wiki(nm(p))}
  if(t==='nat'){let k=null,p=null;for(const kk of ['isl','arc','pen','sea','gul','str','pk','rng','riv','lak','des']){p=NA(kk).find(x=>x.id===id);if(p){k=kk;break}}if(!p){p=(PHS.can||[]).find(x=>x.id===id);k='can'}if(!p)return;title=nm(p);
    // mapas novos (imagens) onde já existem; os outros temas continuam com o desenho antigo
    const IMF={riv:'rios',lak:'lago',des:'dese',sea:'mare',gul:'mare',str:'estr',can:'estr'};
    if(k==='pk'){try{TP.pico.items()}catch(e){}}
    const v=k==='pk'?`<div class="lmap" data-k="pico" data-id="${pkKey(id)}" style="aspect-ratio:960/660;height:auto"></div>`:IMF[k]&&p.k!=='ocean'?`<div class="lmap" data-k="${IMF[k]}" data-id="${id}" style="aspect-ratio:960/660;height:auto"></div>`:IMF[k]&&p.k!=='ocean'?`<img src="img/map/${IMF[k]}/${id}.webp" alt="" style="width:100%;height:auto;aspect-ratio:960/660;object-fit:contain;align-self:center;display:block;border-radius:8px">`:k==='riv'?drawLine('riv',id):k==='pk'||k==='can'||!p.p?drawPoint(p.lon,p.lat,2):drawPoly(k,id);
    h=((IMF[k]&&p.k!=='ocean')||k==='pk'?`<div class="tile" style="padding:6px;flex:none">${v}</div>`:vbox(v))+dl([[TT('Países','Countries'),esc(csTxt(p.cs))||null],[TT('Altitude','Elevation'),p.alt?fmt(p.alt)+' m':null],[TT('Desagua','Flows into'),p.m?esc(L2(p.m)):null]])+wiki(nm(p))}
  $('#sTitle').textContent=title;$('#sBody').innerHTML=h;go('sheet');$$('#sBody .lmap').forEach(el=>{const b=el.parentElement;b.style.position='relative';setupZoom(b)});
};

// ================= LÍNGUA (botões nas definições) =================
function setLang(l){qSetLang('gw',l);location.reload()}
$$('[data-lang]').forEach(b=>{b.classList.toggle('on',b.dataset.lang===LANG);b.onclick=()=>{if(b.dataset.lang!==LANG)setLang(b.dataset.lang)}});

window.addEventListener('error',e=>toast(TT('Erro: ','Error: ')+(e.message||'?')));
if(!S.since)S.since=today();if(!S.nick&&qNick())S.nick=qNick();ensureSets();fixSets();fixPuzzle();save();
if(AUTH.get())afterLogin(true);else SYNCED=true;
qNag('gw',(S.xp||0)>=20000,()=>modal(qNagHtml(LANG==='en'),mm=>{closeModal();if(mm==='up')authForm('up');else if(mm==='in')authForm('in')}));
try{const P=JSON.parse(localStorage.getItem('q_pend')||'{}');const n=P['gw'];if(n>0){delete P['gw'];localStorage.setItem('q_pend',JSON.stringify(P));addXP(n);save();setTimeout(()=>toast('+'+fmt(n)+' XP · '+TT('Quiz do dia','Daily quiz')),1200)}}catch(e){}

$$('[data-ico]').forEach(e=>{e.innerHTML=ICO[e.dataset.ico]});ensureQuests();checkAch();renderMenu();
if(S.nick||(S.xp||0)>0)submitScore();
window.__cloud=()=>cloudSave();
window.__T={label,cleanTag:typeof cleanTag!=='undefined'?cleanTag:null,drawVis,showQ:()=>showQ(),T,TP,groups,S:()=>S,startGame,startTrain,startBonus,go,buildQs,answer:v=>answer(v),G:()=>G,lvlInfo,drawVis,loadRG,RG,LANG,GEO,NAT};
}
