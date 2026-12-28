# Redesenho 4: bónus de 1 escolha com prémios multiplicados (cresce com perguntas e certas) e resumo final
E='/home/claude/engine/core/'
b=open(E+'body.part').read();g=open(E+'game_c.js').read()
def R(s,a,c,n=1):
  assert s.count(a)>=1,a[:80];return s.replace(a,c,n)
# XP base (sem medalhas) e pistas usadas
g=R(g,"const x=xpFor(q.L||1,left,q.tid);","const x=xpFor(q.L||1,left,q.tid);G.xb=(G.xb||0)+Math.round(x/(1+tBonus(q.tid)/100));")
g=R(g,"  if(used&&!free){S.hints--;S.st.hints++;save();checkAch()}","  if(used&&!free){S.hints--;S.st.hints++;G.hu=(G.hu||0)+1;save();checkAch()}")
g=R(g,"$('#rMsg').innerHTML=`+${fmt(G.xp)} XP · 🎁 ${bonusPicks(false)} ${bonusPicks(false)>1?TT('caixas no bónus','bonus boxes'):TT('caixa no bónus','bonus box')}`",
       "$('#rMsg').innerHTML=`+${fmt(G.xp)} XP · 🎁 ${TT('bónus','bonus')} ×${multTxt(bonusPicks(false))}`")
