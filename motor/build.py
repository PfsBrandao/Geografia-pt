# Motor comum: python3 build.py [app ...]  → out/<app>/index.html (+ sw.js, manifest)
import json,os,re,shutil,sys
E=os.path.dirname(os.path.abspath(__file__));H=E+'/shared'
APPS={'artes':'ga','ciencias':'gc','musica':'gm','cinema':'gf','historia':'gh','desporto':'gs','cultura':'gk','mundo':'gw','portugal':'gp'}
JS=['_head.js','_arts.js','_prog.js','_mk.js','_topics.js','_tail.js','game_c.js','game_d.js']
def build(app):
  if app=='diario':
    # Quiz do dia: lógica própria (liga, dia, Supabase); usa o q_shared e a chave do motor
    A=f'{E}/apps/diario';src=lambda f:open(f'{A}/{f}').read();strip=lambda s:re.sub(r'</?style>','',s)
    sbk=re.search(r"SBK='([^']+)'",open(f'{E}/core/game_c.js').read()).group(1)
    css=strip(src('common.css.part'))+strip(src('quiz.css.part'))
    game=open(f'{H}/q_shared.js').read()+'\n'+src('game.js').replace('window.__D=',src('topn.js')+'\n'+src('prof.js')+'\n'+src('arena.js')+'\nwindow.__D=',1).replace('/*SBK*/',sbk)
    t=src('head.part').replace('/*CSS*/',css).replace('</head>','<script>try{if(localStorage.getItem("gd_theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}</script>\n</head>')+src('body.part').replace('/*COMMON*/','')
    t=t.replace('/*GAME*/',game)
    O=f'{E}/out/diario';os.makedirs(O,exist_ok=True);open(O+'/index.html','w').write(t)
    for f in ['sw.js','manifest.webmanifest']:shutil.copy(f'{A}/{f}',f'{O}/{f}')
    return t
  P=APPS[app];A=f'{E}/apps/{app}';SL=json.load(open(f'{A}/slots.json'))
  def core(f):
    s=open(f'{E}/core/{f}').read()
    # cada slot é uma lista de linhas (pode ser vazia)
    s=re.sub(r'@@SLOT ([^@]+)@@(\n?)',lambda m:''.join(l+'\n' for l in SL[m.group(1)]) if m.group(2) else '\n'.join(SL[m.group(1)]),s)
    return s.replace('__P__',P)+'\n'
  own=lambda f:open(f'{A}/{f}').read()+'\n'
  part=lambda f:core(f) if os.path.exists(f'{E}/core/{f}') else own(f)
  # dados: dados.js (fotografia dos dados, incluída no repositório). Com GERAR=1 corre data_gerar.py (só no computador com as fontes) e atualiza dados.js
  if os.environ.get('GERAR') and os.path.exists(f'{A}/data_gerar.py'):
    g={};exec(open(f'{A}/data_gerar.py').read(),g);data=g['data'];open(f'{A}/dados.js','w').write(data)
  else:data=open(f'{A}/dados.js').read()
  game=''.join(part(f) for f in (['game_a.js','game_b.js','game_c.js','game_d.js'] if app=='mundo' else ['game_a.js','game_c.js','game_d.js'] if app=='portugal' else JS))
  shared=open(f'{H}/q_shared.js').read()+'\n'
  if app=='portugal':game=game.replace('\n\n\n// ================= ENCICLOPÉDIA','\n\n// ================= ENCICLOPÉDIA',1);game=shared+f'const QAPP="{P}";\n'+open(f'{A}/i18n_x.js').read()+open(f'{A}/i18n_w.js').read()+'\n'+game[:-1];pre=''
  elif os.path.exists(f'{A}/i18n_x.js'):game=shared+f'const QAPP="{P}";\n'+own('i18n_x.js')+open(f'{H}/q_i18n.js').read()+'\n'+game;pre=''
  else:game=shared+game;pre=own('i18n.js')
  hp,bp=core('head.part'),core('body.part')
  if app in('mundo','portugal'):hp,bp=hp[:-1],bp[:-1]  # o build antigo do Mundo não juntava quebra de linha
  t=hp.replace('</head>','<script>try{var th=localStorage.getItem("%s_theme");if(th==="light"||th==="dark")document.documentElement.dataset.theme=th}catch(e){}</script>\n</head>'%P)+bp
  t=t.replace('/*DATA*/',data).replace('/*GAME*/',pre+game)
  O=f'{E}/out/{app}';os.makedirs(O,exist_ok=True)
  open(O+'/index.html','w').write(t)
  for f in ['sw.js','manifest.webmanifest']:shutil.copy(f'{A}/{f}',f'{O}/{f}')
  return t
if __name__=='__main__':
  for a in (sys.argv[1:] or list(APPS)+['diario']):build(a);print(a,'ok')
