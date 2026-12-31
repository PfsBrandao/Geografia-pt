# Mapas ao vivo (fase 4): itens polares (Antártida e Ártico).
# Cada receita fica com duas vistas: a plana (como os outros mapas, em coordenadas geográficas) e, em 'pol',
# a vista de cima circular (a das imagens aprovadas), em píxeis do enquadramento 640×440 mas com a área
# estendida até ao equador, para dar para afastar. A app deixa trocar entre as duas.
import json,re,sys,os,math,inspect
import gen_all as G,render as R
import live_export as LE
TH=sys.argv[1] if len(sys.argv)>1 else 'mare'
OUT=f'/home/claude/geografia-pt/mundo/lmap/{TH}'
BDIR='/home/claude/geografia-pt/mundo/lmap/pol'
os.makedirs(OUT,exist_ok=True)
CUT=20  # latitude até onde a vista de cima é desenhada (o enquadramento só mostra até ~36°)
def patch(fn,reps):
  src=inspect.getsource(fn)
  for a,b in reps:
    assert a in src,(fn.__name__,a);src=src.replace(a,b)
  exec(src,G.__dict__)
patch(G.polar_feat,[("cut=bx_(-180,-90,180,-38)",f"cut=bx_(-180,-90,180,{-CUT-.001})")])
patch(G.arctic_feat,[("cut=bx_(-180,38,180,90)",f"cut=bx_(-180,{CUT+.001},180,90)"),("(y1<38.05 and y2<38.05)",f"(y1<{CUT+.05} and y2<{CUT+.05})")])
ONE_SRC=inspect.getsource(G.one)
POLC="if T.bounds[3]<-55 or (not T.is_empty and T.centroid.y<-62) or is_arctic(theme,T):"
assert POLC in ONE_SRC
ONE_POL=G.one
exec(ONE_SRC.replace("def one(","def one_flat(").replace(POLC,"if False:"),G.__dict__)
def is_polar(it):
  if TH=='pico':return it['lat']<-60
  kind,pad,ms=G.CFG[TH]
  if TH=='estr' and it['id'] in G.CANAL:kind='canal'
  T=R.GEOM.get(it['id']) or R.parse(it['p'],line=(kind=='line'))
  if kind=='line':T=R.extend_mouth(R.join_river(T),rid=it['id'])
  return T.bounds[3]<-55 or (not T.is_empty and T.centroid.y<-62) or G.is_arctic(TH,T)
# ---- vista de cima: captura o corpo do desenho e separa o mapa (main) da lente (ovl)
CAP={}
_tgt,_tri=LE._tgt,R.tri
_hook_tgt=R.target_svg  # gancho do live_export (tem de voltar depois de cada vista de cima)
class Stop(Exception):pass
def mk(x,y,r,fill,stroke='#fff'):
  return f'<path class="mk" data-x="{x:.1f}" data-y="{y:.1f}" data-s="1" transform="translate({x:.1f} {y:.1f})" d="M0,{-r}L{r*.95:.1f},{r*.7:.1f}L{-r*.95:.1f},{r*.7:.1f}Z" fill="{fill}" stroke="{stroke}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'
def x10(d):
  # caminhos ×10, inteiros e relativos (o grupo volta a dividir por 10): pormenor para zoom até 12×
  return LE.rel(re.sub(r'-?\d+(?:\.\d+)?',lambda m:'%.1f'%(float(m.group(0))*10),d))
