# Mapas ao vivo (fase 3: picos e vulcões no estilo "só o contorno do país"). Reaproveita pico_svg2, mas com coordenadas
# geográficas (lon·k·100, −lat·100), os triângulos como marcadores de tamanho fixo no ecrã e o mapa-mundo pequeno à parte.
import json,re,sys,os,math,inspect
import gen_all as G,render as R
from live_export import rel,nss
TH=sys.argv[1] if len(sys.argv)>1 else 'pico'
OUT=f'/home/claude/geografia-pt/mundo/lmap/{TH}';os.makedirs(OUT,exist_ok=True)
src=inspect.getsource(G.pico_svg2)
rep=[("X,Y,win,tol,fr=R.frame(b,PICO_PAD.get(it['n']['pt'],1.14),.02)","X,Y,win,tol,fr=R.frame(b,PICO_PAD.get(it['n']['pt'],1.14),.02);LIVE['fr']=fr;LIVE['win']=win;LIVE['b']=b;X,Y=LIVE['gx'](fr)"),
     ("_m=max(b[2]-b[0],b[3]-b[1])*.04","_m=max(b[2]-b[0],b[3]-b[1])*.7"),
     ("s=f'<rect width=\"{W2}\" height=\"{H2}\" fill=\"#f3efe4\"/>'","s=''"),
     ("s+=R.tri(X(p['lon']),Y(p['lat']),10,'#1d1d1d')","s+=LIVE['mk'](X(p['lon']),Y(p['lat']),10,'#1d1d1d')"),
     ("s+=R.tri(X(it['lon']),Y(it['lat']),15,R.RED)","s+=LIVE['mk'](X(it['lon']),Y(it['lat']),15,R.RED);LIVE['c']=[round(X(it['lon']),1),round(Y(it['lat']),1)]"),
     ("s+=mini_world(pt,win,hg)","LIVE['ovl']=mini_world(pt,win,hg)"),
     ('r="5" fill="none" stroke="#1d1d1d" stroke-width="1.6"','r="{5*LIVE[\'u\']:.1f}" fill="none" stroke="#1d1d1d" stroke-width="1.6" vector-effect="non-scaling-stroke"'),
     ("abs(Y(_b[1])-Y(_b[3])))<5:","abs(Y(_b[1])-Y(_b[3])))<5*LIVE['u']:"),
     ("if it['lat']<-60:return polar2(it,theme)","if it['lat']<-60 and not LIVE.get('force'):return polar2(it,theme)"),
     ("def pico_svg2(","def pico_live(")]
for a,b in rep:
  assert a in src,a;src=src.replace(a,b)
LIVE={}
G.LIVE=LIVE
exec(src,G.__dict__)
def gx(fr):
  # escala adaptada ao tamanho do mapa (países pequenos precisam de mais precisão nos inteiros)
  cx,cy,k,s=fr;K=math.cos(math.radians(max(-70,min(70,cy))));wdeg=640*s/K
  F=100
  while wdeg*K*F<4000:F*=10
  # origem no centro do enquadramento: coordenadas pequenas (o browser perde precisão com números enormes)
  LIVE['K']=K;LIVE['F']=F;LIVE['u']=s*F;LIVE['o']=(cx,cy)
  return (lambda x:(x-cx)*K*F),(lambda y:-(y-cy)*F)
def mk(x,y,r,fill):
  # triângulo com o tamanho em píxeis do enquadramento; a app mantém o tamanho no ecrã ao fazer zoom
  return f'<path class="mk" data-x="{x:.1f}" data-y="{y:.1f}" data-s="{LIVE["u"]:.4f}" transform="translate({x:.1f} {y:.1f}) scale({LIVE["u"]:.4f})" d="M0,{-r}L{r*.95:.1f},{r*.7:.1f}L{-r*.95:.1f},{r*.7:.1f}Z" fill="{fill}" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'
LIVE['gx']=gx;LIVE['mk']=mk
def one(it,force=False):
  # force: Antártida em vista plana (a vista de cima vem de live_polar.py)
  LIVE.update({'ovl':'','c':None,'force':force})
  if it['lat']<-60 and not force:return None
  s=G.pico_live(it,TH)
  fr=LIVE['fr'];win=LIVE['win'];K=LIVE['K'];x0,y0,x1,y1=win.bounds
  F=LIVE['F'];ox,oy=LIVE['o'];vb=[round((x0-ox)*K*F,1),round(-(y1-oy)*F,1),round((x1-x0)*K*F,1),round((y1-y0)*F,1)]
  main=re.sub(r'(?<![\w-])d="([^"]*)"',lambda m:'d="'+rel(m.group(1))+'"' if not m.group(1).startswith('M0,') else m.group(0),s)
  main=re.sub(r'stroke-width="2" stroke-linejoin','stroke-width="1.4" vector-effect="non-scaling-stroke" stroke-linejoin',main)
  ovl=LIVE['ovl']
  if getattr(G,'_LU2',None):ovl=ovl.replace(G._LU2,'@LU2')
  occ=set()
  for mm in re.finditer(r'translate\(([-\d.]+),\s*([-\d.]+)\)',ovl):
    x,y=float(mm.group(1)),float(mm.group(2));occ.add(('t' if y<R.H/2 else 'b')+('l' if x<R.W/2 else 'r'))
  zb=next((q for q in ('br','bl','tr','tl') if q not in occ),'br')
  rec={'st':'pk','zb':zb,'vb':vb,'k':round(K,5),'f':F,'o':[round(LIVE['o'][0],5),round(LIVE['o'][1],5)],'c':LIVE['c'],'main':main,'ovl':ovl}
  json.dump(rec,open(f'{OUT}/{it["id"]}.json','w'),separators=(',',':'),ensure_ascii=False)
  return len(json.dumps(rec))
if __name__=='__main__':
  its=G.D[TH] if len(sys.argv)<3 else [G.D[TH][int(x)] for x in sys.argv[2].split(',')]
  tot=0;skip=0
  for it in its:
    try:n=one(it)
    except Exception as e:print('erro',it['id'],e);n=None
    if n is None:skip+=1
    else:tot+=n
  print('total KB',tot//1024,'sem desenho',skip)
  p='/home/claude/geografia-pt/mundo/lmap/lu.json';j=json.load(open(p))
  if getattr(G,'_LU2',None):j['lu2']=rel(G._LU2);json.dump(j,open(p,'w'))