# multiplicador em vez de número de caixas
g=R(g,"function bonusPicks(trained){const p=G&&G.mode==='play'?G:G&&G.from;const N=p&&p.qs?p.qs.length:10;let n=N>=100?8:N>=50?4:N>=25?2:1;if(p&&p.stars===3)n++;if(trained)n++;return n}",
"""// bónus: escolhe-se 1 caixa; os prémios são multiplicados conforme o tamanho do jogo e as certas (10 perguntas ≈ ×1, 25 ≈ ×2,5, 100 ≈ ×10)
function bonusPicks(trained){const p=G&&G.mode==='play'?G:G&&G.from;const N=p&&p.qs?p.qs.length:10;const ok=p?p.ok:N;let m=N/10*(.4+.6*ok/N);if(p&&p.stars===3)m*=1.2;if(trained)m*=1.1;return Math.max(.5,Math.round(m*10)/10)}
const multTxt=m=>String(m).replace('.',LANG==='en'?'.':',');""")
i=g.index('function startBonus(picks,extra,title){');j=g.index("$('#bDone').onclick=()=>{B=null;go('hub')};")+len("$('#bDone').onclick=()=>{B=null;go('hub')};")
seg=g[i:j]
# mantém boxHtml (slot) e reescreve o resto
import re
slot=re.search(r'@@SLOT game_c.js#\d+@@',seg).group(0)
NEW='''function startBonus(picks,extra,title){
  clearInterval(timer);
  let x3=S.x3>0?3:1;if(x3>1)S.x3--;const mult=Math.round((picks||1)*x3*(extra||1)*10)/10;save();$('#bTitle').textContent=title||TT('Bónus','Bonus');
  const flags=shuf(RANK.filter(m=>hasImg(m,'f'))).slice(0,25);
  const sc=r=>({...r,n:r.t==='xp'?Math.round(r.n*mult/10)*10:Math.max(1,Math.round(r.n*mult))});
  const pg=G&&G.mode==='play'?G:G&&G.from;
  B={left:1,mult:1,show:mult,game:title?null:pg,boxes:flags.map(m=>({m,r:sc(rollReward()),open:false}))};
  $('#bX3').style.display='none';
  $('#bSub').innerHTML=B.game&&B.game.qs?`${B.game.qs.length} ${TT('perguntas','questions')} · ${B.game.ok} ${TT('certas','right')} → ${TT('prémios','prizes')} <b>×${multTxt(mult)}</b>`:(mult!==1?`${TT('prémios','prizes')} <b>×${multTxt(mult)}</b>`:'');
  $('#bGrid').innerHTML=B.boxes.map((b,i)=>`<button class="box" data-b="${i}" aria-label="Caixa ${i+1}"><span class="bow"></span>${cleanTag(b.m.id,'f')}</button>`).join('');
  $('#bPick').innerHTML='';$('#bDone').disabled=false;$('#bDone').textContent=TT('Terminar','Finish');updBonus();S.st.bonus++;go('bonus');
}
function updBonus(){$('#bMsg').textContent=B.left>0?TT('Escolhe um','Pick one'):''}
'''+slot+'''
$('#bGrid').onclick=e=>{const el=e.target.closest('[data-b]');if(!el||!B||B.left<=0)return;const b=B.boxes[+el.dataset.b];if(b.open)return;
  b.open=true;B.left--;B.got=b;const n=b.r.n;
  if(b.r.t==='xp')addXP(n);else if(b.r.t==='h')addHints(n);else if(b.r.t==='c')gainChest(n);else addPieces(n);
  el.className='box open pop pk';el.innerHTML=boxHtml(b);save();updBonus();
  $('#bPick').innerHTML=`<div class="bpk">${cleanTag(b.m.id,'f')}<b>${esc(itemName(b.m))}</b>${cleanTag(b.m.id,'f')}</div><p class="bpr">${rwTxt(b.r)}</p>`;
  setTimeout(()=>{B.boxes.forEach((x,i)=>{if(!x.open){const e2=$('#bGrid').children[i];e2.className='box open dim';e2.innerHTML=boxHtml(x)}})},500);checkAch();submitScore()};
$('#bDone').onclick=()=>{const bb=B;B=null;if(bb&&bb.game&&bb.game.qs){renderSum(bb);go('sum')}else go('hub')};
// resumo do jogo
function renderSum(bb){
  const p=bb.game,li=lvlInfo(S.xp),xb=p.xb||p.xp||0,pc=xb?Math.round((p.xp/xb-1)*100):0,bx=bb.got&&bb.got.r.t==='xp'?bb.got.r.n:0;
  $('#sumBody').innerHTML=`<h2>${TT('Jogo concluído!','Game over!')}</h2>
   ${bb.got?`<p class="sl">${TT('Bónus:','Bonus:')}</p><p class="sb">${rwTxt(bb.got.r)}</p>`:''}
   <p class="sm">${TT('Perguntas','Questions')}: ${p.qs.length}<br>${TT('Certas','Right')}: ${p.ok}<br>${TT('Pistas usadas','Hints used')}: ${p.hu||0}</p>
   <p class="sp">${fmt(xb)} XP</p>${pc>0?`<p class="sm">+${pc}% 🏅 (${TT('medalhas','medals')})</p>`:''}
   <p class="sl">${TT('Total:','Total:')}</p><p class="st">${fmt(p.xp+bx)} XP</p>
   <div class="xp2" style="margin:14px 0 0"><i style="width:${li.cur/li.need*100}%"></i><span>${fmt(li.cur)} / ${fmt(li.need)} XP</span></div>
   <p class="sm" style="margin-top:12px">${TT('Guardado','Saved')}</p>`;
}
$('#sumOk').onclick=()=>go('hub');'''
g=g[:i]+NEW+g[j:]
open(E+'game_c.js','w').write(g)
# markup do bónus e do resumo
i=b.index('<section class="scr" id="bonus">');j=b.index('</section>',i)+len('</section>')
BON='''<section class="scr" id="bonus">
 <div class="bwrap">
  <div class="panel2 bpanel">
   <h2 id="bTitle">Bónus</h2><p class="bsub" id="bSub"></p><span class="pill" id="bX3" style="display:none"></span>
   <div class="bgrid" id="bGrid"></div>
   <p class="bmsg" id="bMsg"></p><div id="bPick"></div>
   <button class="b2" id="bDone" style="margin:8px 40px 0">Terminar</button>
  </div>
 </div>
</section>
<section class="scr" id="sum">
 <div class="bwrap" style="justify-content:center"><div class="panel2 sumc"><div id="sumBody"></div><button class="b2 pri" id="sumOk" style="margin:14px 50px 0;width:calc(100% - 100px)">OK</button></div></div>
</section>
<style>
/* ===== redesenho: bónus e resumo ===== */
.bwrap{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;padding:12px 12px calc(12px + env(safe-area-inset-bottom))}
.bpanel{padding:10px 10px 14px;text-align:center}.bpanel h2{font:600 28px var(--fh)}
.bsub{font-size:14px;color:var(--mute);font-weight:700;margin:2px 0 6px}
#bonus .bgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:none;gap:7px;padding:6px 2px;flex:none}
#bonus .box{aspect-ratio:1;background:var(--tile);border:2px solid var(--line);color:var(--ink);place-items:center;padding-top:14px}
#bonus .box .bow{position:absolute;top:0;left:0;right:0;height:14px;background:linear-gradient(90deg,transparent 36%,var(--bad) 36% 64%,transparent 64%);border-bottom:2px solid var(--bad)}
#bonus .box img{width:80%;height:auto;max-height:80%;object-fit:contain;border:1px solid var(--line)}
#bonus .box.open{padding-top:0}#bonus .box.open img{width:70%;max-height:40%}
#bonus .box.pk{opacity:1;border:3px solid var(--hint);background:#fff6dc;transform:scale(1.08)}
.bmsg{font:600 24px var(--fh);margin-top:10px}.bmsg:empty{display:none}
.bpk{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 4px 0}.bpk img{width:62px;height:auto;border:1px solid var(--line)}.bpk b{font:600 22px var(--fh)}
.bpr{font:600 26px var(--fh);margin-top:6px}
.sumc{padding:18px 16px;text-align:center}.sumc h2{font:600 28px var(--fh)}
.sumc .sl{font-weight:800;font-size:18px;margin-top:10px}.sumc .sb{font:600 24px var(--fh)}.sumc .sm{font-weight:800;font-size:18px;line-height:1.5;margin-top:10px}
.sumc .sp{font:600 22px var(--fh);margin-top:12px}.sumc .st{font:600 34px var(--fh)}
</style>'''
b=b[:i]+BON+b[j:]
open(E+'body.part','w').write(b)
print('ok')
