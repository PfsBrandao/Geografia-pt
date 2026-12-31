// ================= Arena: duelos por convite (25 perguntas, 24 horas) =================
// Precisa de conta. O servidor guarda os duelos (funções ar_* no Supabase); a pré-visualização usa um servidor simulado (window.__AR_MOCK).
const AR={mock:window.__AR_MOCK||null,list:[],me:null,cur:null,poll:null,cd:null};
const ARN=25;
if(!S.ar)S.ar={};if(!S.arQ)S.arQ=[];if(!S.arDone)S.arDone={};
const arIn=()=>!!(AR.mock||AUTH.get());
async function arRpc(fn,body){if(AR.mock)return AR.mock(fn,body||{});const a=await token();if(!a)throw new Error('login');
  const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:SBK,Authorization:'Bearer '+a.at,'Content-Type':'application/json'},body:JSON.stringify(body||{})});if(!r.ok)throw new Error(r.status);return r.json()}
// o nome da Arena é o da liga: se o servidor ainda não o ligou à conta, liga-o (ou pede um)
async function arNick(retry){if((AR.nk=(AR.nk||0)+1)>2){AR.nk=0;toast(TT('Não deu para usar o teu nome na Arena. Muda-o no Perfil e tenta outra vez.','Could not use your name in the Arena. Change it in your Profile and try again.'));return}if(S.nick&&!S.autoNick){try{const tk=AR.mock?null:await token();if(!AR.mock){const r=await fetch(SB+'/rest/v1/rpc/gd_nick',{method:'POST',headers:{...SBH,...(tk?{Authorization:'Bearer '+tk.at}:{}),'Content-Type':'application/json'},body:JSON.stringify({p_id:S.uid,p_secret:S.sec,p_nick:S.nick})});await r.json()}}catch(e){}return retry()}
  askNick(()=>arNick(retry))}
const arErr=e=>({login:TT('Entra na tua conta para jogar na Arena.','Sign in to play in the Arena.'),nouser:TT('Não há nenhum jogador com conta com esse nome.','There is no player with an account by that name.'),self:TT('Não podes desafiar-te a ti próprio.','You cannot challenge yourself.'),many:TT('Já tens 10 duelos abertos. Acaba algum primeiro.','You already have 10 open duels. Finish one first.'),nocode:TT('Este convite não existe.','This invite does not exist.'),taken:TT('Outra pessoa já aceitou este convite.','Someone else already accepted this invite.'),closed:TT('Este duelo já fechou.','This duel has closed.')}[e]||TT('Sem ligação. Tenta outra vez.','No connection. Try again.'));
const arLeft=d=>Math.max(0,Math.round((Date.parse(d.deadline)-Date.now()-(AR.skew||0))/1000));
const arUrl=code=>location.origin+location.pathname+'#duelo-'+code;

// ---------- estilos ----------
{const st=document.createElement('style');st.textContent=`
.arw{display:flex;flex-direction:column;gap:10px;padding:12px;overflow:auto;flex:1}
.arst{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.arst div{background:var(--tile);border:var(--tbd);border-radius:12px;padding:8px 4px;text-align:center}
.arst b{display:block;font:600 20px var(--fh)}.arst small{font-size:12px;font-weight:800;color:var(--muted)}
.arbt{display:grid;grid-template-columns:2fr 1fr;gap:8px}
.argrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ard{position:relative;border:0;border-radius:14px 14px 40% 40%/14px 14px 22% 22%;padding:12px 8px 20px;color:#fff;font:700 14px var(--fb);text-align:center;min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.ard b{font:600 17px var(--fh);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ard .vs{font:600 26px var(--fh);letter-spacing:1px}
.ard small{font-size:12px;opacity:.92}
.ard.turn{background:linear-gradient(160deg,#d6452f,#a3241b)}.ard.wait{background:linear-gradient(160deg,#5b6470,#3d434b)}
.ard.won{background:linear-gradient(160deg,#2f8f4e,#1f6b40)}.ard.lost{background:linear-gradient(160deg,#8c2f39,#5e1f27)}.ard.tie{background:linear-gradient(160deg,#c8960c,#9a7209)}
.ard.open{background:linear-gradient(160deg,#1546a0,#0f3170)}
.ard .dot{position:absolute;top:8px;right:10px;width:12px;height:12px;border-radius:6px;background:#ffd84a;box-shadow:0 0 0 2px #fff}
.arvs{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:stretch}
.arc{background:var(--tile);border:var(--tbd);border-radius:14px;padding:10px 6px;text-align:center;display:flex;flex-direction:column;gap:4px;align-items:center;min-width:0}
.arc b{font:600 17px var(--fh);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.arc small{font-size:12px;font-weight:800;color:var(--muted)}
.arc .pt{font:600 22px var(--fh)}
.arc .bar{width:100%;height:8px;border-radius:4px;background:var(--track);overflow:hidden}.arc .arb i{display:block;height:100%;background:var(--ok)}
.arc .mv{font-weight:800}.arc .mv.up{color:var(--ok)}.arc .mv.dn{color:var(--bad)}
.arplay{align-self:center;width:84px;height:84px;border-radius:42px;border:0;background:#d6452f;color:#fff;font:600 28px var(--fh);box-shadow:0 3px 10px rgba(0,0,0,.25)}
.arplay[disabled]{background:#9aa0a8;font-size:22px}
.arline{text-align:center;font-weight:800}
.arvsl{align-self:center;font:600 26px var(--fh);color:var(--muted);padding:0 2px}
.arstart{width:100%;min-height:56px;font-size:20px}
.artab{width:100%;border-collapse:collapse;font-size:13px}
.artab td{padding:5px 4px;border-bottom:1px solid var(--track);vertical-align:middle}
.artab .n{width:24px;font-weight:800;color:var(--muted)}
.artab .p{width:56px;text-align:right;font-weight:800}
.artab .d{position:relative}
.artab .d i{display:block;height:16px;border-radius:4px}
.artab .d span{position:absolute;left:6px;top:50%;transform:translateY(-50%);font-weight:800;font-size:12px;color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.4)}
.artab .d.w i{background:var(--ok)}.artab .d.l i{background:var(--bad)}.artab .d.e i{background:#9aa0a8}.artab .d.q span{position:static;transform:none;color:var(--muted);text-shadow:none}
.arbars{flex-direction:column;align-items:stretch;gap:8px;padding:10px}
.arbr{display:grid;grid-template-columns:minmax(0,38%) 1fr;gap:8px;align-items:center}.arbr .nm{font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.arb{position:relative;display:block;height:22px;border-radius:6px;background:var(--track);overflow:hidden}.arb i{position:absolute;left:0;top:0;bottom:0;border-radius:6px}
.arb em{position:relative;display:block;text-align:center;font:normal 800 12px/22px var(--fb,inherit);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.5)}
.arb.w i,.aq.w i{background:var(--ok)}.arb.l i,.aq.l i{background:var(--bad)}.aq.e .arb{background:#8c939b}.aq.q em{color:var(--mute);text-shadow:none;font-weight:700}
.argrid{display:grid;grid-template-columns:1fr 1fr;gap:6px}.argrid>div{display:flex;flex-direction:column;gap:4px}
.aq{display:grid;grid-template-columns:24px 1fr;gap:4px;align-items:center}.aq b{font-size:12px;color:var(--mute);text-align:right}.aq .arb{height:20px}.aq .arb em{line-height:20px;font-size:11px}
#quiz .qtext{flex-direction:column}#quiz .qtext:has(.qsub){height:calc(var(--qQ) + 14px)!important}.qsub{display:block;font:700 13px/1.2 var(--fb,inherit);color:var(--mute);margin-top:3px}
.ahl{display:flex;flex-direction:column;gap:6px}.ahr{display:grid;grid-template-columns:6px 1fr auto;gap:10px;align-items:center;text-align:left;background:var(--tile);border:var(--tbd);border-radius:12px;padding:8px 12px 8px 0;color:inherit;font:inherit;overflow:hidden}
.ahr i{align-self:stretch;margin:-8px 0;border-radius:0 4px 4px 0}.ahr.w i{background:var(--ok)}.ahr.l i{background:var(--bad)}.ahr.e i{background:#9aa0a8}.ahr .nm{display:flex;flex-direction:column;min-width:0}.ahr .nm b{font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ahr .nm small{color:var(--mute);font-weight:700}.ahr .sc{display:flex;flex-direction:column;align-items:flex-end;font-size:16px}
.arhead{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;text-align:center}
.arhead div{background:var(--tile);border:var(--tbd);border-radius:10px;padding:6px 2px}.arhead b{display:block;font:600 18px var(--fh)}.arhead small{font-size:11px;font-weight:800;color:var(--muted)}
.argift{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.argift button{aspect-ratio:1;border-radius:10px;border:var(--tbd);background:var(--tile);display:grid;place-items:center;padding:4px;position:relative}
.argift button img{width:80%;height:auto;border-radius:3px;box-shadow:0 1px 2px rgba(0,0,0,.3)}
.argift button.op{background:#fff7d6;color:#5a4a00}.argift button.me{background:var(--ok);color:#fff}
.argift button span{font:600 12px var(--fh);line-height:1.1}
.arsr{display:flex;gap:6px}.arsr input{flex:1}
.arres{display:flex;flex-direction:column;gap:6px;margin-top:6px;max-height:40vh;overflow:auto}
.arres button{display:flex;justify-content:space-between;align-items:center;min-height:44px;border-radius:12px;border:var(--tbd);background:var(--tile);color:var(--ink);font:800 15px var(--fb);padding:6px 12px}
`;document.head.appendChild(st)}

