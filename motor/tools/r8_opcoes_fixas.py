# Opções sempre no mesmo sítio e com o mesmo tamanho de caixa (todos os quizzes e Quiz do dia)
CSS='''<style>
/* ===== opções fixas: imagem, texto e barra com alturas fixas; botões sempre do mesmo tamanho e no mesmo sítio ===== */
:root{--qV:calc(var(--vvh,100vh)*.34);--qQ:64px;--qR:58px;--qG:8px}
#quiz.t1{--qV:calc(var(--vvh,100vh)*.28)}#quiz.t2{--qV:calc(var(--vvh,100vh)*.22)}#quiz.t3{--qV:calc(var(--vvh,100vh)*.16)}
#quiz .vis{flex:none!important;height:var(--qV)!important;margin-top:10px!important}
#quiz .qtext{flex:none!important;height:var(--qQ)!important;min-height:0!important;overflow:hidden;display:flex;align-items:center;justify-content:center;text-align:center;padding:2px 10px!important;margin:0!important;line-height:1.15}
#quiz.novis .qtext{height:calc(var(--qV) + var(--qQ))!important;margin:10px 12px 0!important;border:3px solid var(--pri);border-radius:14px;background:var(--tile);padding:12px!important}
#qBarQ,#qBarA{height:56px;margin:8px 12px!important;flex:none}
#qAns{flex:none!important;height:calc(4*var(--qR) + 3*var(--qG) + 16px)!important;min-height:0!important;padding:8px 12px!important;overflow:hidden;display:block!important}
#qAns .opts{display:grid!important;grid-template-columns:1fr 1fr!important;grid-template-rows:none!important;grid-auto-rows:var(--qR)!important;gap:var(--qG)!important;align-content:start!important;height:auto!important;flex:none!important}
#qAns .opt{height:var(--qR)!important;min-height:0!important;max-height:var(--qR)!important;padding:2px 6px!important;font-size:calc(21px*var(--tz))!important;line-height:1.1!important;overflow:hidden;word-break:break-word}
#qAns.grow .opts{grid-auto-rows:calc((4*var(--qR) + 3*var(--qG) - (var(--rows,2) - 1)*var(--qG))/var(--rows,2))!important}
#qAns.grow .opt{height:auto!important;max-height:none!important}
#qAns.kbd{height:auto!important;overflow:visible}
</style>
'''
JS=r'''
// opções fixas: a letra encolhe dentro da caixa, a caixa nunca muda
function fitText(el,max,min){if(!el||!el.clientHeight)return;let s=max;el.style.setProperty('font-size',s+'px','important');let k=0;while((el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1)&&s>min&&k++<20){s-=1;el.style.setProperty('font-size',s+'px','important')}}
function fitOpts(){const tz=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tz'))||1;const qz=$('#quiz');
  const os=$$('#qAns .opts .opt');const g=$('#qAns .opts');if(g)g.style.setProperty('--rows',Math.max(2,Math.ceil(os.length/2)));
  if(!$('#qAns').classList.contains('grow'))os.forEach(o=>fitText(o,Math.round(21*tz),11));
  fitText($('#qText'),Math.round((qz.classList.contains('novis')?28:24)*tz),13)}
'''
def R(s,a,c):
  assert a in s,a[:60];return s.replace(a,c,1)
# motor
E='/home/claude/engine/core/';b=open(E+'body.part').read();g=open(E+'game_c.js').read()
b=R(b,'<!-- ===== HUB ===== -->',CSS+'<!-- ===== HUB ===== -->')
g=R(g,"function fitQuiz(){\n  const qz=$('#quiz');if(!qz.classList.contains('on'))return;qz.classList.remove('t1','t2','t3');qz.scrollTop=0;",JS+"function fitQuiz(){\n  const qz=$('#quiz');if(!qz.classList.contains('on'))return;qz.classList.remove('t1','t2','t3');qz.scrollTop=0;fitOpts();")
open(E+'body.part','w').write(b);open(E+'game_c.js','w').write(g)
# Quiz do dia
D='/home/claude/engine/apps/diario/';h=open(D+'head.part').read();dg=open(D+'game.js').read()
h=R(h,'</head>',CSS+'</head>')
dg=R(dg,"function fitQuiz(){\n  const qz=$('#quiz');if(!qz.classList.contains('on'))return;qz.classList.remove('t1','t2','t3');qz.scrollTop=0;",JS+"function fitQuiz(){\n  const qz=$('#quiz');if(!qz.classList.contains('on'))return;qz.classList.remove('t1','t2','t3');qz.scrollTop=0;fitOpts();")
open(D+'head.part','w').write(h);open(D+'game.js','w').write(dg)
print('ok')
