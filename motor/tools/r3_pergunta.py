# Redesenho 3: ecrã da pergunta (imagem, texto, barra Tempo|Pista|n/N, opções) e da resposta (faixa, painel, toca para continuar)
E='/home/claude/engine/core/'
b=open(E+'body.part').read();g=open(E+'game_c.js').read()
def R(s,a,c,n=1):
  assert s.count(a)>=1,a[:70];return s.replace(a,c,n)
i=b.index('<section class="scr" id="quiz">');j=b.index('</section>',i)+len('</section>')
old=b[i:j]
import re
# guarda o botão da pista (ícone) e o resto
Q='''<section class="scr" id="quiz">
 <div class="vis" id="qVis"></div>
 <p class="qtext" id="qText"></p>
 <div class="qbar" id="qBarQ"><div class="qb"><small>Tempo</small><b id="qClock">60</b></div><button class="qb hint" id="qHint">💡 <span>Pista (<span id="qHintN"></span>)</span></button><div class="qb"><small id="qProgL">Pergunta</small><b id="qProg"></b></div></div>
 <div class="qbar" id="qBarA"><button class="qb b" id="qRep">Reportar</button><button class="qb b" id="qInfo">Info</button><button class="qb b" id="qQuit">Terminar</button></div>
 <div class="timer" style="display:none"><i id="qTimer"></i></div>
 <div id="qAns"></div>
 <div class="sheetfb" id="qFb"><div class="rib" id="qRib"></div><div class="rp"><b class="rpp" id="qRp"></b><b class="rpa" id="qRa"></b><small id="qFbI"></small><span class="tap">(toca para continuar)</span></div><b id="qFbT" hidden></b><button id="qFbRep" hidden></button><button class="btn" id="qNext" hidden>Continuar</button></div>
</section>'''
b=b[:i]+Q+b[j:]
CSS='''<style>
/* ===== redesenho: pergunta e resposta ===== */
#quiz .vis{margin:10px 12px 0;border:3px solid var(--pri);border-radius:14px;background:var(--sea,var(--tile))}
#quiz.novis .vis{display:none}
#quiz .qtext{font:600 26px/1.2 var(--fh);padding:10px 10px 4px;min-height:0}
.qbar{display:grid;grid-template-columns:1fr 1.3fr 1fr;gap:8px;margin:6px 12px;flex:none}
.qb{background:var(--tile);border:2px solid var(--pri);border-radius:12px;padding:5px 4px;text-align:center;font:800 13px/1.15 var(--fb);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:52px}
.qb b{font:700 21px/1.1 var(--fh)}.qb small{font-size:13px;font-weight:800}
.qb.hint{flex-direction:row;gap:6px;background:var(--hint);border-color:var(--hint);color:var(--hintink);font:700 17px var(--fh);height:auto}
.qb.hint:disabled{opacity:.5}
.qb.b{font:700 16px var(--fh);cursor:pointer}
#qBarA{display:none}#quiz.ans #qBarA{display:grid}#quiz.ans #qBarQ{display:none}#quiz.ans #qAns{display:none}
#quiz .sheetfb{position:static;display:none;flex:1;min-height:0;margin:6px 0 0;padding:0;border-radius:0;box-shadow:none;background:none;gap:0}
#quiz .sheetfb.on{display:flex}
.rib{color:#fff;text-align:center;font:600 28px var(--fh);padding:12px;flex:none}
.sheetfb.ok .rib{background:var(--ok)}.sheetfb.bad .rib{background:var(--bad)}
.rp{flex:1;min-height:0;margin:0 12px calc(12px + env(safe-area-inset-bottom));background:var(--tile);border:3px solid var(--pri);border-top:0;border-radius:0 0 16px 16px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:8px;padding:14px 12px;text-align:center;color:var(--ink);overflow:auto}
.rpp{font:600 22px var(--fh)}.sheetfb.bad .rpp{color:var(--bad);font-size:24px}
.rpa{font:600 32px/1.15 var(--fh)}
.rp small{font-size:15px;color:var(--mute);font-weight:700}
.rp .tap{font-size:15px;color:var(--mute);font-weight:700}
.sheetfb.ok,.sheetfb.bad{color:var(--ink)}
</style>
'''
b=R(b,'<section class="scr" id="quiz">',CSS+'<section class="scr" id="quiz">')
open(E+'body.part','w').write(b)
# JS
g=R(g,"  $('#qProg').innerHTML=training()?`${G.qs.length-G.i} ${G.qs.length-G.i===1?'restante':'restantes'}<span class=\"trainTag\">Treino</span>`:`Pergunta ${G.i+1} | ${G.N}`;",
 "  $('#quiz').classList.remove('ans');$('#qProgL').textContent=training()?TT('Treino','Practice'):TT('Pergunta','Question');$('#qProg').textContent=training()?`${G.qs.length-G.i}`:`${G.i+1}/${G.N}`;")
# depois de responder: vista da resposta
g=R(g,"function next(){if(G.i>=G.qs.length-1)finish();else{G.i++;showQ()}}",
"""// vista da resposta: as opções saem, faixa verde/vermelha, escolha errada a vermelho e a certa em grande
function ansView(q,v,good){
  const lab=x=>label(q,x);const acc=uniq((q.acc||[q.a]).map(lab));
  $('#quiz').classList.add('ans');
  $('#qRib').textContent=good?TT('Certo!','Correct!'):v==null?TT('Tempo esgotado','Time is up'):TT('Errado','Wrong');
  $('#qRp').textContent=good?(G.mode==='play'&&G.lastXp?`+${fmt(G.lastXp)} ${TT('pontos','points')}`:''):(v==null?'':lab(v));
  $('#qRa').textContent=good?lab(v):acc.join(TT(' ou ',' or '));
}
function next(){if(G.i>=G.qs.length-1)finish();else{G.i++;showQ()}}""")
g=R(g,"  if(G.lock)return;G.lock=true;G.ansAt=performance.now();clearInterval(timer);","  if(G.lock)return;G.lock=true;G.ansAt=performance.now();clearInterval(timer);G.lastXp=0;")
# chamar ansView no fim de answer(): antes de 'function next'
k=g.index("// vista da resposta")
# encontra o fim da função answer: a última '}\n' antes de k
endf=g.rindex('\n}\n',0,k)
g=g[:endf]+"\n  ansView(q,v,good);"+g[endf:]
# Info
g=R(g,"$('#qNext').onclick=next;","""$('#qNext').onclick=next;
$('#qInfo').onclick=e=>{e.stopPropagation();if(!G)return;const q=G.qs[G.i];const a=uniq((q.acc||[q.a]).map(x=>label(q,x)));const w=(LANG==='en'?'en':'pt');
  modal(`<h2>${esc(a.join(TT(' ou ',' or ')))}</h2>${q.info?`<p>${esc(q.info)}</p>`:''}<p><a class="lnk" target="_blank" rel="noopener" href="https://${w}.wikipedia.org/w/index.php?search=${encodeURIComponent(a[0])}">Wikipédia ›</a></p><button class="btn" data-m="x">OK</button>`,()=>closeModal())};""")
open(E+'game_c.js','w').write(g)
print('ok')