// ---------- ecrãs ----------
{const mk=(id,title,body)=>{const s=document.createElement('section');s.className='scr';s.id=id;s.innerHTML=`<header class="hd"><div class="mosaic"></div><div class="bar"><button class="ib" data-ar-back aria-label="${TT('Voltar','Back')}">‹</button><h2>${title}</h2></div></header><div class="arw" id="${body}"></div>`;$('#modal').before(s)};
 mk('arena','⚔️ Arena','arBody');mk('duel',TT('Duelo','Duel'),'duBody');mk('arhist','📜 '+TT('Duelos terminados','Finished duels'),'ahBody')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ar-back]');if(!b)return;if(cur==='duel'){arStop();if(AR.from==='arhist'){go('arhist');arRenderHist()}else{go('arena');renderArena()}}else if(cur==='arhist'){go('arena')}else go('menu')});
const _go=go;go=function(id){if(id!=='duel')arStop();_go(id);if(id==='arena')renderArena()};
function arStop(){clearInterval(AR.poll);clearInterval(AR.cd);AR.poll=AR.cd=null}

async function arFlush(){if(!S.arQ.length||!arIn())return;const q=S.arQ.slice();for(const x of q){try{const r=await arRpc('ar_answer',x);if(r&&(r.ok||r.err==='closed'||r.err==='no'||r.err==='bad')){S.arQ=S.arQ.filter(y=>y!==x&&!(y.p_id===x.p_id&&y.p_i===x.p_i))}}catch(e){break}}save()}

