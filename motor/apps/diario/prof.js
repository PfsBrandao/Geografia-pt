// ================= Badges, perfil completo e ligas por tema =================
const BSTART='2027-01-01';
const AZB='#1d4f91',AZW='#f4f7fb';
const ART={
capicua:`<text x="20" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="${AZB}">23432</text><path d="M9 28 q11 6 22 0" fill="none" stroke="${AZB}" stroke-width="1.5"/><path d="M29 26l2 2-2 2" fill="none" stroke="${AZB}" stroke-width="1.5"/>`,
redonda:`<circle cx="12" cy="20" r="4.5" fill="none" stroke="${AZB}" stroke-width="2"/><circle cx="20" cy="20" r="4.5" fill="none" stroke="${AZB}" stroke-width="2"/><circle cx="28" cy="20" r="4.5" fill="none" stroke="${AZB}" stroke-width="2"/>`,
gemeos:`<circle cx="15" cy="15" r="4" fill="${AZB}"/><circle cx="25" cy="15" r="4" fill="${AZB}"/><path d="M8 30q7-10 14 0M18 30q7-10 14 0" fill="${AZB}"/>`,
equil:`<path d="M6 26h28" stroke="${AZB}" stroke-width="2"/><circle cx="20" cy="13" r="3" fill="${AZB}"/><path d="M20 16v7M13 18l7 2 7-2" stroke="${AZB}" stroke-width="2" fill="none"/>`,
escada:`<path d="M7 31h6v-5h6v-5h6v-5h6v-5h3" fill="none" stroke="${AZB}" stroke-width="2.4" stroke-linejoin="round"/>`,
pleno:`<text x="20" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="${AZB}">100%</text><path d="M9 29h22M9 11h22" stroke="${AZB}" stroke-width="1.5"/>`,
renasc:`<circle cx="20" cy="20" r="11" fill="none" stroke="${AZB}" stroke-width="1.5"/><rect x="11" y="11" width="18" height="18" fill="none" stroke="${AZB}" stroke-width="1.5"/><path d="M20 12v16M12 20h16" stroke="${AZB}" stroke-width="1.2"/>`,
rosa:`<path d="M20 6l3 11 11 3-11 3-3 11-3-11-11-3 11-3z" fill="${AZB}"/><path d="M20 12l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="${AZW}"/>`,
raio:`<path d="M23 5L11 22h7l-2 13 13-18h-7z" fill="${AZB}"/>`,
gatilho:`<circle cx="20" cy="20" r="9" fill="none" stroke="${AZB}" stroke-width="2"/><circle cx="20" cy="20" r="2.5" fill="${AZB}"/><path d="M20 6v6M20 28v6M6 20h6M28 20h6" stroke="${AZB}" stroke-width="2"/>`,
foto:`<path d="M10 8v26" stroke="${AZB}" stroke-width="2"/><path d="M10 9h20v12H10z" fill="${AZW}" stroke="${AZB}"/><path d="M10 9h5v4h-5zM20 9h5v4h-5zM15 13h5v4h-5zM25 13h5v4h-5zM10 17h5v4h-5zM20 17h5v4h-5z" fill="${AZB}"/>`,
remont:`<path d="M8 30c8 0 8-14 18-18" fill="none" stroke="${AZB}" stroke-width="2.4"/><path d="M22 9l6 2-3 6" fill="none" stroke="${AZB}" stroke-width="2.4"/>`,
sete:`<text x="20" y="27" text-anchor="middle" font-size="18" font-weight="700" fill="${AZB}">7</text><path d="M6 8l1.5 3 3 .5-2 2 .5 3-3-1.5-3 1.5.5-3-2-2 3-.5z" fill="${AZB}"/>`,
bicamp:`<path d="M8 25l2-11 5 6 5-8 5 8 5-6 2 11z" fill="${AZB}"/><text x="20" y="34" text-anchor="middle" font-size="7" font-weight="700" fill="${AZB}">×2</text>`,
penta:`<path d="M8 23l2-11 5 6 5-8 5 8 5-6 2 11z" fill="#BA7517"/><g fill="${AZB}">${[0,1,2,3,4].map(i=>`<circle cx="${10+i*5}" cy="30" r="1.8"/>`).join('')}</g>`,
tricamp:`<path d="M8 25l2-11 5 6 5-8 5 8 5-6 2 11z" fill="${AZB}"/><text x="20" y="34" text-anchor="middle" font-size="7" font-weight="700" fill="${AZB}">×3</text>`,
pao:`<ellipse cx="20" cy="21" rx="13" ry="8" fill="${AZB}"/><path d="M13 17l3 7M19 15l3 8M25 16l3 7" stroke="${AZW}" stroke-width="1.5"/>`,
seteem7:`<g fill="${AZB}"><rect x="5" y="16" width="3.4" height="9" rx="1"/><rect x="9.4" y="16" width="3.4" height="9" rx="1"/><rect x="13.8" y="16" width="3.4" height="9" rx="1"/><rect x="18.2" y="16" width="3.4" height="9" rx="1"/><rect x="22.6" y="16" width="3.4" height="9" rx="1"/><rect x="27" y="16" width="3.4" height="9" rx="1"/><rect x="31.4" y="16" width="3.4" height="9" rx="1"/></g><path d="M8 30h24" stroke="${AZB}" stroke-width="1.2"/>`,
lua:`<circle cx="20" cy="20" r="11" fill="${AZB}"/><circle cx="16" cy="16" r="2.2" fill="${AZW}" opacity=".5"/><circle cx="24" cy="24" r="1.6" fill="${AZW}" opacity=".5"/><circle cx="23" cy="15" r="1.2" fill="${AZW}" opacity=".5"/>`,
cem:`<text x="20" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="${AZB}">100</text><path d="M8 29h24M8 11h24" stroke="${AZB}" stroke-width="1.2"/>`,
sol:`<circle cx="20" cy="20" r="7" fill="${AZB}"/><g stroke="${AZB}" stroke-width="2"><path d="M20 6v4M20 30v4M6 20h4M30 20h4M10 10l3 3M27 27l3 3M30 10l-3 3M13 27l-3 3"/></g>`,
mil:`<path d="M24 8a12 12 0 1 0 6 21a10 10 0 1 1-6-21z" fill="${AZB}"/><path d="M28 11l1 2.5 2.5.3-2 1.7.6 2.5-2.1-1.4-2.1 1.4.6-2.5-2-1.7 2.5-.3z" fill="${AZB}"/>`,
alex:`<path d="M7 12l13-6 13 6z" fill="${AZB}"/><path d="M10 14v14M16 14v14M24 14v14M30 14v14" stroke="${AZB}" stroke-width="2.5"/><path d="M7 31h26" stroke="${AZB}" stroke-width="2.5"/>`,
cravo:`<path d="M20 34V19" stroke="#3B6D11" stroke-width="2"/><path d="M20 22q-6 2-7-3" fill="none" stroke="#3B6D11" stroke-width="1.5"/><path d="M13 13q2-6 4-2 1-5 3-1 2-4 3 1 2-4 4 2-2 6-7 6t-7-6z" fill="#C0392B"/>`,
sardinha:`<path d="M6 20q10-9 22 0q-12 9-22 0z" fill="${AZB}"/><path d="M28 20l6-5v10z" fill="${AZB}"/><circle cx="11" cy="19" r="1.3" fill="${AZW}"/><path d="M14 20h10" stroke="${AZW}" stroke-width=".8"/>`,
castanha:`<path d="M20 9q11 4 10 16q-10 6-20 0q-1-12 10-16z" fill="#7a4a1f"/><path d="M11 25q9 4 18 0" stroke="#d9b48a" stroke-width="2" fill="none"/>`,
passas:`<g fill="#4B1528"><circle cx="15" cy="15" r="3.4"/><circle cx="22" cy="15" r="3.4"/><circle cx="18.5" cy="21" r="3.4"/><circle cx="25.5" cy="21" r="3.4"/><circle cx="22" cy="27" r="3.4"/></g><path d="M19 11q2-5 6-6" stroke="#3B6D11" stroke-width="1.5" fill="none"/>`,
galo:`<path d="M12 30q-4-12 6-16q0-6 5-6q4 0 4 4l4 1-4 2q2 10-6 15z" fill="${AZB}"/><path d="M19 8q1-4 3-1 1-3 3 0" fill="#C0392B"/><path d="M8 18q2 8 6 10" stroke="${AZB}" stroke-width="3" fill="none"/><circle cx="24" cy="11" r="1" fill="${AZW}"/>`,
coruja:`<path d="M10 12l3 3h14l3-3v14q-10 10-20 0z" fill="${AZB}"/><circle cx="16" cy="19" r="4" fill="${AZW}"/><circle cx="24" cy="19" r="4" fill="${AZW}"/><circle cx="16" cy="19" r="1.8" fill="${AZB}"/><circle cx="24" cy="19" r="1.8" fill="${AZB}"/><path d="M19 23l1 2 1-2z" fill="#EF9F27"/>`,
lince:`<path d="M5 20q15-14 30 0q-15 14-30 0z" fill="none" stroke="${AZB}" stroke-width="2"/><circle cx="20" cy="20" r="5.5" fill="${AZB}"/><circle cx="21.5" cy="18.5" r="1.6" fill="${AZW}"/>`,
gema:`<ellipse cx="20" cy="21" rx="12" ry="10" fill="${AZW}" stroke="${AZB}" stroke-width="1.5"/><circle cx="20" cy="21" r="5.5" fill="#EF9F27"/>`,
caravela:`<path d="M8 27h24l-4 5H12z" fill="${AZB}"/><path d="M20 8v19" stroke="${AZB}" stroke-width="1.5"/><path d="M12 12h16l-2 11H14z" fill="${AZW}" stroke="${AZB}" stroke-width="1.2"/><path d="M17 15h6v5h-6zM19 14v7M16 17.5h8" stroke="#C0392B" stroke-width="1.6"/>`,
claquete:`<rect x="8" y="16" width="24" height="15" rx="1" fill="${AZB}"/><path d="M8 11l23-4 1 5-23 4z" fill="${AZB}"/><path d="M13 10l3 4M19 9l3 4M25 8l3 4" stroke="${AZW}" stroke-width="1.8"/>`,
ouvido:`<path d="M16 28V11l13-3v16" fill="none" stroke="${AZB}" stroke-width="2.2"/><ellipse cx="13" cy="28" rx="4" ry="3" fill="${AZB}"/><ellipse cx="26" cy="24" rx="4" ry="3" fill="${AZB}"/>`,
eureka:`<path d="M16 7h8M17 7v9l-7 13q-1 3 2 3h16q3 0 2-3l-7-13V7" fill="none" stroke="${AZB}" stroke-width="2"/><path d="M12.5 25h15l2 4q.5 1.5-1 1.5H11.5q-1.5 0-1-1.5z" fill="${AZB}"/>`,
tombo:`<path d="M13 32V13h14v19z" fill="${AZB}"/><path d="M12 13V9h3v2h3V9h4v2h3V9h3v4z" fill="${AZB}"/><path d="M18 32v-6a2 2 0 0 1 4 0v6" fill="${AZW}"/><rect x="18.5" y="16" width="3" height="4" fill="${AZW}"/>`,
hattrick:`<g fill="none" stroke="${AZB}" stroke-width="1.5"><circle cx="12" cy="24" r="5"/><circle cx="28" cy="24" r="5"/><circle cx="20" cy="13" r="5"/></g><g fill="${AZB}"><circle cx="12" cy="24" r="1.8"/><circle cx="28" cy="24" r="1.8"/><circle cx="20" cy="13" r="1.8"/></g>`,
pincel:`<path d="M28 6l4 4-13 13-4-4z" fill="${AZB}"/><path d="M15 19q-6 1-6 7t-3 7q9 0 13-6z" fill="#C0392B"/>`,
enciclo:`<path d="M9 10h9q2 0 2 2v19q0-2-2-2H9z" fill="${AZB}"/><path d="M31 10h-9q-2 0-2 2v19q0-2 2-2h9z" fill="${AZB}" opacity=".7"/>`,
autogolo:`<path d="M6 30V12h28v18" fill="none" stroke="${AZB}" stroke-width="1.6"/><path d="M6 17h28M6 22h28M6 27h28M12 12v18M18 12v18M24 12v18M30 12v18" stroke="${AZB}" stroke-width=".5"/><circle cx="20" cy="25" r="5" fill="${AZW}" stroke="${AZB}" stroke-width="1.5"/><path d="M20 22l2.5 2-1 3h-3l-1-3z" fill="${AZB}"/>`,
coroa_w:`<path d="M8 27l2-13 5 6 5-9 5 9 5-6 2 13z" fill="#a0613a"/><rect x="8" y="28" width="24" height="3" fill="#a0613a"/><circle cx="20" cy="20" r="1.8" fill="${AZW}"/>`,
coroa_m:`<path d="M8 27l2-13 5 6 5-9 5 9 5-6 2 13z" fill="#8a96a3"/><rect x="8" y="28" width="24" height="3" fill="#8a96a3"/><circle cx="20" cy="20" r="1.8" fill="${AZW}"/>`,
coroa_y:`<path d="M8 27l2-13 5 6 5-9 5 9 5-6 2 13z" fill="#BA7517"/><rect x="8" y="28" width="24" height="3" fill="#BA7517"/><circle cx="20" cy="20" r="1.8" fill="${AZW}"/>`};
const MAO={gp:['gema','Português de gema','Proper Portuguese'],gw:['caravela','Caravela','Caravel'],ga:['pincel','Pincel de ouro','Golden brush'],gm:['ouvido','Ouvido absoluto','Perfect pitch'],gf:['claquete','Claquete','Clapperboard'],gc:['eureka','Eureka','Eureka'],gh:['tombo','Torre do Tombo','Torre do Tombo'],gs:['hattrick','Hat-trick','Hat-trick'],gk:['enciclo','Enciclopédia','Encyclopedia']};
const APN=k=>{const a=APPS.find(x=>x[0]===k);return a?a[1]:k};
// [id, arte, nome pt, nome en, regra pt, regra en, grupo]
const BDEF=[
 ...APPS.filter(([k])=>MAO[k]).map(([k])=>['mao_'+k,MAO[k][0],MAO[k][1],MAO[k][2],'Todas certas em '+APN(k)+' num dia.','Every '+APN(k)+' question right in one day.',1]),
 ['autogolo','autogolo','Autogolo','Own goal','Nenhuma certa num tema num dia.','No right answers in a topic in one day.',1],
 ['coroa_w','coroa_w','Coroa da semana','Crown of the week','Ganhar a liga semanal de um tema.','Win a topic\'s weekly league.',1],
 ['coroa_m','coroa_m','Coroa do mês','Crown of the month','Ganhar a liga mensal de um tema.','Win a topic\'s monthly league.',1],
 ['coroa_y','coroa_y','Coroa do ano','Crown of the year','Ganhar a liga anual de um tema.','Win a topic\'s yearly league.',1],
 ['pleno','pleno','Pleno','Clean sweep','Todas as perguntas certas num dia.','Every question right in one day.',2],
 ['renasc','renasc','Renascentista','Renaissance','Pelo menos 4 certas em todos os temas no mesmo dia.','At least 4 right in every topic on the same day.',2],
 ['rosa','rosa','Rosa dos ventos','Compass rose','Todas certas pelo menos uma vez em cada tema.','Every question right at least once in every topic.',2],
 ['capicua','capicua','Capicua','Palindrome','A pontuação do dia lê-se igual nos dois sentidos.','The day\'s score reads the same both ways.',3],
 ['redonda','redonda','Conta redonda','Round number','A pontuação do dia acaba em 000.','The day\'s score ends in 000.',3],
 ['gemeos','gemeos','Gémeos','Twins','A mesma pontuação exata que outro jogador no mesmo dia.','Exactly the same score as another player that day.',3],
 ['equil','equil','Equilibrista','Tightrope','Exatamente 3 certas em todos os temas.','Exactly 3 right in every topic.',3],
 ['escada','escada','Escadinha','Staircase','1, 2, 3, 4 e 5 certas em cinco temas diferentes no mesmo dia.','1, 2, 3, 4 and 5 right in five different topics on the same day.',3],
 ['raio','raio','Relâmpago','Lightning','Média abaixo de 3 s por resposta certa, com pelo menos 39 certas (78% das perguntas).','Under 3 s on average per right answer, with at least 39 right (78% of the questions).',4],
 ['gatilho','gatilho','Gatilho','Quick draw','Acertar uma pergunta em menos de 1 segundo.','Get a question right in under 1 second.',4],
 ['foto','foto','Fotofinish','Photo finish','Ganhar o dia por menos de 200 pontos.','Win the day by under 200 points.',5],
 ['remont','remont','Remontada','Comeback','Ganhar a semana estando em 5.º ou pior na sexta-feira.','Win the week after being 5th or lower on Friday.',5],
 ['sete','sete','Sete magníficos','Magnificent seven','Ganhar a liga da semana.','Win the weekly league.',5],
 ['bicamp','bicamp','Bicampeão','Back-to-back','Ganhar a liga do mês dois meses seguidos.','Win the monthly league two months in a row.',5],
 ['tricamp','tricamp','Tricampeão','Three-peat','Ganhar a liga do mês três meses seguidos.','Win the monthly league three months in a row.',5],
 ['penta','penta','Penta','Five-peat','Ganhar a liga do mês cinco meses seguidos.','Win the monthly league five months in a row.',5],
 ['pao','pao','Pão nosso','Daily bread','7 dias seguidos.','7 days in a row.',6],
 ['seteem7','seteem7','Sete em sete','Seven of seven','Jogar os 7 dias de uma semana (segunda a domingo).','Play all 7 days of a week (Monday to Sunday).',6],
 ['lua','lua','Lua cheia','Full moon','30 dias seguidos.','30 days in a row.',6],
 ['cem','cem','Centenário','Centenary','100 dias seguidos.','100 days in a row.',6],
 ['sol','sol','Volta ao Sol','Around the Sun','365 dias seguidos.','365 days in a row.',6],
 ['mil','mil','Mil e uma noites','A thousand and one nights','1 001 respostas certas no total.','1,001 right answers in total.',7],
 ['alex','alex','Biblioteca de Alexandria','Library of Alexandria','10 000 respostas certas no total.','10,000 right answers in total.',7],
 ['cravo','cravo','Cravo','Carnation','Jogar a 25 de Abril.','Play on 25 April.',8],
 ['sardinha','sardinha','Sardinha','Sardine','Jogar no São João (24 de junho).','Play on Saint John\'s day (24 June).',8],
 ['castanha','castanha','Castanha','Chestnut','Jogar no São Martinho (11 de novembro).','Play on Saint Martin\'s day (11 November).',8],
 ['passas','passas','Passas','Raisins','Jogar a 1 de janeiro.','Play on 1 January.',8],
 ['galo','galo','Galo de Barcelos','Barcelos rooster','Jogar entre as 5h e as 7h.','Play between 5 and 7 am.',9],
 ['coruja','coruja','Coruja','Owl','Jogar entre a meia-noite e a meia-noite e meia.','Play between midnight and half past midnight.',9],
 ['lince','lince','Olho de lince','Eagle eye','Reportar uma pergunta que acabou anulada.','Report a question that ended up voided.',10]];
