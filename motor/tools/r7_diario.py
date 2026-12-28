# Redesenho do Quiz do dia: menu com perfil, antes de começar em tabela, fim do dia, liga com cartões e Top de 10, perfil em páginas, ecrãs sem deslizar
D='/home/claude/engine/apps/diario/'
g=open(D+'game.js').read();b=open(D+'body.part').read();h=open(D+'head.part').read();pf=open(D+'prof.js').read()
def R(s,a,c,n=1):
  assert a in s,a[:80];return s.replace(a,c,n)
CSS=r'''<style>
/* ===== redesenho do Quiz do dia (mesma estrutura dos outros quizzes) ===== */
.mbody2{flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:12px 12px calc(12px + env(safe-area-inset-bottom))}
.pcard{background:var(--tile);border:3px solid var(--pri);border-radius:16px;overflow:hidden;flex:none}
.pchead{background:var(--hdbg);color:var(--hdink);display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;cursor:pointer}
.pchead>b{font:600 22px var(--fh);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshield{width:54px;height:60px;background:var(--hi);clip-path:polygon(50% 100%,0 72%,0 8%,50% 0,100% 8%,100% 72%);display:grid;place-items:center;color:#3a2a00;font:700 15px/1.05 var(--fh);text-align:center;flex:none}
.pchead .dt{flex:1;text-align:right;color:var(--hdsub);font-size:12.5px;font-weight:800;line-height:1.3}
.pcstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:10px 6px 4px;text-align:center}
.pcstats>*{background:none;border:0;color:var(--ink);padding:2px}.pcstats b{display:block;font:700 19px var(--fh)}.pcstats small{display:block;font-size:11.5px;color:var(--mute);font-weight:800}
.pcline{font-size:13px;color:var(--mute);font-weight:800;text-align:center;padding:4px 10px 12px}
.hgrid2{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:none}
.mb2{position:relative;min-height:58px;border-radius:14px;border:2px solid var(--pri);background:var(--tile);color:var(--ink);font:600 19px var(--fh);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;text-decoration:none;text-align:center}
.mb2.pri{background:var(--pri);color:var(--onpri);grid-column:1/-1;min-height:74px}.mb2 small{font:800 12.5px var(--fb);opacity:.85;margin-top:2px}.mb2.w{grid-column:1/-1}
.panel2{background:var(--tile);border:3px solid var(--pri);border-radius:16px;overflow:hidden;flex:none}
.stt{width:100%;border-collapse:collapse;font:800 16px var(--fb)}.stt td{padding:8px 14px;border-bottom:1px solid var(--line)}.stt tr:last-child td{border-bottom:0}.stt td:last-child{text-align:right;font-family:var(--fh)}
.ptitle{background:var(--hdbg);color:var(--hdink);font:600 18px var(--fh);text-align:center;padding:8px}
.b2{min-height:54px;border-radius:14px;border:2px solid var(--pri);background:var(--tile);color:var(--ink);font:600 18px var(--fh);cursor:pointer}.b2.pri{background:var(--pri);color:var(--onpri)}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.scr>header.hd{margin:10px 12px 0;border-radius:14px;overflow:hidden;flex:none}
.wrap2{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:10px 12px calc(12px + env(safe-area-inset-bottom));overflow:hidden}
.chips{display:flex;gap:6px;flex-wrap:wrap;flex:none}.chips button{border:2px solid var(--pri);border-radius:20px;padding:3px 10px;font-weight:800;font-size:13px;background:var(--tile);color:var(--ink);cursor:pointer}.chips button.on{background:var(--pri);color:var(--onpri)}
.rkcards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rkc{background:var(--tile);border:2px solid var(--pri);border-radius:14px;overflow:hidden;text-align:center;padding-bottom:8px}.rkc.w{grid-column:1/-1}
.rkc h3{background:var(--pri);color:var(--onpri);font:600 16px var(--fh);padding:5px}.rkc p{font-weight:800;font-size:13px;margin-top:5px}
.rkc .ps{display:inline-block;background:#ffe14d;border:2px solid #b89a00;border-radius:10px;font:700 22px var(--fh);padding:0 10px;margin:5px 0;color:#3a2a00}
.rkc .mv i{font-style:normal;font-weight:900;font-size:15px;margin-left:5px}.rkc .up{color:var(--ok)}.rkc .dn{color:var(--bad)}
.rkc .tb{display:block;margin:2px auto 0;border:2px solid var(--pri);border-radius:10px;background:var(--tile);color:var(--ink);font-weight:800;font-size:13px;padding:3px 16px;cursor:pointer}
.rr2{display:flex;align-items:center;gap:10px;width:100%;padding:7px 12px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font-weight:800;font-size:15px;text-align:left;cursor:pointer}
.rr2 .p{width:28px;font-family:var(--fh)}.rr2 .n{flex:1;min-width:0}.rr2 .n small{display:block;color:var(--mute);font-size:11.5px}.rr2.me{background:color-mix(in srgb,var(--acc) 16%,transparent);box-shadow:inset 4px 0 0 var(--acc)}
.pg2{display:flex;justify-content:space-around;align-items:center;padding:6px}.pg2 button{border:0;background:none;color:var(--ink);font:700 24px var(--fh);min-width:40px;cursor:pointer}.pg2 button:disabled{opacity:.25}.pg2 span{font:700 20px var(--fh)}
.sqs{line-height:0;margin:10px 0 4px;text-align:center}.sqs i{display:inline-block;width:11px;height:11px;border-radius:2px;margin:1px}.sqs .o{background:var(--ok)}.sqs .x{background:var(--bad)}
.appg{display:flex;justify-content:space-around;align-items:center;padding:6px 4px;position:absolute;left:0;right:0;bottom:0;background:var(--bg)}
.appg button{border:0;background:none;color:var(--ink);font:700 24px var(--fh);min-width:40px;cursor:pointer}.appg button:disabled{opacity:.25}.appg span{font:700 20px var(--fh)}
#qFbRep{display:none!important}
.ptab{width:100%;border-collapse:collapse;font-weight:800;font-size:15px;margin:6px 0}.ptab td{padding:6px 4px;border-bottom:1px solid var(--line)}.ptab td:last-child{text-align:right;font-family:var(--fh)}
</style>
</head>'''
h=R(h,'</head>',CSS)
# ----- menu -----
b=R(b,'''<section class="scr on" id="menu">
 <header class="hd mhd"><div class="mosaic"></div><h1 id="mT">Quiz do dia</h1><p id="mDate"></p></header>
 <div class="mbody scroll" id="mBody"></div>''','''<section class="scr on" id="menu">
 <span id="mT" hidden></span><span id="mDate" hidden></span>
 <div class="mbody2" id="mBody"></div>''')
