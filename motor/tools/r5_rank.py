# Redesenho 5: rankings com cartões (Total, Ano, Mês, Semana, Hoje), setas e lista Top paginada
import re
E='/home/claude/engine/core/'
b=open(E+'body.part').read();g=open(E+'game_c.js').read()
def R(s,a,c,n=1):
  assert s.count(a)>=1,a[:80];return s.replace(a,c,n)
# XP por período
g=R(g,"S.xpw+=n;const w=isoWeek();if(S.wk.w!==w)S.wk={w,xp:0};S.wk.xp+=n;","S.xpw+=n;const w=isoWeek();if(S.wk.w!==w)S.wk={w,xp:0};S.wk.xp+=n;ppAdd(n);")
g=R(g,"function addHints(n){S.hints+=n}","""// XP do ano, do mês e do dia (para os rankings)
function ppFix(){const d=today(),y=d.slice(0,4),m=d.slice(0,7);if(!S.pp)S.pp={};const p=S.pp;if(p.y!==y){p.y=y;p.yx=0}if(p.m!==m){p.m=m;p.mx=0}if(p.d!==d){p.d=d;p.dx=0}return p}
function ppAdd(n){const p=ppFix();p.yx+=n;p.mx+=n;p.dx+=n}
function addHints(n){S.hints+=n}""")
g=R(g,"const st={g:S.st.games||0,a:S.st.ans||0,c:S.st.correct||0,","const pp=ppFix();const st={y:pp.y,yx:Math.min(pp.yx,S.xp),m:pp.m,mx:Math.min(pp.mx,S.xp),d:pp.d,dx:Math.min(pp.dx,S.xp),g:S.st.games||0,a:S.st.ans||0,c:S.st.correct||0,")
i=g.index("let rkMode='xp';");j=g.index("$('#rkList').onclick=async e=>")
avt=re.search(r"const avTag=.*\n",g[i:j]).group(0)
NEW="let rkMode='xp';\n"+avt+r"""const MESES=()=>LANG==='en'?['January','February','March','April','May','June','July','August','September','October','November','December']:['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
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
let RT={k:'all',key:'',page:0,pl:null,n:0};const RTP=25;
async function loadTop(k,page,pl){
  const x=rkKinds().find(y=>y.k===k);RT={k,key:x.key,page:page||0,pl:pl||null,t:x.t,n:RT.n};
  $('#rkCards').style.display='none';$('#rkTopW').style.display='';$('#rkTopH').textContent='Top · '+x.t+(RT.pl?' · '+(placeName(RT.pl)||''):'');
  const L=$('#rkList');L.innerHTML='<p class="muted pad">'+TT('A carregar…','Loading…')+'</p>';
  try{const rows=await rpc('q_board',{p_tbl:SCT,p_kind:k,p_key:x.key,p_off:RT.page*RTP,p_lim:RTP,p_place:RT.pl});
    RT.n=rows.length?rows[0].total:0;const pages=Math.max(1,Math.ceil(RT.n/RTP));
    L.innerHTML=rows.length?rows.map((r,i)=>`<button class="rr2${S.nick&&r.nick.toLowerCase()===S.nick.toLowerCase()?' me':''}" data-nick="${esc(r.nick)}"><b class="p">${RT.page*RTP+i+1}</b>${avTag(r.avatar,'av')}<span class="n">${esc(r.nick)}</span><span class="x">${fmt(r.val)}</span></button>`).join(''):`<p class="muted pad">${TT('Ainda ninguém. Sê o primeiro!','Nobody yet. Be the first!')}</p>`;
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
"""
g=g[:i]+NEW+g[j:]
open(E+'game_c.js','w').write(g)
i=b.index('<section class="scr" id="rank">');j=b.index('</section>',i)+len('</section>')
RK='''<section class="scr" id="rank">
 <div class="bwrap">
  <div class="rkhd"><button class="ib" id="rkBack" aria-label="Voltar">‹</button><h2>🏆 Rankings</h2></div>
  <div class="rkcards" id="rkCards"></div>
  <div id="rkMeNote" style="margin-top:10px"></div>
  <div class="panel2" id="rkTopW" style="display:none"><h2 class="rkth" id="rkTopH"></h2><div id="rkList"></div><div class="rkpg" id="rkPg"></div>
   <div class="rkbt"><button class="b2" id="rkMine" aria-label="A minha posição">🎯</button><button class="b2" id="rkPlace" aria-label="Filtrar pelo meu favorito">⭐</button><button class="b2" id="rkTopBack">Voltar</button></div></div>
 </div>
</section>
<style>
/* ===== redesenho: rankings ===== */
.rkhd{display:flex;align-items:center;gap:8px;background:var(--hdbg);color:var(--hdink);border-radius:14px;padding:6px 10px;margin-bottom:10px}.rkhd h2{font:600 22px var(--fh);flex:1;text-align:center;margin-right:40px}
.rkcards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rkc{background:var(--tile);border:2px solid var(--pri);border-radius:14px;overflow:hidden;text-align:center;padding-bottom:8px}.rkc.w{grid-column:1/-1}
.rkc h3{background:var(--pri);color:var(--onpri);font:600 17px var(--fh);padding:6px}.rkc p{font-weight:800;font-size:14px;margin-top:6px}
.rkc .ps{display:inline-block;background:#ffe14d;border:2px solid #b89a00;border-radius:10px;font:700 24px var(--fh);padding:0 12px;margin:6px 0;color:#3a2a00}
.rkc .mv i{font-style:normal;font-weight:900;font-size:15px;margin-left:6px}.rkc .up{color:var(--ok)}.rkc .dn{color:var(--bad)}
.rkc .tb{display:block;margin:4px auto 0;border:2px solid var(--pri);border-radius:10px;background:var(--tile);color:var(--ink);font-weight:800;font-size:14px;padding:4px 18px;cursor:pointer}
.rkth{background:var(--hdbg);color:var(--hdink);font:600 20px var(--fh);text-align:center;padding:8px}
.rr2{display:flex;align-items:center;gap:10px;width:100%;padding:8px 12px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font-weight:800;font-size:16px;text-align:left;cursor:pointer}
.rr2 .p{width:34px;font-family:var(--fh)}.rr2 .av{width:44px;height:30px;object-fit:cover;border:1px solid var(--line);border-radius:3px;flex:none}.rr2 .av.ph{display:inline-block;background:var(--track)}
.rr2 .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rr2 .x{font-size:14px}.rr2.me{background:#fff6dc}
.rkpg{display:flex;justify-content:space-around;align-items:center;padding:8px}.rkpg button{border:0;background:none;font:700 24px var(--fh);color:var(--ink);min-width:40px;cursor:pointer}.rkpg button:disabled{opacity:.25}.rkpg span{font:700 20px var(--fh)}
.rkbt{display:grid;grid-template-columns:56px 56px 1fr;gap:8px;padding:0 10px 12px}
</style>'''
b=b[:i]+RK+b[j:]
open(E+'body.part','w').write(b)
print('ok')
