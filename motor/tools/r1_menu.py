# Redesenho 1: menu inicial (perfil no topo + 6 botões) e menu secundário
import re
E='/home/claude/engine/core/'
b=open(E+'body.part').read();g=open(E+'game_c.js').read()
i=b.index('<section class="scr" id="hub">');j=b.index('</section>',i)+len('</section>')
HUB='''<section class="scr" id="hub">
 <div class="hub2">
  <div class="pcard">
   <div class="pchead" data-act="prof"><b id="hName"></b><span class="shield" id="hLvl"></span><span id="hAv"></span></div>
   <div class="pcstats">
    <button data-act="shop" aria-label="Pistas"><i class="ico" data-ico="hint"></i><b id="hHints"></b><small>pistas</small></button>
    <button data-act="chest" aria-label="Baús"><i class="ico" data-ico="chest"></i><b id="hChest"></b><small>baús</small></button>
    <button data-act="rank" aria-label="Posição no ranking"><span class="em">🏆</span><b id="hRank">–</b><small>ranking</small></button>
    <button data-act="topics" aria-label="Estrelas"><i class="ico" data-ico="star"></i><b id="hStar"></b><small>estrelas</small></button>
    <button data-act="puz" aria-label="Peças do puzzle"><i class="ico" data-ico="piece"></i><b id="hPiece"></b><small>peças</small></button>
    <button data-act="ach" aria-label="Medalhas"><span class="em">🏅</span><b id="hMed"></b><small>medalhas</small></button>
   </div>
   <div class="xp2"><i id="hXp"></i><span id="hXpT"></span></div>
   <div class="pcx"><span class="pill" id="hX3" style="display:none">Bónus ×3</span><button class="pill" id="hUnlB" data-act="topics" style="display:none"><span id="hUnl"></span> <span>por escolher</span></button></div>
  </div>
  <div class="mgrid">
   <button class="mb2 pri" data-act="quick">Novo jogo</button>
   <button class="mb2" data-act="enc">Enciclopédia</button>
   <button class="mb2" data-act="quests">Missões<span class="badge" id="hQb" style="display:none"></span></button>
   <button class="mb2" data-act="ach">Conquistas</button>
   <button class="mb2" data-act="rank">Rankings</button>
   <button class="mb2" data-act="hmenu">Menu</button>
  </div>
 </div>
</section>'''
b=b[:i]+HUB+b[j:]
CSS='''<style>
/* ===== redesenho: menu inicial ===== */
.hub2{flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:12px 12px calc(12px + env(safe-area-inset-bottom));overflow:auto}
.pcard{background:var(--tile);border:3px solid var(--pri);border-radius:16px;overflow:hidden;flex:none}
.pchead{background:var(--hdbg);color:var(--hdink);display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;cursor:pointer}
.pchead b{font:600 22px var(--fh);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pchead .shield{width:54px;height:60px;position:relative;display:grid;place-items:center;flex:none}
.pchead .shield svg{position:absolute;inset:0;width:100%;height:100%}.pchead .shield b{position:relative;font:600 22px var(--fh);color:#3a2a00;flex:none}
#hAv{flex:1;display:flex;justify-content:flex-end}#hAv .hav{width:58px;height:40px;object-fit:cover;border:2px solid #fff;border-radius:4px}#hAv .hav.ph{display:none}
.pcstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:10px 8px 6px}
.pcstats button{background:none;border:0;color:var(--ink);display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;column-gap:6px;padding:4px;cursor:pointer}
.pcstats .ico,.pcstats .em{width:26px;height:26px;font-size:22px;line-height:26px;grid-row:1}.pcstats b{font:700 20px var(--fh);grid-row:1}
.pcstats small{grid-column:1/-1;font-size:12px;color:var(--mute);font-weight:800;text-align:center}
.xp2{position:relative;height:26px;border-radius:13px;background:var(--track);margin:4px 12px 12px;overflow:hidden}
.xp2 i{position:absolute;left:0;top:0;bottom:0;background:var(--ok)}.xp2 span{position:relative;display:block;text-align:center;font:800 14px/26px var(--fb)}
.pcx{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:0 10px 10px}.pcx:not(:has(:not([style*="none"]))){display:none}
.pcx .pill{border:0;cursor:pointer}
.mgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:none}
.mb2{position:relative;min-height:62px;border-radius:14px;border:2px solid var(--pri);background:var(--tile);color:var(--ink);font:600 20px var(--fh);cursor:pointer}
.mb2.pri{background:var(--pri);color:var(--onpri)}
.mb2 .badge{position:absolute;top:6px;right:8px}
.mlist{display:flex;flex-direction:column;gap:8px;text-align:left}
.mlist .btn{justify-content:flex-start}
</style>
'''
b=b.replace('<!-- ===== HUB ===== -->','<!-- ===== HUB ===== -->\n'+CSS,1)
open(E+'body.part','w').write(b)
# renderHub
i=g.index('function renderHub(){');j=g.index('function dailyBonus(){')
RH='''function renderHub(){
  const li=lvlInfo(S.xp);
  $('#hLvl').innerHTML=SHIELD(li.L);$('#hName').textContent=S.nick||TT('Jogador','Player');
  $('#hAv').innerHTML=typeof avTag==='function'&&S.avatar?avTag(S.avatar,'hav'):'';
  $('#hXp').style.width=(li.cur/li.need*100)+'%';$('#hXpT').textContent=`${fmt(li.cur)} / ${fmt(li.need)} XP`;
  $('#hHints').textContent=S.hints;$('#hChest').textContent=S.chests;$('#hPiece').textContent=S.pz.n+'/'+PZN;$('#hStar').textContent=totalStars();
  $('#hRank').textContent=S.rkPos?fmt(S.rkPos)+'.º':'–';
  $('#hMed').textContent=typeof ACHG!=='undefined'?ACHG.reduce((s,a)=>s+achLv(a).k,0):0;
  $('#hX3').style.display=S.x3?'':'none';$('#hX3').textContent='Bónus ×3'+(S.x3>1?' ('+S.x3+')':'');
  const c=claimable();$('#hQb').style.display=c?'':'none';$('#hQb').textContent=c;
  $('#hUnlB').style.display=S.unl>0?'':'none';$('#hUnl').textContent=S.unl;
  if(S.pzq&&S.pzq.length&&!$('#modal').classList.contains('on')){puzzleDone();return}
  dailyBonus();
}
function hubMenu(){
  const it=[['prof',TT('Perfil','Profile')],['shop',TT('Loja','Shop')],['memo',TT('Jogo de memória','Memory game')],['trainSaved',(S.err.length?`${TT('Treinar erros','Practise mistakes')} (${S.err.length})`:TT('Treinar erros','Practise mistakes'))],['puz',TT('Puzzle','Puzzle')],['settings',TT('Definições','Settings')],['help',TT('Ajuda','Help')],['home',TT('Ecrã inicial','Home screen')]];
  modal(`<h2>Menu</h2><div class="mlist">${it.map(([a,t])=>`<button class="btn alt" data-m="${a}">${esc(t)}</button>`).join('')}</div><button class="btn" data-m="x">${TT('Fechar','Close')}</button>`,m=>{closeModal();if(m==='x')return;if(m==='home'){go('menu');return}const f=document.createElement('button');f.dataset.act=m;f.style.display='none';document.body.appendChild(f);f.click();f.remove()});
}
'''
g=g[:i]+RH+g[j:]
g=g.replace("  else if(act==='help')go('help');","  else if(act==='help')go('help');\n  else if(act==='hmenu')hubMenu();",1)
open(E+'game_c.js','w').write(g)
print('ok')