i=g.index('function renderMenu(){');j=g.index('// ---------- histórico ----------')
MENU=r'''// tempo de resposta (segundos) a partir dos pontos (desde 25/12)
const p2s=p=>p>100?-10*Math.log((Math.min(p,1000)-100)/900):null;
function renderMenu(){
  clearInterval(cdT);const day=today();const d=S.days[day];const st=streak();const m=day.slice(0,7);
  const ds=Object.entries(S.days).filter(([k])=>k>=SINCE());const okA=ds.reduce((s,[,x])=>s+x.ok,0),nA=ds.reduce((s,[,x])=>s+x.n,0);
  const mp=Object.entries(S.days).filter(([k])=>k.startsWith(m)).reduce((s,[,x])=>s+x.pts,0);
  let ts=0,tn=0;Object.entries(S.days).filter(([k])=>k.startsWith(m)&&k>='2026-12-25').forEach(([,x])=>{if(x.pq)Object.values(x.pq).flat().forEach(p=>{const s=p2s(p);if(s!=null){ts+=s;tn++}})});
  let main;
  if(d)main=`<button class="mb2 pri" id="mRes">${TT('Ver o resultado de hoje','See today\'s result')}<small>${fmt(d.pts)} ${TT('pontos','points')} · ${d.ok}/${d.n} · ${TT('próximo em','next in')} <span id="mCd">${hms(toMid())}</span></small></button>`;
  else if(S.cur&&S.cur.day===day)main=`<button class="mb2 pri" id="mPlay">${TT('Continuar','Continue')}<small>${S.cur.i}/${NQ(day)} · ${fmt(S.cur.pts)} ${TT('pontos','points')}</small></button>`;
  else main=`<button class="mb2 pri" id="mPlay">${TT('Jogar o de hoje','Play today\'s quiz')}<small>${NQ(day)} ${TT('perguntas','questions')} · ${NQ(day)%APPS.length?`${Math.floor(NQ(day)/APPS.length)} ${TT('ou','or')} ${Math.ceil(NQ(day)/APPS.length)}`:NQ(day)/APPS.length} ${TT('de cada quiz','from each quiz')}</small></button>`;
  const y=S.days[addDays(day,-1)];
  $('#mBody').innerHTML=`<div class="pcard"><div class="pchead" data-go="prof"><b>${esc(S.nick||TT('Jogador','Player'))}</b><span class="dshield">🔥<br>${st}</span><span class="dt">${esc(longDate(day))}<br>${NQ(day)} ${TT('perguntas','questions')}</span></div>
   <div class="pcstats"><button data-go="liga"><b id="mLgP">–</b><small>${TT('liga de','league of')} ${esc(monthName(m).split(' ')[0])}</small></button><div><b>${fmt(mp)}</b><small>${TT('pontos no mês','points this month')}</small></div><div><b>⏱️ ${tn?String(Math.round(ts/tn*10)/10).replace('.',LANG==='en'?'.':','):'–'} s</b><small>${TT('tempo médio','average time')}</small></div>
   <div><b>${ds.length}</b><small>${TT('dias jogados','days played')}</small></div><div><b>${nA?Math.round(okA/nA*100)+'%':'–'}</b><small>${TT('certas','correct')}</small></div><button data-go="prof"><b>🏅 ${S.badgeN!=null?S.badgeN:'–'}</b><small>badges</small></button></div>
   <p class="pcline" id="mLine">${y?`${TT('Ontem','Yesterday')}: ${y.ok} ${TT('de','of')} ${y.n} · ${fmt(y.pts)} ${TT('pontos','points')}`:TT('⚡ A rapidez conta muito: 1000 pontos se respondes logo.','⚡ Speed counts: 1000 points if you answer at once.')}</p></div>
   <div class="hgrid2">${main}<button class="mb2" data-go="liga">${TT('Liga','League')}</button><button class="mb2" id="mArena">⚔️ Arena</button><button class="mb2" data-go="hist">${TT('Histórico','History')}</button><button class="mb2" data-go="stats">${TT('Estatísticas','Statistics')}</button><button class="mb2" data-go="prof">${TT('Perfil','Profile')}</button><button class="mb2" id="mMenu">Menu</button><a class="mb2 w" href="../jogos/">${TT('Todos os quizzes','All quizzes')}</a></div>`;
  $('#mArena').onclick=()=>modal(`<h2>⚔️ Arena</h2><p>${TT('Em breve: duelos por convite contra outros jogadores, com 25 a 30 perguntas e 24 horas para jogar.','Coming soon: invite-only duels against other players, with 25 to 30 questions and 24 hours to play.')}</p><button class="btn" data-m="x">OK</button>`,()=>closeModal());
  $('#mMenu').onclick=()=>modal(`<h2>Menu</h2><div style="display:flex;flex-direction:column;gap:8px"><button class="btn alt" data-m="settings">${TT('Definições','Settings')}</button><button class="btn alt" data-m="help">${TT('Ajuda','Help')}</button></div><button class="btn" data-m="x">${TT('Fechar','Close')}</button>`,k=>{closeModal();if(k==='settings'||k==='help'){const f=document.createElement('button');f.dataset.go=k;f.style.display='none';document.body.appendChild(f);f.click();f.remove()}});
  const p=$('#mPlay');if(p)p.onclick=()=>(S.cur&&S.cur.day===day)||S.noInfo?startDay():playInfo();const r=$('#mRes');if(r)r.onclick=()=>showResult(day);
  if(d)cdT=setInterval(()=>{const e=$('#mCd');if(!e||cur!=='menu'){clearInterval(cdT);return}const s=toMid();e.textContent=hms(s);if(s<=1){clearInterval(cdT);setTimeout(renderMenu,1500)}},1000);
  if(S.nick)rpc('gd_me',{p_id:S.uid,p_month:m,p_day:day}).then(x=>{const e=$('#mLgP');if(e&&x)e.textContent=x.mpts?`${x.mpos}.º`:'–';const l=$('#mLine');if(l&&x&&x.dpos&&d)l.textContent=`${TT('Hoje','Today')}: ${d.ok}/${d.n} · ${x.dpos}.º ${TT('de','of')} ${x.dn}`}).catch(()=>{});
}
'''
g=g[:i]+MENU+g[j:]
# ----- antes de começar: tabela em vez do gráfico -----
pf=R(pf,'''<div class="pdec" aria-hidden="true">${[[0,1000],[5,646],[10,431],[20,222]].map(([s,v])=>`<div><i style="height:${Math.round(v*.07)}px"></i><b>${v}</b><span>${s} s</span></div>`).join('')}</div>''',
'''<table class="ptab">${[[TT('Resposta imediata','Instant answer'),1000],[TT('Aos 5 s','After 5 s'),646],[TT('Aos 10 s','After 10 s'),431],[TT('Aos 20 s','After 20 s'),222],[TT('Resposta errada','Wrong answer'),0]].map(([a,v])=>`<tr><td>${a}</td><td>${fmt(v)}</td></tr>`).join('')}</table>''')
pf=R(pf,'''<button class="btn" data-m="go">${TT('Começar','Start')}</button><button class="btn alt" data-m="x">${TT('Agora não','Not now')}</button>''','''<div class="row2" style="margin-top:6px"><button class="b2" data-m="x">${TT('Voltar','Back')}</button><button class="b2 pri" data-m="go">${TT('Começar','Start')}</button></div>''')
# ----- fim do dia -----
i=b.index('<section class="scr" id="result">');j=b.index('</section>',i)+len('</section>')
b=b[:i]+'''<section class="scr" id="result">
 <div class="wrap2" style="justify-content:center">
  <div class="panel2" style="padding:14px;text-align:center"><h2 id="rTitle" style="font:600 24px var(--fh)"></h2><div id="rScore" style="font:600 40px var(--fh);margin-top:4px"></div><p class="muted" style="font-weight:800">${'pontos'}</p>
   <table class="stt" id="rTab" style="margin-top:8px"></table><div class="sqs" id="rSq"></div><p class="muted" id="rMsg" style="font-weight:800"></p><div id="rPer" hidden></div>
   <div class="row2" style="margin-top:10px"><button class="b2 pri" id="rShare" style="grid-column:1/-1">Partilhar resultado</button><button class="b2" id="rRev">Ver respostas</button><button class="b2" id="rMenu">Menu</button></div></div>
 </div>
</section>'''.replace("${'pontos'}",'<span id="rPtsL">pontos</span>')+b[j:]
i=g.index('function showResult(day,fresh){');j=g.index("$('#rMenu').onclick=()=>go('menu');")
SR=r'''function showResult(day,fresh){
  const d=S.days[day];if(!d){go('menu');return}RDAY=day;
  $('#rTitle').textContent=day===today()?TT('Dia concluído!','Day complete!'):longDate(day);
  $('#rScore').textContent=fmt(d.pts);$('#rPtsL').textContent=TT('pontos','points');
  let ts=0,tn=0;if(d.pq&&day>='2026-12-25')Object.values(d.pq).flat().forEach(p=>{const s=p2s(p);if(s!=null){ts+=s;tn++}});
  const rows=[[TT('Certas','Correct'),`${d.ok} / ${d.n}`],[TT('Tempo médio','Average time'),tn?String(Math.round(ts/tn*10)/10).replace('.',LANG==='en'?'.':',')+' s':'–'],[TT('Posição do dia','Position of the day'),'<span id="rPos">–</span>'],[TT('Liga do mês','League of the month'),'<span id="rLg">–</span>']];
  $('#rTab').innerHTML=rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
  $('#rSq').innerHTML=APPS.flatMap(a=>d.per[a[0]]||[]).map(x=>`<i class="${x?'o':'x'}"></i>`).join('');
  $('#rMsg').textContent='';$('#rPer').innerHTML=perHtml(d);
  go('result');
  if(S.nick)setTimeout(()=>rpc('gd_me',{p_id:S.uid,p_month:day.slice(0,7),p_day:day}).then(m=>{if(m&&m.dpos)RPOS={day,p:m.dpos,n:m.dn};if(RDAY!==day||!m)return;if(m.dpos)$('#rPos').textContent=`${m.dpos}.º ${TT('de','of')} ${m.dn}`;if(m.mpts)$('#rLg').textContent=`${m.mpos}.º ${TT('de','of')} ${m.mn}`}).catch(()=>{}),1500);
  if(fresh&&(!S.nick||S.autoNick)&&!S.askedNick){S.askedNick=1;save();setTimeout(()=>askNick(()=>{d.sent=0;submit(day)}),700)}
}
'''
g=g[:i]+SR+g[j:]
g=R(g,"$('#rShare').onclick=","$('#rShare').textContent=TT('Partilhar resultado','Share result');$('#rRev').textContent=TT('Ver respostas','See answers');\n$('#rShare').onclick=")
# ----- liga: cartões + Top de 10 -----
i=b.index('<section class="scr" id="liga">');j=b.index('</section>',i)+len('</section>')
b=b[:i]+'''<section class="scr" id="liga">
 <header class="hd"><div class="mosaic"></div><div class="bar"><button class="ib" id="lgBack" aria-label="Voltar">‹</button><h2 id="lgT">Liga</h2></div></header>
 <div class="wrap2">
  <div class="chips" id="lgApps"></div>
  <p class="muted lgnote" id="lgNote" style="display:none;margin:0"></p>
  <div class="rkcards" id="lgCards"></div>
  <div class="panel2" id="lgTopW" style="display:none"><div class="ptitle" id="lgTopH"></div><div id="lgList"></div><div class="pg2" id="lgPg"></div>
   <div style="display:grid;grid-template-columns:56px 1fr;gap:8px;padding:0 10px 10px"><button class="b2" id="lgMine" aria-label="A minha posição">🎯</button><button class="b2" id="lgTopBack">Voltar</button></div></div>
  <div id="lgTabs" hidden></div><div id="lgMe" hidden></div>
 </div>
</section>'''+b[j:]
i=g.index('function renderLiga(){');j=g.index('// ---------- dias seguidos ----------')
LG=r'''// liga: cartões (Mês, Hoje, Semana, Ano, Vencedores) com a posição e a seta; Top com 10 por página
const LGP=10;let LGT={rows:[],p:0,tab:'m'};
const lgKinds=()=>{const d=today();return[['m',TT('Liga de ','League of ')+monthName(d.slice(0,7)).replace(/ de \d{4}$/,'').replace(/ \d{4}$/,''),1],['d',TT('Hoje','Today')],['w',TT('Semana','Week')],['y',d.slice(0,4)],['v',TT('Vencedores','Winners')]]};
function renderLiga(){
  $('#lgT').textContent=TT('Liga','League');const d=today();
  $('#lgApps').innerHTML=[['all',TT('Geral','Overall'),'🏁'],...APPS.map(a=>[a[0],a[1],a[3]])].map(([k,n,e])=>`<button class="${k===lgApp?'on':''}" data-ap="${k}" aria-label="${esc(n)}">${e} ${esc(n)}</button>`).join('');
  $('#lgNote').textContent=d<BSTART?TT('Em dezembro as ligas não dão vitórias nem badges. Começam a contar a 1 de janeiro.','In December the leagues give no wins or badges. They start counting on 1 January.'):'';
  $('#lgNote').style.display=d<BSTART?'block':'none';
  $('#lgTopW').style.display='none';$('#lgCards').style.display='';$('#lgApps').style.display='';
  if(!S.lgPrev)S.lgPrev={};const ap=lgApp;
  $('#lgCards').innerHTML=lgKinds().map(([k,t,w])=>`<div class="rkc${w?' w':''}"><h3>${esc(t)}</h3><p id="lgc_p_${k}">${k==='v'?TT('meses, semanas e anos','months, weeks and years'):'–'}</p><div><span class="ps" id="lgc_r_${k}">${k==='v'?'🏆':'–'}</span><span class="mv" id="lgc_m_${k}"></span></div><button class="tb" data-top="${k}">Top</button></div>`).join('');
  if(!S.uid)return;
  lgKinds().filter(x=>x[0]!=='v').forEach(([k])=>{const [f,t]=lgRange(k);rpc('gd_board_me',{p_app:ap,p_from:f,p_to:t,p_id:S.uid}).then(r=>{const x=r&&r[0];if(!x||ap!==lgApp)return;
    $('#lgc_p_'+k).textContent=`${fmt(x.pts)} ${TT('pontos','points')}`;$('#lgc_r_'+k).textContent=`${x.rk}.º`;
    const pk=ap+':'+k+':'+f,pr=S.lgPrev[pk];if(pr&&pr!==x.rk)$('#lgc_m_'+k).innerHTML=pr>x.rk?`<i class="up">▲${pr-x.rk}</i>`:`<i class="dn">▼${x.rk-pr}</i>`;S.lgPrev[pk]=x.rk;save()}).catch(()=>{})});
}
$('#lgApps').onclick=e=>{const b=e.target.closest('[data-ap]');if(!b)return;lgApp=b.dataset.ap;renderLiga()};
$('#lgCards').onclick=e=>{const b=e.target.closest('[data-top]');if(b){lgTab=b.dataset.top;loadLiga()}};
$('#lgBack').onclick=()=>{if($('#lgTopW').style.display!=='none')renderLiga();else go('menu')};
$('#lgTopBack').onclick=()=>renderLiga();
function lgPage(){
  const L=$('#lgList'),rows=LGT.rows,mine=n=>S.nick&&n&&n.toLowerCase()===S.nick.toLowerCase();const pages=Math.max(1,Math.ceil(rows.length/LGP));LGT.p=Math.min(LGT.p,pages-1);const o=LGT.p*LGP;
  if(LGT.tab==='v'){const lab=r=>r.kind==='y'?TT('Ano ','Year ')+r.key.slice(0,4):r.kind==='m'?monthName(r.key.slice(0,7)):TT('Semana de ','Week of ')+r.key.slice(8,10)+'/'+r.key.slice(5,7);
    L.innerHTML=rows.length?rows.slice(o,o+LGP).map(r=>`<button class="rr2" data-nick="${esc(r.nick)}"><b class="p">${r.kind==='y'?'👑':r.kind==='m'?'🏆':'🥇'}</b><span class="n">${esc(r.nick)}<small>${esc(lab(r))}</small></span><span>${fmt(r.pts)}</span></button>`).join(''):`<p class="muted" style="padding:10px">${TT('As vitórias começam a contar a 1 de janeiro de 2027. A primeira semana acaba a 10 de janeiro.','Wins start counting on 1 January 2027. The first week ends on 10 January.')}</p>`}
  else L.innerHTML=rows.length?rows.slice(o,o+LGP).map((r,i)=>`<button class="rr2${mine(r.nick)?' me':''}" data-nick="${esc(r.nick)}"><b class="p">${o+i+1}</b><span class="n">${esc(r.nick)}<small>${LGT.tab==='d'?'':`${r.days} ${r.days==1?TT('dia','day'):TT('dias','days')} · `}${r.ok} ${TT('certas','correct')}${r.secs!=null?` · ⏱️ ${String(r.secs).replace('.',',')} s`:''}</small></span><span>${fmt(r.pts)}</span></button>`).join(''):`<p class="muted" style="padding:10px">${TT('Ainda ninguém. Sê o primeiro!','Nobody yet. Be the first!')}</p>`;
  $('#lgPg').innerHTML=`<button data-lp="0"${LGT.p?'':' disabled'}>«</button><button data-lp="${LGT.p-1}"${LGT.p?'':' disabled'}>‹</button><span>${LGT.p+1} | ${pages}</span><button data-lp="${LGT.p+1}"${LGT.p<pages-1?'':' disabled'}>›</button><button data-lp="${pages-1}"${LGT.p<pages-1?'':' disabled'}>»</button>`;
}
$('#lgPg').onclick=e=>{const b=e.target.closest('[data-lp]');if(b&&!b.disabled){LGT.p=+b.dataset.lp;lgPage()}};
$('#lgMine').onclick=()=>{const i=LGT.rows.findIndex(r=>S.nick&&r.nick&&r.nick.toLowerCase()===S.nick.toLowerCase());if(i>=0){LGT.p=Math.floor(i/LGP);lgPage()}else toast(TT('Ainda não estás nesta tabela.','You are not in this table yet.'))};
async function loadLiga(){
  const tab=lgTab,ap=lgApp;const kk=lgKinds().find(x=>x[0]===tab);
  $('#lgCards').style.display='none';$('#lgApps').style.display='none';$('#lgTopW').style.display='';
  $('#lgTopH').textContent='Top · '+(kk?kk[1]:'')+' · '+(ap==='all'?TT('Geral','Overall'):AP[ap].n);
  $('#lgList').innerHTML=`<p class="muted" style="padding:10px">${TT('A carregar…','Loading…')}</p>`;$('#lgPg').innerHTML='';
  try{let rows;if(tab==='v')rows=await rpc('gd_winners2',{p_app:ap});else{const [f,t]=lgRange(tab);rows=await rpc('gd_board2',{p_app:ap,p_from:f,p_to:t})}
    if(tab!==lgTab||ap!==lgApp)return;LGT={rows,p:0,tab};lgPage()}
  catch(e){$('#lgList').innerHTML=`<p class="muted" style="padding:10px">${TT('Sem ligação à internet.','No internet connection.')}</p>`}
}
'''
g=g[:i]+LG+g[j:]
# ----- histórico e estatísticas em painéis -----
b=R(b,'<div class="cal" id="hsCal"></div>','<div class="panel2" style="margin:0 12px;padding:6px"><div class="cal" id="hsCal" style="padding:0"></div></div>')
g=R(g,"""  $('#hsSum').innerHTML=`<div class="stats2"><div class="stat tile"><b>${n}</b><span>${TT('dias jogados','days played')}</span></div><div class="stat tile"><b>${fmt(tot)}</b><span>${TT('pontos no mês','points this month')}</span></div><div class="stat tile"><b>${n?fmt(Math.round(tot/n)):'—'}</b><span>${TT('média por dia','average per day')}</span></div><div class="stat tile"><b>${best?fmt(best):'—'}</b><span>${TT('melhor dia','best day')}</span></div></div>`;""",
"""  $('#hsSum').innerHTML=`<div class="panel2"><table class="stt"><tr><td>${TT('Dias jogados','Days played')}</td><td>${n}</td></tr><tr><td>${TT('Pontos no mês','Points this month')}</td><td>${fmt(tot)}</td></tr><tr><td>${TT('Média por dia','Average per day')}</td><td>${n?fmt(Math.round(tot/n)):'—'}</td></tr><tr><td>${TT('Melhor dia','Best day')}</td><td>${best?fmt(best):'—'}</td></tr></table></div><p class="muted" style="text-align:center;font-size:13px">${TT('Toca num dia para ver o resultado e as respostas.','Tap a day to see the result and answers.')}</p>`;""")
g=R(g,"""  $('#stBody').innerHTML=`<div class="stats2"><div class="stat tile"><b>${ds.length}</b><span>${TT('dias jogados','days played')}</span></div><div class="stat tile"><b>${nAll?Math.round(okAll/nAll*100):0}%</b><span>${TT('certas','correct')}</span></div><div class="stat tile"><b>🔥 ${Math.max(S[BK()]||0,streak())}</b><span>${TT('maior sequência','longest streak')}</span></div><div class="stat tile"><b>${ds.length?fmt(Math.round(tot/ds.length)):'—'}</b><span>${TT('média por dia','average per day')}</span></div></div>`+""",
"""  $('#stBody').innerHTML=`<div class="panel2"><table class="stt"><tr><td>${TT('Dias jogados','Days played')}</td><td>${ds.length}</td></tr><tr><td>${TT('Certas','Correct')}</td><td>${nAll?Math.round(okAll/nAll*100):0}%</td></tr><tr><td>🔥 ${TT('Maior sequência','Longest streak')}</td><td>${Math.max(S[BK()]||0,streak())}</td></tr><tr><td>${TT('Média por dia','Average per day')}</td><td>${ds.length?fmt(Math.round(tot/ds.length)):'—'}</td></tr></table></div>`+""")
# ----- ecrãs sem deslizar (páginas automáticas) -----
AP=r'''
// ===== ecrãs sem deslizar: o que não cabe passa para páginas =====
const AP_SEL=['#stBody','#pfBody','#rvList','#hpBody','#sgBody'];const apSt=new Map();
function apRun(el){if(!el||!el.offsetParent)return;const st=apSt.get(el)||{p:0};apSt.set(el,st);st.busy=1;
  const host=el.tagName==='OL'?el.parentElement:el;const old=host.querySelector(':scope>.appg');if(old)old.remove();
  el.querySelectorAll('[data-aph]').forEach(k=>{k.style.display='';delete k.dataset.aph});host.style.overflow='hidden';host.style.position='relative';
  const H=host.clientHeight-56;const flat=(arr,d)=>arr.flatMap(k=>d<3&&(k.offsetHeight>H||k.scrollHeight>k.clientHeight+2)&&k.children.length>1&&!k.matches('table,svg')?flat([...k.children],d+1):[k]);
  const kids=flat([...el.children].filter(k=>!k.classList.contains('appg')),0);const top0=host.getBoundingClientRect().top;
  const pages=[];let cur=[],start=null;for(const k of kids){const r=k.getBoundingClientRect();const t=r.top-top0,bt=r.bottom-top0;if(start==null)start=t;if(cur.length&&bt-start>H&&t>start+1){pages.push(cur);cur=[];start=t}cur.push(k)}if(cur.length)pages.push(cur);
  if(pages.length<=1){host.style.overflow='';setTimeout(()=>{st.busy=0},0);return}
  st.p=Math.min(st.p,pages.length-1);kids.forEach(k=>{k.style.display='none';k.dataset.aph=1});pages[st.p].forEach(k=>{k.style.display='';delete k.dataset.aph});
  const pg=document.createElement('div');pg.className='appg';pg.innerHTML=`<button data-ap="0"${st.p?'':' disabled'}>«</button><button data-ap="${st.p-1}"${st.p?'':' disabled'}>‹</button><span>${st.p+1} | ${pages.length}</span><button data-ap="${st.p+1}"${st.p<pages.length-1?'':' disabled'}>›</button><button data-ap="${pages.length-1}"${st.p<pages.length-1?'':' disabled'}>»</button>`;
  pg.onclick=e=>{const x=e.target.closest('[data-ap]');if(!x||x.disabled)return;e.stopPropagation();st.p=+x.dataset.ap;apRun(el)};host.appendChild(pg);setTimeout(()=>{st.busy=0},0)}
function apAll(){AP_SEL.forEach(s=>{const el=$(s);if(el&&el.offsetParent&&el.dataset.apd){delete el.dataset.apd;apRun(el)}})}
AP_SEL.forEach(s=>{const el=$(s);if(!el)return;el.dataset.apd=1;new MutationObserver(()=>{const st=apSt.get(el);if(st&&st.busy)return;if(st)st.p=0;el.dataset.apd=1;clearTimeout(el._apT);el._apT=setTimeout(()=>{if(el.offsetParent){delete el.dataset.apd;apRun(el)}},30)}).observe(el,{childList:true})});
'''
g=R(g,"window.__D=",AP+"window.__D=")
g=R(g,"function go(id){cur=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));","function go(id){cur=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));setTimeout(()=>{if(typeof apAll==='function')apAll()},30);")
open(D+'game.js','w').write(g);open(D+'body.part','w').write(b);open(D+'head.part','w').write(h);open(D+'prof.js','w').write(pf)
print('ok')
