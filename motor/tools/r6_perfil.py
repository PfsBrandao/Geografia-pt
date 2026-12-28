# Redesenho 6: perfil em páginas e tamanho do texto (com pré-visualização)
E='/home/claude/engine/core/'
b=open(E+'body.part').read();g=open(E+'game_c.js').read()
def R(s,a,c):
  assert a in s,a[:60];return s.replace(a,c,1)
i=g.index('function renderProf(){');j=g.index('function editProfile(done){')
NEW=r"""let pfPage=0;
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
     [TT('Treinos','Practice rounds'),fmt(st.trains||0)],[TT('Bónus abertos','Bonuses opened'),fmt(st.bonus||0)],[TT('Baús abertos','Chests opened'),fmt(st.chests||0)],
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
"""
g=g[:i]+NEW+g[j:]
g=R(g,"  else if(act==='prof'){renderProf();go('prof')}","  else if(act==='prof'){pfPage=0;renderProf();go('prof')}")
open(E+'game_c.js','w').write(g)
b=R(b,'<!-- ===== HUB ===== -->','''<style>
/* ===== redesenho: perfil e tamanho do texto ===== */
:root{--tz:1}
#prof .pf{display:flex;flex-direction:column;gap:10px}
.pfpt{font:600 22px var(--fh);text-align:center}
.txs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.txpv{border:2px dashed var(--line);border-radius:12px;padding:8px}
.qtext{font-size:calc(26px*var(--tz))!important}.opt{font-size:calc(19px*var(--tz))!important}.rpa{font-size:calc(32px*var(--tz))!important}.rpp{font-size:calc(22px*var(--tz))!important}
#quiz.t1 .qtext{font-size:calc(21px*var(--tz))!important}#quiz.t1 .opt{font-size:calc(16px*var(--tz))!important}
#quiz.t2 .qtext{font-size:calc(17px*var(--tz))!important}#quiz.t2 .opt{font-size:calc(13.5px*var(--tz))!important}
.opts.n8 .opt{font-size:calc(15px*var(--tz))!important}
</style>
<!-- ===== HUB ===== -->''')
open(E+'body.part','w').write(b)
print('ok')
