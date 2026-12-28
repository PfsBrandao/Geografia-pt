// ================= DADOS =================
const D=MUS;
const CEN={'Portugal':'Portugal','Espanha':'Spain','França':'France','Itália':'Italy','Alemanha':'Germany','Reino Unido':'United Kingdom','Irlanda':'Ireland','Países Baixos':'Netherlands','Bélgica':'Belgium','Suíça':'Switzerland','Áustria':'Austria','Suécia':'Sweden','Noruega':'Norway','Dinamarca':'Denmark','Finlândia':'Finland','Islândia':'Iceland','Grécia':'Greece','Turquia':'Turkey','Israel':'Israel','Rússia':'Russia','Ucrânia':'Ukraine','Polónia':'Poland','Sérvia':'Serbia','Croácia':'Croatia','Roménia':'Romania','Bulgária':'Bulgaria','Estónia':'Estonia','Letónia':'Latvia','Luxemburgo':'Luxembourg','Mónaco':'Monaco','Jugoslávia':'Yugoslavia','Azerbaijão':'Azerbaijan','Egito':'Egypt','Marrocos':'Morocco','Argélia':'Algeria','Tunísia':'Tunisia','Líbano':'Lebanon','Síria':'Syria','Irão':'Iran','Índia':'India','Paquistão':'Pakistan','China':'China','Japão':'Japan','Taiwan':'Taiwan','Mongólia':'Mongolia','Cuba':'Cuba','México':'Mexico','Argentina':'Argentina','Chile':'Chile','Peru':'Peru','Bolívia':'Bolivia','Colômbia':'Colombia','Guatemala':'Guatemala','Brasil':'Brazil','Estados Unidos':'United States','Canadá':'Canada','Austrália':'Australia','Nova Zelândia':'New Zealand','Jamaica':'Jamaica','Mali':'Mali','Senegal':'Senegal','Nigéria':'Nigeria','Cabo Verde':'Cape Verde','Angola':'Angola','África do Sul':'South Africa','Escócia':'Scotland','Eslováquia':'Slovakia','Ilhas Faroé':'Faroe Islands','Lituânia':'Lithuania','Eslovénia':'Slovenia','Hungria':'Hungary','Chéquia':'Czechia','República Checa':'Czech Republic','Macedónia do Norte':'North Macedonia','Montenegro':'Montenegro','Bósnia e Herzegovina':'Bosnia and Herzegovina','Albânia':'Albania','Moldávia':'Moldova','Arménia':'Armenia','Geórgia':'Georgia','Bielorrússia':'Belarus','Chipre':'Cyprus','Malta':'Malta','São Marino':'San Marino','Andorra':'Andorra','Austrália ':'Australia','Coreia do Sul':'South Korea','Venezuela':'Venezuela','Uruguai':'Uruguay','Porto Rico':'Puerto Rico','República Dominicana':'Dominican Republic','Gana':'Ghana','Quénia':'Kenya','Moçambique':'Mozambique','Guiné-Bissau':'Guinea-Bissau','São Tomé e Príncipe':'São Tomé and Príncipe','Timor-Leste':'East Timor','Indonésia':'Indonesia','Filipinas':'Philippines','Tailândia':'Thailand','Vietname':'Vietnam','Arábia Saudita':'Saudi Arabia','Etiópia':'Ethiopia','Costa do Marfim':'Ivory Coast','Camarões':'Cameroon','RD Congo':'DR Congo','Congo':'Congo','Trinidad e Tobago':'Trinidad and Tobago','Equador':'Ecuador','Panamá':'Panama','Costa Rica':'Costa Rica','Honduras':'Honduras','Nicarágua':'Nicaragua','El Salvador':'El Salvador','Paraguai':'Paraguay','Bahamas':'Bahamas','Haiti':'Haiti','Barbados':'Barbados','Gales':'Wales','Inglaterra':'England','Coreia do Norte':'North Korea','Iraque':'Iraq','Kosovo':'Kosovo','Cazaquistão':'Kazakhstan','Singapura':'Singapore','Malásia':'Malaysia','Bangladesh':'Bangladesh','Nepal':'Nepal','Sri Lanka':'Sri Lanka','Islândia ':'Iceland','Liechtenstein':'Liechtenstein','Vaticano':'Vatican City','Checoslováquia':'Czechoslovakia','União Soviética':'Soviet Union','Alemanha Ocidental':'West Germany','Sérvia e Montenegro':'Serbia and Montenegro'};
const CE=c=>LANG==='en'&&CEN[c]||c;
const TEN={rock:'Rock',pop:'Pop',metal:'Metal',punk:'Punk',indie:'Indie and alternative',hiphop:'Hip-hop and rap',electro:'Electronic and dance',soul:'Soul, R&B and funk',jazz:'Jazz and blues',reggae:'Reggae',country:'Country and folk',disco:'Disco',asia:'K-pop and J-pop',franca:'French music',italia:'Italian music',latina:'Latin music',brasil:'Brazilian music',africa:'African music',fado:'Fado',ptrock:'Portuguese pop and rock',pthiphop:'Portuguese hip-hop',ptatual:'Portuguese music today',ptintervencao:'Protest songs',ptpopular:'Portuguese popular music',classica:'Classical music',trilhas:'Soundtracks',mundo:'World music',ev:'Eurovision',fc:'Festival da Canção',hinos:'National anthems'};
if(LANG==='en')D.TOP.forEach(t=>{if(TEN[t.id])t.t=TEN[t.id]});
const TOPD={};D.TOP.forEach(t=>{TOPD[t.id]=t});
// item: [id, título, artista, capa sem texto, título pode ser pergunta, extra (país/filme), ano]
const ITEMS=id=>(TOPD[id]?TOPD[id].it:[]).map(r=>({id:String(r[0]),t:id==='hinos'?CE(r[1]):r[1],a:r[2],cov:r[3],ct:r[4],x:(id==='mundo'||id==='ev'||id==='hinos')?CE(r[5]):r[5],y:r[6],co:r[7]||null,n:{pt:r[1],en:r[1]}}));
const ARTS={};D.TOP.forEach(t=>(t.arts||[]).forEach(a=>{ARTS[a[0]]={id:String(a[0]),n:{pt:a[1],en:a[1]},pic:a[2],g:t.id}}));
// perfil, memória e puzzle usam as fotos dos artistas
const RANK=Object.values(ARTS).filter(a=>a.pic&&!/\/artist\/\/|images\/artist\/\//.test(a.pic)).map(a=>({id:a.id,n:a.n,pic:a.pic,con:{pt:TOPD[a.g].t,en:TOPD[a.g].t}}));
const CN=()=>RANK.map(nm);
const byId={};RANK.forEach(r=>{byId[r.id]=r});
const byName={};RANK.forEach(r=>{byName[r.n.pt]=r});
const hasImg=(m,k)=>k!=='c'&&!!(byId[m.id]&&byId[m.id].pic);
const cleanImg=(id,k)=>byId[id]&&k!=='c'?byId[id].pic:null;
const imgUrl=cleanImg;
const cleanTag=(id,k)=>{const u=cleanImg(id,k);return u?`<img src="${u}" alt="" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=imgmiss>—</div>'">`:'<div class="imgmiss">—</div>'};
const imgTag=cleanTag;
const photoUrl=id=>byId[id]?byId[id].pic:'';
const PHOTOS=RANK.slice().sort((a,b)=>0).filter((_,i)=>i<400).map(a=>({id:a.id,n:a.n,cat:'art',get mn(){return a.con.pt},get d(){return ''},au:'',li:'https://www.deezer.com/artist/'+a.id}));
const PH={};PHOTOS.forEach(p=>{PH[p.id]=p});
const RG={};async function loadRG(){}
function setupZoom(){}
const imgV=u=>`<img src="${u}" alt="" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=imgmiss>Imagem indisponível</div>'">`;
// ================= LEITOR DE ÁUDIO (amostras de 30 s da Deezer) =================
const AU=new Audio();AU.preload='auto';let AUq=null,AUraf=0,AUn=0;
const WV=[30,55,80,45,90,60,35,70,95,50,40,75,85,45,60,30,65,90,55,35,70,45,80,40,62,48,72,38];
function drawVis(v){if(!v)return'';if(v.t==='img')return imgV(v.u);if(v.t==='photo')return imgV(photoUrl(v.id));
  if(v.t==='aud')return`<div class="mp" id="mp"><button class="pl" id="mpB" aria-label="Ouvir a amostra"><svg viewBox="0 0 24 24" width="34" height="34"><path id="mpI" d="M8 5v14l11-7z" fill="currentColor"/></svg></button><div class="wv" id="mpW">${WV.map(h=>`<i style="height:${h}%"></i>`).join('')}</div><small id="mpT">A carregar…</small></div>`;return''}
function jsonp(url){return new Promise((ok,ko)=>{const cb='dzcb'+(++AUn);const s=document.createElement('script');const tm=setTimeout(()=>{cl();ko(new Error('tempo'))},9000);
  function cl(){clearTimeout(tm);delete window[cb];s.remove()}window[cb]=d=>{cl();ok(d)};s.src=url+(url.includes('?')?'&':'?')+'output=jsonp&callback='+cb;s.onerror=()=>{cl();ko(new Error('rede'))};document.head.appendChild(s)})}
const fmtT=s=>'0:'+String(Math.floor(s)).padStart(2,'0');
function audUI(){const b=$('#mpI'),t=$('#mpT'),w=$('#mpW');if(!b)return;
  const p=AU.duration?AU.currentTime/AU.duration:0;b.setAttribute('d',AU.paused?'M8 5v14l11-7z':'M7 5h4v14H7zM13 5h4v14h-4z');
  if(t&&AU.src&&!AUq.err)t.textContent=fmtT(AU.currentTime)+' / '+fmtT(AU.duration||30);
  if(w){const n=w.children.length,k=Math.round(p*n);[...w.children].forEach((e,i)=>e.classList.toggle('on',i<k))}
  if(!AU.paused)AUraf=requestAnimationFrame(audUI)}
async function audInit(v){audStop();if(!v||v.t!=='aud')return;const q={id:v.id,err:0};AUq=q;
  $('#mpB').onclick=()=>{if(q.err){audInit(v);return}if(!AU.src)return;if(AU.paused)AU.play().catch(()=>{});else AU.pause()};
  // se a faixa não estiver disponível no país do jogador, procura outra versão da mesma canção
  const alt=async()=>{if(!v.a||!v.n)return null;const r=await jsonp('https://api.deezer.com/search?q='+encodeURIComponent('artist:"'+v.a+'" track:"'+v.n.replace(/\s*[\(\[].*$/,'')+'"'));
    const L=(r&&r.data||[]).filter(x=>x.preview&&x.readable!==false&&x.id!=v.id);const na=normFull(v.a);return(L.find(x=>normFull(x.artist&&x.artist.name||'')===na)||L[0]||{}).preview||null};
  try{const d=await jsonp('https://api.deezer.com/track/'+v.id);if(AUq!==q)return;
    let src=d&&d.readable!==false&&d.preview;if(!src)src=await alt();if(AUq!==q)return;
    if(!src)throw new Error('sem');
    AU.onerror=async()=>{if(AUq!==q||q.alt)return;q.alt=1;try{const s2=await alt();if(AUq!==q)return;if(s2){AU.src=s2;AU.play().catch(()=>{})}else{q.err=1;const t=$('#mpT');if(t)t.textContent=TT('Não deu para tocar. Toca para tentar outra vez.','Could not play. Tap to try again.')}}catch(e){}};
    AU.src=src;AU.currentTime=0;
    AU.play().then(()=>{}).catch(()=>{const t=$('#mpT');if(t)t.textContent=TT('Toca em ▶ para ouvir','Tap ▶ to listen')});audUI();
  }catch(e){if(AUq!==q)return;q.err=1;const t=$('#mpT');if(t)t.textContent=TT('Não deu para tocar. Toca para tentar outra vez.','Could not play. Tap to try again.')}
}
AU.addEventListener('play',audUI);AU.addEventListener('pause',audUI);AU.addEventListener('ended',audUI);AU.addEventListener('loadedmetadata',audUI);
function audStop(){AUq=null;cancelAnimationFrame(AUraf);try{AU.pause();AU.removeAttribute('src');AU.load()}catch(e){}}
window.audInit=audInit;window.audStop=audStop;
document.addEventListener('visibilitychange',()=>{if(document.hidden)try{AU.pause()}catch(e){}});
// desbloquear o som no iPhone no primeiro toque (o mesmo leitor serve para todas as perguntas)
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
document.addEventListener('pointerdown',function un(){document.removeEventListener('pointerdown',un,true);if(AU.src)return;try{AU.src=SIL;AU.play().then(()=>{AU.pause();if(AU.src===SIL)AU.removeAttribute('src')}).catch(()=>{})}catch(e){}},true);
