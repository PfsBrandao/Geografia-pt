# Redesenho 2: ecrã Novo jogo, Temas com pontos, escolha do tamanho
E='/home/claude/engine/core/'
b=open(E+'body.part').read();g=open(E+'game_c.js').read()
def R(s,a,c,n=1):
  assert s.count(a)>=1,a[:70];return s.replace(a,c,n)
NG='''<!-- ===== NOVO JOGO ===== -->
<style>
.ngw{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:12px 12px calc(12px + env(safe-area-inset-bottom))}
.panel2{background:var(--tile);border:3px solid var(--pri);border-radius:16px;overflow:hidden;flex:none}
.stt{width:100%;border-collapse:collapse;font:800 17px var(--fb)}.stt td{padding:9px 14px;border-bottom:1px solid var(--line)}.stt tr:last-child td{border-bottom:0}.stt td:last-child{text-align:right;font-family:var(--fh)}
.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:none}
.b2{min-height:56px;border-radius:14px;border:2px solid var(--pri);background:var(--tile);color:var(--ink);font:600 19px var(--fh);cursor:pointer}
.b2.pri{background:var(--pri);color:var(--onpri)}.b2.sm{min-height:46px;font-size:16px}
.avail{text-align:center;padding:14px 12px;display:flex;flex-direction:column;gap:12px}.avail b{font:600 20px var(--fh)}
.lenp{display:flex;flex-direction:column;gap:12px}
</style>
<section class="scr" id="ng">
 <div class="ngw">
  <div class="panel2"><table class="stt"><tr><td>Jogadores no mundo</td><td id="ngP">–</td></tr><tr><td>Perguntas respondidas</td><td id="ngA">–</td></tr></table></div>
  <div class="panel2"><table class="stt"><tr><td>As minhas perguntas</td><td id="ngMa"></td></tr><tr><td>Certas</td><td id="ngMc"></td></tr><tr><td>Sucesso</td><td id="ngMs"></td></tr></table></div>
  <div class="row2"><button class="b2" data-go="hub">Voltar</button><button class="b2 pri" id="ngGo">Começar</button></div>
  <div class="panel2 avail"><b id="ngN"></b><button class="b2" id="ngT" style="margin:0 30px">Temas</button><div class="row2"><button class="b2 sm" id="ngClr">Limpar tudo</button><button class="b2 sm" id="ngAll">Selecionar tudo</button></div></div>
 </div>
</section>

<!-- ===== TEMAS ===== -->'''
b=R(b,'<!-- ===== TEMAS ===== -->',NG)
# pontos nas células
b=R(b,'.cell.open{background:transparent;color:var(--ok);border:2.5px solid var(--ok);font-size:15px}','.cell.open{background:radial-gradient(circle at 35% 35%,#aaa,#444);border:3px solid #333;border-radius:50%;width:32px;height:32px;margin:auto;color:transparent;font-size:0}')
b=R(b,'.cell.next{background:var(--ok);color:#fff;box-shadow:0 0 0 3px rgba(26,158,92,.25)}','.cell.next{background:radial-gradient(circle at 35% 35%,#9f9,#1a9e5c);border:3px solid #13804a;border-radius:50%;width:32px;height:32px;margin:auto;color:transparent}')
b=R(b,".cell.next::after{content:'';width:12px;height:12px;border-radius:50%;background:#fff}",".cell.next::after{content:none}")
open(E+'body.part','w').write(b)
# JS
g=R(g,"  if(act==='quick'){if(!onKeys().length)Object.values(S.sets).forEach(x=>x.sel=x.lv);askLen()}","  if(act==='quick'){renderNg();go('ng')}")
g=R(g,"$('#tBack').onclick=()=>{if(tView){tView=null;tPage=tPrev||0;renderTopics()}else go('hub')};","$('#tBack').onclick=()=>{if(tView){tView=null;tPage=tPrev||0;renderTopics()}else{renderNg();go('ng')}};")
g=R(g,"  if(st.sel===L){if(onKeys().length<=1){toast('Tem de ficar pelo menos um conjunto no jogo.');return}st.sel=0}else st.sel=L;","  if(st.sel===L)st.sel=0;else st.sel=L;")
i=g.index('function askLen(){');j=g.index('// ================= JOGO =================')
AL='''function askLen(){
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

'''
g=g[:i]+AL+g[j:]
open(E+'game_c.js','w').write(g)
print('ok')