def polar_rec(it):
  CAP.clear()
  def tgt(kind,T,X,Y,tol):
    s=_tgt(kind,T,X,Y,tol);CAP.setdefault('tgt',s);return s
  def page(body):CAP['body']=body;raise Stop()
  R.target_svg,R.page,R.tri=tgt,page,mk
  try:
    if TH=='pico':CAP['body']=G.polar2(it)
    else:
      try:ONE_POL((TH,G.D[TH].index(it)))
      except Stop:pass
  finally:R.target_svg,R.page,R.tri=_hook_tgt,LE.page,_tri
  body=CAP.get('body')
  if not body:return None
  if 'tgt' in CAP:
    i=body.index(CAP['tgt'])+len(CAP['tgt']);main,ovl=body[:i],body[i:]
  else:main,ovl=body,''
  T10=None
  raw_base=None
  if 'tgt' in CAP:
    _m0=re.match(r'<rect width="640" height="440" fill="[^"]+"/>',main)
    raw_base=main[_m0.end() if _m0 else 0:main.index(CAP['tgt'])]
  if 'tgt' in CAP:main=main.replace(CAP['tgt'],'<!--T-->'+CAP['tgt'],1);T10='<!--T-->'
  mks=''.join(re.findall(r'<path class="mk"[^>]*/>',main));main=re.sub(r'<path class="mk"[^>]*/>','',main)
  bg=re.match(r'<rect width="640" height="440" fill="([^"]+)"/>',main)
  main=main[bg.end():] if bg else main
  main=re.sub(r'(?<![\w-])d="([^"]*)"',lambda m:'d="'+x10(m.group(1))+'"',main)
  main=re.sub(r'(?<![\w-])(cx|cy|r|x|y|width|height)="(-?[\d.]+)"',lambda m:'%s="%.0f"'%(m.group(1),float(m.group(2))*10),main)
  main=LE.nss(main,1)
  # fundo largo (mar ou creme) para afastar
  base,tg=(main[:main.index(T10)],main[main.index(T10):]) if T10 and T10 in main else ('',main)
  ref=''
  if len(base)>20000:
    import hashlib;h=hashlib.md5(base.encode()).hexdigest()[:10]
    os.makedirs(BDIR,exist_ok=True);bp=f'{BDIR}/{h}.json'
    if not os.path.exists(bp):json.dump({'b':base},open(bp,'w'),separators=(',',':'),ensure_ascii=False)
    ref=h;base=''
  main=f'<rect x="-2000" y="-2000" width="4640" height="4440" fill="{bg.group(1) if bg else "#cfe6f2"}"/><g transform="scale(.1)">{base}{"@B" if ref else ""}{tg}</g>{mks}'
  if ref and raw_base:
    # a lente é uma cópia ampliada do mapa: usa o mesmo fundo partilhado
    mz=re.search(r'<g transform="scale\(([\d.]+)\) translate',ovl)
    if mz:
      Z=float(mz.group(1))
      # o desenho original usa o Z sem arredondar: tenta os valores próximos
      for Zt in [Z+d/1000 for d in range(-6,7)]:
        mod=re.sub(r'stroke-width="([\d.]+)"',lambda m:'stroke-width="%.2f"'%(float(m.group(1))/Zt),raw_base)
        if mod in ovl:ovl=ovl.replace(mod,'<g transform="scale(.1)">@B</g>',1);break
      else:print('  lente sem fundo partilhado')
  ovl=re.sub(r'(?<![\w-])d="([^"@]*)"',lambda m:'d="'+LE.rel(m.group(1))+'"',ovl)
  if G._LU and G._LU in ovl:ovl=ovl.replace(G._LU,'@LU')
  # alvo: centro do alvo desenhado (ou o triângulo vermelho)
  c=None
  m=re.search(r'data-x="([-\d.]+)" data-y="([-\d.]+)" data-s="1" transform="[^"]*" d="M0,-15',mks)
  if m:c=[float(m.group(1)),float(m.group(2))]
  if not c and 'tgt' in CAP:
    # centro do alvo desenhado (caixa dos pontos do contorno, em píxeis)
    nums=[float(v) for v in re.findall(r'-?\d+(?:\.\d+)?',' '.join(re.findall(r'(?<![\w-])d="([^"]*)"',CAP['tgt'])))]
    xs,ys=nums[0::2],nums[1::2]
    if xs:c=[round((min(xs)+max(xs))/2,1),round((min(ys)+max(ys))/2,1)]
  occ=set()
  for mm in re.finditer(r'translate\(([-\d.]+),\s*([-\d.]+)\)',ovl):
    x,y=float(mm.group(1)),float(mm.group(2))
    if x>-50 and y>-50:occ.add(('t' if y<220 else 'b')+('l' if x<320 else 'r'))
  zb=next((q for q in ('br','bl','tr','tl') if q not in occ),'br')
  return {'px':1,'b':ref,'zb':zb,'vb':[0,0,640,440],'c':c,'main':main,'ovl':ovl}
def target_c(rec):
  # centro do alvo na vista de cima: a partir do contorno vermelho do alvo
  return rec['c'] or [320,220]
def run():
  ids=[i for i,it in enumerate(G.D[TH]) if is_polar(it)] if len(sys.argv)<3 else [int(x) for x in sys.argv[2].split(',')]
  tot=0;bad=[]
  for i in ids:
    it=G.D[TH][i]
    if TH=='pico':
      import live_pico as LP
      n=LP.one(it,force=True);flat=json.load(open(f'{OUT}/{it["id"]}.json')) if n else None
    else:
      G.one=G.one_flat
      try:n=LE.one(i)
      except Exception as e:print('plano falhou',e);n=None
      finally:G.one=ONE_POL
      flat=json.load(open(f'{OUT}/{it["id"]}.json')) if n else None
    pol=polar_rec(it)
    if not pol:bad.append(it['n']['pt']);continue
    if not pol['c']:pol['c']=polar_center(it,pol)
    rec=flat or {}
    rec['pol']=pol
    if not flat:rec.update({'only':'pol'})
    s=json.dumps(rec,separators=(',',':'),ensure_ascii=False)
    open(f'{OUT}/{it["id"]}.json','w').write(s);tot+=len(s)
    print(it['id'],it['n']['pt'],'plano' if flat else 'SEM plano',len(s)//1024,'KB')
  print('total KB',tot//1024,'falhou',bad)
def polar_center(it,pol):
  # alvo sem triângulo (mares, estreitos): centro do contorno vermelho
  ms=re.findall(r'<path[^>]*stroke="#e23b3b"[^>]*>',pol['main']) or re.findall(r'<path[^>]*fill="#e23b3b"[^>]*>',pol['main'])
  xs=[];ys=[]
  for p in ms:
    d=re.search(r'd="([^"]*)"',p).group(1);x=y=0
    for c,a,b in re.findall(r'([Mml])(-?\d+)\s?(-?\d+)',d.replace('-',' -')):
      a,b=int(a),int(b)
      if c=='M':x,y=a,b
      else:x+=a;y+=b
      xs.append(x/10);ys.append(y/10)
  if not xs:return [320,220]
  return [round((min(xs)+max(xs))/2,1),round((min(ys)+max(ys))/2,1)]
if __name__=='__main__':run()
