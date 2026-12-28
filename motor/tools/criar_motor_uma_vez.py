# Gera o motor comum (engine/core) a partir das 7 apps da família Artes, com "slots" para o que difere entre apps.
import re,json,difflib,os,shutil
H='/home/claude'
APPS={'artes':'ga','ciencias':'gc','musica':'gm','cinema':'gf','historia':'gh','desporto':'gs','cultura':'gk','mundo':'gw','portugal':'gp'}
SRC=lambda a:'/tmp/ptsplit' if a=='portugal' else f'{H}/{a}/app/src_antigo'
ONLY7=['_head.js','_prog.js','_mk.js','_tail.js']
TPL=['head.part','body.part','_head.js','_prog.js','_mk.js','_tail.js','game_c.js']
OWN=['_arts.js','_topics.js','game_d.js','i18n.js','i18n_x.js','sw.js','manifest.webmanifest']
def norm(app,s):return re.sub(r"(?<![A-Za-z0-9])"+APPS[app]+r"(?=_|'|\"|\b)","__P__",s)
def rd(app,f):return norm(app,open(f'{SRC(app)}/{f}').read())
os.makedirs('core',exist_ok=True)
slots={a:{} for a in APPS}
for f in TPL:
  AP=[a for a in APPS if not(a in('mundo','portugal') and f in ONLY7)]
  txt={a:rd(a,f) for a in AP}
  base=txt['artes'].split('\n')
  L={a:txt[a].split('\n') for a in AP}
  ops={a:difflib.SequenceMatcher(None,base,L[a],autojunk=False).get_opcodes() for a in AP if a!='artes'}
  # regiões da base que diferem em alguma app
  R=[]
  for a,oc in ops.items():
    for t,i1,i2,j1,j2 in oc:
      if t!='equal':R.append([i1,i2])
  R.sort();M=[]
  for r in R:
    if M and r[0]<=M[-1][1]:M[-1][1]=max(M[-1][1],r[1])
    else:M.append(r)
  def mp(a,i):
    if a=='artes' or i==len(base) and a=='artes':return i
    if i==len(base):return len(L[a])
    for t,i1,i2,j1,j2 in ops[a]:
      if t=='equal' and i1<=i<i2:return j1+(i-i1)
      if i==i1:return j1
    raise Exception('map')
  def me(a,i):
    for t,i1,i2,j1,j2 in ops[a]:
      if t!='equal' and i2==i:return j2
    return mp(a,i)
  out=[];p=0
  for k,(a0,b0) in enumerate(M):
    out+=base[p:a0];key=f'{f}#{k}';out.append(f'@@SLOT {key}@@');p=b0
    for a in AP:
      ja,jb=(a0,b0) if a=='artes' else (mp(a,a0),me(a,b0))
      slots[a][key]=L[a][ja:jb]
  out+=base[p:]
  open(f'core/{f}','w').write('\n'.join(out))
  print(f,'slots',len(M),'lines',len(base))
for a in APPS:
  d=f'apps/{a}';os.makedirs(d,exist_ok=True)
  json.dump(slots[a],open(f'{d}/slots.json','w'),ensure_ascii=False,indent=0)