const tileSvg=(art,on)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="1" y="1" width="46" height="46" rx="3" fill="${on?AZW:'#e6e6e3'}" stroke="${on?AZB:'#b9b9b4'}" stroke-width="1.2"/><g fill="${on?AZB:'#c9c9c4'}"><path d="M1 9a8 8 0 0 0 8-8H4a3 3 0 0 0-3 3z"/><path d="M47 9a8 8 0 0 1-8-8h5a3 3 0 0 1 3 3z"/><path d="M1 39a8 8 0 0 1 8 8H4a3 3 0 0 1-3-3z"/><path d="M47 39a8 8 0 0 0-8 8h5a3 3 0 0 0 3-3z"/></g><g transform="translate(4 4)"${on?'':' opacity=".25"'}>${ART[art]||''}</g></svg>`;
const ld2=d=>{const x=String(d).split('-');return x[2]+'/'+x[1]+'/'+x[0]};
const packCache={};
async function packQs(day,app){const ck=day+LANG;if(!packCache[ck]){try{const r=await fetch(`d/${LANG}/${day}.json`);packCache[ck]=await r.json()}catch(e){packCache[ck]={}}}
  const KS=KSA(day,app);const arr=packCache[ck][app]||[];return KS.map(i=>arr[i]).filter(Boolean)}
const qLine=q=>`<li style="margin:3px 0">${esc(q.q)} <b>${esc(q.ol?(q.al||q.a):q.a)}</b></li>`;
async function badgeDetail(def,b){
  const d=b.d||{};const T2=(p,e)=>LANG==='en'?e:p;let h='';
  const app=d.app?APN(d.app):'';
  switch(def[0].replace(/^mao_.*/,'mao')){
    case 'mao':case 'autogolo':{const qs=await packQs(d.day,d.app);h=`${ld2(d.day)} · ${esc(app)}<ul style="margin:6px 0 0;padding-left:18px">${qs.map(qLine).join('')}</ul>`;break}
    case 'gatilho':{const qs=await packQs(d.day,d.app);const q=qs[d.j];h=`${ld2(d.day)} · ${esc(app)} · ${String(d.t).replace('.',',')} s${q?`<ul style="margin:6px 0 0;padding-left:18px">${qLine(q)}</ul>`:''}`;break}
    case 'lince':{const qs=await packQs(d.day,d.app);const q=qs[d.j];h=`${ld2(d.day)} · ${esc(app)}${q?`<ul style="margin:6px 0 0;padding-left:18px">${qLine(q)}</ul>`:''}`;break}
    case 'coroa_w':case 'coroa_m':case 'coroa_y':case 'sete':h=`${d.app?esc(app)+' · ':''}${ld2(d.from)} – ${ld2(d.to)} · ${fmt(d.pts)} ${T2('pontos','points')} (+${fmt(d.diff)})`;break;
    case 'remont':h=`${ld2(d.from)} – ${ld2(d.to)} · ${T2('na sexta estava em','on Friday you were')} ${d.fri}.º`;break;
    case 'bicamp':case 'tricamp':case 'penta':h=(d.months||[]).map(m=>esc(monthName(m))).join(', ');break;
    case 'foto':h=`${ld2(d.day)} · +${fmt(d.diff)} ${T2('pontos sobre','points ahead of')} ${esc(d.second)}`;break;
    case 'gemeos':h=`${ld2(d.day)} · ${fmt(d.pts)} ${T2('pontos, igual a','points, same as')} ${esc(d.with)}`;break;
    case 'raio':h=`${ld2(d.day)} · ${String(d.t).replace('.',',')} s ${T2('de média','on average')} · ${d.ok} ${T2('certas','right')}`;break;
    case 'pao':case 'lua':case 'cem':case 'sol':h=`${T2('Série completa a','Streak completed on')} ${ld2(d.day)}`;break;
    case 'seteem7':h=`${ld2(d.from)} – ${ld2(d.to)}`;break;
    case 'mil':case 'alex':h=`${ld2(d.day)} · ${fmt(d.tot)} ${T2('certas no total','right in total')}`;break;
    case 'galo':case 'coruja':h=`${ld2(d.day)} · ${esc(d.h)}`;break;
    case 'escada':case 'renasc':h=`${ld2(d.day)} · `+APPS.filter(([k])=>d.per&&d.per[k]).map(([k,n,c,e])=>e+' '+d.per[k].filter(Boolean).length+'/'+d.per[k].length).join(' ');break;
    default:h=d.day?`${ld2(d.day)}${d.pts!=null?' · '+fmt(d.pts)+' '+T2('pontos','points'):''}`:'';
  }
  return h;
}
function badgesHtml(p){const got={};(p.badges||[]).forEach(b=>{got[b.b]=b});
  const n=BDEF.filter(d=>got[d[0]]).length;
  return `<div class="pfsec"><h3>${TT('Badges','Badges')} · ${n} ${TT('de','of')} ${BDEF.length}</h3><p class="muted" style="font-size:12px;margin:-4px 0 8px;text-align:center">${TT('Carrega num badge para veres como se ganha.','Tap a badge to see how to earn it.')}</p>${today()<BSTART?`<p class="muted" style="font-size:13px;margin:0 0 8px">${TT('Os badges começam a contar a 1 de janeiro de 2027.','Badges start counting on 1 January 2027.')}</p>`:''}
   <div class="bdg">${BDEF.map((d,i)=>{const b=got[d[0]];return `<button class="btl${b?'':' lk'}" data-bi="${i}" aria-label="${esc(TT(d[2],d[3]))}">${tileSvg(d[1],!!b)}${b&&b.n>1?`<i class="bn">×${b.n}</i>`:''}<span>${esc(TT(d[2],d[3]))}</span></button>`}).join('')}</div>
   <div class="bdi" id="bdInfo" aria-live="polite" hidden></div></div>`}
function placesHtml(p,app){const P={};(p.places||[]).forEach(([k,a,pl,n])=>{if(a===app)P[k+pl]=n});
  const K=[['d',TT('Dia','Day')],['w',TT('Semana','Week')],['m',TT('Mês','Month')],['y',TT('Ano','Year')]];
  return `<div class="ptab"><span></span>${K.map(k=>`<span class="ph">${k[1]}</span>`).join('')}${[1,2,3].map(pl=>`<span class="pl">${['🥇','🥈','🥉'][pl-1]} ${pl}.º</span>${K.map(k=>`<span class="${P[k[0]+pl]?'pv':'p0'}">${P[k[0]+pl]||0}</span>`).join('')}`).join('')}</div>`}
async function showProfile(n){
  modal(`<h2>${esc(n)}</h2><p class="muted">${TT('A carregar…','Loading…')}</p>`,()=>closeModal());
  let p=null;try{p=await rpc('gd_profile2',{p_nick:n})}catch(err){}
  if(!p){$('#mBox').innerHTML=`<h2>${esc(n)}</h2><p class="muted">${TT('Sem ligação.','No connection.')}</p><button class="btn" data-m="x">OK</button>`;return}
  const ld=d=>{const x=String(d).split('-');return x[2]+'/'+x[1]};
  const st=(v,l)=>`<div class="stat tile"><b>${v}</b><span>${l}</span></div>`;
  const pc=(a,t)=>t?Math.round(a/t*100):0;
  const sub={};(p.sub||[]).forEach(([a,t,ok,nn])=>{(sub[a]=sub[a]||[]).push([t,ok,nn])});
  const radar=(()=>{const N=APPS.length,cx=160,cy=150,R=96;if(!p.apps||!Object.keys(p.apps).length)return '';
    const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1)]};
    const v=APPS.map(([k])=>{const x=p.apps[k];return x&&x[1]?x[0]/x[1]:0});
    let h=[.25,.5,.75,1].map(f=>`<polygon points="${APPS.map((_,i)=>pt(i,R*f).join(',')).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1"/>`).join('');
    h+=APPS.map((_,i)=>{const q=pt(i,R);return `<line x1="${cx}" y1="${cy}" x2="${q[0]}" y2="${q[1]}" stroke="var(--line)" stroke-width="1"/>`}).join('');
    h+=`<polygon points="${v.map((x,i)=>pt(i,R*Math.max(x,.02)).join(',')).join(' ')}" fill="var(--pri)" fill-opacity=".25" stroke="var(--pri)" stroke-width="2" stroke-linejoin="round"/>`;
    h+=APPS.map(([k,nm,c,e],i)=>{const q=pt(i,R+26);return `<text x="${q[0]}" y="${q[1]}" text-anchor="middle" dominant-baseline="middle" font-size="12" fill="currentColor"><tspan x="${q[0]}" dy="-.5em">${e}</tspan><tspan x="${q[0]}" dy="1.15em" font-weight="700">${Math.round(v[i]*100)}%</tspan></text>`}).join('');
    return `<svg viewBox="0 0 320 300" style="width:100%;max-width:360px;height:auto;aspect-ratio:320/300;display:block;margin:0 auto" role="img" aria-label="${esc(APPS.map(([k,nm],i)=>nm+' '+Math.round(v[i]*100)+'%').join(', '))}">${h}</svg>`})();
  const cats=APPS.filter(([k])=>p.apps&&p.apps[k]).map(([k,nm,c,e])=>{const [a,t]=p.apps[k];const ss=(sub[k]||[]).sort((x,y)=>y[2]-x[2]);
    const hasPl=(p.places||[]).some(x=>x[1]===k);
    return `<div class="pcat"><button class="pch" data-cat="${k}" aria-expanded="false"><span class="chev">›</span><span>${e}</span><span class="pn">${esc(nm)}</span><span class="pnum">${t} ${t==1?TT('pergunta','question'):TT('perguntas','questions')}<br>${a} ${a==1?TT('certa','right'):TT('certas','right')}${p.spd&&p.spd[k]!=null?` · ⏱️ ${String(p.spd[k]).replace('.',',')} s`:''}</span><b class="ppc">${pc(a,t)}%</b></button>
     <div class="psub">${hasPl?`<p class="muted" style="font-size:12px;margin:2px 0 4px">${TT('Lugares na liga de','Places in the league of')} ${esc(nm)}</p>${placesHtml(p,k)}`:''}${ss.map(([tt,ok,nn])=>{const nmT=(TOPN[k]&&TOPN[k][tt])?TT(TOPN[k][tt][0],TOPN[k][tt][1]):tt;return `<div class="psr"><div style="flex:1;min-width:0"><div class="psl"><span>${esc(nmT)}</span><span class="muted">${nn} ${nn==1?TT('pergunta','question'):TT('perguntas','questions')} · ${ok} ${ok==1?TT('certa','right'):TT('certas','right')}</span></div><span class="pbar"><i style="width:${pc(ok,nn)}%;background:${c}"></i></span></div><b class="ppc">${pc(ok,nn)}%</b></div>`}).join('')||`<p class="muted" style="font-size:13px">—</p>`}</div></div>`}).join('');
  const last=(p.last||[]).map(x=>`<div class="trow2"><span>${ld(x.day)}</span><span class="muted">${x.ok} ${TT('certas','correct')}</span><b>${fmt(x.pts)}</b></div>`).join('');
  $('#mBox').innerHTML=`<div class="pfx"><h2>${esc(p.nick)}</h2><p class="muted" style="font-size:13px;text-align:center">${TT('Joga desde','Playing since')} ${p.first?ld(p.first):'—'}${p.wins?` · 🏆 ${p.wins} ${p.wins>1?TT('ligas ganhas','leagues won'):TT('liga ganha','league won')}`:''}</p>
   <div class="stats2">${st(p.days,TT('dias jogados','days played'))}${st(p.mpts!=null?p.mpos+'.º':'—',TT('na liga do mês','in this month\'s league'))}${st(`${fmt(p.tq)}<small style="font-size:.55em"> / ${fmt(p.tn)}</small>`,`${TT('certas','right')} · ${pc(p.tq,p.tn)}%`)}${st(p.secs!=null?String(p.secs).replace('.',',')+' s':'—',TT('tempo médio por certa','average time per right answer'))}${st(fmt(p.days?Math.round(p.pts/p.days):0),TT('pontos por dia','points per day'))}${st(p.best?fmt(p.best.pts):'—',TT('melhor dia','best day'))}</div>
   <div class="pfsec"><h3>${TT('Lugares','Places')}</h3>${placesHtml(p,'all')}${today()<BSTART?`<p class="muted" style="font-size:12px;margin:6px 0 0">${TT('Contam a partir de 1 de janeiro de 2027.','Counted from 1 January 2027.')}</p>`:''}</div>
   <div class="pfsec"><h3>${TT('Certas por quiz','Correct by quiz')}</h3>${radar}<div class="pcats">${cats||'<p class="muted">—</p>'}</div></div>
   ${badgesHtml(p)}
   <div class="pfsec"><h3>${TT('Últimos dias','Last days')}</h3><div style="display:flex;flex-direction:column;gap:4px">${last||'<p class="muted">—</p>'}</div></div>
   <button class="btn" data-m="x">OK</button></div>`;
  const box=$('#mBox');
  box.querySelectorAll('.pch').forEach(b=>b.onclick=e=>{e.stopPropagation();const c=b.parentElement;const o=c.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  box.querySelectorAll('.btl').forEach(b=>b.onclick=async e=>{e.stopPropagation();const d=BDEF[b.dataset.bi];const g=(p.badges||[]).find(x=>x.b===d[0]);const info=$('#bdInfo');
    if(b.classList.contains('sel')){b.classList.remove('sel');info.hidden=true;return}
    box.querySelectorAll('.btl').forEach(x=>x.classList.toggle('sel',x===b));
    const grid=b.parentElement,tiles=[...grid.querySelectorAll('.btl')],cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length||4,ix=tiles.indexOf(b);
    tiles[Math.min(tiles.length-1,Math.floor(ix/cols)*cols+cols-1)].after(info);info.hidden=false;
    requestAnimationFrame(()=>info.scrollIntoView({block:'nearest',behavior:'smooth'}));
    let h=`<b>${esc(TT(d[2],d[3]))}</b><br>${esc(TT(d[4],d[5]))}`;
    if(!g){info.innerHTML=h+`<br><span class="muted">${TT('Ainda por ganhar.','Not earned yet.')}</span>`;return}
    info.innerHTML=h+`<br><span class="muted">${TT('A carregar…','Loading…')}</span>`;
    const det=await badgeDetail(d,g);
    info.innerHTML=h+`<br><span class="muted">${g.n>1?`${TT('Ganho','Earned')} ${g.n} ${TT('vezes','times')} · ${TT('a primeira a','first on')} ${ld2(g.f)} · ${TT('a última:','latest:')}`:`${TT('Ganho a','Earned on')} ${ld2(g.l)}:`}</span><div style="margin-top:4px">${det}</div>`});
}
// ---------- liga: períodos e temas ----------
function lgRange(k){const d=today();if(k==='d')return [d,d];if(k==='w'){const dow=(new Date(d+'T12:00:00Z').getUTCDay()+6)%7;return [addDays(d,-dow),d]}if(k==='m')return [d.slice(0,8)+'01',d];return [d.slice(0,5)+'01-01',d]}
$('#lgList').onclick=e=>{const b=e.target.closest('[data-nick]');if(!b)return;showProfile(b.dataset.nick)};

function playInfo(){
  const li=(e,t)=>`<li><span aria-hidden="true">${e}</span><span>${t}</span></li>`;
  const day=today();
  modal(`<h2>⏱️ ${TT('Antes de começar','Before you start')}</h2>
   <div class="pinfo"><p class="pbig">${TT('O tempo conta muito.','Time matters a lot.')}</p>
   <p>${TT('Cada resposta certa vale entre <b>1000 pontos</b> (resposta imediata) e <b>100</b> (muito lenta).','Each right answer is worth between <b>1000 points</b> (instant) and <b>100</b> (very slow).')}</p>
   <table class="ptab">${[[TT('Resposta imediata','Instant answer'),1000],[TT('Aos 5 s','After 5 s'),646],[TT('Aos 10 s','After 10 s'),431],[TT('Aos 20 s','After 20 s'),222],[TT('Resposta errada','Wrong answer'),0]].map(([a,v])=>`<tr><td>${a}</td><td>${fmt(v)}</td></tr>`).join('')}</table>
   <ul>${li('❌',TT('Resposta errada vale 0. Mais vale arriscar depressa do que pensar muito.','A wrong answer is worth 0. Better to risk it fast than to think too long.'))}
   ${li('🎵',TT('Nas perguntas com som, o relógio espera pelo som. Na música começa 3 segundos depois de a música começar a tocar. Nas línguas começa quando o áudio acaba.','In questions with sound, the clock waits for the sound. For music it starts 3 seconds after the song starts playing. For languages it starts when the audio ends.'))}
   ${day>='2027-01-01'?li('📖',TT('Nas perguntas médias o relógio só começa 1 segundo depois e nas difíceis 2 segundos depois, para dar tempo de ler.','For medium questions the clock starts 1 second later, and for hard ones 2 seconds later, to give you time to read.')):''}
   ${li('1️⃣',TT('Só tens uma tentativa por dia. O relógio corre desde que a pergunta aparece.','You get one try per day. The clock runs from the moment the question appears.'))}
   ${li('🧩',`${NQ(day)} ${TT('perguntas',' questions')}, ${NQ(day)%APPS.length?`${Math.floor(NQ(day)/APPS.length)} ${TT('ou','or')} ${Math.ceil(NQ(day)/APPS.length)}`:NQ(day)/APPS.length} ${TT('de cada quiz. São as mesmas para todos.','from each quiz. Everyone gets the same ones.')}`)}
   ${li('⚖️',TT('Em caso de empate na liga, ganha quem acertou mais. Se continuar empatado, ganha quem jogou primeiro.','On a tie, whoever got more right wins. If still tied, whoever played first.'))}
   ${li('⚑',TT('Se uma pergunta te parecer errada, usa Reportar. Se for anulada, ninguém perde pontos.','If a question looks wrong, use Report. If it is voided, nobody loses points.'))}
   ${day>=BSTART?li('🏆',TT('Conta para a liga do dia, da semana, do mês e do ano, e para os badges.','It counts for the daily, weekly, monthly and yearly leagues, and for badges.')):''}
   ${!S.nick?li('👤',TT('Escolhe um nome no Perfil para apareceres na liga.','Pick a name in Profile to appear in the league.')):''}</ul>
   <label class="pchk"><input type="checkbox" id="piNo"> ${TT('Não voltar a mostrar','Don\'t show again')}</label></div>
   <div class="row2" style="margin-top:6px"><button class="b2" data-m="x">${TT('Voltar','Back')}</button><button class="b2 pri" data-m="go">${TT('Começar','Start')}</button></div>`,m=>{
     const no=$('#piNo');if(no&&no.checked){S.noInfo=1;save()}
     closeModal();if(m==='go')startDay()});
}