async function renderArena(){
  const B=$('#arBody');
  if(!arIn()){B.innerHTML=`<div class="panel2" style="padding:14px;text-align:center"><h3 style="font:600 22px var(--fh);margin:0 0 6px">⚔️ Arena</h3><p>${TT('Desafia outros jogadores para um duelo de 25 perguntas. Cada um joga quando puder, nas 24 horas seguintes, e ganha quem fizer mais pontos.','Challenge other players to a 25-question duel. Each plays when they can, within 24 hours, and whoever scores more wins.')}</p><p class="muted">${TT('Para jogar precisas de conta (a mesma de todos os quizzes).','You need an account to play (the same one for all the quizzes).')}</p><div class="row2"><button class="b2 pri" id="arIn">${TT('Entrar','Sign in')}</button><button class="b2" id="arUp">${TT('Criar conta','Create account')}</button></div></div>`;
    $('#arIn').onclick=()=>authForm('in');$('#arUp').onclick=()=>authForm('up');return}
  if(!B.innerHTML||!B.querySelector('.arst'))B.innerHTML=`<p class="muted" style="text-align:center">${TT('A carregar…','Loading…')}</p>`;
  await arFlush();
  let me,list;try{[me,list]=await Promise.all([arRpc('ar_me'),arRpc('ar_list')])}catch(e){B.innerHTML=`<p class="muted" style="text-align:center">${TT('Sem ligação à internet.','No internet connection.')}</p>`;return}
  AR.me=me;AR.list=list||[];if(cur!=='arena')return;
  const pct=me.n?Math.round(me.w/me.n*100)+'%':'–';
  // aqui só os duelos a decorrer (e os terminados cujo resultado ou prémio ainda não foi visto); os outros vão para "Terminados"
  const keep=d=>d.status==='open'||d.status==='active'||(d.status==='done'&&(!S.arDone[d.id]||!S.arDone[d.id].gift));const act=AR.list.filter(keep),fin=AR.list.filter(d=>d.status==='done'&&!keep(d));
  B.innerHTML=`<div class="arst"><div><b>${fmt(me.world)}</b><small>${TT('duelos no mundo','duels worldwide')}</small></div><div><b>${me.n}</b><small>${TT('jogados','played')}</small></div><div><b>${me.w}</b><small>${TT('ganhos','won')} · ${pct}</small></div>
   <div><b>${me.pos?me.pos+'.º':'–'}</b><small>${TT('posição','position')}</small></div><div><b>${fmt(me.elo)}</b><small>rating</small></div><div><b>${me.best?me.best+'.º':'–'}</b><small>${TT('melhor posição','best position')}</small></div></div>
   <div class="arbt"><button class="b2 pri" id="arNew">⚔️ ${TT('Desafiar','Challenge')}</button><button class="b2" id="arRk">Ranking</button></div>
   ${act.length?`<div class="argrid">${act.map(arTile).join('')}</div>`:`<p class="muted" style="text-align:center">${AR.list.length?TT('Não tens duelos a decorrer. Desafia alguém!','No duels in progress. Challenge someone!'):TT('Ainda não tens duelos. Desafia alguém!','No duels yet. Challenge someone!')}</p>`}
   <div class="arbt"><button class="b2" id="arHist">📜 ${TT('Terminados','Finished')}</button><button class="b2" id="arHelp">ⓘ ${TT('Como funciona','How it works')}</button></div>`;
  $('#arNew').onclick=arNewDuel;$('#arRk').onclick=arBoard;$('#arHelp').onclick=arHelp;$('#arHist').onclick=()=>{AR.hist=null;go('arhist');arRenderHist()};
  B.querySelectorAll('[data-du]').forEach(b=>b.onclick=()=>{AR.from='arena';openDuel(b.dataset.du)});
}
function arState(d){if(d.status==='open')return 'open';if(d.status==='done')return d.my_pts>d.op_pts?'won':d.my_pts<d.op_pts?'lost':'tie';if(d.status==='void')return 'void';return d.my_n<ARN?'turn':'wait'}
function arTile(d){const st=arState(d);const nm=d.opp_nick||TT('Convite','Invite');
  const line={open:TT('À espera de quem aceitar','Waiting for someone'),turn:d.my_n?`${TT('Continuar','Continue')} · ${d.my_n}/${ARN}`:TT('A tua vez','Your turn'),wait:`${TT('À espera','Waiting')} · ${d.op_n}/${ARN}`,won:TT('Vitória','Win'),lost:TT('Derrota','Loss'),tie:TT('Empate','Draw')}[st]||'';
  const mid=st==='won'||st==='lost'||st==='tie'?`<span class="vs" style="font-size:18px">${fmt(d.my_pts)}–${fmt(d.op_pts)}</span>`:'<span class="vs">VS</span>';
  return `<button class="ard ${st}" data-du="${d.id}">${st==='turn'?'<i class="dot"></i>':''}<b>${esc(nm)}</b>${mid}<small>${line}</small>${st==='turn'||st==='wait'||st==='open'?`<small>⏱ ${hms(arLeft(d))}</small>`:''}</button>`}

// ---------- desafiar ----------
function arNewDuel(){
  modal(`<h2>⚔️ ${TT('Desafiar','Challenge')}</h2><p class="muted" style="font-size:13px">${TT('25 perguntas de todos os quizzes. Cada um tem 24 horas para jogar.','25 questions from all the quizzes. Each player has 24 hours to play.')}</p>
   <button class="btn" data-m="link">🔗 ${TT('Criar link para enviar','Create a link to send')}</button>
   <p style="margin:12px 0 4px;font-weight:800">${TT('Ou procura pelo nome:','Or search by name:')}</p><div class="arsr"><input id="arQ" maxlength="16" autocomplete="off" placeholder="${TT('Nome do jogador','Player name')}"></div><div class="arres" id="arRes"></div><p id="arErr" style="color:var(--bad);min-height:1.2em"></p>
   <button class="btn alt" data-m="code">🎟️ ${TT('Tenho um código de convite','I have an invite code')}</button>
   <button class="btn alt" data-m="x">${TT('Cancelar','Cancel')}</button>`,async m=>{
    if(m==='x'){closeModal();return}
    if(m==='code'){closeModal();modal(`<h2>🎟️ ${TT('Código de convite','Invite code')}</h2><input id="arCd" maxlength="10" autocomplete="off" style="text-transform:uppercase;letter-spacing:3px;text-align:center;font-size:22px"><button class="btn" data-m="ok">OK</button><button class="btn alt" data-m="x">${TT('Cancelar','Cancel')}</button>`,mm=>{if(mm==='ok'){const c=($('#arCd').value||'').trim().toUpperCase();closeModal();if(c)arInvite(c)}else closeModal()});setTimeout(()=>$('#arCd')&&$('#arCd').focus(),60);return}
    if(m==='link'){arCreate(null);return}
    if(m.startsWith('u:'))arCreate(m.slice(2))});
  let t=null;$('#arQ').oninput=()=>{clearTimeout(t);t=setTimeout(async()=>{const q=$('#arQ').value.trim();if(q.length<2){$('#arRes').innerHTML='';return}
    try{const r=await arRpc('ar_search',{p_q:q});$('#arRes').innerHTML=(r||[]).length?r.map(x=>`<button data-m="u:${esc(x.nick)}"><span>${esc(x.nick)}</span><small class="muted">rating ${fmt(x.elo)}</small></button>`).join(''):`<p class="muted">${TT('Ninguém com conta com esse nome.','Nobody with an account by that name.')}</p>`}catch(e){}},300)};
  setTimeout(()=>$('#arQ')&&$('#arQ').focus(),60)}
