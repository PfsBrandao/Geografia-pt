# Mapas ao vivo (fase 1: lagos): para cada item exporta a "receita" que a app desenha em vetor:
#  main = camadas do mapa (países, lagos, rios, alvo) em coordenadas geográficas (lon·k·100, −lat·100), numa área maior que o
#         enquadramento (para dar para afastar); ovl = lupa/caixa/círculo/mapa-mundo em píxeis do enquadramento (640×440)
import json,re,sys,os,math
import gen_all as G,render as R
from shapely.geometry import box
TH=sys.argv[1] if len(sys.argv)>1 else 'lago'
OUT=f'/home/claude/geografia-pt/mundo/lmap/{TH}'
os.makedirs(OUT,exist_ok=True)
CAP={}
_lay,_tgt,_page=R.layers,R.target_svg,R.page
def lay(win,X,Y,host,tol,rivers=True):
  s=_lay(win,X,Y,host,tol,rivers)
  if 'tgt' not in CAP:CAP['lay']=(s,win,host,tol,rivers)
  return s
def tgt(kind,T,X,Y,tol):
  s=_tgt(kind,T,X,Y,tol)
  if 'tgt' not in CAP:CAP['tgt']=(s,kind)
  return s
class Stop(Exception):pass
def page(body):CAP['body']=body;raise Stop()
R.layers,R.target_svg,R.page=lay,tgt,page
G.point_map=lambda *a,**k:None
G.OUTDIR='/tmp/live_null'
NS='vector-effect="non-scaling-stroke"'
def nss(svg,f=.6):
  svg=re.sub(r'stroke-width="([\d.]+)"',lambda m:'stroke-width="%.2f" %s'%(float(m.group(1))*f,NS),svg)
  return svg
def rel(d):
  # caminhos com inteiros e coordenadas relativas (ficheiros muito mais pequenos)
  out=[];px=py=None
  for seg in re.findall(r'([MLZ])([^MLZ]*)',d):
    c,a=seg
    if c=='Z':out.append('z');continue
    n=[float(v) for v in re.split(r'[ ,]+',a.strip()) if v]
    for j in range(0,len(n)-1,2):
      x,y=round(n[j]),round(n[j+1])
      if c=='M' and j==0:out.append(f'M{x} {y}');px,py=x,y;continue
      ddx,ddy=x-px,y-py
      if ddx==0 and ddy==0:continue
      out.append(f'l{ddx} {ddy}');px,py=x,y
  return ''.join(out).replace(' -','-')
def one(i):
  CAP.clear();it=G.D[TH][i]
  out=f"/tmp/live_null/{TH}/{'%03d'%i}.webp"
  if os.path.exists(out):os.remove(out)
  G.one((TH,i))
  if 'body' not in CAP or 'lay' not in CAP or 'tgt' not in CAP:return None
  body=CAP['body'];ls,win,host,tol,rivers=CAP['lay'];ts,kind=CAP['tgt']
  ovl=body.replace(ls,'',1).replace(ts,'',1)
  if G._LU:ovl=ovl.replace(G._LU,'@LU')  # mapa-mundo pequeno: igual em todos, fica na app
  ovl=re.sub(r'(?<![\w-])d="([^"@]*)"',lambda m:'d="'+rel(m.group(1))+'"',ovl)
  fr=R.LAST['fr'];cx,cy,k,s=fr
  # área maior (3× o enquadramento) com o mesmo pormenor (um pouco mais fino, para dar zoom)
  x0,y0,x1,y1=win.bounds;dx,dy=(x1-x0),(y1-y0)
  big=box(x0-dx*.6,y0-dy*.6,x1+dx*.6,y1+dy*.6)
  K=math.cos(math.radians(max(-70,min(70,cy))))
  X=lambda x:x*K*100;Y=lambda y:-y*100
  main=_lay(big,X,Y,host,tol,rivers)
  main=re.sub(r'^<rect[^>]*/>','',main)
  T=R.LAST['TT']
  main+=_tgt(kind,T.intersection(big),X,Y,tol*.5)
  main=re.sub(r'(?<![\w-])d="([^"]*)"',lambda m:'d="'+rel(m.group(1))+'"',main)
  vb=[round(x0*K*100,1),round(-y1*100,1),round(dx*K*100,1),round(dy*100,1)]
  c=T.centroid if not T.is_empty else win.centroid
  # canto livre para os botões de zoom (sem tapar a lupa, a caixa nem o mapa-mundo)
  occ=set()
  for mm in re.finditer(r'translate\(([-\d.]+),\s*([-\d.]+)\)',ovl):
    x,y=float(mm.group(1)),float(mm.group(2))
    if x>-50 and y>-50 and (x,y)!=(85.0,85.0):occ.add(('t' if y<R.H/2 else 'b')+('l' if x<R.W/2 else 'r'))
  zb=next((q for q in ('br','bl','tr','tl') if q not in occ),'br')
  rec={'zb':zb,'vb':vb,'k':round(K,5),'c':[round(X(c.x),1),round(Y(c.y),1)],'main':nss(main),'ovl':ovl}
  json.dump(rec,open(f'{OUT}/{it["id"]}.json','w'),separators=(',',':'),ensure_ascii=False)
  return len(json.dumps(rec))
if __name__=='__main__':
  ids=range(len(G.D[TH])) if len(sys.argv)<3 else [int(x) for x in sys.argv[2].split(',')]
  tot=0
  for i in ids:
    n=one(i);tot+=n or 0
    if n is None:print('falhou',i,G.D[TH][i]['n']['pt'])
  print('total KB',tot//1024)
  if G._LU:
    p='/home/claude/geografia-pt/mundo/lmap/lu.json'
    try:j=json.load(open(p))
    except Exception:j={}
    j['lu']=rel(G._LU);json.dump(j,open(p,'w'))