async function arCreate(nick){
  const e=$('#arErr');if(e)e.textContent=TT('A criar o duelo…','Creating the duel…');
  let r;try{r=await arRpc('ar_create',{p_lang:LANG,p_nick:nick})}catch(x){if(e)e.textContent=arErr();return}
  if(r&&r.err==='nick'){closeModal();arNick(()=>arCreate(nick));return}
  AR.nk=0;if(!r||r.err){if(e)e.textContent=arErr(r&&r.err);return}
  closeModal();
  if(!nick)arShare(r.code);else toast(TT('Desafio enviado a ','Challenge sent to ')+nick);
  openDuel(r.id)}
async function arShare(code){if(window.__AR_CODEONLY){modal(`<h2>🎟️ ${TT('Código do duelo','Duel code')}</h2><p>${TT('Diz este código à outra pessoa. Ela vai a Desafiar → Tenho um código de convite.','Tell the other person this code. They go to Challenge → I have an invite code.')}</p><p style="font:600 34px var(--fh);letter-spacing:4px;text-align:center;margin:8px 0">${esc(code)}</p><button class="btn" data-m="x">OK</button>`,()=>closeModal());return}const url=arUrl(code);const txt=TT('Desafio-te para um duelo na Arena do Quiz do dia: 25 perguntas, 24 horas. Aceitas?','I challenge you to a duel in the Daily Quiz Arena: 25 questions, 24 hours. Do you accept?')+'\n'+url;
  try{if(navigator.share){await navigator.share({text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt);toast(TT('Link copiado. Envia-o a quem quiseres.','Link copied. Send it to anyone.'))}catch(e){modal(`<h2>${TT('Link do duelo','Duel link')}</h2><textarea readonly>${esc(txt)}</textarea><button class="btn" data-m="x">OK</button>`,()=>closeModal())}}

// ---------- abrir um convite pelo link (#duelo-CODIGO) ----------
async function arInvite(code){
  if(!arIn()){modal(`<h2>⚔️ ${TT('Convite para um duelo','Duel invite')}</h2><p>${TT('Para aceitar precisas de entrar na tua conta (a mesma de todos os quizzes).','To accept you need to sign in (the same account for all the quizzes).')}</p><button class="btn" data-m="in">${TT('Entrar','Sign in')}</button><button class="btn alt" data-m="up">${TT('Criar conta','Create account')}</button><button class="btn alt" data-m="x">${TT('Agora não','Not now')}</button>`,m=>{if(m==='x'){closeModal();return}S.arPend=code;save();authForm(m)});return}
  let p=null;try{p=AR.mock?await AR.mock('ar_peek',{p_code:code}):await (await fetch(SB+'/rest/v1/rpc/ar_peek',{method:'POST',headers:{...SBH,'Content-Type':'application/json'},body:JSON.stringify({p_code:code})})).json()}catch(e){}
  if(!p){toast(arErr('nocode'));return}
  if(!p.free||p.status!=='open'){const r=await arRpc('ar_accept',{p_code:code}).catch(()=>null);if(r&&r.id){go('arena');openDuel(r.id)}else toast(arErr(r&&r.err||'closed'));return}
  modal(`<h2>⚔️ ${TT('Convite para um duelo','Duel invite')}</h2><p><b>${esc(p.nick||'?')}</b>${p.pos?` (${p.pos}.º ${TT('na Arena','in the Arena')})`:''} ${TT('desafiou-te para um duelo de 25 perguntas.','challenged you to a 25-question duel.')}</p><p class="muted">${TT('Tens 24 horas para jogar. Ganha quem fizer mais pontos.','You have 24 hours to play. Whoever scores more wins.')}</p><button class="btn" data-m="ok">${TT('Aceitar','Accept')}</button><button class="btn alt" data-m="x">${TT('Agora não','Not now')}</button>`,async m=>{
    if(m==='x'){closeModal();return}
    let r;try{r=await arRpc('ar_accept',{p_code:code})}catch(e){toast(arErr());return}
    if(r&&r.err==='nick'){closeModal();arNick(()=>arInvite(code));return}
    if(!r||r.err){toast(arErr(r&&r.err));closeModal();return}
    closeModal();go('arena');openDuel(r.id)})}
function arHash(){const m=location.hash.match(/^#duelo-([A-Za-z0-9]{4,10})$/);if(!m)return;history.replaceState(null,'',location.pathname+location.search);arInvite(m[1])}

// ---------- duelo ----------
async function openDuel(id){
  if(cur!=='duel')go('duel');AR.cur=id;const B=$('#duBody');B.innerHTML=`<p class="muted" style="text-align:center">${TT('A carregar…','Loading…')}</p>`;
  await arFlush();await duelLoad(true);
  arStop();AR.poll=setInterval(()=>{if(cur==='duel'&&!document.hidden&&AR.d&&(AR.d.status==='active'||AR.d.status==='open'))duelLoad()},5000);
  AR.cd=setInterval(()=>{const e=$('#duLeft');if(e&&AR.d)e.textContent=hms(arLeft(AR.d))},1000)}
async function duelLoad(first){
  let d;try{d=await arRpc('ar_get',{p_id:AR.cur})}catch(e){if(first)$('#duBody').innerHTML=`<p class="muted" style="text-align:center">${TT('Sem ligação à internet.','No internet connection.')}</p>`;return}
  if(!d||cur!=='duel'||AR.cur!==d.id)return;
  if(d.now)AR.skew=Date.now()-Date.parse(d.now);
  const prev=AR.d;AR.d=d;
  // as minhas respostas que ainda não chegaram ao servidor contam já
  const loc=S.ar[d.id];if(loc&&loc.res&&loc.res.length>d.me.n&&(d.status==='open'||d.status==='active')&&!AR.rs){AR.rs=1;const have=new Set((d.mine||[]).map(x=>x.i));loc.res.forEach((x,i)=>{if(!have.has(i)&&!S.arQ.some(y=>y.p_id===d.id&&y.p_i===i))S.arQ.push({p_id:d.id,p_i:i,p_ok:!!x.ok,p_pts:x.p||0,p_t:x.t})});save();arFlush().then(()=>{AR.rs=0})}
  if(loc&&loc.res&&loc.res.length>d.me.n){d.me.n=loc.res.length;d.me.pts=loc.res.reduce((s,x)=>s+(x.p||0),0);d.mine=loc.res.map((x,i)=>({i,ok:!!x.ok,p:x.p||0,t:x.t}))}
  if(AR.view==='info'&&!first)duelInfo();else duelMain();
  if(d.status==='done'&&!S.arDone[d.id]&&(!prev||prev.status!=='done'||first))setTimeout(()=>arEnd(d),first?400:0)}
function arCard(p,mine,show){const pos=p.pos?`${p.pos}.º`:'–';const mv=p.d!=null?`<span class="mv ${p.d>=0?'up':'dn'}">${p.d>=0?'▲':'▼'} ${Math.abs(p.d)}</span>`:'';
  return `<div class="arc"><small>${mine?TT('Tu','You'):TT('Adversário','Opponent')}</small><b>${esc(p.nick||TT('À espera…','Waiting…'))}</b><small>${TT('Arena','Arena')}: ${pos} ${mv}</small><span class="pt">${show?fmt(p.pts):'?'}</span><div class="bar"><i style="width:${Math.round((p.n||0)/ARN*100)}%"></i></div><small>${TT('Perguntas','Questions')} ${p.n||0}/${ARN}</small></div>`}
function duelMain(){
  AR.view='main';const d=AR.d,B=$('#duBody');const me=d.me,op=d.op;const done=d.status==='done';const showOp=done||me.n>=ARN;
  let mid='',line='',btns='';
  const pbtn=me.n>=ARN?'':`<button class="b2 pri arstart" id="duPlay">${me.n?TT('Continuar','Continue')+` (${me.n}/${ARN})`:TT('Começar','Start')}</button>`;const vs='<span class="arvsl">VS</span>';
  if(d.status==='open'){mid=vs;line=`${TT('Ninguém aceitou ainda. Envia o link:','Nobody has accepted yet. Send the link:')}<br><b style="font:600 22px var(--fh);letter-spacing:2px">${esc(d.code||'')}</b>`;
    btns=`<button class="b2 pri" id="duShare">🔗 ${TT('Enviar link','Send link')}</button>${me.n?'':`<button class="b2" id="duCancel">${TT('Cancelar duelo','Cancel duel')}</button>`}`}
  else if(d.status==='active'){mid=vs;line=me.n>=ARN?TT('Já jogaste. À espera do adversário.','You have played. Waiting for your opponent.'):''}
  else if(done){const w=me.pts>op.pts,t=me.pts===op.pts;mid=`<span class="arplay" style="display:grid;place-items:center;background:${t?'#c8960c':w?'var(--ok)':'var(--bad)'};font-size:18px">${t?TT('Empate','Draw'):w?TT('Vitória!','Win!'):TT('Derrota','Loss')}</span>`;line=''}
  else {mid='<span class="arplay" style="display:grid;place-items:center;background:#9aa0a8;font-size:16px">—</span>';line=TT('Duelo anulado.','Duel cancelled.')}
  B.innerHTML=`${d.status==='open'?`<div class="arvs">${arCard(op,false,showOp)}${mid}${arCard(me,true,true)}</div>`:arRace(d)}
   ${(d.status==='active'||d.status==='open')&&pbtn?pbtn:''}
   ${d.status==='open'?`<p class="arline">⏱ ${TT('Tempo restante','Time left')}: <span id="duLeft">${hms(arLeft(d))}</span></p>`:''}
   ${line?`<p class="arline">${line}</p>`:''}
   <div class="row2">${btns}<button class="b2" id="duInfo">Info</button><button class="b2" id="duLater">${done?TT('Voltar','Back'):TT('Mais tarde','Later')}</button>${done&&S.arDone[d.id]&&!S.arDone[d.id].gift?`<button class="b2 pri" id="duGift">🎁 ${TT('Prémio','Prize')}</button>`:''}</div>`;
  const pl=$('#duPlay');if(pl)pl.onclick=()=>{if(me.n<ARN)arPlay()};
  const sh=$('#duShare');if(sh)sh.onclick=()=>arShare(d.code);
  const cn=$('#duCancel');if(cn)cn.onclick=async()=>{const r=await arRpc('ar_cancel',{p_id:d.id}).catch(()=>null);if(r==='ok'){toast(TT('Duelo cancelado.','Duel cancelled.'));go('arena')}};
  $('#duInfo').onclick=duelInfo;$('#duLater').onclick=()=>{if(AR.from==='arhist'){go('arhist');arRenderHist()}else go('arena')};
  const gf=$('#duGift');if(gf)gf.onclick=()=>arGift(d)}
// ---------- duelos terminados (menu próprio) ----------
async function arRenderHist(){const B=$('#ahBody');if(!B)return;
  if(!AR.hist){B.innerHTML=`<p class="muted" style="text-align:center">${TT('A carregar…','Loading…')}</p>`;try{const h=await arRpc('ar_hist',{});AR.hist=h||[];AR.histEnd=AR.hist.length<50}catch(e){B.innerHTML=`<p class="muted" style="text-align:center">${TT('Sem ligação à internet.','No internet connection.')}</p>`;return}}
  const fin=AR.hist;
  if(!fin.length){B.innerHTML=`<p class="muted" style="text-align:center">${TT('Ainda não há duelos terminados.','No finished duels yet.')}</p>`;return}
  const w=fin.filter(d=>d.my_pts>d.op_pts).length,l=fin.filter(d=>d.my_pts<d.op_pts).length,t=fin.length-w-l;
  const dt=x=>{if(!x)return'';const d=new Date(x);return d.toLocaleDateString(LANG==='en'?'en-GB':'pt-PT',{day:'numeric',month:'short'})};
  B.innerHTML=`<div class="arhead"><div><b style="color:var(--ok)">${w}</b><small>${TT('vitórias','wins')}</small></div><div><b>${t}</b><small>${TT('empates','draws')}</small></div><div><b style="color:var(--bad)">${l}</b><small>${TT('derrotas','losses')}</small></div></div>
   <div class="ahl">${fin.map(d=>{const r=d.my_pts>d.op_pts?'w':d.my_pts<d.op_pts?'l':'e';const ch=d.my_d!=null?`<span class="mv ${d.my_d>=0?'up':'dn'}">${d.my_d>=0?'▲':'▼'} ${Math.abs(d.my_d)}</span>`:'';
     return `<button class="ahr ${r}" data-du="${d.id}"><i></i><span class="nm"><b>${esc(d.opp_nick||'?')}</b><small>${dt(d.done_at||d.deadline)} · ${{w:TT('Vitória','Win'),l:TT('Derrota','Loss'),e:TT('Empate','Draw')}[r]}</small></span><span class="sc"><b>${fmt(d.my_pts)}–${fmt(d.op_pts)}</b>${ch}</span></button>`}).join('')}</div>${AR.histEnd?'':`<button class="b2" id="ahMore" style="align-self:center">${TT('Ver mais','Show more')}</button>`}`;
  B.querySelectorAll('[data-du]').forEach(b=>b.onclick=()=>{AR.from='arhist';openDuel(b.dataset.du)});
  const mo=$('#ahMore');if(mo)mo.onclick=async()=>{mo.disabled=true;try{const h=await arRpc('ar_hist',{p_before:AR.hist[AR.hist.length-1].done_at});AR.hist=AR.hist.concat(h||[]);AR.histEnd=(h||[]).length<50}catch(e){}arRenderHist()}}

// gráfico da corrida: pontos acumulados pergunta a pergunta dos dois (ao vivo); bolinha = errou
function arRace(d){const A=[],Bv=[];(d.mine||[]).forEach(x=>A[x.i]=x);(d.theirs||[]).forEach(x=>Bv[x.i]=x);
  const seq=a=>{const o=[];for(let i=0;i<ARN&&a[i];i++)o.push(a[i]);return o};const me=seq(A),op=seq(Bv);const sum=a=>a.reduce((s,x)=>s+(x.p||0),0);
  const W=330,H=210,pad=28,mx=Math.max(1000,sum(me),sum(op))*1.08;const X=i=>pad+i/ARN*(W-pad-10),Y=v=>H-22-v/mx*(H-40);
  const line=(a,col)=>{let v=0,d2=`M${X(0)} ${Y(0)}`,dots='';a.forEach((x,i)=>{v+=x.p||0;d2+=` L${X(i+1).toFixed(1)} ${Y(v).toFixed(1)}`;if(!x.ok)dots+=`<circle cx="${X(i+1).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="4" fill="${col}" stroke="#fff" stroke-width="1.5"/>`});
    return `<path d="${d2}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}`+(a.length?`<text x="${Math.min(W-4,X(a.length)+4)}" y="${Y(v)-7}" font-size="13" font-weight="800" fill="${col}" text-anchor="end">${fmt(v)}</text>`:'')};
  let g='';for(let i=0;i<=ARN;i+=5)g+=`<line x1="${X(i)}" y1="14" x2="${X(i)}" y2="${H-22}" stroke="var(--track)"/><text x="${X(i)}" y="${H-6}" font-size="11" fill="var(--mute)" text-anchor="middle" font-weight="700">${i}</text>`;
  let won=0,both=0;for(let i=0;i<ARN;i++)if(A[i]&&Bv[i]){both++;if(A[i].p>Bv[i].p)won++}
  const fin=d.status==='done',res=fin?(d.me.pts>d.op.pts?TT('Vitória!','Win!'):d.me.pts<d.op.pts?TT('Derrota','Loss'):TT('Empate','Draw')):'';
  return `<div class="arc" style="flex-direction:column;align-items:stretch;padding:10px">
    <div style="display:flex;justify-content:space-between;font-weight:800;gap:8px"><span style="color:var(--ok)">● ${esc(TT('Tu','You'))} · ${d.me.n}/${ARN}</span>${res?`<span>${res}</span>`:''}<span style="color:var(--bad);text-align:right">● ${esc(d.op.nick||'?')} · ${d.op.n||0}/${ARN}</span></div>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block">${g}${line(op,'var(--bad)')}${line(me,'var(--ok)')}</svg>
    <small style="color:var(--mute);text-align:center;font-weight:700">${TT('Pontos acumulados pergunta a pergunta · bolinha = errou','Running points question by question · dot = wrong')}</small></div>
   <div class="arhead"><div><b>${me.filter(x=>x.ok).length} / ${op.filter(x=>x.ok).length}</b><small>${TT('certas','correct')}</small></div><div><b id="duLeft">${fin?'—':hms(arLeft(d))}</b><small>${TT('tempo','time')}</small></div><div><b>${won}/${both}</b><small>${TT('perguntas ganhas','questions won')}</small></div></div>`}
function duelInfo(){
  AR.view='info';const d=AR.d,B=$('#duBody');const mine={},th={};(d.mine||[]).forEach(x=>mine[x.i]=x);(d.theirs||[]).forEach(x=>th[x.i]=x);
  let wins=0,both=0;const cells=[];
  for(let i=0;i<ARN;i++){const a=mine[i],b=th[i];let c;
    if(a&&b){both++;const mx=Math.max(a.p,b.p);const df=mx?Math.round((a.p-b.p)/mx*1000)/10:0;if(a.p>b.p)wins++;
      c=a.p===b.p?`<div class="aq e"><b>${i+1}.</b><span class="arb"><em>${TT('Empate','Draw')}</em></span></div>`
       :`<div class="aq ${df>0?'w':'l'}"><b>${i+1}.</b><span class="arb"><i style="width:${Math.max(8,Math.min(100,Math.abs(df)))}%"></i><em>${df>0?'+':''}${String(df).replace('.',LANG==='en'?'.':',')}%</em></span></div>`}
    else if(a)c=`<div class="aq q"><b>${i+1}.</b><span class="arb"><em>${TT('Espera…','Waiting…')}</em></span></div>`;
    else c=`<div class="aq q"><b>${i+1}.</b><span class="arb"><em></em></span></div>`;
    cells.push(c)}
  const half=Math.ceil(ARN/2),fin=d.status==='done';
  const seeOp=fin||d.me.n>=ARN,mp=d.me.pts||0,op=seeOp?(d.op.pts||0):null,mx=Math.max(1,mp,op||0);
  const pct=v=>String(Math.round(v/mx*10000)/100).replace('.',LANG==='en'?'.':',')+'%';
  const lab=(v,n,me)=>{if(v==null)return `${n}/${ARN}`;if(fin&&v>(me?op:mp))return TT('Vitória!','Win!');if(fin&&v===(me?op:mp))return TT('Empate','Draw');return n<ARN?`${pct(v)} · ${n}/${ARN}`:pct(v)};
  const row=(nick,v,n,me)=>`<div class="arbr"><span class="nm">${esc(nick)}</span><span class="arb ${v!=null&&v>=(me?(op||0):mp)?'w':'l'}"><i style="width:${v==null?0:Math.max(3,v/mx*100)}%"></i><em>${lab(v,n,me)}</em></span></div>`;
  B.innerHTML=`<div class="arc arbars">${row(d.op.nick||'?',op,d.op.n||0,false)}${row(d.me.nick||TT('Tu','You'),mp,d.me.n||0,true)}</div>
   <div class="arhead"><div><b>${wins}/${both}</b><small>${TT('vitórias','wins')}</small></div><div><b id="duLeft">${fin?'—':hms(arLeft(d))}</b><small>${TT('tempo','time')}</small></div><div><b>${d.me.n}/${ARN}</b><small>${TT('perguntas','questions')}</small></div></div>
   <div class="argrid"><div>${cells.slice(0,half).join('')}</div><div>${cells.slice(half).join('')}</div></div>
   <div class="row2"><button class="b2" id="duBack">${TT('Voltar','Back')}</button></div>`;
  $('#duBack').onclick=duelMain}

// ---------- jogar as 25 ----------
const ADICT={};
async function arDict(app){if(ADICT[app])return ADICT[app];const r=await fetch('a/c/'+app+'.json');ADICT[app]=r.ok?await r.json():[];return ADICT[app]}
async function arExpand(q){if(q.vh&&/\{\{\d+\}\}/.test(q.vh)){const D=await arDict(q.app);return {...q,vh:q.vh.replace(/\{\{(\d+)\}\}/g,(m,i)=>D[+i]||'')}}return q}
async function arPlay(){
  const d=AR.d;toast(TT('A preparar as perguntas…','Getting the questions ready…'));
  let qs;try{const r=await fetch(`a/${LANG}/${d.set}.json`);if(!r.ok)throw 0;qs=(await r.json()).map((q,n)=>({...q,n}));qs=await Promise.all(qs.map(arExpand))}catch(e){toast(TT('Sem ligação. Tenta outra vez.','No connection. Try again.'));return}
  const c=S.ar[d.id]||{i:0,res:[],xp:{}};
  // a pergunta que estava aberta quando saíste conta como errada
  if(c.open!=null&&c.open===c.res.length&&c.open<ARN){c.res.push({a:qs[c.open].app,ok:0,p:0,t:null});S.arQ.push({p_id:d.id,p_i:c.open,p_ok:false,p_pts:0,p_t:null})}
  delete c.open;c.i=Math.max(c.res.length,d.me.n||0);S.ar[d.id]=c;save();arFlush();
  if(c.i>=ARN){openDuel(d.id);return}
  G={mode:'arena',duel:d.id,day:today(),qs,i:c.i,pts:c.res.reduce((s,x)=>s+(x.p||0),0),ok:c.res.filter(x=>x.ok).length,res:c.res,xp:c.xp||{}};
  arStop();_go('quiz');showQ()}
// chamadas a partir do jogo (game.js)
function arOnShow(){const c=S.ar[G.duel];if(c){c.open=G.i;save()}}
function arOnAnswer(q,good,left){const p=good?PTS(left,G.day):0;G.pts+=p;if(good){G.ok++;G.xp[q.app]=(G.xp[q.app]||0)+XPF(q.L,left);flyPts(p)}
  const t=G.ts?Math.round((Date.now()-G.ts)/100)/10:null;G.res.push({a:q.app,ok:good?1:0,p,t});
  const c=S.ar[G.duel]||(S.ar[G.duel]={res:G.res,xp:G.xp});c.res=G.res;c.xp=G.xp;c.i=G.i+1;delete c.open;
  if(!good){const raw={...q};delete raw.n;S.err=[raw].concat(S.err.filter(x=>!(x.q===q.q&&x.a===q.a))).slice(0,80)}
  S.arQ.push({p_id:G.duel,p_i:G.i,p_ok:good,p_pts:p,p_t:t});save();arFlush();
  $('#qPts').textContent=fmt(G.pts);return p}
function arFinish(){
  const id=G.duel,c=S.ar[id];
  // XP para os outros quizzes (como no Quiz do dia)
  if(c&&!c.paid){const P=store.get('q_pend',{});for(const k in c.xp)P[k]=(P[k]||0)+c.xp[k];store.set('q_pend',P);c.paid=1}
  save();G=null;arFlush().then(()=>openDuel(id))}

// ---------- fim do duelo: resultado, bónus de vitória e grelha de prémios ----------
const XPsum=o=>Object.values(o||{}).reduce((s,x)=>s+x,0);
function arEnd(d){
  if(S.arDone[d.id])return;const c=S.ar[d.id]||{};const w=d.me.pts>d.op.pts,t=d.me.pts===d.op.pts;
  const xp=XPsum(c.xp),bonus=w?Math.round(xp*.5):0;
  if(bonus){const P=store.get('q_pend',{});for(const k in c.xp)P[k]=(P[k]||0)+Math.round(c.xp[k]*.5);store.set('q_pend',P)}
  S.arDone[d.id]={w:w?1:t?0:-1,xp,bonus,gift:null};save();
  modal(`<h2>${t?TT('Empate','Draw'):w?TT('Vitória!','Win!'):TT('Derrota','Loss')}</h2>
   <div class="arvs" style="margin:6px 0">${arCard(d.op,false,true)}<span style="align-self:center;font:600 20px var(--fh)">VS</span>${arCard(d.me,true,true)}</div>
   <table class="stt"><tr><td>XP ${TT('do duelo','from the duel')}</td><td>+${fmt(xp)}</td></tr>${bonus?`<tr><td>${TT('Bónus de vitória','Win bonus')} (+50%)</td><td>+${fmt(bonus)}</td></tr>`:''}</table>
   <p class="muted" style="font-size:13px">${TT('O XP vai para os quizzes de onde vieram as perguntas.','The XP goes to the quizzes the questions came from.')}</p>
   <button class="btn" data-m="g">🎁 ${TT('Escolher prémio','Pick a prize')}</button>`,m=>{if(m==='g')arGift(d)});$('#modal').dataset.lock=1}
const ARFL=['PRT','ESP','FRA','ITA','DEU','GBR','IRL','NLD','BEL','CHE','AUT','POL','GRC','SWE','NOR','FIN','DNK','ISL','BRA','ARG','CHL','MEX','CAN','USA','JPN','KOR','CHN','IND','AUS','NZL','ZAF','EGY','MAR','TUR','UKR','CZE','HUN','ROU','HRV','PER','COL','URY','CPV','AGO','MOZ','KEN','THA','VNM','PHL','IDN'];
// prémio: quase sempre XP normal, às vezes muito
function arPrize(r){const x=r();if(x<.03)return 25000;if(x<.12)return 8000+Math.round(r()*4)*1000;return [500,800,1000,1200,1500,2000,2500,3000][Math.floor(r()*8)]}
function arGift(d){
  const rec=S.arDone[d.id];if(!rec)return;if(rec.gift){toast(TT('Já escolheste o prémio deste duelo.','You already picked the prize for this duel.'));return}
  const r=seeded(d.id+'|'+(d.me.nick||''));const fl=shuf(ARFL).slice(0,25);const pr=fl.map(()=>arPrize(r));
  closeModal();
  modal(`<h2>🎁 ${TT('Escolhe um presente','Pick a present')}</h2><div class="argift" id="arGf">${fl.map((f,i)=>`<button data-m="${i}"><img src="../mundo/img/flag/${f}.webp" alt=""></button>`).join('')}</div><p class="muted" id="arGfT" style="text-align:center;min-height:1.2em"></p>`,m=>{
    if(m==='ok'){closeModal();if(cur==='duel')duelMain();return}
    if(rec.gift)return;const i=+m;rec.gift=pr[i];
    const P=store.get('q_pend',{});const apps=Object.keys(S.ar[d.id]&&S.ar[d.id].xp||{});const ks=apps.length?apps:['gw'];ks.forEach(k=>P[k]=(P[k]||0)+Math.round(rec.gift/ks.length));store.set('q_pend',P);save();
    $$('#arGf button').forEach((b,j)=>{b.disabled=true;b.innerHTML=`<span>+${fmt(pr[j])}</span>`;b.classList.add(j===i?'me':'op')});
    $('#arGfT').textContent=`+${fmt(rec.gift)} XP`;$('#mBox').insertAdjacentHTML('beforeend',`<button class="btn" data-m="ok">OK</button>`)});
  $('#modal').dataset.lock=1}

// ---------- ranking e ajuda ----------
async function arBoard(){
  modal(`<h2>Ranking · Arena</h2><div id="arBd" class="arres" style="max-height:55vh"><p class="muted">${TT('A carregar…','Loading…')}</p></div><button class="btn" data-m="x">OK</button>`,()=>closeModal());
  try{const r=await arRpc('ar_board',{p_limit:100});$('#arBd').innerHTML=(r||[]).length?r.map((x,i)=>`<button class="${S.nick&&x.nick&&x.nick.toLowerCase()===S.nick.toLowerCase()?'pri':''}"><span>${i+1}. ${esc(x.nick||'?')}</span><small class="muted">${fmt(x.elo)} · ${x.w}/${x.n}</small></button>`).join(''):`<p class="muted">${TT('Ainda ninguém jogou. Sê o primeiro!','Nobody has played yet. Be the first!')}</p>`}catch(e){$('#arBd').innerHTML=`<p class="muted">${TT('Sem ligação à internet.','No internet connection.')}</p>`}}
function arHelp(){modal(`<h2>ⓘ Arena</h2><ul style="text-align:left;padding-left:18px;margin:0">
  <li>${TT('Desafia alguém pelo nome ou enviando um link (WhatsApp, por exemplo).','Challenge someone by name or by sending a link (WhatsApp, for example).')}</li>
  <li>${TT('Os dois jogam as mesmas 25 perguntas, de todos os quizzes. Cada um joga quando puder, nas 24 horas seguintes.','Both play the same 25 questions, from all the quizzes. Each plays when they can, within 24 hours.')}</li>
  <li>${TT('Pontos como no Quiz do dia: quanto mais depressa, mais pontos. Ganha quem fizer mais pontos.','Points as in the Daily Quiz: the faster, the more points. Whoever scores more wins.')}</li>
  <li>${TT('Se o tempo acabar, contam os pontos que cada um tiver.','If time runs out, each player keeps the points they have.')}</li>
  <li>${TT('Ganhas XP com os pontos, mais 50% se ganhares, e escolhes um presente no fim.','You earn XP from your points, 50% more if you win, and you pick a present at the end.')}</li>
  <li>${TT('O rating da Arena sobe quando ganhas e desce quando perdes; ganhar por muitos pontos conta mais.','Your Arena rating goes up when you win and down when you lose; winning by many points counts more.')}</li></ul><button class="btn" data-m="x">OK</button>`,()=>closeModal())}

// aviso de versão de teste ao entrar na Arena
function arBeta(){modal(`<h2>⚔️ Arena <span style="font:800 13px var(--fb);background:#c8960c;color:#fff;border-radius:99px;padding:2px 9px;vertical-align:middle">BETA</span></h2>
  <p>${TT('A Arena ainda está em fase de testes. Podem aparecer erros, e os duelos, o rating e o ranking podem vir a ser reiniciados antes da versão final.','The Arena is still being tested. There may be bugs, and duels, rating and ranking may be reset before the final version.')}</p>
  <p class="muted" style="margin-top:0">${TT('Se encontrares algum problema, usa o botão Reportar.','If you find a problem, use the Report button.')}</p>
  <button class="btn" data-m="ok">${TT('Entrar na Arena','Enter the Arena')}</button>`,k=>{if(k==='ok'){closeModal();go('arena')}})}

// ---------- menu: botão da Arena com o número de duelos à tua espera ----------
async function arBadge(){const b=$('#mArena');if(!b||!arIn())return;try{await arFlush();const L=await arRpc('ar_list');const n=(L||[]).filter(d=>arState(d)==='turn').length;if(n&&$('#mArena'))$('#mArena').innerHTML=`⚔️ Arena <span class="badge" style="position:static;display:inline-grid;margin-left:4px">${n}</span>`}catch(e){}}
// depois de entrar na conta: volta à Arena e continua o convite que estava pendente
const _al=afterLogin;afterLogin=async function(s){await _al(s);if(cur==='arena')renderArena();if(S.arPend){const c=S.arPend;delete S.arPend;save();arInvite(c)}};
setTimeout(arHash,600);addEventListener('hashchange',arHash);
window.__AR={openDuel,duelInfo,arRpc,arPlay,AR:()=>AR};
